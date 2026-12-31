/* Explicit, short-lived offline study. No question originals are published. */
(function () {
  'use strict';
  var C = window.SFQ_FLIGHT_CORE, UID = 'sfq-flight-uid', PREFIX = 'sfq-flight-assets-';
  var offline = window.SFQ_FLIGHT_PAGE === true, pack, sessionKey, generation = 0, timer, busy = false;
  var script = document.currentScript, root = new URL('./', script.src), version = new URL(script.src).search;
  var onlineURL = new URL('certifications/sales-cloud/index.html', root).href;
  var offlineURL = new URL('certifications/sales-cloud/offline.html', root).href;
  function json(key) { try { return JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) { return null; } }
  function uid() { return localStorage.getItem(UID) || ''; }
  function id() { return crypto.randomUUID ? crypto.randomUUID() : Date.now() + '-' + Math.random().toString(36).slice(2); }
  function hash(text) { return crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)).then(function (b) { return Array.from(new Uint8Array(b), function (n) { return n.toString(16).padStart(2, '0'); }).join(''); }); }
  function database(work) {
    return new Promise(function (resolve, reject) {
      var db, tx, result, settled = false;
      var timeout = setTimeout(function () { finish(new Error('端末への保存を完了できませんでした。保存容量とブラウザーの設定を確認してください。')); }, 5000);
      function finish(error) { if (settled) return; settled = true; clearTimeout(timeout); if (error && tx) try { tx.abort(); } catch (e) {} if (db) db.close(); error ? reject(error) : resolve(result); }
      try {
        var open = indexedDB.open('sfq-flight-v1', 1);
        open.onupgradeneeded = function () { open.result.createObjectStore('saved'); };
        open.onerror = open.onblocked = function () { finish(new Error('このブラウザーでは機内用の保存を利用できません。')); };
        open.onsuccess = function () {
          db = open.result; if (settled) { db.close(); return; }
          tx = db.transaction('saved', 'readwrite');
          tx.oncomplete = function () { finish(); }; tx.onabort = tx.onerror = function () { finish(new Error('端末への保存に失敗しました。')); };
          var store = tx.objectStore('saved'), request = store.get('epoch');
          request.onsuccess = function () { try { work(store, request.result || 0, function (value) { result = value; }); } catch (e) { finish(e); } };
        };
      } catch (e) { finish(new Error('このブラウザーでは機内用データを保存できません。保存容量や設定を確認してください。')); }
    });
  }
  function saved() { return database(function (store, epoch, result) { var request = store.get('pack'); request.onsuccess = function () { result({ epoch: epoch, pack: request.result }); }; }); }
  function status(text, error) { var el = document.getElementById('flight-status'); if (el) { el.textContent = text; el.setAttribute('role', error ? 'alert' : 'status'); } }
  function stop(message) {
    generation++; clearInterval(timer);
    if (offline) { window.dispatchEvent(new Event('sfq-bank-access')); setTimeout(function () { if (typeof bankStatus === 'function') bankStatus(message || '機内用データの期限が切れました。通信できる場所で保存し直してください。', 'error'); }, 0); }
  }
  async function revoke() {
    localStorage.removeItem(UID); stop('機内用データが削除されました。オンライン画面から保存し直してください。');
    await database(function (store, epoch, result) { store.delete('pack'); store.put(epoch + 1, 'epoch'); result(true); });
    if (window.caches) { var names = await caches.keys(); await Promise.all(names.filter(function (n) { return n.indexOf(PREFIX) === 0; }).map(function (n) { return caches.delete(n); })); }
    if (!offline) { status('機内用データはまだ保存されていません。'); showReady(false); }
  }
  function showReady(ready) { ['flight-open', 'flight-remove'].forEach(function (name) { var el = document.getElementById(name); if (el) el.hidden = !ready; }); }
  async function accountChanged(nextUid) { try { var s = await saved(); if (s.pack && s.pack.uid !== nextUid) await revoke(); } catch (e) {} }
  function recordProgress() {
    if (!offline || !sessionKey || !window.__getStore) return;
    if (!pack || !C.validLease(pack, uid(), Date.now())) { stop(); return; }
    try {
      var session = json(sessionKey); if (!session) return;
      session.current = C.copy(window.__getStore()); session.updatedAt = Date.now();
      localStorage.setItem(sessionKey, JSON.stringify(session));
    } catch (e) { status('学習履歴を保存できません。容量を確認し、この画面を閉じずにオンラインへ戻ってください。', true); }
  }
  function sessions(account) {
    var found = [];
    for (var i = 0; i < localStorage.length; i++) {
      var key = localStorage.key(i); if (key.indexOf(C.prefix) !== 0) continue;
      var item = json(key); if (item && item.uid === account && item.slug === 'sales-cloud') found.push({ key: key, value: item });
    }
    return found.sort(function (a, b) { return a.value.createdAt - b.value.createdAt; });
  }
  function adminReady() { return window.SFQ_PROGRESS_READY === true && window.SFQ_IS_ADMIN === true; }
  async function cachedInfo() {
    if (!adminReady() || !window.SFQ_BANK || !window.SFQ_BANK.identity || !window.caches) return null;
    var identity = window.SFQ_BANK.identity(), token = window.SFQ_BANK.generation();
    if (!identity) return null;
    var s = await saved(), p = s.pack;
    if (!C.validLease(p, identity.uid, Date.now()) || uid() !== identity.uid || await hash(JSON.stringify(p.rows)) !== p.sha256) return null;
    if ((await caches.keys()).indexOf(p.cacheName) < 0 || !(await (await caches.open(p.cacheName)).match(offlineURL))) return null;
    var current = window.SFQ_BANK.identity();
    if (!adminReady() || !current || current.key !== identity.key || window.SFQ_BANK.generation() !== token ||
        !C.validLease(p, uid(), Date.now())) return null;
    return { slug: p.slug, count: p.count };
  }
  async function verifyAdmin(db) {
    // The existing version-document rule permits only server-authorized admins,
    // even when this deliberately unused document does not exist. No user data
    // or question body is read and no production write is needed.
    await db.collection('questionBanks').doc('sales-cloud').collection('versions').doc('flight-access').get({ source: 'server' });
  }
  async function sync(db, account, admin) {
    if (admin !== true) throw new Error('機内学習はadmin専用です。');
    var pending = sessions(account), latest = null;
    if (pending.length) await verifyAdmin(db);
    for (var item of pending) {
      var snapshot = item.value;
      if (C.same(snapshot.base, snapshot.current)) { localStorage.removeItem(item.key); continue; }
      latest = await db.runTransaction(async function (tx) {
        var ref = db.collection('progress').doc(account), doc = await tx.get(ref), data = doc.exists ? doc.data() : {};
        var stores = data.stores || {}, receipts = C.copy((stores._sfqFlightSync || {}).receipts);
        if (receipts[snapshot.receipt]) return data;
        var merged = C.merge(stores[snapshot.slug], snapshot.base, snapshot.current);
        receipts[snapshot.receipt] = Date.now();
        Object.keys(receipts).sort(function (a, b) { return receipts[b] - receipts[a]; }).slice(100).forEach(function (key) { delete receipts[key]; });
        var update = { stores: {}, updated: Date.now() }; update.stores[snapshot.slug] = merged; update.stores._sfqFlightSync = { receipts: receipts };
        if (doc.exists) { var fields = { updated: update.updated }; fields['stores.' + snapshot.slug] = merged; fields['stores._sfqFlightSync'] = { receipts: receipts }; tx.update(ref, fields); }
        else tx.set(ref, update, { merge: true });
        data.stores = Object.assign({}, stores, update.stores); return data;
      });
      var current = json(item.key);
      if (current && current.receipt === snapshot.receipt) {
        if (C.same(current.current, snapshot.current)) localStorage.removeItem(item.key);
        else { current.base = snapshot.current; current.receipt = id(); localStorage.setItem(item.key, JSON.stringify(current)); }
      }
    }
    return latest;
  }
  async function activateWorker() {
    if (!navigator.serviceWorker || !window.caches) throw new Error('このブラウザーでは機内学習を保存できません。通常のブラウザーで開いてください。');
    var reg = await navigator.serviceWorker.register(new URL('flight-worker.js' + version, root).href, { scope: root.pathname, updateViaCache: 'none' });
    var worker = reg.installing || reg.waiting || reg.active;
    if (!worker) throw new Error('機内学習の準備を開始できませんでした。');
    if (worker.state !== 'activated') await new Promise(function (resolve, reject) {
      var wait = setTimeout(function () { reject(new Error('機内用画面の準備が完了しませんでした。もう一度保存してください。')); }, 15000);
      worker.addEventListener('statechange', function () { if (worker.state === 'activated') { clearTimeout(wait); resolve(); } if (worker.state === 'redundant') { clearTimeout(wait); reject(new Error('機内用画面の準備をやり直してください。')); } });
    });
    return reg;
  }
  function workerReady(worker, cacheName) { return new Promise(function (resolve, reject) { var channel = new MessageChannel(), wait = setTimeout(function () { channel.port1.close(); reject(new Error('機内用画面の保存確認を完了できませんでした。')); }, 10000); channel.port1.onmessage = function (event) { clearTimeout(wait); channel.port1.close(); event.data.ready ? resolve(event.data) : reject(new Error('機内用画面を保存できませんでした。通常のブラウザーで保存し直してください。')); }; worker.postMessage({ type: 'flight-ready', cache: cacheName }, [channel.port2]); }); }
  async function prepare() {
    if (busy) return; busy = true; var cacheName;
    var button = document.getElementById('flight-save'); if (button) button.disabled = true;
    try {
      if (!adminReady()) throw new Error('機内学習はadmin専用です。adminでログインしてください。');
      if (navigator.onLine === false) throw new Error('通信できる場所でログインしてから保存してください。');
      if (!window.SFQ_BANK || !window.SFQ_BANK.identity) throw new Error('アプリを再読み込みしてから保存してください。');
      if (!window.SFQ_PROG || window.SFQ_PROG.stateOf('sales-cloud') !== 'open') throw new Error('この資格を利用できるアカウントでログインしてください。');
      var user = window.firebase && firebase.auth().currentUser;
      if (!user) throw new Error('adminでログインしてから保存してください。');
      await verifyAdmin(firebase.firestore());
      if (!adminReady() || !firebase.auth().currentUser || firebase.auth().currentUser.uid !== user.uid) throw new Error('ログイン状態が変わりました。保存し直してください。');
      localStorage.setItem('sfq-flight-probe', '1'); localStorage.removeItem('sfq-flight-probe');
      status('利用権限とセールスの全問題を確認しています…');
      var rows = await window.SFQ_BANK.load('sales-cloud'), identity = window.SFQ_BANK.identity(), token = window.SFQ_BANK.generation();
      if (!identity || identity.uid !== user.uid || !adminReady()) throw new Error('ログイン状態を確認してください。');
      if (!rows.length) throw new Error('セールスの問題を取得できませんでした。');
      var previous = await saved();
      var registration = await activateWorker();
      cacheName = PREFIX + Date.now() + '-' + id(); var cache = await caches.open(cacheName);
      var files = ['certifications/sales-cloud/offline.html', 'quiz-engine.js', 'quiz.css', 'preparation.css', 'apple-ui.js', 'apple-ui.css', 'ui-dialogs.js', 'progress-metrics.js', 'cert-loader.js', 'flight-core.js', 'flight.js', 'changelog.js', 'figures.js', 'manifest.webmanifest', 'icons/sf-exam-glass-ribbon.png', 'icons/icon.svg', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png'];
      ['domains', 'vocab', 'navmap', 'cram', 'compare', 'lessons'].forEach(function (name) { files.push('certifications/sales-cloud/data/' + name + '.json'); });
      for (var i = 0; i < files.length; i++) {
        status('機内用の画面と教材を保存しています… ' + (i + 1) + '/' + files.length);
        var url = new URL(files[i], root); if (/\.(?:js|css)$/.test(url.pathname)) url.search = version;
        var response = await fetch(url.href, { cache: 'reload' }); if (!response.ok || response.type === 'opaque') throw new Error('教材を保存できませんでした。通信を確認してもう一度お試しください。');
        await cache.put(url.href, response);
      }
      await workerReady(registration.active, cacheName);
      if (!adminReady() || window.SFQ_BANK.generation() !== token || !window.SFQ_BANK.identity() || window.SFQ_BANK.identity().key !== identity.key) throw new Error('保存中に利用状態が変わりました。ログインしてやり直してください。');
      var created = Date.now(), next = { schema: 2, scope: 'all', adminUid: identity.uid, uid: identity.uid, slug: 'sales-cloud', createdAt: created, expiresAt: created + C.hours * 3600000, count: rows.length, rows: rows, sha256: await hash(JSON.stringify(rows)), cacheName: cacheName, config: C.copy(window.CERT_CONFIG) };
      await database(function (store, epoch, result) { if (!adminReady() || epoch !== previous.epoch || window.SFQ_BANK.generation() !== token) throw new Error('利用状態が変わりました。もう一度保存してください。'); store.put(next, 'pack'); result(true); });
      if (!adminReady() || window.SFQ_BANK.generation() !== token || !window.SFQ_BANK.identity() || window.SFQ_BANK.identity().uid !== identity.uid) { await revoke(); throw new Error('利用状態が変わりました。ログインして保存し直してください。'); }
      localStorage.setItem(UID, identity.uid); localStorage.setItem('sfq_src', 'all'); cacheName = null;
      var names = await caches.keys(); await Promise.all(names.filter(function (name) { return name.indexOf(PREFIX) === 0 && name !== next.cacheName; }).map(function (name) { return caches.delete(name); }));
      if (navigator.storage && navigator.storage.persist) try { await navigator.storage.persist(); } catch (e) {}
      status('全' + next.count + '問を保存しました。' + new Date(next.expiresAt).toLocaleString('ja-JP') + 'まで利用できます。「機内学習を開く」を押してから機内モードに切り替え、開き直せるか確認してください。'); showReady(true);
    } catch (e) { if (cacheName) await caches.delete(cacheName).catch(function () {}); status(e.message || '機内用に保存できませんでした。', true); }
    finally { busy = false; if (button) button.disabled = false; }
  }
  async function loadOffline(slug, authorized) {
    var s = await saved(); pack = s.pack;
    if (!C.validLease(pack, uid(), Date.now()) || slug !== pack.slug || await hash(JSON.stringify(pack.rows)) !== pack.sha256) throw new Error('機内学習はadmin専用です。通信できる場所でadminでログインし、セールスの全問題を保存し直してください。');
    var card = document.querySelector('.flight-card'); if (card) card.hidden = false;
    if (!sessionKey) {
      var initial = json(pack.config.storageKey) || {}, sessionId = id(); sessionKey = C.prefix + sessionId;
      localStorage.setItem(sessionKey, JSON.stringify({ uid: pack.uid, slug: pack.slug, receipt: sessionId, base: initial, current: initial, createdAt: Date.now() }));
      if (pack.scope !== 'all') localStorage.setItem('sfq_src', 'JPN79');
      timer = setInterval(function () { if (!C.validLease(pack, uid(), Date.now())) stop(); }, 10000);
    }
    if (authorized) authorized();
    status('機内学習中 · ' + (pack.scope === 'all' ? 'セールス全問題 ' : 'JPN79のみ ') + pack.count + '問 · 履歴はこの端末に保存します。' + new Date(pack.expiresAt).toLocaleString('ja-JP') + 'まで');
    return C.copy(pack.rows);
  }
  function mount() {
    var target = document.getElementById('pg-mypage'); if (!target || !window.CERT_CONFIG || window.CERT_CONFIG.slug !== 'sales-cloud') return;
    var card = document.createElement('section'); card.className = 'card flight-card'; card.hidden = true; card.setAttribute('aria-labelledby', 'flight-title');
    card.innerHTML = '<h2 id="flight-title">✈ 機内学習</h2><p class="flight-help">' + (offline ? '通信なしで問題・解説・模試を使えます。出題設定で全問題やJPN79などの出典を選べます。通信が戻ったらオンライン画面へ戻ると履歴を同期します。' : '出発前にセールスコンサルタントの全問題を保存すると、72時間、通信なしでアプリを開き直して勉強できます。ホーム画面へ追加する場合は、追加後のアプリ内でログインして保存してください。') + '</p><p id="flight-status" role="status" aria-live="polite">保存状態を確認しています…</p><div class="flight-actions">' + (offline ? '<a class="btn bp" href="' + onlineURL + '">オンライン画面へ戻る・履歴を同期</a>' : '<button class="btn bp" id="flight-save" type="button">セールスの全問題を機内用に保存</button><a class="btn bg" id="flight-open" hidden href="' + offlineURL + '">機内学習を開く</a><button class="btn bg" id="flight-remove" hidden type="button">保存データを削除</button>') + '</div>';
    target.appendChild(card);
    if (offline) { card.hidden = !C.validLease(pack, uid(), Date.now()); var title = document.getElementById('topbar-title'); if (title) title.textContent = 'Agentforce Sales · 機内'; }
    else {
      document.getElementById('flight-save').onclick = prepare; document.getElementById('flight-remove').onclick = function () { revoke().catch(function (e) { status(e.message, true); }); };
      async function refreshAccess() {
        var allowed = adminReady(); card.hidden = !allowed;
        try {
          var s = await saved();
          allowed = adminReady(); card.hidden = !allowed;
          if (s.pack && ((!allowed && window.SFQ_PROGRESS_READY === true) || !C.validLease(s.pack, uid(), Date.now()))) { await revoke(); return; }
          if (!allowed || !adminReady()) return;
          var ready = C.validLease(s.pack, uid(), Date.now()); showReady(ready); status(ready ? s.pack.count + '問を保存済み' + (s.pack.scope === 'all' ? '（全問題）' : '（JPN79のみ）。全問題を保存するには保存ボタンを押してください。') + ' · ' + new Date(s.pack.expiresAt).toLocaleString('ja-JP') + 'まで' : '機内用データはまだ保存されていません。');
        } catch (e) { if (allowed) status(e.message, true); }
      }
      window.addEventListener('sfq-progress', refreshAccess); refreshAccess();
    }
  }
  window.SFQ_FLIGHT = { prepare: prepare, revoke: revoke, cachedInfo: cachedInfo, accountChanged: accountChanged, sync: sync, recordProgress: recordProgress, localKeys: function (account) { return sessions(account).map(function (item) { return item.key; }); } };
  if (offline) {
    if (window.CERT_CONFIG) window.CERT_CONFIG.shortName += ' · 機内';
    window.SFQ_BANK = { load: loadOffline, generation: function () { return generation; } };
    window.SFQ_PROG = { isReady: function () { return true; }, stateOf: function (s) { return s === 'sales-cloud' ? 'open' : 'locked'; }, acquiredOf: function () { return false; }, renderGate: function () {}, openInfo: function () { if (typeof toast === 'function') toast('機内学習中です。資格の利用設定はオンライン画面で確認できます。'); } };
    window.__cloudSave = recordProgress;
    window.addEventListener('pagehide', recordProgress);
    window.addEventListener('storage', function (event) { if (event.key === UID && !uid()) stop('機内用データが削除されました。'); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
