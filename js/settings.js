/* ============================================================
   LineMoosa · схема и хранилище настроек
   Новая настройка: Settings.add({ key, label, type, default, ... })
   Типы: toggle | select | range | color
   ============================================================ */
(function () {
  'use strict';

  const STORAGE_KEY = 'linemoosa.settings.v1';
  const defs = new Map();
  const values = {};
  const listeners = [];

  const DEFAULTS = [
    { key: 'sound', label: 'Звук', hint: 'короткие синтезированные отклики', type: 'toggle', default: true },
    { key: 'volume', label: 'Громкость', type: 'range', min: 0, max: 100, step: 5, default: 100, suffix: '%' },
    {
      key: 'motion', label: 'Анимации', hint: 'фоновые пятна, свечение курсора и переходы', type: 'select', default: 'full',
      options: [
        { value: 'full', label: 'Полные' },
        { value: 'subtle', label: 'Сдержанные' },
        { value: 'none', label: 'Выключены' }
      ]
    },
    {
      key: 'timer', label: 'Таймер на вопрос', hint: '0 — без ограничения, можно случайный или свой', type: 'select', default: 15,
      options: [
        { value: 0, label: 'Выключен' },
        { value: 5, label: '5 секунд' },
        { value: 10, label: '10 секунд' },
        { value: 15, label: '15 секунд' },
        { value: 20, label: '20 секунд' },
        { value: 30, label: '30 секунд' },
        { value: 45, label: '45 секунд' },
        { value: 60, label: '60 секунд' },
        { value: 90, label: '90 секунд' },
        { value: 'random', label: 'Случайно (5–60)' },
        { value: 'random-0-5', label: 'Случайно 0–5 сек' },
        { value: 'random-5-15', label: 'Случайно 5–15 сек' },
        { value: 'random-15-30', label: 'Случайно 15–30 сек' },
        { value: 'random-30-60', label: 'Случайно 30–60 сек' },
        { value: 'custom', label: 'Свое время…' }
      ]
    },
        { key: 'timerCustom', label: 'Своё время (сек)', hint: 'Используется, если выбран режим «Свое время…»', type: 'range', min: 1, max: 300, step: 1, default: 25, suffix: ' с' },
{
      key: 'length', label: 'Длина раунда', type: 'select', default: 10,
      options: [
        { value: 10, label: '10 вопросов' },
        { value: 20, label: '20 вопросов' },
        { value: 30, label: '30 вопросов' },
        { value: 0, label: 'Бесконечно' }
      ]
    },
    {
      key: 'difficulty', label: 'Сложность', hint: 'влияет на число вариантов, подсказки и эталон', type: 'select', default: 'normal',
      options: [
        { value: 'very-easy', label: 'Очень лёгкая — 2 варианта' },
        { value: 'easy', label: 'Лёгкая — 3 варианта' },
        { value: 'normal', label: 'Обычная — 4 варианта' },
        { value: 'hard', label: 'Сложная — 5 вариантов' },
        { value: 'very-hard', label: 'Очень сложная — 6 вариантов' },
        { value: 'random', label: 'Случайная' }
      ]
    },
    {
      key: 'optionCount', label: 'Вариантов ответа', hint: '0 — как задаёт сложность', type: 'select', default: 0,
      options: [
        { value: 0, label: 'По сложности' },
        { value: 2, label: '2' },
        { value: 3, label: '3' },
        { value: 4, label: '4' },
        { value: 5, label: '5' },
        { value: 6, label: '6' }
      ]
    },
    { key: 'corrector', label: 'Корректор ошибок', hint: 'объясняет ошибки и предлагает повторение', type: 'toggle', default: true },
    { key: 'showReference', label: 'Показывать шкалу', hint: 'эталонная колонка справа', type: 'toggle', default: true },
    { key: 'showFormulas', label: 'Показывать формулы', hint: 'химические составы в карточках', type: 'toggle', default: true },
    { key: 'facts', label: 'Факты после ответа', hint: 'короткая справка о минерале', type: 'toggle', default: true },
    { key: 'confetti', label: 'Конфетти', hint: 'за серии и удачные раунды', type: 'toggle', default: true },
    { key: 'autoNext', label: 'Автопереход', hint: 'сам открывает следующий вопрос', type: 'toggle', default: false },
    {
      key: 'mineralRealism', label: 'Реалистичность камня', hint: '0 — схема, 100 — детальный кристалл', type: 'range',
      min: 0, max: 100, step: 5, default: 70, suffix: '%'
    },
    {
      key: 'earthRealism', label: 'Реалистичность модели Земли', hint: 'схема, баланс или реалистичный глобус', type: 'select', default: 'balanced',
      options: [
        { value: 'schematic', label: 'Схема' },
        { value: 'balanced', label: 'Баланс' },
        { value: 'realistic', label: 'Реализм' }
      ]
    },
    { key: 'hideMineralImage', label: 'Скрывать камень', hint: 'в вопросах не показывать изображение минерала', type: 'toggle', default: false },
        {
      key: 'answerMode', label: 'Формат ответа', hint: 'варианты или ввод названия вручную', type: 'select', default: 'options',
      options: [
        { value: 'options', label: 'Варианты' },
        { value: 'input', label: 'Ввод руками' }
      ]
    },
    {
      key: 'testTopic', label: 'Тест: тема', type: 'select', default: 'mixed',
      options: [
        { value: 'mixed', label: 'Смешанный (всё)' },
        { value: 'minerals', label: 'Минералы' },
        { value: 'rocks', label: 'Горные породы' },
        { value: 'hardness', label: 'Твёрдость / шкала Мооса' },
        { value: 'formula', label: 'Формулы и состав' },
        { value: 'theory', label: 'Теория (классы, происхождение)' },
        { value: 'geology', label: 'Геология (процессы)' },
        { value: 'geography', label: 'География месторождений' },
        { value: 'olympiad', label: 'Олимпиадные задачи' }
      ]
    },
    {
      key: 'testClass', label: 'Тест: возраст / класс', type: 'select', default: 'general',
      options: [
        { value: 'general', label: 'Любой возраст' },
        { value: 'school-5-7', label: '5–7 класс · 10–13 лет' },
        { value: 'school-8-9', label: '8–9 класс · 13–16 лет' },
        { value: 'school-10-11', label: '10–11 класс · 16–18 лет' },
        { value: 'student', label: 'Студент / взрослый' },
        { value: 'olymp-school', label: 'Олимпиада · школьный этап' },
        { value: 'olymp-city', label: 'Олимпиада · муниципальный+' }
      ]
    },
    {
      key: 'testCount', label: 'Тест: вопросов', type: 'select', default: 10,
      options: [
        { value: 5, label: '5' },
        { value: 10, label: '10' },
        { value: 15, label: '15' },
        { value: 20, label: '20' },
        { value: 30, label: '30' },
        { value: 50, label: '50' },
        { value: 100, label: '100' }
      ]
    },
    {
      key: 'testDifficulty', label: 'Тест: сложность', type: 'select', default: 'normal',
      options: [
        { value: 'easy', label: 'Лёгкая — база' },
        { value: 'normal', label: 'Обычная — школа' },
        { value: 'hard', label: 'Сложная — старшие классы' },
        { value: 'olympiad', label: 'Олимпиадная' }
      ]
    },
    {
      key: 'testOptionCount', label: 'Тест: вариантов ответа', type: 'select', default: 4,
      options: [
        { value: 2, label: '2' },
        { value: 3, label: '3' },
        { value: 4, label: '4' }
      ]
    },
    {
      key: 'testSource', label: 'Тест: источник вопросов', type: 'select', default: 'curated',
      options: [
        { value: 'curated', label: 'Проверенные вручную' },
        { value: 'all', label: 'Все вопросы' },
        { value: 'auto', label: 'Автотренировка' }
      ]
    },
{
      key: 'guessPool', label: 'Пул «Угадая»', hint: 'сколько минералов участвует в раунде', type: 'select', default: 50,
      options: [
        { value: 10, label: '10 минералов' },
        { value: 25, label: '25 минералов' },
        { value: 50, label: '50 минералов' },
        { value: 100, label: '100 минералов' },
        { value: 150, label: '150 минералов' }
      ]
    },
    {
      key: 'guessDifficulty', label: 'Сложность «Угадай»', type: 'select', default: 'normal',
      options: [
        { value: 'very-easy', label: 'Очень лёгкая — 2 варианта' },
        { value: 'easy', label: 'Лёгкая — 3 варианта' },
        { value: 'normal', label: 'Обычная — 4 варианта' },
        { value: 'hard', label: 'Сложная — 5 вариантов' },
        { value: 'very-hard', label: 'Очень сложная — 6 вариантов' },
        { value: 'random', label: 'Случайная' }
      ]
    },
    { key: 'guessIncludeOutside', label: 'Минералы вне шкалы', hint: 'добавлять в пул всё разнообразие базы', type: 'toggle', default: true },
    {
      key: 'guessFactors', label: 'Факторы «Угадая»', hint: 'что показывать в описании вопроса', type: 'multi',
      default: ['description', 'hardness', 'class'],
      options: [
        { value: 'description', label: 'Описание' },
        { value: 'formula', label: 'Формула' },
        { value: 'hardness', label: 'Твёрдость' },
        { value: 'class', label: 'Класс' },
        { value: 'color', label: 'Цвет' },
        { value: 'where', label: 'Где встречается' },
        { value: 'use', label: 'Применение' }
      ]
    },
    {
      key: 'rocksDifficulty', label: 'Сложность «Горные породы»', type: 'select', default: 'normal',
      options: [
        { value: 'very-easy', label: 'Очень лёгкая — 2 варианта' },
        { value: 'easy', label: 'Лёгкая — 3 варианта' },
        { value: 'normal', label: 'Обычная — 4 варианта' },
        { value: 'hard', label: 'Сложная — 5 вариантов' },
        { value: 'very-hard', label: 'Очень сложная — 6 вариантов' },
        { value: 'random', label: 'Случайная' }
      ]
    },
    ];

  function clamp(n, min, max) {
    return Math.min(max, Math.max(min, n));
  }

  function normalize(def, raw) {
    switch (def.type) {
      case 'toggle':
        return typeof raw === 'boolean' ? raw : def.default;
      case 'range': {
        const n = Number(raw);
        if (!Number.isFinite(n)) return def.default;
        return clamp(n, def.min == null ? 0 : def.min, def.max == null ? 100 : def.max);
      }
      case 'select': {
        const ok = (def.options || []).some(function (o) { return String(o.value) === String(raw); });
        if (!ok) return def.default;
        const match = (def.options || []).find(function (o) { return String(o.value) === String(raw); });
        return match ? match.value : def.default;
      }
      case 'color':
        return /^#[0-9a-f]{6}$/i.test(String(raw)) ? raw : def.default;
      case 'multi': {
        const allowed = (def.options || []).map(function (o) { return String(o.value); });
        const list = Array.isArray(raw) ? raw.map(String).filter(function (v) { return allowed.indexOf(v) !== -1; }) : [];
        return list.length ? list : (Array.isArray(def.default) ? def.default.slice() : []);
      }
      default:
        return raw;
    }
  }

  function add(def) {
    if (!def || !def.key) throw new Error('Settings: нужен key');
    if (defs.has(def.key)) return defs.get(def.key);
    const normalized = Object.assign({ type: 'toggle', default: false }, def);
    defs.set(def.key, normalized);
    if (!(def.key in values)) values[def.key] = normalized.default;
    window.dispatchEvent(new CustomEvent('linemoosa:settings-schema', { detail: normalized }));
    return normalized;
  }

  function load() {
    let saved = {};
    try {
      saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') || {};
    } catch (e) { saved = {}; }
    defs.forEach(function (def, key) {
      values[key] = normalize(def, key in saved ? saved[key] : values[key]);
    });
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(values));
    } catch (e) { /* приватный режим — просто живём без сохранения */ }
  }

  function get(key) {
    return values[key];
  }

  function all() {
    return Object.assign({}, values);
  }

  function set(key, value) {
    const def = defs.get(key);
    if (!def) return value;
    const next = normalize(def, value);
    if (values[key] === next) return next;
    values[key] = next;
    save();
    const detail = { key: key, value: next, def: def };
    listeners.slice().forEach(function (fn) {
      try { fn(next, key, detail); } catch (e) { console.error(e); }
    });
    window.dispatchEvent(new CustomEvent('linemoosa:setting', { detail: detail }));
    return next;
  }

  function reset() {
    defs.forEach(function (def, key) { values[key] = def.default; });
    save();
    listeners.slice().forEach(function (fn) {
      try { fn(null, null, { reset: true }); } catch (e) { console.error(e); }
    });
  }

  function schema() {
    return Array.from(defs.values());
  }

  function subscribe(fn) {
    listeners.push(fn);
    return function () {
      const i = listeners.indexOf(fn);
      if (i >= 0) listeners.splice(i, 1);
    };
  }

  DEFAULTS.forEach(add);
  load();

  window.Settings = {
    add: add,
    schema: schema,
    get: get,
    set: set,
    all: all,
    reset: reset,
    subscribe: subscribe,
    storageKey: STORAGE_KEY
  };
})();
