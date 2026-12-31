'use strict';
const assert = require('node:assert/strict'),
  M = require('../progress-metrics');
const questions = Array.from({ length: 500 }, (_, i) => ({
    id: i + 1,
    domain: i < 250 ? 'a' : 'b',
  })),
  domains = [{ code: 'a' }, { code: 'b' }];
let s = M.summarize({ hist: {} }, questions, domains, 60, 73);
assert.equal(s.rate, null);
assert(M.render(s).includes('未測定'));
assert(!M.render(s).includes('基礎固めが必要'));
s = M.summarize({ hist: { 1: { c: 1, w: 0 } } }, questions, domains, 60, 73);
assert.equal(s.rate, 100);
assert.equal(s.ready, false);
assert.equal(s.answered, 1);
assert(!M.render(s).includes('合格圏に到達'));
const hist = Object.fromEntries(questions.map((q) => [q.id, { c: 1, w: 0 }]));
const exam = (ts, ids) => ({
  ts,
  n: 60,
  pct: 85,
  custom: false,
  byd: { a: { c: 24, t: 30 }, b: { c: 24, t: 30 } },
  questionIds: ids,
});
const ids = Array.from({ length: 60 }, (_, i) => i + 1),
  other = Array.from({ length: 60 }, (_, i) => i + 61);
assert.equal(
  M.summarize({ hist, exams: [exam(1, ids), exam(2, other)] }, questions, domains, 60, 73).ready,
  true,
);
assert.equal(
  M.summarize({ hist, exams: [exam(1, ids), exam(2, ids)] }, questions, domains, 60, 73).ready,
  false,
);
const weak = exam(2, other);
weak.byd.b.c = 10;
assert.equal(
  M.summarize({ hist, exams: [exam(1, ids), weak] }, questions, domains, 60, 73).ready,
  false,
);
assert.equal(
  M.summarize(
    {
      hist,
      exams: [
        { n: 60, pct: 100 },
        { n: 60, pct: 100 },
      ],
    },
    questions,
    domains,
    60,
    73,
  ).ready,
  false,
);
assert.equal(
  M.summarize({ hist: { 1: { c: 99, w: 0 } }, first: {} }, questions, domains, 60, 73).firstRate,
  null,
);
assert.equal(
  M.summarize(
    { hist, exams: [{ ...exam(1, ids), custom: true }, exam(2, other)] },
    questions,
    domains,
    60,
    73,
  ).ready,
  false,
);
console.log(
  'Learning metrics: unmeasured, single answer, coverage, distinct timed exams, weak domains and legacy histories passed',
);
