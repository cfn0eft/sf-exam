'use strict';
const fs = require('node:fs'), vm = require('node:vm'), assert = require('node:assert/strict');
const { webcrypto } = require('node:crypto');
const { IDBFactory, IDBObjectStore } = require('fake-indexeddb');
const { compile } = require('./build-question-bank');
const source = fs.readFileSync('question-bank.js', 'utf8');
const tick = () => new Promise(resolve => setImmediate(resolve));
async function until(condition) { for (let i = 0; i < 100; i++) { if (await condition()) return; await tick(); } throw new Error('Condition did not settle'); }
const rows = label => Array.from({ length: 120 }, (_, i) => ({ id: i + 1,
  question: ('架空の問題' + label).repeat(130), choices: ['A', 'B'], answers: ['A'], explanation: '架空の説明' }));
const original = compile(rows('A')), other = compile(rows('B')), updated = compile(rows('更新'));
function setup(indexedDB = new IDBFactory()) {
  let onAuth, onOwn, ownError, denied = false, offline = false, blocked, failChunk = false, hashHook;
  const reads = [], listeners = {}, bundles = { developer: original, 'sf-admin': other };
  const auth = { currentUser: null, onAuthStateChanged(cb) { onAuth = cb; } };
  function ref(path) { return {
    collection: s => ref(path + '/' + s), doc: s => ref(path + '/' + s),
    onSnapshot(_, cb, error) { onOwn = cb; ownError = error; return () => {}; },
    async get(options) {
      assert.equal(options.source, 'server'); reads.push(path);
      if (denied) throw Object.assign(new Error('denied'), { code: 'permission-denied' });
      if (offline) throw Object.assign(new Error('offline'), { code: 'unavailable' });
      const parts = path.split('/'), bundle = bundles[parts[1]];
      if (parts.length > 2 && failChunk) throw new Error('chunk unavailable');
      if (parts.length > 2 && blocked && blocked.slug === parts[1]) await blocked.promise;
      return { exists: true, data: () => parts.length === 2 ? bundle.manifest : { json: bundle.chunks.find(c => c.id === parts.at(-1)).json } };
    },
  }; }
  const window = { indexedDB, dispatchEvent() {}, addEventListener(name, cb) { listeners[name] = cb; } };
  vm.runInNewContext(source, { window, Event, crypto: { subtle: { async digest(...args) {
    if (hashHook) hashHook(); return webcrypto.subtle.digest(...args);
  } } }, TextEncoder, Uint8Array, setTimeout, clearTimeout });
  window.SFQ_BANK.initialize(auth, { collection: s => ref(s) });
  const snapshot = (data, fromCache = false) => onOwn({ exists: true, metadata: { fromCache, hasPendingWrites: false }, data: () => data });
  const api = { bank: window.SFQ_BANK, indexedDB, reads, bundles, listeners,
    login(uid = 'synthetic-user', access = 'approved', fromCache = false) {
      auth.currentUser = { uid }; onAuth(auth.currentUser); snapshot({ access }, fromCache);
    }, logout() { auth.currentUser = null; onAuth(null); },
    snapshot, ownError() { ownError(new Error('denied')); }, deny() { denied = true; }, offline() { offline = true; },
    failChunk() { failChunk = true; }, onHash(fn) { hashHook = fn; },
    hold(slug) { let release; blocked = { slug, promise: new Promise(r => { release = r; }) }; return release; },
  };
  api.login(); return api;
}
function record(factory, change) {
  return new Promise((resolve, reject) => {
    const open = factory.open('sfq-question-bank-v1', 1);
    open.onsuccess = () => {
      const db = open.result, tx = db.transaction('cache', change ? 'readwrite' : 'readonly'), store = tx.objectStore('cache');
      const get = store.get('bank'); let bank;
      get.onsuccess = () => { bank = get.result; if (change) store.put(change(bank), 'bank'); };
      tx.oncomplete = () => { db.close(); resolve(bank); };
      tx.onabort = tx.onerror = () => { db.close(); reject(tx.error); };
    }; open.onerror = () => reject(open.error);
  });
}
const scenarios = [];
function test(name, run) { scenarios.push({ name, run }); }
test('初回は全分割を取得し、1資格分だけ保存する', async () => {
  const t = setup(); assert.equal((await t.bank.load('developer')).length, 120);
  assert.equal(t.reads.length, original.chunks.length + 1); assert.equal((await record(t.indexedDB)).slug, 'developer');
});
test('ページを再生成しても権限とmanifestだけ確認し、問題本文を再取得しない', async () => {
  const t = setup(); await t.bank.load('developer'); const next = setup(t.indexedDB);
  assert.equal((await next.bank.load('developer')).length, 120); assert.deepEqual(next.reads, ['questionBanks/developer']);
  await next.bank.load('developer'); assert.equal(next.reads.length, 2);
});
test('初期のローカル承認snapshotでは保存済み問題を表示しない', async () => {
  const t = setup(); await t.bank.load('developer'); const next = setup(t.indexedDB); next.login('synthetic-user', 'approved', true);
  await assert.rejects(next.bank.load('developer'), { code: 'bank-auth-pending' }); assert.equal(next.reads.length, 0);
  next.snapshot({ access: 'approved' }); await next.bank.load('developer'); assert.equal(next.reads.length, 1);
});
test('別資格で置換し、元の資格に戻ると再取得する', async () => {
  const t = setup(); await t.bank.load('developer'); await t.bank.load('sf-admin');
  assert.equal((await record(t.indexedDB)).slug, 'sf-admin'); const count = t.reads.length;
  await t.bank.load('developer'); assert.equal(t.reads.length - count, original.chunks.length + 1);
  assert.equal((await record(t.indexedDB)).slug, 'developer');
});
test('別資格の分割取得に失敗しても前のキャッシュを保持する', async () => {
  const t = setup(); await t.bank.load('developer'); t.failChunk(); await assert.rejects(t.bank.load('sf-admin'));
  assert.equal((await record(t.indexedDB)).slug, 'developer'); const count = t.reads.length;
  await t.bank.load('developer'); assert.equal(t.reads.length - count, 1);
});
test('最新版が変われば取得し直す', async () => {
  const t = setup(); await t.bank.load('developer'); t.bundles.developer = updated; const count = t.reads.length;
  assert.equal((await t.bank.load('developer'))[0].question, rows('更新')[0].question);
  assert.equal(t.reads.length - count, updated.chunks.length + 1);
});
test('版番号が同じでもハッシュ変更を検出する', async () => {
  const t = setup(); await t.bank.load('developer'); t.bundles.developer = { ...updated, manifest: { ...updated.manifest, activeVersion: original.manifest.activeVersion } };
  assert.equal((await t.bank.load('developer'))[0].question, rows('更新')[0].question);
});
test('保存データの改変と不正な形式は再取得で回復する', async () => {
  const t = setup(); await t.bank.load('developer');
  await record(t.indexedDB, bank => { bank.rows[0].explanation = '改変'; return bank; });
  let count = t.reads.length; await t.bank.load('developer'); assert.equal(t.reads.length - count, original.chunks.length + 1);
  await record(t.indexedDB, bank => { bank.rows = [null]; return bank; });
  count = t.reads.length; await t.bank.load('developer'); assert.equal(t.reads.length - count, original.chunks.length + 1);
});
test('権限拒否ならキャッシュを返さず削除する', async () => {
  const t = setup(); await t.bank.load('developer'); t.deny(); let authorized = 0;
  await assert.rejects(t.bank.load('developer', () => authorized++), { code: 'permission-denied' }); assert.equal(authorized, 0);
  await until(async () => !(await record(t.indexedDB)));
});
test('通信不能でもキャッシュだけで学習を許可しない', async () => {
  const t = setup(); await t.bank.load('developer'); t.offline();
  await assert.rejects(t.bank.load('developer'), { code: 'unavailable' }); assert.equal((await record(t.indexedDB)).slug, 'developer');
  t.listeners.offline(); await assert.rejects(t.bank.load('developer'), { code: 'bank-auth-pending' });
});
test('ログアウト・別アカウント・承認取り消しで保存を削除する', async () => {
  for (const action of [t => t.logout(), t => t.login('other-user'), t => t.snapshot({ access: 'blocked' }), t => t.ownError()]) {
    const t = setup(); await t.bank.load('developer'); action(t); await until(async () => !(await record(t.indexedDB)));
  }
});
test('廃止した個別許可の値が変わってもキャッシュと進行中の取得を維持する', async () => {
  const t = setup(); await t.bank.load('developer');
  const generation = t.bank.generation(), saved = await record(t.indexedDB), initialReads = t.reads.length;
  for (const legacy of [true, false, undefined, 'true']) {
    t.snapshot({ access: 'approved', specialistAccess: legacy });
    assert.equal(t.bank.generation(), generation);
    assert.deepEqual(await record(t.indexedDB), saved);
    await t.bank.load('developer');
  }
  assert.equal(t.reads.length, initialReads + 4, 'manifestのオンライン承認は毎回確認し本文は再取得しない');
});

