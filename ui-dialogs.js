/* Presentation adapter. Owners keep validation, authorization and all data mutations. */
(function () {
  'use strict';
  var queue = [], active = null, dialog;
  function identity() {
    try { var value = window.SFQ_BANK && window.SFQ_BANK.identity(); return value && (value.key || value.uid) || null; } catch (_) { return null; }
  }
  function ensureDialog() {
    if (dialog) return dialog;
    dialog = document.createElement('dialog'); dialog.className = 'apple-dialog';
    dialog.setAttribute('aria-labelledby', 'apple-dialog-title'); dialog.setAttribute('aria-describedby', 'apple-dialog-message');
    dialog.innerHTML = '<form method="dialog"><div class="apple-dialog-head"><svg class="apple-line-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v6m0 4h.01"/></svg><h2 id="apple-dialog-title"></h2></div><p id="apple-dialog-message"></p><div class="apple-dialog-input"></div><div class="apple-dialog-actions"><button type="submit" value="cancel">キャンセル</button><button type="submit" value="confirm" class="apple-dialog-confirm"></button></div></form>';
    dialog.querySelector('form').addEventListener('submit', function (event) {
      event.preventDefault(); finish((event.submitter && event.submitter.value || active && active.submitted) === 'confirm');
    });
    dialog.querySelectorAll('button').forEach(function (button) { button.addEventListener('click', function () { if (active) active.submitted = button.value; }); });
    dialog.addEventListener('cancel', function (event) { event.preventDefault(); finish(false); });
    document.body.appendChild(dialog); return dialog;
  }
  function finish(confirmed) {
    if (!active) return;
    var item = active, input = dialog.querySelector('input,textarea');
    if (item.identity !== identity()) confirmed = false;
    var value = item.kind === 'prompt' ? (confirmed && input ? input.value : null) : !!confirmed;
    active = null; dialog.close(); dialog.inert = item.wasInert; document.documentElement.classList.remove('apple-dialog-open');
    if (item.focus && item.focus.isConnected) item.focus.focus({ preventScroll: true });
    item.resolve(value); next();
  }
  function next() {
    if (active || !queue.length) return;
    var item = queue.shift(), node = ensureDialog();
    if (item.identity !== identity()) { item.resolve(item.kind === 'prompt' ? null : false); next(); return; }
    if (typeof node.showModal !== 'function') {
      var fallback = item.kind === 'prompt' ? window.prompt(item.message, item.value) : item.kind === 'alert' ? (window.alert(item.message), true) : window.confirm(item.message);
      item.resolve(fallback); next(); return;
    }
    active = item; item.focus = document.activeElement; item.wasInert = node.inert; node.inert = false;
    var danger = /削除|リセット|全停止|破棄/.test(item.message);
    node.querySelector('h2').textContent = item.kind === 'alert' ? 'お知らせ' : item.kind === 'prompt' ? '入力内容の確認' : '操作の確認';
    node.querySelector('p').textContent = item.message;
    var field = node.querySelector('.apple-dialog-input'); field.replaceChildren();
    if (item.kind === 'prompt') {
      var input = document.createElement(/返信/.test(item.message) ? 'textarea' : 'input');
      input.value = item.value; input.setAttribute('aria-label', '入力内容');
      if (input.tagName === 'INPUT') input.type = 'text'; else input.rows = 5;
      field.appendChild(input);
    }
    var cancel = node.querySelector('[value=cancel]'), confirm = node.querySelector('[value=confirm]');
    cancel.hidden = item.kind === 'alert'; confirm.textContent = item.kind === 'alert' ? '閉じる' : item.kind === 'prompt' ? '確定する' : '実行する';
    confirm.classList.toggle('apple-dialog-danger', danger && item.kind === 'confirm');
    document.documentElement.classList.add('apple-dialog-open'); node.showModal();
    (field.firstElementChild || (item.kind === 'alert' ? confirm : cancel)).focus();
  }
  function ask(kind, message, value) {
    return new Promise(function (resolve) { queue.push({ kind: kind, message: String(message), value: value == null ? '' : String(value), identity: identity(), resolve: resolve }); next(); });
  }
  window.addEventListener('keydown', function (event) {
    if (!active) return;
    event.stopImmediatePropagation();
    if (event.key === 'Escape') { event.preventDefault(); finish(false); return; }
    if (event.key === 'Enter' && active.kind === 'prompt' && document.activeElement.tagName === 'INPUT') { event.preventDefault(); finish(true); return; }
    if (event.key === 'Tab') {
      var targets = Array.from(dialog.querySelectorAll('button,input,textarea')).filter(function (el) { return !el.hidden && !el.disabled; });
      var index = targets.indexOf(document.activeElement), nextIndex = index + (event.shiftKey ? -1 : 1);
      if (nextIndex < 0 || nextIndex >= targets.length) { event.preventDefault(); targets[(nextIndex + targets.length) % targets.length].focus(); }
    }
  }, true);
  window.SFQ_UI = {
    confirm: function (message) { return ask('confirm', message); },
    prompt: function (message, value) { return ask('prompt', message, value); },
    alert: function (message) { return ask('alert', message); }
  };
})();
