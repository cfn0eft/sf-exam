'use strict';
const fs = require('fs'),
  path = require('path'),
  cp = require('child_process'),
  assert = require('assert/strict');
const acorn = require(
  process.env.SFQ_UI_TEST_MODULES ? path.join(process.env.SFQ_UI_TEST_MODULES, 'acorn') : 'acorn',
);
const root = path.resolve(__dirname, '..'),
  ref = '27fab74e696eead86a7264948fe7852d66eeb607';
const changed = {
  'quiz-engine.js': new Set([
    'recH',
    'loadCertData',
    'gj',
    'renderStatsSummary',
    'renderMypage',
    'readinessTrendHTML',
  ]),
  'cloud-sync.js': new Set([
    'doLogout',
    'saveCertStore',
    'onLogin',
    'startUserMessaging',
    'accountLocalKeys',
    'publishProgress',
    'ingestAdminDocs',
  ]),
};
function functions(source) {
  const found = new Map();
  function walk(node) {
    if (!node || typeof node !== 'object') return;
    if (node.type === 'FunctionDeclaration') {
      if (!found.has(node.id.name)) found.set(node.id.name, []);
      found.get(node.id.name).push(node);
    }
    for (const value of Object.values(node))
      if (Array.isArray(value)) value.forEach(walk);
      else if (value && typeof value === 'object') walk(value);
  }
  walk(acorn.parse(source, { ecmaVersion: 'latest' }));
  return found;
}
function normalize(node) {
  if (!node || typeof node !== 'object') return node;
  if (Array.isArray(node)) return node.map(normalize).filter((v) => v !== undefined);
  if (
    node.type === 'IfStatement' &&
    node.test.type === 'Identifier' &&
    node.test.name === 'progressSync'
  )
    return undefined; // Dispose the account-bound controller on auth loss.
  if (node.type === 'Property' && node.key.name === 'questionIds') return undefined; // New exam provenance only.
  const result = {};
  for (const [key, value] of Object.entries(node))
    if (!['start', 'end', 'raw'].includes(key)) result[key] = normalize(value);
  if (
    result.type === 'CallExpression' &&
    result.callee.name === 'recH' &&
    result.arguments.length === 4 &&
    result.arguments[3]?.type === 'ObjectExpression' &&
    result.arguments[3].properties.some((p) => p.key.name === 'hintUsed')
  )
    result.arguments = result.arguments.slice(0, 3);
  return result;
}
let checked = 0;
for (const file of Object.keys(changed)) {
  const before = functions(
      cp.execFileSync('git', ['show', ref + ':' + file], { cwd: root, encoding: 'utf8' }),
    ),
    after = functions(fs.readFileSync(path.join(root, file), 'utf8'));
  for (const [name, nodes] of before) {
    if (changed[file].has(name)) continue;
    assert(after.has(name), file + ': missing ' + name);
    assert.deepEqual(
      after.get(name).map(normalize),
      nodes.map(normalize),
      file + ': unapproved logic change in ' + name,
    );
    checked += nodes.length;
  }
}
console.log(
  'Behavior boundary: ' +
    checked +
    ' unchanged functions; answer comparison, exam selection, grading and existing confirmations preserved. Intentional persistence/loading/metrics changes have dedicated tests.',
);
