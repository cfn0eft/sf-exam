/* Authenticated delivery with one replaceable, online-authorized browser bank. */
(function () {
  'use strict';
  var db, auth, generation = 0, accessKey = '', ready = false, initialized = false;
  var pending = new Map(), memory, requestSequence = 0, ownUnsub, initResolve, initError;
  var lastUid = '', confirmedKey = '', storageBarrier = Promise.resolve();
  var initPromise = new Promise(function (resolve) { initResolve = resolve; });

  // One bank record for the entire origin. State fences late writes across tabs.
  // Storage denial, quota, blocked upgrades and stalled requests never block study.
  function storage(work) {
    if (!window.indexedDB) return Promise.resolve();
    return new Promise(function (resolve) {
      var connection, tx, done = false, result;
      var timer = setTimeout(function () { finish(); }, 1500);
      function finish(value) {
        if (done) return;
        done = true; clearTimeout(timer);
        if (tx && value === undefined) { try { tx.abort(); } catch (e) {} }
        if (connection) connection.close();
        resolve(value);
      }
      try {
        var open = window.indexedDB.open('sfq-question-bank-v1', 1);
        open.onupgradeneeded = function () { open.result.createObjectStore('cache'); };
        open.onerror = open.onblocked = function () { finish(); };
        open.onsuccess = function () {
          connection = open.result;
          if (done) { connection.close(); return; }
          connection.onversionchange = function () { connection.close(); };
          try {
            tx = connection.transaction('cache', 'readwrite');
            tx.oncomplete = function () { finish(result); };
            tx.onerror = tx.onabort = function () { finish(); };
            var store = tx.objectStore('cache'), request = store.get('state');
            request.onsuccess = function () {
              try {
                var state = request.result || { key: '', epoch: 0, ticket: 0 };
                work(store, state, function (value) { result = value; });
              } catch (e) { finish(); }
            };
          } catch (e) { finish(); }
        };
      } catch (e) { finish(); }
    });
  }
  function clearStored() {
    if (window.SFQ_FLIGHT) window.SFQ_FLIGHT.revoke().catch(function () {});
    memory = undefined; requestSequence++;
    storageBarrier = storage(function (store, state, result) {
      store.delete('bank');
      store.put({ key: '', epoch: state.epoch + 1, ticket: 0 }, 'state');
      result(true);
    });
  }
  function notify() { window.dispatchEvent(new Event('sfq-bank-access')); }
  function invalidate(key, allowed) {
    if (accessKey === key && ready === allowed) return;
    accessKey = key; ready = allowed; generation++; pending.clear(); memory = undefined; notify();
  }
  function initialize(a, d) {
    if (initialized) return;
    initialized = true; auth = a; db = d; initResolve();
    auth.onAuthStateChanged(function (user) {
      if (ownUnsub) ownUnsub();
      if (!user || (lastUid && lastUid !== user.uid)) clearStored();
      lastUid = user ? user.uid : ''; confirmedKey = '';
      invalidate('', false);
      if (!user) return;
      var uid = user.uid;
      ownUnsub = db.collection('progress').doc(uid).onSnapshot({ includeMetadataChanges: true }, function (snap) {
        if (!auth.currentUser || auth.currentUser.uid !== uid) return;
        if (snap.metadata.hasPendingWrites) return;
        if (snap.metadata.fromCache) { invalidate('', false); return; }
        var data = snap.exists ? snap.data() : {};
        var key = [uid, data.access || '', data.specialistAccess === true].join(':');
        if ((confirmedKey && confirmedKey !== key) || data.access === 'blocked' || data.access === 'pending') clearStored();
        confirmedKey = key;
        // Admins may have no own progress document. Server Rules authorize each load.
        invalidate(key, true);
      }, function () { clearStored(); invalidate('', false); });
    });
    window.addEventListener('offline', function () { invalidate('', false); });
  }
  async function digest(text) {
    var bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
    return Array.from(new Uint8Array(bytes), function (b) { return b.toString(16).padStart(2, '0'); }).join('');
  }
  function timeout(promise, ms) {
    var timer;
    return Promise.race([promise, new Promise(function (_, reject) {
      timer = setTimeout(function () { reject(new Error('問題の取得がタイムアウトしました。通信を確認して再試行してください。')); }, ms);
    })]).finally(function () { clearTimeout(timer); });
  }
  function validRows(bank) {
    return Array.isArray(bank) && new Set(bank.map(function (q) { return q && q.id; })).size === bank.length &&
      !bank.some(function (q) { return !q || !q.question || !Array.isArray(q.choices) || !Array.isArray(q.answers); });
  }
  async function load(slug, onAuthorized) {
    await timeout(initPromise, 15000);
    if (initError) throw initError;
    if (!auth.currentUser || !ready) {
      var error = new Error('ログインと利用承認を確認しています。');
      error.code = 'bank-auth-pending'; throw error;
    }
    if (!/^[a-z][a-z-]+$/.test(slug)) throw new Error('資格が不正です。');
    if (pending.has(slug)) return pending.get(slug);
    var token = generation, key = accessKey, uid = auth.currentUser.uid;
    var sequence = ++requestSequence, active = true;
    function checkAccess() {
      if (!active) throw new Error('問題の取得がタイムアウトしました。通信を確認して再試行してください。');
      if (token !== generation || !auth.currentUser || auth.currentUser.uid !== uid || !ready) throw new Error('利用状態が変わりました。再度ログインしてください。');
    }
    async function read(ref) {
      checkAccess();
      var snapshot = await timeout(ref.get({ source: 'server' }), 30000);
      checkAccess(); return snapshot;
    }
    var task = timeout((async function () {
      await storageBarrier;
      var ref = db.collection('questionBanks').doc(slug), snapshot = await read(ref);
      if (!snapshot.exists) throw new Error('問題データの準備中です。');
      var m = snapshot.data();
      if (m.schema !== 1 || !Array.isArray(m.chunks) || !m.chunks.length || m.chunks.length > 100 || !/^[a-zA-Z0-9_-]+$/.test(m.activeVersion)) throw new Error('問題データの構成が不正です。');
      if (typeof onAuthorized === 'function') onAuthorized();
      // No cached content is considered until the server manifest authorizes access.
      var saved = await storage(function (store, state, result) {
        checkAccess();
        if (state.key !== key) {
          store.delete('bank'); state = { key: key, epoch: state.epoch + 1, ticket: 0 };
        }
        state.ticket++; store.put(state, 'state');
        var get = store.get('bank');
        get.onsuccess = function () { result({ state: state, bank: get.result }); };
      });
      checkAccess();
      var stored = saved ? saved.bank : memory;
      if (stored && stored.schema === 1 && stored.key === key && stored.slug === slug && stored.version === m.activeVersion && stored.sha256 === m.sha256 && stored.count === m.count && validRows(stored.rows) && stored.rows.length === m.count) {
        var storedHash = await digest(JSON.stringify(stored.rows));
        checkAccess();
        if (storedHash === m.sha256) return stored.rows;
      }
      var bank = [];
      // Sequential reads bound memory and avoid bursts of dependent rule reads.
      for (var part of m.chunks) {
        if (!/^part-\d+$/.test(part.id)) throw new Error('問題データの分割情報が不正です。');
        var doc = await read(ref.collection('versions').doc(m.activeVersion).collection('chunks').doc(part.id));
        var data = doc.exists ? doc.data() : {};
        if (typeof data.json !== 'string' || await digest(data.json) !== part.sha256) throw new Error('問題データの照合に失敗しました。');
        var rows = JSON.parse(data.json);
        if (!Array.isArray(rows) || rows.length !== part.count) throw new Error('問題数が一致しません。');
        bank.push.apply(bank, rows);
      }
      var bankHash = await digest(JSON.stringify(bank));
      checkAccess();
      if (bank.length !== m.count || bankHash !== m.sha256) throw new Error('問題データの照合に失敗しました。');
      if (!validRows(bank)) throw new Error('問題の形式が不正です。');
      var entry = { schema: 1, key: key, slug: slug, version: m.activeVersion, sha256: m.sha256, count: m.count, rows: bank };
      if (saved) await storage(function (store, state, result) {
        checkAccess();
        // A newer load or logout in any tab supersedes this write.
        if (state.key === key && state.epoch === saved.state.epoch && state.ticket === saved.state.ticket) store.put(entry, 'bank');
        result(true);
      });
      checkAccess();
      if (sequence === requestSequence) memory = entry;
      return bank;
    })(), 120000);
    pending.set(slug, task);
    try { return await task; }
    catch (e) {
      if (token === generation && (e.code === 'permission-denied' || e.code === 'unauthenticated')) clearStored();
      throw e;
    }
    finally { active = false; if (pending.get(slug) === task) pending.delete(slug); }
  }
  function failInitialization(message) {
    if (initialized) return;
    initError = new Error(message); initError.code = 'bank-init-failed'; initResolve();
  }
  async function cachedInfo() {
    await storageBarrier;
    if (!ready || !auth || !auth.currentUser) return null;
    var token = generation, key = accessKey;
    var entry = await storage(function (store, state, result) {
      if (state.key !== key) return;
      var get = store.get('bank'); get.onsuccess = function () { result(get.result); };
    }) || memory;
    if (!entry || entry.schema !== 1 || entry.key !== key || !/^[a-z][a-z-]+$/.test(entry.slug) ||
        !validRows(entry.rows) || !entry.count || entry.rows.length !== entry.count ||
        await digest(JSON.stringify(entry.rows)) !== entry.sha256) return null;
    if (generation !== token || !ready || !auth.currentUser || accessKey !== key) return null;
    // Navigation metadata only. Opening the page still authorizes its manifest.
    return { slug: entry.slug, count: entry.count };
  }
  window.SFQ_BANK = { initialize: initialize, failInitialization: failInitialization, load: load, cachedInfo: cachedInfo, generation: function () { return generation; }, identity: function () { return ready && auth && auth.currentUser ? {uid: auth.currentUser.uid, key: accessKey} : null; } };
})();
