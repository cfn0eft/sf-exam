'use strict';
const assert = require('node:assert/strict'),
  L = require('../cert-loader');
(async () => {
  const started = [],
    releases = [];
  const result = L.load(
    (url) => {
      started.push(url);
      return new Promise((r) => releases.push(r));
    },
    '/data/',
    ['a.json', 'b.json', 'c.json'],
  );
  assert.equal(started.length, 3, 'Requests start together before any result');
  releases[0]({ ok: true, json: async () => [1] });
  releases[1]({ ok: false, status: 404 });
  releases[2]({ ok: false, status: 503 });
  const rows = await result;
  assert.deepEqual(rows[0].data, [1]);
  assert.equal(rows[1].missing, true);
  assert.equal(rows[1].error, null);
  assert.equal(rows[2].error, 'HTTP 503');
  const stalled = await L.load(() => new Promise(() => {}), '', ['stalled.json'], 10);
  assert(stalled[0].error.includes('タイムアウト'));
  console.log(
    'Materials: concurrent requests, unavailable materials and retriable failures passed',
  );
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
