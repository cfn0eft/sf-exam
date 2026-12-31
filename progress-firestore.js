/* Firestore compat transport. All merge calculations are pure and retry-safe. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.SFQ_FIRESTORE_SYNC = api;
})(typeof window === 'undefined' ? globalThis : window, function () {
  'use strict';
  function transport(options) {
    var ref = options.db.collection('progress').doc(options.uid),
      FP = options.FieldPath,
      cert = options.cert;
    return function (operations) {
      return options.db
        .runTransaction(async function (tx) {
          var snap = await tx.get(ref),
            latest = snap.exists ? snap.data() : {},
            stores = latest.stores || {};
          var receipts = stores._sfqSync && stores._sfqSync[cert];
          var result = options.core.batch(stores[cert] || options.empty(), receipts, operations);
          if (snap.exists)
            tx.update(
              ref,
              new FP('stores', cert),
              result.store,
              new FP('stores', '_sfqSync', cert),
              result.receipts,
              'name',
              options.name,
              'email',
              options.email,
              'updated',
              Date.now(),
            );
          else {
            var payload = {
              stores: {},
              name: options.name,
              email: options.email,
              updated: Date.now(),
            };
            payload.stores[cert] = result.store;
            payload.stores._sfqSync = {};
            payload.stores._sfqSync[cert] = result.receipts;
            tx.set(ref, payload, { merge: true });
          }
          return result;
        })
        .catch(function (error) {
          console.warn('[progress-sync] transaction failed', error.code || error.message);
          throw error;
        });
    };
  }
  return { transport: transport };
});
