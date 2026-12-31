'use strict';
const { test, expect } = require('@playwright/test'),
  fs = require('node:fs');
const { initializeTestEnvironment } = require('@firebase/rules-unit-testing');
const { doc, setDoc, getDoc } = require('firebase/firestore');
const { compile } = require('../../tools/build-question-bank');
const rows = Array.from({ length: 3 }, (_, i) => ({
  id: i + 1,
  question: '保存試験用の架空設問 ' + (i + 1),
  choices: ['正しい選択', '別の選択'],
  answers: ['正しい選択'],
  explanation: 'これは同期試験専用の架空データです。',
  domain: 'strat',
}));
let env;
let pageErrors = [];
test.beforeEach(() => {
  pageErrors = [];
});
test.afterEach(() => {
  expect(pageErrors).toEqual([]);
});
test.beforeAll(async () => {
  env = await initializeTestEnvironment({
    projectId: 'demo-sfq-bank',
    firestore: { host: '127.0.0.1', port: 8189, rules: fs.readFileSync('firestore.rules', 'utf8') },
  });
});
test.afterAll(async () => {
  let timer;
  try { await Promise.race([env.cleanup(),new Promise((_,reject)=>{timer=setTimeout(()=>reject(new Error('Emulator client cleanup timed out')),5000);})]); }
  finally { clearTimeout(timer); }
});
async function fixture() {
  const name = 'qa' + Date.now() + Math.random().toString(36).slice(2, 6),
    password = 'emulator-only-password';
  const response = await fetch(
    'http://127.0.0.1:9199/identitytoolkit.googleapis.com/v1/accounts:signUp?key=demo-key',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: name + '@sfquiz.local', password, returnSecureToken: true }),
    },
  );
  const account = await response.json();
  expect(response.ok, JSON.stringify(account)).toBeTruthy();
  const uid = account.localId,
    bundle = compile(rows);
  await env.withSecurityRulesDisabled(async (ctx) => {
    const db = ctx.firestore();
    await setDoc(doc(db, 'progress', uid), {
      access: 'approved',
      name,
      email: name + '@sfquiz.local',
      elective: 'sales-cloud',
      stores: {
        'sf-admin': { acquiredDate: '2026-01-01' },
        'app-builder': { acquiredDate: '2026-01-01' },
        developer: { acquiredDate: '2026-01-01' },
      },
    });
    await setDoc(doc(db, 'questionBanks', 'sales-cloud'), bundle.manifest);
    for (const chunk of bundle.chunks)
      await setDoc(
        doc(
          db,
          `questionBanks/sales-cloud/versions/${bundle.manifest.activeVersion}/chunks/${chunk.id}`,
        ),
        { json: chunk.json },
      );
  });
  return {
    name,
    password,
    uid,
    async read() {
      const snap = await getDoc(doc(env.authenticatedContext(uid).firestore(), 'progress', uid));
      return snap.data();
    },
  };
}
async function open(page, user) {
  page.on('pageerror', (error) => pageErrors.push(error.message));
  page.on('console', (message) => {
    if (message.text().includes('[progress-sync]')) console.log(message.text());
  });
  await page.route('**/*', (route) => {
    const u = new URL(route.request().url());
    if (u.protocol === 'data:' || ['127.0.0.1', 'localhost'].includes(u.hostname))
      return route.continue();
    return route.abort();
  });
  await page.goto('/');
  await page.locator('#sfqc-id').fill(user.name);
  await page.locator('#sfqc-pw').fill(user.password);
  await page.locator('#sfqc-login').click();
  await expect(page.locator('#sfqc-overlay')).toBeHidden();
  await page.goto('/certifications/sales-cloud/index.html');
  await expect(page.locator('#sfq-bank-status')).toHaveCount(0);
  await expect(page.locator('#pg-home')).toBeVisible();
  await page.getByRole('button', { name: 'ツアーを閉じる', exact: true }).click();
}
async function answer(page) {
  await page.getByRole('button', { name: '学習 解いて解説', exact: true }).click();
  await page.locator('#s-choices').getByText('正しい選択', { exact: true }).click();
  await page.getByRole('button', { name: '解答する', exact: true }).click();
  await expect(page.locator('#s-exp')).toContainText('正解！');
}
test('回答直後にログアウトしても再ログイン後に回答を保つ', async ({ page }) => {
  const user = await fixture();
  await open(page, user);
  await answer(page);
  await page.getByRole('button', { name: 'マイページ', exact: true }).click();
  await page.getByRole('button', { name: 'ログアウト', exact: true }).click();
  await expect(page.locator('#sfqc-guide-title')).toBeVisible();
  await page.goto('/');
  await expect(page.locator('#sfqc-login')).toBeVisible();
  await page.locator('#sfqc-id').fill(user.name);
  await page.locator('#sfqc-pw').fill(user.password);
  await page.locator('#sfqc-login').click();
  await expect(page.locator('#sfqc-overlay')).toBeHidden();
  await page.goto('/certifications/sales-cloud/index.html');
  await expect(page.locator('#sfq-bank-status')).toHaveCount(0);
  await page.getByRole('button', { name: 'マイページ', exact: true }).click();
  await expect(page.locator('.learning-summary')).toContainText('解答済み 1 / 3');
  await expect
    .poll(async () =>
      Object.values((await user.read()).stores['sales-cloud']?.hist || {}).reduce(
        (n, h) => n + (h.c || 0),
        0,
      ),
    )
    .toBe(1);
});
test('別端末の並行回答を合算し、一問正解を合格圏と表示しない', async ({ browser, page }) => {
  const user = await fixture(),
    context = await browser.newContext({ viewport: { width: 390, height: 844 } }),
    other = await context.newPage();
  try {
    await open(page, user);
    await open(other, user);
    await Promise.all([answer(page), answer(other)]);
    await expect
      .poll(async () =>
        Object.values((await user.read()).stores['sales-cloud']?.hist || {}).reduce(
          (n, h) => n + (h.c || 0),
          0,
        ),
      )
      .toBe(2);
    await page.getByRole('button', { name: 'マイページ', exact: true }).click();
    await expect(page.locator('.learning-summary')).toContainText('累計正答率');
    await expect(page.locator('.learning-summary')).not.toContainText('合格圏に到達');
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
    ).toBeTruthy();
    await page.screenshot({ path: test.info().outputPath('learning-summary.png'), fullPage: true });
    await page.getByRole('button', { name: '復習', exact: true }).click();
    await expect(page.locator('#pg-apple-review')).toBeVisible();
  } finally {
    await context.close();
  }
});
test('教材取得失敗でも問題を開始でき、教材だけ再取得できる', async ({ page, context }) => {
  const user = await fixture();
  await context.addCookies([
    { name: 'sfq_material_test', value: 'fail', url: 'http://127.0.0.1:4339' },
  ]);
  await open(page, user);
  await answer(page);
  await page.getByRole('button', { name: '教材', exact: true }).click();
  await expect(page.locator('#pg-apple-materials')).toContainText('一部の教材を取得できません');
  await context.clearCookies();
  await page.getByRole('button', { name: '教材を再読み込み', exact: true }).click();
  await expect(page.locator('#pg-apple-materials .materials-status')).toBeHidden();
});
