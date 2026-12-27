#!/usr/bin/env node
'use strict';
const assert = require('assert/strict');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const storage = new Map();
const listeners = {};
const nodes = new Map();
function node(id) {
  const classes = new Set();
  if (!nodes.has(id)) nodes.set(id, { textContent: '', innerHTML: '', inert: false,
    classList: { add(c) { classes.add(c); }, remove(c) { classes.delete(c); }, contains(c) { return classes.has(c); } }, setAttribute() {}, appendChild() {} });
  return nodes.get(id);
}
const ctx = {
  localStorage: { getItem: k => storage.get(k) || null },
  document: { readyState: 'loading', addEventListener() {}, getElementById: id => id === 'sfq-bank-status' ? nodes.get(id) || null : node(id),
    querySelectorAll: () => [node('app-main'), node('bottom-nav')], createElement: () => node('new'), body: node('body') },
  addEventListener: (name, fn) => { listeners[name] = fn; }, location: { hostname: 'localhost' },
};
ctx.window = ctx;
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'progression.js'), 'utf8'), ctx);
const P = ctx.SFQ_PROG;
const acquired = { 'sf-admin': '2026-01-01', 'app-builder': '2026-02-01', developer: '2026-03-01' };
const p = { acquired, locked: {}, elective: 'agentforce' };
assert.equal(P.stateOf('sf-admin'), 'open');
assert.equal(P.stateOf('app-builder'), 'locked');
assert.equal(P.stateOf('developer', { acquired: { 'app-builder': '2026-01-01' } }), 'open');
for (const legacy of [undefined, false, true, 'true']) {
  ctx.SFQ_SPECIALIST_ACCESS = legacy;
  assert.equal(P.canUseSpecialist(), true, '個別許可の値は専門資格を制限しない');
  for (const slug of P.POOL) {
    assert.equal(P.restrictedOf(slug), false);
    assert.equal(P.stateOf(slug, p), slug === 'agentforce' ? 'open' : 'locked');
    assert.equal(P.canChoose(slug, { acquired, elective: '' }), true);
    assert.equal(P.canChoose(slug, { acquired: {}, elective: '' }), false);
    assert.equal(P.stateOf(slug, { acquired: {}, elective: slug }), 'locked', 'コア取得前の直接URLを解除しない');
  }
}
storage.set('sfq_elective', 'agentforce');
storage.set('sfqdev_v1', JSON.stringify({ acquiredDate: '2026-01-01', specialistAccess: false }));
assert.equal(P.stateOf('agentforce'), 'open', 'コア取得後は個別許可なしで選択した資格を学習できる');
assert.equal(P.stateOf('sales-cloud', p), 'locked');
assert.equal(P.canChoose('sales-cloud', p), false, '同時に複数資格は選択できない');
assert.equal(P.canChoose('sales-cloud', { acquired, elective: '' }), true);
assert.equal(P.canChoose('sales-cloud', { acquired: {}, elective: '' }), false);
assert.equal(P.stateOf('agentforce', { ...p, locked: { agentforce: 1 } }), 'acquired');
assert.equal(P.canChoose('sales-cloud', { acquired: {...acquired, agentforce:'2026-04-01'}, elective:'agentforce' }), true, '専門資格取得後は次の1資格を選べる');
assert.equal(P.stateOf('future-cert', p), 'coming');
assert(!P.ruleHtml().includes('許可を受けた'));
assert(P.ruleHtml().includes('1つずつ'));
ctx.SFQ_PROGRESS = p;
ctx.CERT_CONFIG = { slug: 'agentforce' };
P.renderGate();
assert.equal(node('app-main').inert, false);
ctx.SFQ_SPECIALIST_ACCESS = false;
listeners['sfq-progress']();
assert.equal(node('app-main').inert, false, '旧許可の解除では再ロックしない');
ctx.SFQ_PROGRESS = { acquired, locked: {}, elective: 'sales-cloud' };
listeners['sfq-progress']();
assert.equal(node('app-main').inert, true, '選択していない資格の直接URLはロックを維持');
assert.equal(node('pgl-title').textContent, 'この資格はまだ解除されていません');
ctx.SFQ_IS_ADMIN = true;
for (const slug of P.ORDER.concat(P.POOL)) assert.equal(P.stateOf(slug, {}), 'open');
listeners['sfq-progress']();
assert.equal(node('app-main').inert, false);
ctx.SFQ_IS_ADMIN = false;
assert.equal(P.stateOf('agentforce'), 'locked');
// A stale local store must never flash a lock before cloud progress is ready.
ctx.location.hostname = 'cfn0eft.github.io';
ctx.CERT_CONFIG = { slug: 'developer' };
ctx.SFQ_PROGRESS = { acquired: {}, locked: {}, elective: '' };
delete ctx.SFQ_PROGRESS_READY;
P.renderGate();
assert.equal(P.isReady(), false);
assert.equal(node('sfq-prog-lock').classList.contains('show'), false);
assert.equal(node('app-main').inert, true);
ctx.SFQ_PROGRESS = { acquired: { 'app-builder': '2026-01-01' }, locked: {}, elective: '' };
ctx.SFQ_PROGRESS_READY = true;
node('sfq-bank-status');
listeners['sfq-progress']();
assert.equal(node('sfq-prog-lock').classList.contains('show'), false);
assert.equal(node('app-main').inert, true, '問題の取得中も画面を操作できない');
nodes.delete('sfq-bank-status');
P.renderGate();
assert.equal(node('app-main').inert, false);
ctx.SFQ_PROGRESS = { acquired: {}, locked: {}, elective: '' };
P.renderGate();
assert.equal(node('sfq-prog-lock').classList.contains('show'), true, '取得順による実際のロックは維持');
assert.equal(node('app-main').inert, true);
ctx.SFQ_PROGRESS_READY = false;
listeners['sfq-progress']();
assert.equal(node('sfq-prog-lock').classList.contains('show'), false, '再ログイン確認中は前アカウントのロックを隠す');
ctx.SFQ_IS_ADMIN = true;
ctx.SFQ_PROGRESS_READY = true;
listeners['sfq-progress']();
assert.equal(node('sfq-prog-lock').classList.contains('show'), false);
assert.equal(node('app-main').inert, false);
ctx.location.hostname = 'localhost';
ctx.SFQ_PROGRESS_READY = false;
assert.equal(P.isReady(), true);
ctx.SFQ_EMULATOR = true;
assert.equal(P.isReady(), false, 'エミュレータではクラウド同様に確認を待つ');
console.log('✅ 個別許可廃止・コア取得順・専門1資格ずつ・直接URL・認証待ち・管理者の回帰テスト成功');
