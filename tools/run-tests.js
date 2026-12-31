'use strict';
const cp = require('node:child_process'),
  path = require('node:path');
for (const file of [
  'test-progress-sync',
  'test-progress-metrics',
  'test-cert-loader',
  'test-engine',
  'test-cloud-sync',
  'test-progression',
  'test-sales-blueprint',
  'test-question-bank',
  'test-flight',
  'test-gateway-resume',
]) {
  const result = cp.spawnSync(process.execPath, [path.join(__dirname, file + '.js')], {
    stdio: 'inherit',
    env: process.env,
  });
  if (result.error) console.error(result.error);
  if (result.status !== 0) {
    process.exitCode = result.status || 1;
    break;
  }
}
