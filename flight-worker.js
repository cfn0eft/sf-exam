/* Public assets only. Question content is never placed in Cache Storage. */
'use strict';
const ROOT = new URL('./', self.location.href);
const FLIGHT = new URL('certifications/sales-cloud/offline.html', ROOT).href;
const PREFIX = 'sfq-flight-assets-';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('message', event => {
  if (!event.data || event.data.type !== 'flight-ready' || typeof event.data.cache !== 'string' || !event.data.cache.startsWith(PREFIX) || !event.ports[0]) return;
  event.waitUntil((async () => {
    try { const cache = await caches.open(event.data.cache); event.ports[0].postMessage({ready: !!(await cache.match(FLIGHT)), root: ROOT.href, entry: FLIGHT}); }
    catch (error) { event.ports[0].postMessage({ready: false}); }
  })());
});
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== ROOT.origin || !url.pathname.startsWith(ROOT.pathname)) return;
  // Firestore, Auth, raw question JSON, tools and internal files are never served.
  const rel = url.pathname.slice(ROOT.pathname.length);
  const allowed = /^(?:quiz-engine\.js|quiz\.css|preparation\.css|apple-ui\.(?:js|css)|ui-dialogs\.js|flight(?:-core)?\.js|changelog\.js|figures\.js|manifest\.webmanifest|icons\/[\w.-]+|certifications\/sales-cloud\/(?:offline\.html|data\/(?:domains|vocab|navmap|cram|compare|lessons)\.json))$/;
  if (event.request.mode !== 'navigate' && !allowed.test(rel)) return;
  event.respondWith((async () => {
    try { return await fetch(event.request); }
    catch (error) {
      const names = (await caches.keys()).filter(name => name.startsWith(PREFIX)).reverse();
      for (const name of names) {
        const cache = await caches.open(name);
        if (event.request.mode === 'navigate' && url.href.split('?')[0] !== FLIGHT) {
          if (await cache.match(FLIGHT)) return Response.redirect(FLIGHT, 302);
        } else if (allowed.test(rel)) {
          const hit = await cache.match(event.request, { ignoreSearch: true }); if (hit) return hit;
        }
      }
      throw error;
    }
  })());
});
