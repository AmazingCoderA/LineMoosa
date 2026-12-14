/* ============================================================
   LineMoosa · сохранение для локального файла (file://)
   Некоторые браузеры не сохраняют localStorage между
   перезагрузками file://-страницы. Для этого случая дублируем
   данные в window.name — он переживает reload в той же вкладке.
   На http(s) шим ничего не меняет.
   ============================================================ */
(function () {
  'use strict';

  if (location.protocol === 'http:' || location.protocol === 'https:') return;
  if (!window.Storage || !window.localStorage) return;

  const MARK = '__linemoosa_store__:';
  let memory = {};

  try {
    if (typeof window.name === 'string' && window.name.indexOf(MARK) === 0) {
      const parsed = JSON.parse(window.name.slice(MARK.length));
      if (parsed && typeof parsed === 'object') memory = parsed;
    }
  } catch (e) { memory = {}; }

  /* Восстанавливаем данные до того, как их прочитают i18n/settings/app. */
  Object.keys(memory).forEach(function (key) {
    try {
      if (localStorage.getItem(key) == null) localStorage.setItem(key, memory[key]);
      else memory[key] = localStorage.getItem(key);
    } catch (e) { /* no-op */ }
  });

  function persist() {
    try {
      window.name = MARK + JSON.stringify(memory);
    } catch (e) { /* no-op */ }
  }

  const proto = window.Storage.prototype;
  const nativeSet = proto.setItem;
  const nativeRemove = proto.removeItem;
  const nativeClear = proto.clear;

  proto.setItem = function (key, value) {
    const k = String(key);
    const v = String(value);
    try { nativeSet.call(this, k, v); } catch (e) { /* no-op */ }
    memory[k] = v;
    persist();
  };

  proto.removeItem = function (key) {
    const k = String(key);
    try { nativeRemove.call(this, k); } catch (e) { /* no-op */ }
    delete memory[k];
    persist();
  };

  proto.clear = function () {
    try { nativeClear.call(this); } catch (e) { /* no-op */ }
    memory = {};
    persist();
  };

  persist();
})();
