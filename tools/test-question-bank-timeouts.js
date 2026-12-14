'use strict';
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const { compile } = require('./build-question-bank');
const source = fs.readFileSync(process.env.SFQ_BANK_TEST_SOURCE || 'question-bank.js', 'utf8');
const rows = Array.from({ length: 120 }, (_, i) => ({
  id: i + 1, question: '架空の問題'.repeat(130), choices: ['A', 'B'], answers: ['A'],
}));
const bundle = compile(rows);
assert.ok(bundle.chunks.length > 1);
const flush = async () => { for (let i = 0; i < 30; i++) await Promise.resolve(); };

function setup(bank = bundle) {
  let now = 0, nextId = 0, onAuth, onOwn, delay = 0;
  const timers = new Map(), reads = [], replies = [];
  const clock = {
    setTimeout(fn, ms) { const id = ++nextId; timers.set(id, { at: now + ms, fn }); return id; },
    clearTimeout(id) { timers.delete(id); },
    async advance(ms) {
      await flush();
      const end = now + ms;
      while (true) {
        const next = [...timers.entries()].filter(([, t]) => t.at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0];
        if (!next) break;
        now = next[1].at; timers.delete(next[0]); next[1].fn(); await flush();
      }
      now = end; await flush();
    },
  };
  const auth = { currentUser: null, onAuthStateChanged(fn) { onAuth = fn; } };
  function ref(path) {
    return {
      collection: s => ref(path + '/' + s), doc: s => ref(path + '/' + s),
      onSnapshot(_, fn) { onOwn = fn; return () => {}; },
      get(options) {
        assert.equal(options.source, 'server'); reads.push(path);
        return new Promise(resolve => {
          const reply = () => resolve({ exists: true, data: () => path.split('/').length === 2
            ? bank.manifest : { json: bank.chunks.find(c => path.endsWith(c.id)).json } });
          replies.push(reply);
          if (delay !== null) clock.setTimeout(reply, delay);
        });
      },
    };
  }
  const win = { dispatchEvent() {}, addEventListener() {} };
  vm.runInNewContext(source, {
    window: win, Event, Map, Set, Promise, TextEncoder, Uint8Array,
    setTimeout: clock.setTimeout, clearTimeout: clock.clearTimeout,
    crypto: { subtle: { async digest(_, bytes) { return createHash('sha256').update(bytes).digest(); } } },
  });
  const api = win.SFQ_BANK;
  api.initialize(auth, { collection: s => ref(s) });
  function login(uid = 'synthetic-user') {
    auth.currentUser = { uid }; onAuth(auth.currentUser);
    onOwn({ exists: true, metadata: { fromCache: false, hasPendingWrites: false }, data: () => ({ access: 'approved' }) });
  }
  login();
  return { api, reads, replies, clock, timers, login, delay: ms => { delay = ms; },
    logout() { auth.currentUser = null; onAuth(null); } };
}

function track(promise) {
  const result = { state: 'pending' };
  result.done = promise.then(value => { result.state = 'resolved'; result.value = value; }, error => { result.state = 'rejected'; result.error = error; });
  return result;
}
const timeoutMessage = /問題の取得がタイムアウト/;
const scenarios = [];
function test(name, run) { scenarios.push({ name, run }); }

test('取得が進行し合計30秒を超える問題セットを最後まで読み込む', async () => {
  const t = setup(); t.delay(12000);
  const result = track(t.api.load('sf-admin'));
  await t.clock.advance(30001); assert.equal(result.state, 'pending');
  await t.clock.advance(60000); await result.done;
  assert.equal(result.state, 'resolved'); assert.equal(result.value.length, rows.length);
  assert.equal(t.reads.length, bundle.chunks.length + 1); assert.equal(t.timers.size, 0);
});

test('manifestの通信停止を30秒で終了し再試行できる', async () => {
  const t = setup(); t.delay(null);
  const result = track(t.api.load('sf-admin'));
  await t.clock.advance(30001); await result.done;
  assert.equal(result.state, 'rejected'); assert.match(result.error.message, timeoutMessage);
  t.replies[0](); await flush(); assert.equal(t.reads.length, 1);
  t.delay(0); const retry = track(t.api.load('sf-admin'));
  await t.clock.advance(1); await retry.done;
  assert.equal(retry.state, 'resolved'); assert.equal(t.timers.size, 0);
});

test('途中の分割データの通信停止を30秒で終了し後続を取得しない', async () => {
  const t = setup(); const result = track(t.api.load('sf-admin'));
  await flush(); t.delay(null); await t.clock.advance(0);
  assert.equal(t.reads.length, 2);
  await t.clock.advance(30001); await result.done;
  assert.equal(result.state, 'rejected'); assert.match(result.error.message, timeoutMessage);
  t.replies[1](); await flush(); assert.equal(t.reads.length, 2); assert.equal(t.timers.size, 0);
});

test('各通信が進んでいても全体120秒で終了し遅延応答後に続行しない', async () => {
  const large = compile(Array.from({ length: 600 }, (_, i) => ({ ...rows[i % rows.length], id: i + 1 })));
  assert.ok(large.chunks.length >= 5);
  const t = setup(large); t.delay(25000);
  const result = track(t.api.load('sf-admin'));
  await t.clock.advance(120001); await result.done;
  assert.equal(result.state, 'rejected'); assert.match(result.error.message, timeoutMessage);
  const reads = t.reads.length; await t.clock.advance(30000);
  assert.equal(t.reads.length, reads); assert.equal(t.timers.size, 0);
});

test('manifestを待つ間にログアウトした場合に分割データを取得しない', async () => {
  const t = setup(); t.delay(null); let authorized = 0;
  const result = track(t.api.load('sf-admin', () => authorized++));
  await flush(); t.logout(); t.replies[0](); await flush(); await result.done;
  assert.equal(result.state, 'rejected'); assert.equal(authorized, 0);
  assert.equal(t.reads.length, 1); assert.equal(t.timers.size, 0);
});

async function main() {
  let passed = 0;
  for (const scenario of scenarios) { await scenario.run(); console.log('PASS ' + scenario.name); passed++; }
  console.log(`Question delivery timeouts: ${passed}/${scenarios.length} passed (simulated clock/network)`);
}
module.exports = main;
if (require.main === module) main().catch(error => { console.error(error); process.exitCode = 1; });
