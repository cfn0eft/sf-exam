/* Learning activity is not a prediction of examination success. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.SFQ_METRICS = api;
})(typeof window === 'undefined' ? globalThis : window, function () {
  'use strict';
  function summarize(store, questions, domains, examN, pass) {
    var attempts = 0,
      correct = 0,
      answered = 0;
    (questions || []).forEach(function (q) {
      var h = (store.hist || {})[q.id] || {},
        c = Number(h.c) || 0,
        w = Number(h.w) || 0;
      correct += c;
      attempts += c + w;
      if (c + w > 0) answered++;
    });
    var recent = (store.exams || [])
      .filter(function (e) {
        return (
          e &&
          e.custom === false &&
          e.n === examN &&
          Number.isFinite(e.pct) &&
          Array.isArray(e.questionIds) &&
          new Set(e.questionIds).size === examN
        );
      })
      .slice()
      .sort(function (a, b) {
        return b.ts - a.ts;
      })
      .slice(0, 2);
    var target = Math.max(80, pass),
      covered = answered === (questions || []).length && answered > 0;
    var domainsReady =
      (domains || []).length > 0 &&
      (domains || []).every(function (d) {
        var rows = (questions || []).filter(function (q) {
          return q.domain === d.code;
        });
        return (
          rows.length > 0 &&
          rows.every(function (q) {
            var h = (store.hist || {})[q.id] || {};
            return (h.c || 0) + (h.w || 0) > 0;
          })
        );
      });
    var different =
      recent.length === 2 &&
      recent[0].questionIds.filter(function (id) {
        return !recent[1].questionIds.includes(id);
      }).length >= Math.ceil(examN * 0.2);
    var examsReady =
      different &&
      recent.every(function (e) {
        return (
          e.pct >= target &&
          (domains || []).every(function (d) {
            var s = (e.byd || {})[d.code];
            return s && s.t > 0 && s.c / s.t >= 0.7;
          })
        );
      });
    var first = (questions || [])
      .map(function (q) {
        return (store.first || {})[q.id];
      })
      .filter(function (h) {
        return h && typeof h.ok === 'boolean' && !h.hint;
      });
    return {
      rate: attempts ? Math.round((correct / attempts) * 100) : null,
      attempts: attempts,
      answered: answered,
      total: (questions || []).length,
      coverage: (questions || []).length ? Math.round((answered / questions.length) * 100) : 0,
      target: target,
      recent: recent,
      ready: covered && domainsReady && examsReady,
      firstCount: first.length,
      firstRate: first.length
        ? Math.round(
            (first.filter(function (h) {
              return h.ok && !h.hint;
            }).length /
              first.length) *
              100,
          )
        : null,
    };
  }
  function render(s) {
    return (
      '<div class="card learning-summary"><div class="sec-label">学習の記録</div>' +
      '<div class="learning-rate"><strong>' +
      (s.rate === null ? '—' : s.rate + '%') +
      '</strong><span>' +
      (s.rate === null ? '未測定' : '累計正答率') +
      '</span></div>' +
      '<p>同じ問題の繰り返しを含む ' +
      s.attempts +
      ' 回の回答です。合格可能性を示す数値ではありません。</p>' +
      '<div class="learning-coverage">解答済み ' +
      s.answered +
      ' / ' +
      s.total +
      ' 問（' +
      s.coverage +
      '%）</div>' +
      '<p>初回・ヒントなし正答率（記録開始後）: ' +
      (s.firstRate === null ? '未測定' : s.firstRate + '%・' + s.firstCount + '問') +
      '。過去の履歴から初回結果は推定していません。</p>' +
      '<div class="learning-exam"><strong>' +
      (s.ready ? '受験準備の目安を満たしました' : '受験準備の目安を確認') +
      '</strong>' +
      '<p>全問題に着手し、問題の組合せが20%以上異なる本番形式の模試を直近2回、各' +
      s.target +
      '%以上・全分野70%以上にすることが目安です。合格を保証するものではありません。</p>' +
      '<p>受験準備の目安に使える模試: ' +
      s.recent.length +
      ' / 2回' +
      (s.recent.length
        ? '・直近 ' +
          s.recent
            .map(function (e) {
              return e.pct + '%';
            })
            .join(' / ')
        : '') +
      '。この更新以降に完了した本番形式の模試を使います。</p></div></div>'
    );
  }
  return { summarize: summarize, render: render };
});
