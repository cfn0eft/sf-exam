'use strict';
const assert = require('node:assert/strict'),
  S = require('../progress-sync');
function storage() {
  const data = new Map();
  return {
    get length() {
      return data.size;
    },
    key: (i) => [...data.keys()][i],
    getItem: (k) => data.get(k) ?? null,
    setItem: (k, v) => data.set(k, v),
    removeItem: (k) => data.delete(k),
    data,
  };
}
const clone = (v) => JSON.parse(JSON.stringify(v));
const empty = () => ({
  hist: {},
  bm: [],
  notes: {},
  daily: {},
  time: { tot: 0, dom: {} },
  exams: [],
  xp: 0,
});
let checks = 0;
async function test(name, run) {
  await run();
  checks++;
  console.log('PASS ' + name);
}
function server() {
  let state = { store: empty(), receipts: {} };
  return {
    get state() {
      return clone(state);
    },
    async send(ops) {
      state = S.batch(state.store, state.receipts, ops);
      return clone(state);
    },
  };
}
function client(local, remote, id, extra = {}) {
  return S.create({
    storage: local,
    uid: 'alice',
    cert: 'sales-cloud',
    client: 'c_' + id,
    initial: remote.state.store,
    receipts: remote.state.receipts,
    send: (ops) => remote.send(ops),
    ...extra,
  });
}
(async () => {
  await test('回答を即時永続化し、画面終了後の同一アカウントで復元・同期できる', async () => {
    const local = storage(),
      remote = server(),
      a = client(local, remote, 'one'),
      next = empty();
    next.hist[1] = { c: 1, w: 0 };
    a.record(next);
    assert.equal(local.length, 1);
    a.dispose();
    const b = client(local, remote, 'reload');
    assert.equal(b.snapshot().hist[1].c, 1);
    await b.flush();
    assert.equal(remote.state.store.hist[1].c, 1);
    assert.equal(local.length, 0);
  });
  await test('別端末の異なる回答・同じ問題の回答を両方残す', async () => {
    const remote = server(),
      a = client(storage(), remote, 'a'),
      b = client(storage(), remote, 'b');
    const av = empty(),
      bv = empty();
    av.hist[1] = { c: 1, w: 0 };
    bv.hist[1] = { c: 0, w: 1 };
    bv.hist[2] = { c: 1, w: 0 };
    a.record(av);
    b.record(bv);
    await Promise.all([a.flush(), b.flush()]);
    assert.deepEqual(remote.state.store.hist, { 1: { c: 1, w: 1 }, 2: { c: 1, w: 0 } });
  });
  await test('確定応答を失っても再試行で回答を二重計上しない', async () => {
    const local = storage(),
      remote = server();
    let lost = true;
    const a = client(local, remote, 'lost', {
        send: async (ops) => {
          const r = await remote.send(ops);
          if (lost) {
            lost = false;
            throw Error('response lost');
          }
          return r;
        },
      }),
      next = empty();
    next.hist[1] = { c: 1, w: 0 };
    a.record(next);
    await assert.rejects(a.flush());
    assert.equal(local.length, 1);
    await a.flush();
    assert.equal(remote.state.store.hist[1].c, 1);
    assert.equal(local.length, 0);
  });
  await test('送信中に増えた回答は次の送信へ残る', async () => {
    const remote = server(),
      local = storage();
    let release, started;
    const gate = new Promise((r) => (release = r)),
      seen = new Promise((r) => (started = r));
    let first = true;
    const a = client(local, remote, 'inflight', {
        send: async (ops) => {
          if (first) {
            first = false;
            started();
            await gate;
          }
          return remote.send(ops);
        },
      }),
      next = empty();
    next.hist[1] = { c: 1, w: 0 };
    a.record(next);
    const sending = a.flush();
    await seen;
    next.hist[1].c++;
    a.record(next);
    release();
    await sending;
    assert.equal(remote.state.store.hist[1].c, 2);
    assert.equal(local.length, 0);
  });
  await test('送信中の未確定メモを再描画で失わない', async () => {
    const remote = server(),
      local = storage();
    let ui = empty(),
      release,
      started;
    const gate = new Promise((r) => (release = r)),
      seen = new Promise((r) => (started = r));
    let first = true;
    const a = client(local, remote, 'memo', {
      getCurrent: () => ui,
      onStore: (store) => {
        ui = store;
      },
      send: async (ops) => {
        if (first) {
          first = false;
          started();
          await gate;
        }
        return remote.send(ops);
      },
    });
    ui.hist[1] = { c: 1, w: 0 };
    a.record(ui);
    const sending = a.flush();
    await seen;
    ui.notes[1] = '入力直後のメモ';
    release();
    await sending;
    assert.equal(remote.state.store.notes[1], '入力直後のメモ');
    assert.equal(ui.notes[1], '入力直後のメモ');
  });
  await test('初回の結果を後続端末の結果で置き換えない', async () => {
    const patch = S.diff({}, { first: { 1: { ok: false, hint: false, ts: 20 } } });
    const result = S.apply({ first: { 1: { ok: true, hint: false, ts: 10 } } }, patch);
    assert.equal(result.first[1].ok, true);
  });
  await test('通信失敗で未送信データを消さず、他アカウントへ渡さない', async () => {
    const local = storage(),
      remote = server(),
      a = client(local, remote, 'offline', {
        send: async () => {
          throw Error('offline');
        },
      }),
      next = empty();
    next.hist[1] = { c: 1, w: 0 };
    a.record(next);
    await assert.rejects(a.flush());
    assert(a.durable());
    a.dispose();
    const bob = client(local, remote, 'bob', { uid: 'bob' });
    assert.equal(bob.pending().length, 0);
    assert.deepEqual(bob.snapshot().hist, {});
    assert.equal(local.length, 1);
  });
  await test('容量不足を成功扱いせず、メモリー上の回答は同期で救済する', async () => {
    const local = storage(),
      remote = server();
    local.setItem = () => {
      throw Error('quota');
    };
    const a = client(local, remote, 'quota'),
      next = empty();
    next.hist[1] = { c: 1, w: 0 };
    assert.equal(a.record(next), false);
    assert.equal(a.durable(), false);
    await a.flush();
    assert.equal(remote.state.store.hist[1].c, 1);
  });
  await test('同期済みの変更を別タブも回収しても冪等に処理する', async () => {
    const local = storage(),
      remote = server(),
      a = client(local, remote, 'shared'),
      next = empty();
    next.hist[1] = { c: 1, w: 0 };
    a.record(next);
    const b = client(local, remote, 'recovery');
    await Promise.all([a.flush(), b.flush()]);
    assert.equal(remote.state.store.hist[1].c, 1);
  });
  await test('明示リセットの削除と別キーの変更を維持する', async () => {
    const base = { hist: { 1: { c: 2, w: 1 } }, notes: { 1: 'old' }, bm: [1], xp: 10 },
      local = { hist: {}, notes: {}, bm: [], xp: 0 },
      remote = { ...clone(base), notes: { 1: 'old', 2: 'remote' }, bm: [1, 2] };
    const result = S.apply(remote, S.diff(base, local));
    assert.deepEqual(result.hist, {});
    assert.deepEqual(result.notes, { 2: 'remote' });
    assert.deepEqual(result.bm, [2]);
    assert.equal(result.xp, 0);
  });
  await test('履歴・時間・XPを加算し、別端末のメモ・模試を保持する', async () => {
    const base = empty(),
      a = empty(),
      b = empty();
    a.daily.day = 2;
    a.time.tot = 5;
    a.xp = 10;
    a.bm = [1];
    a.exams = [{ ts: 1 }];
    b.daily.day = 3;
    b.time.tot = 7;
    b.xp = 20;
    b.bm = [2];
    b.exams = [{ ts: 2 }];
    const result = S.apply(b, S.diff(base, a));
    assert.equal(result.daily.day, 5);
    assert.equal(result.time.tot, 12);
    assert.equal(result.xp, 30);
    assert.deepEqual(result.bm, [2, 1]);
    assert.equal(result.exams.length, 2);
  });
  await test('シーケンス欠落・不正パス・壊れた未送信データを黙って無視しない', async () => {
    assert.throws(() => S.batch({}, {}, [{ client: 'c_x', seq: 2, patch: [] }]));
    assert.throws(() => S.apply({}, [{ kind: 'set', path: ['__proto__', 'bad'], value: true }]));
    const local = storage();
    local.setItem(S.prefix + 'alice:sales-cloud:bad', 'broken');
    assert.throws(() => client(local, server(), 'bad'));
  });
  console.log('Progress sync: ' + checks + ' scenarios passed');
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
