/* ============================================================
   LineMoosa · бюджет качества
   На слабых устройствах и в мобильном Firefox включаем lite-
   профиль: без blur, тяжёлых теней и лишних слоёв. Полный
   профиль на ПК не меняется.
   ============================================================ */
(function () {
  'use strict';
  const ua = navigator.userAgent || '';
  const mobileFirefox = /Firefox|Fennec/i.test(ua) && matchMedia('(max-width: 700px)').matches;
  const lowEnd = (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2) ||
    (navigator.deviceMemory && navigator.deviceMemory <= 2) ||
    (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4 && /Android/i.test(ua));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.dataset.perf = (lowEnd || mobileFirefox || reduced) ? 'lite' : 'full';
  document.documentElement.dataset.touch = matchMedia('(hover: none)').matches ? '1' : '0';
})();
