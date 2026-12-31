/* Durable account-scoped changes. Transport is injected; this module never authenticates. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.SFQ_SYNC = api;
})(typeof window === 'undefined' ? globalThis : window, function () {
  'use strict';
  var PREFIX = 'sfq-progress-outbox-v1:';
  function copy(v) {
    return v === undefined ? undefined : JSON.parse(JSON.stringify(v));
  }
  function same(a, b) {
    return JSON.stringify(a) === JSON.stringify(b);
  }
  function object(v) {
    return !!v && typeof v === 'object' && !Array.isArray(v);
  }
  function safe(path) {
    return (
      Array.isArray(path) &&
      path.length > 0 &&
      path.every(function (k) {
        return typeof k === 'string' && !['__proto__', 'prototype', 'constructor'].includes(k);
      })
    );
  }
  function numeric(path) {
    return (
      path[0] === 'xp' ||
      path[0] === 'daily' ||
      path[0] === 'time' ||
      (path[0] === 'hist' && path.length === 3 && ['c', 'w'].includes(path[2]))
    );
  }
  function diff(base, local) {
    var patch = [];
    function walk(b, l, path) {
      if (same(b, l)) return;
      if (l === undefined) {
        patch.push({ kind: 'remove', path: path });
        return;
      }
      if (path[0] === 'first' && path.length === 2 && object(l)) {
        patch.push({ kind: 'first', path: path, value: copy(l) });
        return;
      }
      if (numeric(path) && typeof l === 'number' && Number.isFinite(l)) {
        var delta = l - (typeof b === 'number' ? b : 0);
        if (delta || b === undefined) patch.push({ kind: 'add', path: path, value: delta });
        return;
      }
      if (object(l) && (b === undefined || object(b))) {
        Object.keys(Object.assign({}, b, l)).forEach(function (k) {
          if (safe(path.concat(k))) walk(b && b[k], l[k], path.concat(k));
        });
        return;
      }
      if (Array.isArray(l) && ['bm', 'exams'].includes(path[0]) && path.length === 1) {
        var before = Array.isArray(b) ? b : [],
          keys = new Set(before.map(JSON.stringify)),
          after = new Set(l.map(JSON.stringify));
        patch.push({
          kind: 'array',
          path: path,
          add: l.filter(function (v) {
            return !keys.has(JSON.stringify(v));
          }),
          remove: before.filter(function (v) {
            return !after.has(JSON.stringify(v));
          }),
        });
        return;
      }
      patch.push({ kind: 'set', path: path, value: copy(l) });
    }
    Object.keys(Object.assign({}, base, local)).forEach(function (k) {
      if (safe([k])) walk(base && base[k], local && local[k], [k]);
    });
    return patch;
  }
  function apply(store, patch) {
    var out = copy(store || {});
    patch.forEach(function (p) {
      if (!safe(p.path)) throw new Error('Invalid progress path');
      var target = out;
      p.path.slice(0, -1).forEach(function (k) {
        if (!object(target[k])) target[k] = {};
        target = target[k];
      });
      var key = p.path[p.path.length - 1];
      if (p.kind === 'remove') delete target[key];
      else if (p.kind === 'add') {
        if (!Number.isFinite(p.value)) throw new Error('Invalid progress increment');
        target[key] = Math.max(0, (Number(target[key]) || 0) + p.value);
      } else if (p.kind === 'set') target[key] = copy(p.value);
      else if (p.kind === 'first') {
        if (!target[key] || p.value.ts < target[key].ts) target[key] = copy(p.value);
      } else if (p.kind === 'array') {
        var remove = new Set((p.remove || []).map(JSON.stringify)),
          values = (Array.isArray(target[key]) ? target[key] : []).filter(function (v) {
            return !remove.has(JSON.stringify(v));
          }),
          seen = new Set(values.map(JSON.stringify));
        (p.add || []).forEach(function (v) {
          var id = JSON.stringify(v);
          if (!seen.has(id)) {
            seen.add(id);
            values.push(copy(v));
          }
        });
        target[key] = values;
      } else throw new Error('Invalid progress operation');
    });
    return out;
  }
  function batch(remote, receipts, operations) {
    var store = copy(remote || {}),
      acks = copy(receipts || {});
    operations
      .slice()
      .sort(function (a, b) {
        return a.client.localeCompare(b.client) || a.seq - b.seq;
      })
      .forEach(function (op) {
        if (!/^c_[\w-]+$/.test(op.client) || !Number.isSafeInteger(op.seq) || op.seq < 1)
          throw new Error('Invalid progress receipt');
        var ack = acks[op.client] || 0;
        if (op.seq <= ack) return;
        if (op.seq !== ack + 1) throw new Error('Progress sequence is incomplete');
        store = apply(store, op.patch);
        acks[op.client] = op.seq;
      });
    return { store: store, receipts: acks };
  }
  function create(options) {
    var storage = options.storage,
      uid = options.uid,
      cert = options.cert,
      client = options.client,
      seq = 0,
      current = copy(options.initial || {}),
      acks = copy(options.receipts || {}),
      inflight = null,
      disposed = false,
      memory = new Map();
    var prefix = PREFIX + encodeURIComponent(uid) + ':' + encodeURIComponent(cert) + ':';
    function pending() {
      var rows = new Map(memory);
      for (var i = 0; i < storage.length; i++) {
        var key = storage.key(i);
        if (!key || !key.startsWith(prefix)) continue;
        var raw = storage.getItem(key),
          op;
        try {
          op = JSON.parse(raw);
        } catch (e) {
          throw new Error(
            '未送信データを読めません。バックアップを保存してサポートへ連絡してください。',
          );
        }
        if (
          !op ||
          op.schema !== 1 ||
          op.uid !== uid ||
          op.cert !== cert ||
          !Array.isArray(op.patch)
        )
          throw new Error('未送信データの形式を確認できません。');
        rows.set(key, op);
      }
      return Array.from(rows, function (pair) {
        return Object.assign({ key: pair[0] }, pair[1]);
      }).sort(function (a, b) {
        return a.client.localeCompare(b.client) || a.seq - b.seq;
      });
    }
    function view(remote, receipts) {
      return batch(remote, receipts, pending()).store;
    }
    function status(value) {
      if (!disposed && options.onStatus) options.onStatus(value);
    }
    function record(snapshot) {
      if (disposed) return false;
      var patch = diff(current, snapshot);
      if (!patch.length) return true;
      var op = { schema: 1, uid: uid, cert: cert, client: client, seq: ++seq, patch: patch },
        key = prefix + client + ':' + seq;
      memory.set(key, op);
      current = copy(snapshot);
      try {
        storage.setItem(key, JSON.stringify(op));
        status('端末保存済み・同期待ち');
        return true;
      } catch (e) {
        status('端末保存に失敗・画面を閉じず同期してください');
        return false;
      }
    }
    async function flush() {
      if (inflight) return inflight;
      inflight = (async function () {
        while (!disposed) {
          var operations = pending();
          if (!operations.length) {
            status('同期完了');
            return copy(current);
          }
          status(
            apiDurable() ? '端末保存済み・同期中' : '端末保存に失敗・画面を閉じず同期してください',
          );
          var sent = operations.slice(0, 100),
            result = await options.send(sent);
          if (!disposed && options.getCurrent) record(options.getCurrent());
          acks = copy(result.receipts || {});
          sent.forEach(function (op) {
            if ((acks[op.client] || 0) >= op.seq) {
              storage.removeItem(op.key);
              memory.delete(op.key);
            }
          });
          current = view(result.store, acks);
          if (!disposed && options.onStore) options.onStore(copy(current));
        }
      })()
        .catch(function (error) {
          status(
            apiDurable()
              ? '端末保存済み・同期を再試行します'
              : '端末保存と同期に失敗・画面を閉じないでください',
          );
          throw error;
        })
        .finally(function () {
          inflight = null;
        });
      return inflight;
    }
    function apiDurable() {
      try {
        return pending().every(function (op) {
          return storage.getItem(op.key) !== null;
        });
      } catch (e) {
        return false;
      }
    }
    current = view(current, acks);
    return {
      record: record,
      flush: flush,
      pending: pending,
      snapshot: function () {
        return copy(current);
      },
      observe: function (remote, receipts) {
        if (!disposed && options.getCurrent) record(options.getCurrent());
        acks = copy(receipts || {});
        current = view(remote, acks);
        return copy(current);
      },
      durable: apiDurable,
      dispose: function () {
        disposed = true;
      },
      prefix: prefix,
    };
  }
  return { create: create, diff: diff, apply: apply, batch: batch, prefix: PREFIX };
});
