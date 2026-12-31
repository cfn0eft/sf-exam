/* Independent materials load concurrently; authentication remains in SFQ_BANK. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.SFQ_MATERIALS = api;
})(typeof window === 'undefined' ? globalThis : window, function () {
  'use strict';
  async function load(fetcher, base, files, timeoutMs) {
    return Promise.all(
      files.map(async function (file) {
        var controller = new AbortController(),
          timer;
        try {
          return await Promise.race([
            (async function () {
              var response = await fetcher(base + file, {
                cache: 'no-cache',
                signal: controller.signal,
              });
              if (response.status === 404)
                return { file: file, data: null, error: null, missing: true };
              if (!response.ok) throw new Error('HTTP ' + response.status);
              return { file: file, data: await response.json(), error: null };
            })(),
            new Promise(function (_, reject) {
              timer = setTimeout(function () {
                controller.abort();
                reject(new Error('教材の取得がタイムアウトしました。'));
              }, timeoutMs || 10000);
            }),
          ]);
        } catch (error) {
          return { file: file, data: null, error: String(error.message || error) };
        } finally {
          clearTimeout(timer);
        }
      }),
    );
  }
  return { load: load };
});
