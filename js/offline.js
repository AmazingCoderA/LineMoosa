/* Offline / PWA bootstrap. Registers only on http(s), never on file://. */
(function () {
  'use strict';
  if (!('serviceWorker' in navigator)) return;
  if (!/^https?:$/.test(location.protocol)) return;
  window.addEventListener('load', function () {
    navigator.serviceWorker.register('sw.js').catch(function () { /* offline cache is optional */ });
  });
})();
