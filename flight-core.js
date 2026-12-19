/* Shared, side-effect-free rules for explicitly saved flight study sessions. */
(function (root, factory) {
  var core = factory();
  if (typeof module === 'object' && module.exports) module.exports = core;
  else root.SFQ_FLIGHT_CORE = core;
})(typeof window === 'undefined' ? globalThis : window, function () {
  'use strict';
  var HOURS = 72, PREFIX = 'sfq-flight-session:';
  function copy(value) { return JSON.parse(JSON.stringify(value == null ? {} : value)); }
  function same(a, b) { return JSON.stringify(a) === JSON.stringify(b); }
  function number(n) { return typeof n === 'number' && isFinite(n) ? n : 0; }
  function validLease(p, uid, now) {
    return !!p && p.schema === 2 && !!uid && p.uid === uid && p.adminUid === uid && p.slug === 'sales-cloud' &&
      p.createdAt <= now && now < p.expiresAt && p.expiresAt - p.createdAt <= HOURS * 3600000 &&
      Array.isArray(p.rows) && p.rows.length === p.count && p.count > 0 &&
      new Set(p.rows.map(function (q) { return q.id; })).size === p.count &&
      p.rows.every(function (q) { return q.question && Array.isArray(q.choices) && Array.isArray(q.answers); }) &&
      (p.scope === 'all' || (p.scope == null && p.rows.every(function (q) { return q.tags && q.tags.indexOf('JPN79') >= 0; })));
  }
  // Add only work done since this session's starting snapshot. Other devices'
  // answers and learning time are retained instead of replacing the server store.
  function addTree(remote, base, local) {
    var out = copy(remote), b = base || {}, l = local || {};
    Object.keys(l).forEach(function (key) {
      if (typeof l[key] === 'number') out[key] = number(out[key]) + Math.max(0, number(l[key]) - number(b[key]));
      else if (l[key] && typeof l[key] === 'object' && !Array.isArray(l[key])) out[key] = addTree(out[key], b[key], l[key]);
    });
    return out;
  }
  function changes(remote, base, local) {
    var out = copy(remote), b = base || {}, l = local || {};
    Object.keys(l).forEach(function (key) {
      if (same(l[key], b[key])) return;
      if (l[key] && typeof l[key] === 'object' && !Array.isArray(l[key])) out[key] = changes(out[key], b[key], l[key]);
      else out[key] = copy(l[key]);
    });
    Object.keys(b).forEach(function (key) { if (!(key in l)) delete out[key]; });
    return out;
  }
  function merge(remote, base, local) {
    remote = remote || {}; base = base || {}; local = local || {};
    var out = changes(remote, base, local);
    out.hist = copy(remote.hist);
    Object.keys(local.hist || {}).forEach(function (id) {
      var l = local.hist[id], b = (base.hist || {})[id] || {}, r = out.hist[id] || {};
      out.hist[id] = changes(r, b, l);
      ['c', 'w'].forEach(function (key) { out.hist[id][key] = number(r[key]) + Math.max(0, number(l[key]) - number(b[key])); });
    });
    out.daily = addTree(remote.daily, base.daily, local.daily);
    out.time = addTree(remote.time, base.time, local.time);
    out.xp = number(remote.xp) + Math.max(0, number(local.xp) - number(base.xp));
    out.bm = (remote.bm || []).filter(function (id) { return (base.bm || []).indexOf(id) < 0 || (local.bm || []).indexOf(id) >= 0; });
    (local.bm || []).forEach(function (id) { if ((base.bm || []).indexOf(id) < 0 && out.bm.indexOf(id) < 0) out.bm.push(id); });
    var existing = new Set((remote.exams || []).map(JSON.stringify));
    var initial = new Set((base.exams || []).map(JSON.stringify));
    out.exams = copy(remote.exams || []);
    (local.exams || []).forEach(function (exam) { var key = JSON.stringify(exam); if (!initial.has(key) && !existing.has(key)) { out.exams.push(copy(exam)); existing.add(key); } });
    out.exams.sort(function (a, b) { return number(a.ts) - number(b.ts); }); out.exams = out.exams.slice(-50);
    return out;
  }
  return { hours: HOURS, prefix: PREFIX, copy: copy, same: same, validLease: validLease, merge: merge };
});
