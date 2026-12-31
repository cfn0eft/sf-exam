'use strict';
const cp = require('node:child_process');
const path = require('node:path');
// Keep emulator-only CLI state separate from the user's Firebase login/config.
const configHome = path.resolve(__dirname, '../.emulator-config');
const cli = require.resolve('firebase-tools/lib/bin/firebase.js');
const result = cp.spawnSync(
  process.execPath,
  [
    cli,
    'emulators:exec',
    '--only',
    'auth,firestore',
    '--project',
    'demo-sfq-bank',
    'node tools/run-browser-tests.js',
  ],
  { stdio: 'inherit', env: { ...process.env, XDG_CONFIG_HOME: configHome, CI: 'true', NO_UPDATE_NOTIFIER: '1' } },
);
if (result.error) console.error(result.error);
process.exitCode = result.status ?? 1;