test('異なるアカウントで再表示した場合は本文を再取得する', async () => {
  const t = setup(); await t.bank.load('developer'); const next = setup(t.indexedDB); next.login('other-user');
  await next.bank.load('developer'); assert.equal(next.reads.length, original.chunks.length + 1);
  assert.ok((await record(t.indexedDB)).key.startsWith('other-user:'));
});
test('同時の同資格要求は1回の取得にまとめる', async () => {
  const t = setup(); const [a, b] = await Promise.all([t.bank.load('developer'), t.bank.load('developer')]);
  assert.equal(a, b); assert.equal(t.reads.length, original.chunks.length + 1);
});
test('遅い旧資格の完了が後の資格を上書きしない', async () => {
  const t = setup(), release = t.hold('developer'), slow = t.bank.load('developer');
  await until(() => t.reads.length >= 2); await t.bank.load('sf-admin'); release(); await slow;
  assert.equal((await record(t.indexedDB)).slug, 'sf-admin');
});
test('別タブの取得が新しければ古いタブは上書きしない', async () => {
  const a = setup(), b = setup(a.indexedDB), release = a.hold('developer'), slow = a.bank.load('developer');
  await until(() => a.reads.length >= 2); await b.bank.load('sf-admin'); release(); await slow;
  assert.equal((await record(a.indexedDB)).slug, 'sf-admin');
});
test('別タブのログアウト後に遅い取得がキャッシュを復活させない', async () => {
  const a = setup(), b = setup(a.indexedDB), release = a.hold('developer'), slow = a.bank.load('developer');
  await until(() => a.reads.length >= 2); b.logout();
  await until(async () => !(await record(a.indexedDB))); release(); await slow;
  assert.equal(await record(a.indexedDB), undefined);
});
test('キャッシュの照合中にログアウトした場合も返さない', async () => {
  const t = setup(); await t.bank.load('developer'); t.onHash(() => t.logout());
  await assert.rejects(t.bank.load('developer')); await until(async () => !(await record(t.indexedDB)));
});
test('保存不可でも通常の取得と1資格のメモリ再利用を続ける', async () => {
  for (const idb of [null, { open() { throw new Error('SecurityError'); } }]) {
    const t = setup(idb); await t.bank.load('developer'); let count = t.reads.length;
    await t.bank.load('developer'); assert.equal(t.reads.length - count, 1);
    await t.bank.load('sf-admin'); count = t.reads.length; await t.bank.load('developer');
    assert.equal(t.reads.length - count, original.chunks.length + 1);
  }
});
test('容量不足で保存に失敗しても取得は成功し、前の保存を失わない', async () => {
  const t = setup(); await t.bank.load('developer');
  const put = IDBObjectStore.prototype.put;
  try {
    IDBObjectStore.prototype.put = function (value, key) {
      if (key === 'bank') throw new DOMException('Synthetic quota exceeded', 'QuotaExceededError');
      return put.call(this, value, key);
    };
    assert.equal((await t.bank.load('sf-admin')).length, 120);
    assert.equal((await record(t.indexedDB)).slug, 'developer');
  } finally { IDBObjectStore.prototype.put = put; }
});
test('停止した保存は1.5秒で諦め、遅延したDB接続も書き込みを開始しない', async () => {
  const requests = [], t = setup({ open() { const request = {}; requests.push(request); return request; } });
  assert.equal((await t.bank.load('developer')).length, 120);
  assert.equal(t.reads.length, original.chunks.length + 1);
  let closed = 0;
  requests[0].result = { close() { closed++; }, transaction() { throw new Error('Must not transact after timeout'); } };
  requests[0].onsuccess(); assert.equal(closed, 1);
});
test('再開先は本人の直近キャッシュの資格名と件数だけ返し、問題を再取得しない', async () => {
  const first=setup();assert.equal(await first.bank.cachedInfo(),null);assert.equal(first.reads.length,0);
  await first.bank.load('developer');const next=setup(first.indexedDB);
  assert.equal(JSON.stringify(await next.bank.cachedInfo()),JSON.stringify({slug:'developer',count:120}));assert.equal(next.reads.length,0);
});
test('ログアウト・別アカウント・権限解除後は前アカウントの再開先を返さない',async()=>{
  const t=setup();await t.bank.load('developer');t.logout();assert.equal(await t.bank.cachedInfo(),null);
  t.login('other');assert.equal(await t.bank.cachedInfo(),null);assert.equal((await record(t.indexedDB)),undefined);
  await t.bank.load('developer');t.snapshot({access:'blocked'});assert.equal(await t.bank.cachedInfo(),null);
});
test('破損した問題キャッシュを前回の学習として表示しない',async()=>{
  const first=setup();await first.bank.load('developer');await record(first.indexedDB,b=>({...b,rows:b.rows.map((q,i)=>i? q:{...q,question:'破損'})}));
  const next=setup(first.indexedDB);assert.equal(await next.bank.cachedInfo(),null);assert.equal(next.reads.length,0);
});
test('保存不可でも現在の本人用メモリの再開情報を利用する',async()=>{
  const t=setup(null);await t.bank.load('developer');const before=t.reads.length;
  assert.equal(JSON.stringify(await t.bank.cachedInfo()),JSON.stringify({slug:'developer',count:120}));assert.equal(t.reads.length,before);
});
test('再開先のハッシュ照合中にログアウトした場合は結果を破棄する',async()=>{
  const t=setup();await t.bank.load('developer');t.onHash(()=>t.logout());assert.equal(await t.bank.cachedInfo(),null);
});
async function main() {
  let passed = 0;
  for (const scenario of scenarios) { await scenario.run(); console.log('PASS ' + scenario.name); passed++; }
  console.log(`Question bank cache: ${passed}/${scenarios.length} passed (synthetic auth/network, IndexedDB implementation)`);
}
module.exports = main;
if (require.main === module) main().catch(error => { console.error(error); process.exitCode = 1; });
