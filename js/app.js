/* ============================================================
   LineMoosa · приложение
   Публичный API для расширений — window.LineMoosa.
   ============================================================ */
(function () {
  'use strict';

  /* ---------------- helpers ---------------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function clamp(n, min, max) { return Math.min(max, Math.max(min, n)); }
  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }
  function fmt(n) { return I18n.num(n); }

  const Store = {
    get: function (key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        return raw == null ? fallback : JSON.parse(raw);
      } catch (e) { return fallback; }
    },
    set: function (key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* no-op */ }
    }
  };

  const RANKS = [
    { min: 0, name: 'Песчинка' },
    { min: 80, name: 'Галька' },
    { min: 220, name: 'Кристалл' },
    { min: 450, name: 'Гранильщик' },
    { min: 800, name: 'Ювелир' },
    { min: 1300, name: 'Минералог' },
    { min: 2000, name: 'Мастер Мооса' },
    { min: 3000, name: 'Алмазный разум' }
  ];

  function difficultyLabel(value) { return I18n.difficulty(value); }

  function modeKind(id) {
    const mode = GameModes.get(id);
    return mode && mode.kind ? mode.kind : 'quiz';
  }

  function resolveDifficultyValue(value) {
    if (value === 'random') {
      const opts = ['very-easy','easy','normal','hard','very-hard'];
      return opts[Math.floor(Math.random() * opts.length)];
    }
    return value || 'normal';
  }

  function activeDifficulty() {
    if (state.mode === 'guess') return resolveDifficultyValue(Settings.get('guessDifficulty') || 'normal');
    if (state.mode === 'rocks') return resolveDifficultyValue(Settings.get('rocksDifficulty') || 'normal');
    return resolveDifficultyValue(Settings.get('difficulty') || 'normal');
  }

  const KEYS = {
    theme: 'linemoosa.theme',
    mode: 'linemoosa.mode',
    accent: 'linemoosa.accent',
    stats: 'linemoosa.stats.v1',
    favorites: 'linemoosa.favorites.v1',
    recent: 'linemoosa.recent.v1',
    course: 'linemoosa.course.v1'
  };

  /* ---------------- stats ---------------- */
  function freshStats() {
    return { answered: 0, correct: 0, bestStreak: 0, xp: 0, rounds: 0, modes: {} };
  }

  function normalizeStats(raw) {
    const base = freshStats();
    if (!raw || typeof raw !== 'object') return base;
    base.answered = Number(raw.answered) || 0;
    base.correct = Number(raw.correct) || 0;
    base.bestStreak = Number(raw.bestStreak) || 0;
    base.xp = Number(raw.xp) || 0;
    base.rounds = Number(raw.rounds) || 0;
    if (raw.modes && typeof raw.modes === 'object') {
      Object.keys(raw.modes).forEach(function (key) {
        const entry = raw.modes[key] || {};
        base.modes[key] = {
          played: Number(entry.played) || 0,
          correct: Number(entry.correct) || 0
        };
      });
    }
    return base;
  }

  let stats = normalizeStats(Store.get(KEYS.stats, null));

  function saveStats() { Store.set(KEYS.stats, stats); }

  function levelInfo(xp) {
    let i = 0;
    while (i + 1 < RANKS.length && xp >= RANKS[i + 1].min) i++;
    const current = RANKS[i];
    const next = RANKS[i + 1] || null;
    const span = next ? next.min - current.min : 1;
    return {
      level: i + 1,
      name: I18n.rankName(i, current.name),
      nextAt: next ? next.min : null,
      progress: next ? clamp((xp - current.min) / span, 0, 1) : 1,
      remaining: next ? Math.max(0, next.min - xp) : 0
    };
  }

  /* ---------------- курс ---------------- */
  function courseDefaultSelected() {
    const selected = {};
    const data = window.CourseData;
    if (data && Array.isArray(data.topics)) {
      data.topics.forEach(function (topic) {
        (topic.subtopics || []).forEach(function (sub) { selected[sub.id] = true; });
      });
    }
    return selected;
  }

  function normalizeCourseState(raw) {
    const out = { selected: {}, marks: {}, filter: 'all', updatedAt: '' };
    if (!raw || typeof raw !== 'object') {
      out.selected = courseDefaultSelected();
      return out;
    }
    if (raw.selected && typeof raw.selected === 'object') {
      Object.keys(raw.selected).forEach(function (key) { if (raw.selected[key]) out.selected[key] = true; });
    } else {
      out.selected = courseDefaultSelected();
    }
    if (raw.marks && typeof raw.marks === 'object') {
      Object.keys(raw.marks).forEach(function (key) {
        if (raw.marks[key] === 'known' || raw.marks[key] === 'unknown') out.marks[key] = raw.marks[key];
      });
    }
    if (['all', 'known', 'unknown', 'unmarked'].indexOf(raw.filter) !== -1) out.filter = raw.filter;
    if (raw.updatedAt) out.updatedAt = raw.updatedAt;
    return out;
  }

  const courseState = normalizeCourseState(Store.get(KEYS.course, null));
  const courseOpen = {};
  let courseCatalogCache = null;

  function saveCourse() {
    courseState.updatedAt = new Date().toISOString();
    Store.set(KEYS.course, courseState);
  }

  function courseCatalog() {
    if (courseCatalogCache) return courseCatalogCache;
    const topics = [];
    const data = window.CourseData;
    if (data && Array.isArray(data.topics)) {
      data.topics.forEach(function (topic) {
        topics.push({
          id: 'course:' + topic.id,
          source: 'course',
          title: topic.title,
          subtopics: (topic.subtopics || []).map(function (sub) {
            return {
              id: sub.id,
              title: sub.title,
              cards: (sub.cards || []).map(function (card) {
                return {
                  id: 'course:' + card.id,
                  title: card.title,
                  summary: card.summary,
                  body: card.body,
                  facts: card.facts || [],
                  subtopicId: sub.id,
                  subtopicTitle: sub.title
                };
              })
            };
          })
        });
      });
    }
    const ref = window.ReferenceData;
    if (ref && Array.isArray(ref.sections)) {
      ref.sections.forEach(function (section) {
        const cards = (section.items || []).map(function (item) {
          return {
            id: 'ref:' + item.id,
            title: item.title,
            summary: item.definition || item.short || ['', ''],
            body: item.body || item.short || ['', ''],
            facts: item.facts || [],
            subtopicId: 'ref:' + section.id,
            subtopicTitle: section.title
          };
        });
        topics.push({
          id: 'ref:' + section.id,
          source: 'ref',
          title: section.title,
          subtopics: [{ id: 'ref:' + section.id, title: section.title, cards: cards }]
        });
      });
    }
    courseCatalogCache = { topics: topics };
    return courseCatalogCache;
  }

  function courseSelectedCards() {
    const catalog = courseCatalog();
    const list = [];
    catalog.topics.forEach(function (topic) {
      topic.subtopics.forEach(function (sub) {
        if (!courseState.selected[sub.id]) return;
        sub.cards.forEach(function (card) {
          list.push(Object.assign({ topicTitle: topic.title, topicId: topic.id }, card));
        });
      });
    });
    return list;
  }

  function courseStats() {
    const all = courseSelectedCards();
    const counts = { all: all.length, known: 0, unknown: 0, unmarked: 0 };
    all.forEach(function (card) {
      const mark = courseState.marks[card.id];
      if (mark === 'known') counts.known += 1;
      else if (mark === 'unknown') counts.unknown += 1;
      else counts.unmarked += 1;
    });
    return { all: all, counts: counts };
  }

  function courseCardMatches(cardId, mark, filter) {
    if (filter === 'all') return true;
    if (filter === 'known') return mark === 'known';
    if (filter === 'unknown') return mark === 'unknown';
    return !mark;
  }

  /* ---------------- состояние ---------------- */
  const state = {
    mode: Store.get(KEYS.mode, 'hardness'),
    index: 0,
    total: 10,
    correct: 0,
    answered: 0,
    streak: 0,
    roundBest: 0,
    score: 0,
    roundXp: 0,
    lastPoints: 0,
    current: null,
    answeredFlag: false,
    roundActive: false,
    showingResults: false,
    hintUsed: false,
    refPeeked: false,
    refPeeking: false,
    timerTotal: 0,
    timeLeft: 0,
    timerId: null,
    timerPaused: false,
    autoId: null,
    lastId: null,
    lastTick: null,
    difficulty: Settings.get('difficulty') || 'normal',
    guessPoolMinerals: null,
    studyTab: 'scale',
    studyQuery: '',
    studyGroup: 'all',
    studyScope: 'all',
    studySort: 'hardness',
    studyRockQuery: '',
    studyRockType: 'all',
    studyRockSort: 'popularity',
    globalQuery: '',
    olympMode: 'feed',
    olympIndex: 0,
    olympDeck: null,
    geoEra: 'palaeozoic',
    geoPeriod: 'cambrian',
    earthMode: 'structure',
    earthView: 'globe',
    earthSelected: 'shape:geoid',
    earthRealism: Settings.get('earthRealism') || 'balanced',
    earthYaw: -20,
    earthPitch: -8,
    earthDragAt: 0,
    studyCompareA: 'talc',
    studyCompareB: 'diamond',
    customIds: [],
    mistakes: [],
    topicStats: {},
    favorites: Store.get('linemoosa.favorites.v1', []),
    recent: Store.get('linemoosa.recent.v1', [])
  };

  if (!GameModes.get(state.mode)) state.mode = 'hardness';

  /* ---------------- звук ---------------- */
  const Sound = (function () {
    let ctx = null;
    let enabled = true;
    let volume = 0.55;

    function ensure() {
      if (!enabled) return null;
      if (!ctx) {
        try {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (!AC) return null;
          ctx = new AC();
        } catch (e) { return null; }
      }
      if (ctx.state === 'suspended') ctx.resume();
      return ctx;
    }

    function tone(freq, delay, duration, type, gainValue) {
      const c = ensure();
      if (!c) return;
      const t = c.currentTime + (delay || 0);
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, (gainValue || 0.1) * volume), t + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(t);
      osc.stop(t + duration + 0.03);
    }

    return {
      setEnabled: function (value) { enabled = !!value; },
      setVolume: function (value) { volume = clamp(Number(value) / 100, 0, 1); },
      isEnabled: function () { return enabled; },
      click: function () { tone(560, 0, 0.045, 'sine', 0.035); },
      correct: function () {
        tone(523.25, 0, 0.12, 'sine', 0.11);
        tone(659.25, 0.085, 0.13, 'sine', 0.1);
        tone(783.99, 0.17, 0.2, 'sine', 0.09);
      },
      wrong: function () {
        tone(196, 0, 0.16, 'sawtooth', 0.055);
        tone(146.8, 0.1, 0.22, 'sawtooth', 0.045);
      },
      hint: function () { tone(740, 0, 0.09, 'triangle', 0.05); },
      tick: function () { tone(880, 0, 0.035, 'square', 0.018); },
      win: function () {
        [523.25, 659.25, 783.99, 1046.5].forEach(function (f, i) {
          tone(f, i * 0.085, 0.22, 'triangle', 0.08);
        });
      }
    };
  })();

  /* ---------------- звук из настроек ---------------- */
  Sound.setEnabled(Settings.get('sound') !== false);
  Sound.setVolume(Settings.get('volume'));

  /* ---------------- темы ---------------- */
  let activeThemeId = Store.get(KEYS.theme, '');
  if (!activeThemeId || !ThemeKit.get(activeThemeId)) {
    const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
    const pool = ThemeKit.list().filter(function (t) { return prefersLight ? t.scheme === 'light' : t.scheme === 'dark'; });
    const pick = (pool.length ? pool : ThemeKit.list())[Math.floor(Math.random() * (pool.length || 1))];
    activeThemeId = pick ? pick.id : 'aurora';
  }
  let accentOverride = Store.get(KEYS.accent, '') || '';
  if (!/^#[0-9a-f]{6}$/i.test(accentOverride)) accentOverride = '';

  function hexToRgb(hex) {
    const match = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return match ? { r: parseInt(match[1], 16), g: parseInt(match[2], 16), b: parseInt(match[3], 16) } : null;
  }

  function readableInk(hex) {
    const rgb = hexToRgb(hex);
    if (!rgb) return '#ffffff';
    const luminance = (0.2126 * rgb.r + 0.7152 * rgb.g + 0.0722 * rgb.b) / 255;
    return luminance > 0.62 ? '#0d0d10' : '#ffffff';
  }

  function applyAccent() {
    const theme = ThemeKit.current() || ThemeKit.get('aurora');
    if (!theme) return;
    const root = document.documentElement;
    const accent = accentOverride || theme.tokens['--accent'];
    root.style.setProperty('--accent', accent);
    root.style.setProperty('--accent-ink', accentOverride ? readableInk(accent) : theme.tokens['--accent-ink']);
    const picker = $('#accentPicker');
    if (picker && /^#[0-9a-f]{6}$/i.test(accent)) picker.value = accent;
  }

  function updateThemeCards() {
    $$('.theme-card').forEach(function (card) {
      const isActive = card.dataset.theme === activeThemeId;
      card.classList.toggle('is-active', isActive);
      card.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });
  }

  function applyTheme(id, announce) {
    const theme = ThemeKit.get(id);
    if (!theme) return;
    ThemeKit.apply(theme.id);
    activeThemeId = theme.id;
    Store.set(KEYS.theme, theme.id);
    applyAccent();
    updateThemeCards();
    if (announce) toast(I18n.t('theme.toast', 'Тема: {name}', { name: I18n.themeLabel(theme) }));
  }

  function buildThemeGrid() {
    const grid = $('#themeGrid');
    if (!grid) return;
    grid.innerHTML = ThemeKit.list().map(function (theme) {
      const t = theme.tokens;
      return '<button class="theme-card" type="button" data-theme="' + esc(theme.id) + '" aria-pressed="false">' +
        '<span class="theme-card__preview" style="background:' + ThemeKit.preview(theme) + '">' +
        '<i style="background:' + t['--accent'] + '"></i>' +
        '<i style="background:' + t['--accent-2'] + '"></i>' +
        '<span class="theme-card__check">✓</span>' +
        '</span>' +
        '<span class="theme-card__meta"><strong>' + esc(I18n.themeLabel(theme)) + '</strong><small>' + esc(I18n.themeVibe(theme)) + '</small></span>' +
        '</button>';
    }).join('');
    updateThemeCards();
  }

  function randomTheme() {
    const options = ThemeKit.list().filter(function (t) { return t.id !== activeThemeId; });
    if (!options.length) return;
    const theme = options[Math.floor(Math.random() * options.length)];
    applyTheme(theme.id, true);
    Sound.click();
  }

  function cycleTheme() {
    const list = ThemeKit.list();
    const index = list.findIndex(function (t) { return t.id === activeThemeId; });
    const next = list[(index + 1) % list.length];
    applyTheme(next.id, true);
    Sound.click();
  }

  /* ---------------- конфетти ---------------- */
  const fxCanvas = $('#fx');
  const fx = fxCanvas.getContext('2d');
  let particles = [];
  let fxRaf = null;
  let dpr = Math.min(2, window.devicePixelRatio || 1);

  function resizeFx() {
    dpr = Math.min(2, window.devicePixelRatio || 1);
    fxCanvas.width = Math.floor(window.innerWidth * dpr);
    fxCanvas.height = Math.floor(window.innerHeight * dpr);
    fxCanvas.style.width = window.innerWidth + 'px';
    fxCanvas.style.height = window.innerHeight + 'px';
    fx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function fxColors() {
    const cs = getComputedStyle(document.documentElement);
    return [
      cs.getPropertyValue('--accent').trim() || '#7c5cff',
      cs.getPropertyValue('--accent-2').trim() || '#2ee6a8',
      cs.getPropertyValue('--good').trim() || '#3ee08a',
      '#ffffff'
    ];
  }

  function confetti(count) {
    if (!Settings.get('confetti')) return;
    if (document.body.dataset.motion === 'none') return;
    const colors = fxColors();
    const n = count || 90;
    for (let i = 0; i < n; i++) {
      particles.push({
        x: window.innerWidth * (0.2 + Math.random() * 0.6),
        y: -20 - Math.random() * 120,
        vx: (Math.random() - 0.5) * 4.5,
        vy: 2 + Math.random() * 3.5,
        w: 4 + Math.random() * 6,
        h: 7 + Math.random() * 8,
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.22,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 1
      });
    }
    if (!fxRaf) fxRaf = requestAnimationFrame(stepFx);
  }

  function stepFx() {
    fx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    particles.forEach(function (p) {
      p.vy += 0.055;
      p.vx *= 0.995;
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vr;
      if (p.y > window.innerHeight + 40) p.life = 0;
      if (p.life > 0) {
        fx.save();
        fx.translate(p.x, p.y);
        fx.rotate(p.rot);
        fx.globalAlpha = Math.min(1, p.life);
        fx.fillStyle = p.color;
        fx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        fx.restore();
      }
    });
    particles = particles.filter(function (p) { return p.life > 0; });
    if (particles.length) {
      fxRaf = requestAnimationFrame(stepFx);
    } else {
      fxRaf = null;
      fx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
  }

  resizeFx();
  window.addEventListener('resize', resizeFx);

  /* ---------------- тосты ---------------- */
  let toastTimer = null;
  function toast(message) {
    const el = $('#toast');
    if (!el) return;
    el.textContent = message;
    el.classList.add('is-on');
    clearTimeout(toastTimer);
    const duration = clamp(String(message).length * 42, 2200, 6500);
    toastTimer = setTimeout(function () { el.classList.remove('is-on'); }, duration);
  }

  /* ---------------- шкала-эталон ---------------- */
  function buildScale() {
    const scale = $('#scale');
    if (!scale) return;
    const minerals = MineralDB.quiz().slice().sort(function (a, b) { return a.hardness - b.hardness; });
    scale.innerHTML = minerals.map(function (m) {
      return '<li><button class="scale__row" type="button" data-min="' + esc(m.id) + '" title="' + esc(m.formula) + '">' +
        '<span class="scale__num" style="--min-color:' + m.color + '">' + fmt(m.hardness) + '</span>' +
        '<span class="scale__name">' + esc(m.name) + '</span>' +
        '<span class="scale__h">' + fmt(m.hardness) + '</span>' +
        '</button></li>';
    }).join('');
  }

  /* ---------------- режимы ---------------- */
  function buildModeChips() {
    const box = $('#modes');
    if (!box) return;
    box.innerHTML = GameModes.list().map(function (mode) {
      const cls = mode.kind === 'study' ? ' mode-chip--study' : mode.kind === 'config' ? ' mode-chip--config' : '';
      return '<button class="mode-chip' + cls + '" type="button" role="tab" data-mode="' + esc(mode.id) +
        '" title="' + esc(I18n.modeDescription(mode)) + '">' + esc(I18n.modeName(mode)) + '</button>';
    }).join('');
    updateModeChips();
  }

  function updateModeChips() {
    $$('.mode-chip').forEach(function (chip) {
      const active = chip.dataset.mode === state.mode;
      chip.classList.toggle('is-active', active);
      chip.setAttribute('aria-selected', active ? 'true' : 'false');
    });
  }

  /* ---------------- настройки UI ---------------- */
  function buildSettingsForm() {
    const form = $('#settingsForm');
    if (!form) return;
    form.innerHTML = Settings.schema().map(function (def) {
      const value = Settings.get(def.key);
      const label = I18n.settingLabel(def);
      const hint = I18n.settingHint(def);
      let control = '';

      if (def.type === 'toggle') {
        control = '<button class="switch" type="button" role="switch" data-setting="' + esc(def.key) + '" aria-checked="' +
          (value ? 'true' : 'false') + '" aria-label="' + esc(label) + '"></button>';
      } else if (def.type === 'select') {
        control = '<div class="select-wrap"><select class="select" data-setting="' + esc(def.key) + '">' +
          (def.options || []).map(function (option) {
            const selected = String(option.value) === String(value) ? ' selected' : '';
            return '<option value="' + esc(option.value) + '"' + selected + '>' + esc(I18n.settingOption(def, option)) + '</option>';
          }).join('') + '</select></div>';
      } else if (def.type === 'range') {
        control = '<div class="range-wrap"><input type="range" data-setting="' + esc(def.key) + '" min="' +
          (def.min == null ? 0 : def.min) + '" max="' + (def.max == null ? 100 : def.max) + '" step="' +
          (def.step == null ? 1 : def.step) + '" value="' + esc(value) + '">' +
          '<output data-out="' + esc(def.key) + '">' + esc(value) + esc(def.suffix || '') + '</output></div>';
      } else if (def.type === 'color') {
        control = '<input type="color" data-setting="' + esc(def.key) + '" value="' + esc(value) + '">';
      } else if (def.type === 'multi') {
        control = '<div class="multi-chips" data-setting="' + esc(def.key) + '">' +
          (def.options || []).map(function (option) {
            const on = Array.isArray(value) && value.indexOf(option.value) !== -1;
            return '<button type="button" class="multi-chip' + (on ? ' is-on' : '') + '" data-multi-value="' +
              esc(option.value) + '" aria-pressed="' + (on ? 'true' : 'false') + '">' + esc(I18n.settingOption(def, option)) + '</button>';
          }).join('') + '</div>';
      }

      return '<div class="set-row" data-row="' + esc(def.key) + '">' +
        '<div class="set-row__label"><strong>' + esc(label) + '</strong>' +
        (hint ? '<small>' + esc(hint) + '</small>' : '') +
        '</div><div class="set-row__control">' + control + '</div></div>';
    }).join('');
    syncAllControls();
  }

  function syncControl(key) {
    const form = $('#settingsForm');
    if (!form) return;
    const el = form.querySelector('[data-setting="' + key + '"]');
    if (!el) return;
    const value = Settings.get(key);
    if (el.classList.contains('switch')) {
      el.setAttribute('aria-checked', value ? 'true' : 'false');
    } else if (el.tagName === 'SELECT') {
      el.value = String(value);
    } else if (el.type === 'range') {
      el.value = value;
      const out = form.querySelector('[data-out="' + key + '"]');
      const def = Settings.schema().find(function (d) { return d.key === key; });
      if (out) out.textContent = value + (def && def.suffix ? def.suffix : '');
    } else if (el.type === 'color') {
      el.value = value;
    } else if (el.classList.contains('multi-chips')) {
      const selected = Array.isArray(value) ? value : [];
      $$('[data-multi-value]', el).forEach(function (chip) {
        const on = selected.indexOf(chip.dataset.multiValue) !== -1;
        chip.classList.toggle('is-on', on);
        chip.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
    }
  }

  function syncAllControls() {
    Settings.schema().forEach(function (def) { syncControl(def.key); });
  }

  function updateSoundButton() {
    const btn = $('#btnSound');
    if (!btn) return;
    const enabled = Settings.get('sound') !== false;
    btn.classList.toggle('is-muted', !enabled);
    btn.setAttribute('aria-pressed', enabled ? 'true' : 'false');
    btn.title = enabled ? I18n.t('sound.onTitle', 'Звук включён (S)') : I18n.t('sound.offTitle', 'Звук выключен (S)');
  }

  function updateRealismButton() {
    const value = clamp(Number(Settings.get('mineralRealism')) || 0, 0, 100);
    const label = $('#realismValue');
    const popValue = $('#realismPopValue');
    const range = $('#realismRange');
    if (label) label.textContent = Math.round(value) + '%';
    if (popValue) popValue.textContent = Math.round(value) + '%';
    if (range && String(range.value) !== String(value)) range.value = value;
  }

  function setRealism(value) {
    Settings.set('mineralRealism', value);
    updateRealismButton();
    refreshRealismVisual();
  }

  function toggleRealismPop(show) {
    const pop = $('#realismPop');
    const btn = $('#btnRealism');
    if (!pop || !btn) return;
    const open = show == null ? pop.hidden : show;
    pop.hidden = !open;
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) {
      updateRealismButton();
      const range = $('#realismRange');
      if (range) range.focus({ preventScroll: true });
    }
  }

  function refreshRealismVisual() {
    if (modeKind(state.mode) === 'study') {
      renderStudy();
      return;
    }
    if (!state.roundActive || state.showingResults || !state.current) return;
    if (modeKind(state.mode) === 'config') return;
    const body = $('#qBody');
    if (body) body.innerHTML = renderDisplay(state.current);
  }

  let refPeekTimeout = null;
  let referenceIndexCache = null;
  let mineralCardCache = { lang: '', map: {} };
  let rockCardCache = { lang: '', map: {} };
  let mineralHaystackCache = { lang: '', map: {} };
  let rockHaystackCache = { lang: '', map: {} };
  let olympTouch = null;

  function hideRefPeek() {
    state.refPeeking = false;
    const refPanel = $('#refPanel');
    if (refPanel) refPanel.classList.remove('is-peeked');
    updateRefLock();
  }

  function resetRefPeek() {
    state.refPeeked = false;
    state.refPeeking = false;
    if (refPeekTimeout) { clearTimeout(refPeekTimeout); refPeekTimeout = null; }
    const refPanel = $('#refPanel');
    if (refPanel) refPanel.classList.remove('is-peeked');
    updateRefLock();
  }

  function updateRefLock() {
    const panel = $('#refPanel');
    if (!panel) return;
    const isQuiz = modeKind(state.mode) === 'quiz';
    panel.classList.toggle('is-off', !Settings.get('showReference'));
    panel.classList.toggle('is-locked', isQuiz && state.roundActive && !state.refPeeking);
    panel.classList.toggle('is-peek-used', !!state.refPeeked);
  }

  function syncHintButton() {
    const btn = $('#btnHint');
    if (!btn) return;
    const hard = activeDifficulty() === 'hard';
    btn.disabled = !state.roundActive || state.answeredFlag || state.hintUsed || hard;
    btn.title = hard ? I18n.t('hint.btnTitleHard', 'В сложном режиме подсказки отключены') : I18n.t('hint.btnTitle', 'Подсказка уменьшит награду вдвое (H)');
  }

  /* ---------------- статистика UI ---------------- */
  function renderStats() {
    const info = levelInfo(stats.xp);
    const accuracy = stats.answered ? Math.round((stats.correct / stats.answered) * 100) : null;

    $('#hudStreak').textContent = state.streak;
    $('#hudBest').textContent = stats.bestStreak;
    $('#hudLevel').textContent = info.level;
    $('#hudLevelName').textContent = info.name;

    $('#levelNumber').textContent = info.level;
    $('#levelCaption').textContent = info.name;
    $('#levelXP').textContent = info.nextAt
      ? I18n.t('level.captionNext', '{xp} XP · до следующего {remaining}', { xp: stats.xp, remaining: info.remaining })
      : I18n.t('level.captionMax', '{xp} XP · максимум', { xp: stats.xp });

    const circumference = 163.36;
    const ring = $('#levelRing');
    if (ring) ring.style.strokeDashoffset = String(circumference * (1 - info.progress));

    $('#statAnswered').textContent = stats.answered;
    $('#statAccuracy').textContent = accuracy == null ? '—' : accuracy + '%';
    $('#statStreak').textContent = stats.bestStreak;

    renderMobileDock();
    renderStatsDetail();
  }

  function renderStatsDetail() {
    const box = $('#statsDetail');
    if (!box) return;
    const info = levelInfo(stats.xp);
    const accuracy = stats.answered ? Math.round((stats.correct / stats.answered) * 100) : null;

    const modesHtml = GameModes.list().map(function (mode) {
      const entry = stats.modes[mode.id] || { played: 0, correct: 0 };
      const percent = entry.played ? Math.round((entry.correct / entry.played) * 100) : 0;
      return '<div class="mode-stat">' +
        '<div class="mode-stat__top"><strong>' + esc(I18n.modeName(mode)) + '</strong>' +
        '<span>' + entry.correct + ' / ' + entry.played + ' · ' + percent + '%</span></div>' +
        '<div class="mode-stat__bar"><i style="width:' + percent + '%"></i></div>' +
        '</div>';
    }).join('');

    box.innerHTML =
      '<div class="stat-grid">' +
      '<div class="stat-card"><span>' + esc(I18n.t('stats.answers', 'ответов')) + '</span><strong>' + stats.answered + '</strong></div>' +
      '<div class="stat-card"><span>' + esc(I18n.t('stats.accuracy', 'точность')) + '</span><strong>' + (accuracy == null ? '—' : accuracy + '%') + '</strong></div>' +
      '<div class="stat-card"><span>' + esc(I18n.t('stats.bestStreak', 'лучшая серия')) + '</span><strong>' + stats.bestStreak + '</strong></div>' +
      '<div class="stat-card"><span>' + esc(I18n.t('stats.rounds', 'раундов')) + '</span><strong>' + stats.rounds + '</strong></div>' +
      '</div>' +
      '<div class="xp-block">' +
      '<div class="xp-block__top"><strong>' + esc(info.name) + '</strong><span>' + stats.xp + ' XP</span></div>' +
      '<div class="xp-bar"><i style="width:' + Math.round(info.progress * 100) + '%"></i></div>' +
      '<div class="xp-block__top" style="margin-top:7px"><span>' + esc(I18n.t('level.of', 'уровень {level} из {total}', { level: info.level, total: RANKS.length })) + '</span>' +
      '<span>' + (info.nextAt ? esc(I18n.t('level.next', 'ещё {remaining} XP', { remaining: info.remaining })) : esc(I18n.t('level.max', 'потолок'))) + '</span></div>' +
      '</div>' +
      '<div class="section-title"><h3>' + esc(I18n.t('stats.byMode', 'По режимам')) + '</h3><p>' + esc(I18n.t('stats.byModeSub', 'Точность в каждом режиме тренировки.')) + '</p></div>' +
      modesHtml +
      '<button class="danger-btn" type="button" data-reset-stats>' + esc(I18n.t('stats.reset', 'Сбросить статистику')) + '</button>';
  }

  /* ---------------- рендер вопроса ---------------- */
  let gemSeq = 0;

  function hashSeed(text) {
    let h = 2166136261;
    for (let i = 0; i < text.length; i++) {
      h ^= text.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function makeRandom(seed) {
    let value = seed >>> 0;
    return function () {
      value += 0x6D2B79F5;
      let t = value;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function shadeColor(hex, factor) {
    const raw = String(hex || '#8a8a8a').replace('#', '');
    const full = raw.length === 3 ? raw.split('').map(function (c) { return c + c; }).join('') : raw;
    const num = parseInt(full, 16);
    if (!isFinite(num)) return hex || '#8a8a8a';
    const r = clamp(Math.round(((num >> 16) & 255) * factor), 0, 255);
    const g = clamp(Math.round(((num >> 8) & 255) * factor), 0, 255);
    const b = clamp(Math.round((num & 255) * factor), 0, 255);
    return '#' + [r, g, b].map(function (v) { return v.toString(16).padStart(2, '0'); }).join('');
  }

  const HABITS = {
    prism: ['quartz', 'amethyst', 'topaz', 'beryl', 'tourmaline', 'apatite', 'orthoclase', 'feldspar',
      'zircon', 'rutile', 'scapolite', 'vesuvianite', 'danburite', 'prehnite', 'laumontite', 'natrolite'],
    cube: ['halite', 'galena', 'pyrite', 'fluorite', 'diamond', 'spinel', 'magnetite', 'chromite',
      'cuprite', 'silver', 'gold', 'copper', 'platinum', 'galena', 'sphalerite', 'cobaltite'],
    rhomb: ['calcite', 'dolomite', 'siderite', 'magnesite', 'rhodochrosite', 'smithsonite', 'corundum',
      'hematite', 'ilmenite', 'wulfenite', 'vanadinite', 'crocoite'],
    plate: ['graphite', 'molybdenite', 'biotite', 'muscovite', 'chlorite', 'hematite', 'lepidocrocite',
      'gypsum', 'kaolinite', 'pyrophyllite', 'talc'],
    nugget: ['gold', 'copper', 'silver', 'platinum', 'bismuth', 'sulfur']
  };

  function habitFor(mineral) {
    const id = String(mineral.id || '');
    if (HABITS.nugget.indexOf(id) !== -1) return 'nugget';
    if (HABITS.prism.indexOf(id) !== -1) return 'prism';
    if (HABITS.cube.indexOf(id) !== -1) return 'cube';
    if (HABITS.rhomb.indexOf(id) !== -1) return 'rhomb';
    if (HABITS.plate.indexOf(id) !== -1) return 'plate';
    if (typeof mineral.hardness === 'number' && mineral.hardness <= 2.5) return 'nugget';
    return 'gem';
  }

  function matrixSvg(id, detail) {
    return '<path d="M14,100 C28,92 40,96 52,92 C68,87 82,94 106,88 L108,112 L12,112 Z" fill="url(#' + id + 'm)" opacity="' + (detail ? '0.95' : '0.7') + '"/>' +
      '<ellipse cx="60" cy="108" rx="38" ry="7" fill="#000" opacity="0.28"/>';
  }

  function prismSvg(id, detail) {
    return '<polygon points="60,8 79,27 79,84 60,103 41,84 41,27" fill="url(#' + id + ')" stroke="rgba(255,255,255,.58)" stroke-width="1.5"' + (detail ? ' stroke-linejoin="round"' : '') + '/>' +
      '<polygon points="60,8 79,27 60,39 41,27" fill="url(#' + id + 'l)" opacity="0.82"/>' +
      '<polygon points="60,39 79,27 79,84 60,103" fill="#000" opacity="0.16"/>' +
      '<polygon points="41,27 60,39 60,103 41,84" fill="#fff" opacity="0.07"/>' +
      '<line x1="60" y1="39" x2="60" y2="103" stroke="rgba(255,255,255,.35)" stroke-width="1"/>' +
      '<line x1="41" y1="27" x2="60" y2="39" stroke="rgba(255,255,255,.5)" stroke-width="1"/>' +
      '<line x1="79" y1="27" x2="60" y2="39" stroke="rgba(255,255,255,.38)" stroke-width="1"/>' +
      (detail ? '<path d="M52,48 L48,68 L54,86" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="1"/>' +
        '<path d="M67,42 L70,62" fill="none" stroke="rgba(0,0,0,.2)" stroke-width="1.2"/>' : '');
  }

  function cubeSvg(id, detail) {
    return '<polygon points="60,16 101,38 60,60 19,38" fill="url(#' + id + 'l)"/>' +
      '<polygon points="60,16 101,38 60,60 19,38" fill="url(#' + id + ')" opacity="0.55"/>' +
      '<polygon points="19,38 60,60 60,104 19,82" fill="url(#' + id + ')" opacity="0.92"/>' +
      '<polygon points="101,38 60,60 60,104 101,82" fill="url(#' + id + 'd)" opacity="0.88"/>' +
      '<polygon points="19,38 60,60 60,104 19,82" fill="#fff" opacity="0.08"/>' +
      '<polyline points="19,38 60,60 101,38" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="1.2"/>' +
      '<line x1="60" y1="60" x2="60" y2="104" stroke="rgba(255,255,255,.42)" stroke-width="1.1"/>' +
      (detail ? '<polygon points="60,22 92,39 60,55 28,39" fill="url(#' + id + 's)" opacity="0.5"/>' +
        '<path d="M38,48 L34,72 L40,92" fill="none" stroke="rgba(255,255,255,.18)" stroke-width="1"/>' : '');
  }

  function rhombSvg(id, detail) {
    return '<polygon points="60,9 88,33 78,91 60,105 42,91 32,33" fill="url(#' + id + ')" stroke="rgba(255,255,255,.55)" stroke-width="1.4"/>' +
      '<polygon points="60,9 88,33 60,47 32,33" fill="url(#' + id + 'l)" opacity="0.72"/>' +
      '<polygon points="60,47 88,33 78,91 60,105" fill="#000" opacity="0.15"/>' +
      '<polygon points="32,33 60,47 60,105 42,91" fill="#fff" opacity="0.08"/>' +
      '<line x1="60" y1="47" x2="60" y2="105" stroke="rgba(255,255,255,.32)" stroke-width="1"/>' +
      '<line x1="32" y1="33" x2="60" y2="47" stroke="rgba(255,255,255,.45)" stroke-width="1"/>' +
      '<line x1="88" y1="33" x2="60" y2="47" stroke="rgba(255,255,255,.35)" stroke-width="1"/>' +
      (detail ? '<path d="M48,46 L43,72 L50,92" fill="none" stroke="rgba(255,255,255,.24)" stroke-width="1"/>' +
        '<path d="M69,36 L73,62 L68,80" fill="none" stroke="rgba(0,0,0,.18)" stroke-width="1.1"/>' : '');
  }

  function plateSvg(id, detail) {
    return '<polygon points="60,20 99,38 99,52 60,70 21,52 21,38" fill="url(#' + id + ')" opacity="0.92" stroke="rgba(255,255,255,.38)" stroke-width="1"/>' +
      '<polygon points="60,38 108,56 108,68 60,86 12,68 12,56" fill="url(#' + id + ')" opacity="0.78" stroke="rgba(255,255,255,.3)" stroke-width="1"/>' +
      '<polygon points="60,58 91,72 91,84 60,98 29,84 29,72" fill="url(#' + id + ')" opacity="0.66" stroke="rgba(255,255,255,.25)" stroke-width="1"/>' +
      '<polygon points="60,20 99,38 60,56 21,38" fill="url(#' + id + 'l)" opacity="0.45"/>' +
      '<line x1="21" y1="52" x2="60" y2="70" stroke="rgba(255,255,255,.25)" stroke-width="1"/>' +
      '<line x1="60" y1="38" x2="60" y2="56" stroke="rgba(255,255,255,.3)" stroke-width="1"/>' +
      (detail ? '<line x1="42" y1="31" x2="78" y2="46" stroke="rgba(255,255,255,.2)" stroke-width="0.9"/>' +
        '<line x1="38" y1="62" x2="82" y2="78" stroke="rgba(0,0,0,.16)" stroke-width="1"/>' : '');
  }

  function nuggetSvg(id, detail) {
    return '<path d="M31,48 C34,28 54,18 72,24 C91,30 102,46 98,64 C95,86 78,99 58,97 C38,95 21,80 22,63 C22,57 25,52 31,48 Z" fill="url(#' + id + ')" stroke="rgba(255,255,255,.35)" stroke-width="1.3"/>' +
      '<path d="M35,44 C44,34 61,29 75,34 C67,41 54,43 45,51 Z" fill="url(#' + id + 'l)" opacity="0.55"/>' +
      '<path d="M30,64 C40,60 49,66 58,62 C70,57 82,60 93,67 C85,83 71,92 57,92 C43,92 33,81 30,64 Z" fill="#000" opacity="0.12"/>' +
      '<circle cx="49" cy="43" r="3.1" fill="#fff" opacity="0.55"/>' +
      '<circle cx="78" cy="54" r="2" fill="#fff" opacity="0.35"/>' +
      (detail ? '<path d="M41,70 C52,64 66,69 79,64" fill="none" stroke="rgba(0,0,0,.18)" stroke-width="1.2"/>' +
        '<path d="M37,53 C46,49 55,53 63,50" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="1"/>' : '');
  }

  function gemSvg(id, detail) {
    return '<polygon points="60,8 96,25 110,59 88,99 32,99 10,59 24,25" fill="url(#' + id + ')" stroke="rgba(255,255,255,.6)" stroke-width="1.5"/>' +
      '<polygon points="60,8 96,25 74,52 46,52 24,25" fill="url(#' + id + 'l)" opacity="0.72"/>' +
      '<polygon points="88,99 74,52 60,52 60,99" fill="#000" opacity="0.13"/>' +
      '<polyline points="24,25 46,52 32,99" fill="none" stroke="rgba(255,255,255,.38)" stroke-width="1.1"/>' +
      '<polyline points="96,25 74,52 88,99" fill="none" stroke="rgba(255,255,255,.3)" stroke-width="1.1"/>' +
      '<line x1="46" y1="52" x2="74" y2="52" stroke="rgba(255,255,255,.42)" stroke-width="1.1"/>' +
      '<circle cx="82" cy="36" r="2.1" fill="#fff" opacity="0.85"/>' +
      '<circle cx="37" cy="72" r="1.5" fill="#fff" opacity="0.55"/>' +
      (detail ? '<path d="M60,8 L60,52 L60,99" fill="none" stroke="rgba(255,255,255,.2)" stroke-width="0.9"/>' : '');
  }

  function inclusionsSvg(id, random, count, light) {
    let out = '';
    for (let i = 0; i < count; i++) {
      const cx = 32 + random() * 56;
      const cy = 24 + random() * 68;
      const r = 0.6 + random() * 1.4;
      out += '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="' + r.toFixed(1) +
        '" fill="' + (i % 3 === 0 ? light : '#0b1020') + '" opacity="' + (0.12 + random() * 0.2).toFixed(2) + '"/>';
    }
    return out;
  }

  function gemSVG(mineral, forceDetail) {
    const id = 'gem' + (++gemSeq);
    const raw = Number(Settings.get('mineralRealism'));
    const realism = clamp(isFinite(raw) ? raw : 70, 0, 100);
    const colorA = mineral.color || '#a5b4fc';
    const colorB = mineral.color2 || '#4c51bf';
    const label = esc(mineral.name);

    // 1) Низ: точь-в-точь как на GitHub (базовая отрисовка).
    if (realism < 34) {
      return '<svg viewBox="0 0 120 120" role="img" aria-label="' + label + '">' +
        '<defs>' +
        '<linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1">' +
        '<stop offset="0" stop-color="' + colorA + '"/>' +
        '<stop offset="1" stop-color="' + colorB + '"/>' +
        '</linearGradient>' +
        '<linearGradient id="' + id + 'b" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0" stop-color="#ffffff" stop-opacity="0.55"/>' +
        '<stop offset="0.55" stop-color="#ffffff" stop-opacity="0"/>' +
        '</linearGradient>' +
        '</defs>' +
        '<polygon points="60,6 98,25 112,62 88,105 32,105 8,62 22,25" fill="url(#' + id + ')" stroke="rgba(255,255,255,0.6)" stroke-width="1.6"/>' +
        '<polygon points="60,6 98,25 74,55 46,55 22,25" fill="url(#' + id + 'b)" opacity="0.82"/>' +
        '<polyline points="22,25 46,55 32,105" fill="none" stroke="rgba(255,255,255,0.38)" stroke-width="1.2"/>' +
        '<polyline points="98,25 74,55 88,105" fill="none" stroke="rgba(255,255,255,0.38)" stroke-width="1.2"/>' +
        '<line x1="46" y1="55" x2="74" y2="55" stroke="rgba(255,255,255,0.45)" stroke-width="1.2"/>' +
        '<line x1="60" y1="6" x2="60" y2="55" stroke="rgba(255,255,255,0.3)" stroke-width="1"/>' +
        '<line x1="60" y1="55" x2="60" y2="105" stroke="rgba(255,255,255,0.22)" stroke-width="1"/>' +
        '<circle cx="88" cy="34" r="2.1" fill="#ffffff" opacity="0.85"/>' +
        '<circle cx="34" cy="70" r="1.6" fill="#ffffff" opacity="0.6"/>' +
        '</svg>';
    }

    // 2) Середина: между GitHub-базой и детальной — чище, объёмнее, без бликов.
    if (realism < 67) {
      return '<svg viewBox="0 0 120 120" role="img" aria-label="' + label + '">' +
        '<defs>' +
        '<linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1">' +
        '<stop offset="0" stop-color="' + colorA + '"/>' +
        '<stop offset="1" stop-color="' + colorB + '"/>' +
        '</linearGradient>' +
        '<linearGradient id="' + id + 'b" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0" stop-color="#ffffff" stop-opacity="0.48"/>' +
        '<stop offset="0.55" stop-color="#ffffff" stop-opacity="0"/>' +
        '</linearGradient>' +
        '<linearGradient id="' + id + 'd" x1="0" y1="0.2" x2="1" y2="1">' +
        '<stop offset="0" stop-color="#ffffff" stop-opacity="0.06"/>' +
        '<stop offset="1" stop-color="#000000" stop-opacity="0.16"/>' +
        '</linearGradient>' +
        '</defs>' +
        '<polygon points="60,6 98,25 112,62 88,105 32,105 8,62 22,25" fill="url(#' + id + ')" stroke="rgba(255,255,255,0.62)" stroke-width="1.6"/>' +
        '<polygon points="60,6 98,25 74,55 46,55 22,25" fill="url(#' + id + 'b)" opacity="0.88"/>' +
        '<polygon points="8,62 46,55 32,105" fill="#000" opacity="0.06"/>' +
        '<polygon points="112,62 74,55 88,105" fill="#000" opacity="0.12"/>' +
        '<polygon points="46,55 74,55 88,105 32,105" fill="url(#' + id + 'd)" opacity="0.7"/>' +
        '<polyline points="22,25 46,55 32,105" fill="none" stroke="rgba(255,255,255,0.36)" stroke-width="1.2"/>' +
        '<polyline points="98,25 74,55 88,105" fill="none" stroke="rgba(255,255,255,0.32)" stroke-width="1.2"/>' +
        '<line x1="46" y1="55" x2="74" y2="55" stroke="rgba(255,255,255,0.44)" stroke-width="1.2"/>' +
        '<line x1="60" y1="6" x2="60" y2="55" stroke="rgba(255,255,255,0.28)" stroke-width="1"/>' +
        '<line x1="60" y1="55" x2="60" y2="105" stroke="rgba(255,255,255,0.2)" stroke-width="1"/>' +
        '</svg>';
    }

    // 3) Высокая: супер-реалистичная (детальная) версия.
    const habit = habitFor(mineral);
    let body = '';
    if (habit === 'prism') body = prismSvg(id, true);
    else if (habit === 'cube') body = cubeSvg(id, true);
    else if (habit === 'rhomb') body = rhombSvg(id, true);
    else if (habit === 'plate') body = plateSvg(id, true);
    else if (habit === 'nugget') body = nuggetSvg(id, true);
    else body = gemSvg(id, true);

    const topSheen = habit === 'gem'
      ? '<path d="M34 30 L60 18 L86 30 L74 46 L46 46 Z" fill="url(#' + id + 's)" opacity="0.28"/>'
      : '<ellipse cx="52" cy="34" rx="12" ry="7" fill="url(#' + id + 's)" opacity="0.22"/>';

    return '<svg viewBox="0 0 120 120" role="img" aria-label="' + label + '">' +
      '<defs>' +
      '<linearGradient id="' + id + '" x1="0.1" y1="0" x2="0.95" y2="1">' +
      '<stop offset="0" stop-color="' + colorA + '" stop-opacity="0.98"/>' +
      '<stop offset="0.48" stop-color="' + colorA + '" stop-opacity="0.92"/>' +
      '<stop offset="1" stop-color="' + colorB + '" stop-opacity="0.98"/>' +
      '</linearGradient>' +
      '<linearGradient id="' + id + 'l" x1="0" y1="0" x2="0.85" y2="1">' +
      '<stop offset="0" stop-color="#ffffff" stop-opacity="0.82"/>' +
      '<stop offset="0.42" stop-color="#ffffff" stop-opacity="0.18"/>' +
      '<stop offset="1" stop-color="#ffffff" stop-opacity="0"/>' +
      '</linearGradient>' +
      '<linearGradient id="' + id + 'd" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="' + colorA + '" stop-opacity="0.18"/>' +
      '<stop offset="1" stop-color="#05060b" stop-opacity="0.62"/>' +
      '</linearGradient>' +
      '<radialGradient id="' + id + 's" cx="0.32" cy="0.24" r="0.72">' +
      '<stop offset="0" stop-color="#ffffff" stop-opacity="0.78"/>' +
      '<stop offset="0.65" stop-color="#ffffff" stop-opacity="0"/>' +
      '</radialGradient>' +
      '<filter id="' + id + 'g" x="-10%" y="-10%" width="130%" height="140%">' +
      '<feDropShadow dx="0" dy="4" stdDeviation="3" flood-color="#000" flood-opacity="0.22"/>' +
      '</filter>' +
      '</defs>' +
      '<ellipse cx="60" cy="104" rx="31" ry="5.5" fill="#000" opacity="0.16"/>' +
      '<g filter="url(#' + id + 'g)">' + body + '</g>' +
      topSheen +
      '</svg>';
  }

  function gemBlock(mineral, small, forceDetail) {
    const raw = Number(Settings.get('mineralRealism'));
    const realism = clamp(isFinite(raw) ? raw : 70, 0, 100);
    const mode = realism < 34 ? 'simple' : (realism < 67 ? 'normal' : 'detailed');
    return '<div class="gem' + (small ? ' gem--sm' : '') + ' gem--' + mode + '" data-realism="' + mode + '"' +
      ' style="--gem-1:' + (mineral.color || '#a5b4fc') + ';--gem-2:' + (mineral.color2 || '#4c51bf') + '">' +
      gemSVG(mineral, forceDetail) + '</div>';
  }

  function rockHeroSVG(rock) {
    const id = 'rock' + (++gemSeq);
    const base = rock.color || '#8a8a8a';
    const base2 = shadeColor(base, 0.62);
    const ru = rock.__i18nRu || rock;
    const type = String(ru.type || '');
    const seed = hashSeed(String(rock.id || rock.name || 'rock'));
    const random = makeRandom(seed);
    const igneous = type.indexOf('магмат') !== -1 || type === 'igneous';
    const metamorphic = type.indexOf('метаморф') !== -1 || type === 'metamorphic';
    const special = String(rock.id || '');
    const clip = 'clip' + id;
    const realism = clamp(Number(Settings.get('mineralRealism')) || 0, 0, 100);
    const simpleRock = realism < 34;

    let texture = '';
    if (special === 'loess') {
      // Лёсс: тёплая пылеватая масса, тонкие горизонтальные прослои и поры.
      for (let i = 0; i < 16; i++) {
        const y = 4 + i * 7.4 + random() * 3;
        texture += '<path d="M-6,' + y.toFixed(1) + ' C50,' + (y - 2 + random() * 4).toFixed(1) + ' 120,' +
          (y + 1 + random() * 3).toFixed(1) + ' 180,' + (y - 1).toFixed(1) + ' S270,' + (y + 2).toFixed(1) +
          ' 330,' + y.toFixed(1) + '" fill="none" stroke="rgba(120,91,52,.16)" stroke-width="1.1"/>';
      }
      for (let i = 0; i < 90; i++) {
        const x = random() * 320;
        const y = random() * 120;
        texture += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' +
          (0.4 + random() * 1.2).toFixed(1) + '" fill="rgba(93,69,40,' + (0.10 + random() * 0.16).toFixed(2) + ')"/>';
      }
      for (let i = 0; i < 9; i++) {
        const x = 14 + random() * 292;
        texture += '<path d="M' + x.toFixed(1) + ',118 C' + (x - 3).toFixed(1) + ',86 ' + (x + 2).toFixed(1) +
          ',58 ' + (x - 1).toFixed(1) + ',18" fill="none" stroke="rgba(110,82,48,.12)" stroke-width="1"/>';
      }
    } else if (igneous) {
      const count = special === 'granite' || special === 'gabbro' || special === 'diorite' ? 120 : 90;
      for (let i = 0; i < count; i++) {
        const light = random() > 0.45;
        const x = random() * 320;
        const y = random() * 120;
        const size = 1 + random() * (special === 'granite' ? 5.5 : 3.2);
        if (special === 'granite' || special === 'gabbro' || special === 'diorite' || special === 'syenite') {
          texture += '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + size.toFixed(1) +
            '" height="' + size.toFixed(1) + '" rx="0.7" transform="rotate(' + Math.round(random() * 90) + ' ' +
            x.toFixed(1) + ' ' + y.toFixed(1) + ')" fill="' + (light ? 'rgba(255,255,255,.42)' : 'rgba(20,24,30,.42)') + '"/>';
        } else {
          texture += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + size.toFixed(1) +
            '" fill="' + (light ? 'rgba(255,255,255,.3)' : 'rgba(10,12,18,.35)') + '"/>';
        }
      }
      if (special === 'pumice' || special === 'basalt' || special === 'scoria') {
        for (let i = 0; i < 24; i++) {
          texture += '<ellipse cx="' + (random() * 320).toFixed(1) + '" cy="' + (random() * 120).toFixed(1) +
            '" rx="' + (1.5 + random() * 4).toFixed(1) + '" ry="' + (1 + random() * 3).toFixed(1) +
            '" fill="rgba(5,5,8,.45)"/>';
        }
      }
    } else if (metamorphic) {
      for (let i = 0; i < 14; i++) {
        const y = 4 + i * 9 + random() * 3;
        texture += '<path d="M-10,' + y.toFixed(1) + ' C60,' + (y - 7 - random() * 7).toFixed(1) + ' 140,' +
          (y + 8 + random() * 6).toFixed(1) + ' 180,' + (y - 3).toFixed(1) + ' S280,' + (y + 7).toFixed(1) +
          ' 330,' + (y - 5).toFixed(1) + '" fill="none" stroke="' + (i % 2 ? 'rgba(255,255,255,.16)' : 'rgba(5,8,12,.3)') +
          '" stroke-width="' + (1.2 + random() * 2.4).toFixed(1) + '"/>';
      }
      for (let i = 0; i < 55; i++) {
        texture += '<circle cx="' + (random() * 320).toFixed(1) + '" cy="' + (random() * 120).toFixed(1) +
          '" r="' + (0.6 + random() * 2.2).toFixed(1) + '" fill="' + (random() > 0.5 ? 'rgba(255,255,255,.22)' : 'rgba(4,6,10,.28)') + '"/>';
      }
    } else {
      const bandCount = 7 + Math.round(random() * 6);
      for (let i = 0; i < bandCount; i++) {
        const y = (i / bandCount) * 120 + random() * 5;
        texture += '<rect x="-10" y="' + y.toFixed(1) + '" width="340" height="' + (5 + random() * 10).toFixed(1) +
          '" fill="' + (i % 2 ? 'rgba(255,255,255,.13)' : 'rgba(12,10,8,.17)') + '"/>';
      }
      for (let i = 0; i < 110; i++) {
        texture += '<circle cx="' + (random() * 320).toFixed(1) + '" cy="' + (random() * 120).toFixed(1) +
          '" r="' + (0.5 + random() * 1.9).toFixed(1) + '" fill="rgba(20,16,12,.25)"/>';
      }
      if (special === 'conglomerate' || special === 'breccia') {
        for (let i = 0; i < 22; i++) {
          const x = random() * 320;
          const y = random() * 120;
          const r = 4 + random() * 9;
          const pts = special === 'breccia'
            ? [[x - r, y], [x - r * 0.4, y - r], [x + r * 0.7, y - r * 0.6], [x + r, y + r * 0.4], [x, y + r]]
            : null;
          if (pts) {
            texture += '<polygon points="' + pts.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' ') +
              '" fill="rgba(255,255,255,.13)" stroke="rgba(0,0,0,.22)" stroke-width="1"/>';
          } else {
            texture += '<ellipse cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" rx="' + r.toFixed(1) +
              '" ry="' + (r * 0.75).toFixed(1) + '" fill="rgba(255,255,255,.14)" stroke="rgba(0,0,0,.2)" stroke-width="1"/>';
          }
        }
      }
    }

    if (simpleRock) {
      return '<svg viewBox="0 0 320 120" preserveAspectRatio="xMidYMid slice" role="img" aria-label="' + esc(rock.name) + '">' +
        '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1">' +
        '<stop offset="0" stop-color="' + base + '"/><stop offset="1" stop-color="' + base2 + '"/>' +
        '</linearGradient><clipPath id="' + clip + '"><rect width="320" height="120" rx="16"/></clipPath></defs>' +
        '<g clip-path="url(#' + clip + ')"><rect width="320" height="120" fill="url(#' + id + ')"/>' +
        '<path d="M0 78 L55 52 L110 70 L170 44 L230 66 L320 48 L320 120 L0 120 Z" fill="rgba(255,255,255,.08)"/>' +
        '<path d="M0 96 L70 84 L140 92 L210 80 L280 90 L320 86 L320 120 L0 120 Z" fill="rgba(0,0,0,.16)"/>' +
        '</g><rect x="0.5" y="0.5" width="319" height="119" rx="15.5" fill="none" stroke="rgba(255,255,255,.18)"/></svg>';
    }

    return '<svg viewBox="0 0 320 120" preserveAspectRatio="xMidYMid slice" role="img" aria-label="' + esc(rock.name) + '">' +
      '<defs>' +
      '<linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="' + base + '"/>' +
      '<stop offset="0.55" stop-color="' + base + '"/>' +
      '<stop offset="1" stop-color="' + base2 + '"/>' +
      '</linearGradient>' +
      '<radialGradient id="' + id + 'g" cx="0.32" cy="0.18" r="0.8">' +
      '<stop offset="0" stop-color="#ffffff" stop-opacity="0.34"/>' +
      '<stop offset="0.55" stop-color="#ffffff" stop-opacity="0"/>' +
      '<stop offset="1" stop-color="#000000" stop-opacity="0.35"/>' +
      '</radialGradient>' +
      '<clipPath id="' + clip + '"><rect width="320" height="120" rx="16"/></clipPath>' +
      '</defs>' +
      '<g clip-path="url(#' + clip + ')">' +
      '<rect width="320" height="120" fill="url(#' + id + ')"/>' +
      texture +
      '<rect width="320" height="120" fill="url(#' + id + 'g)"/>' +
      '<path d="M0,104 C80,98 160,108 240,100 S300,96 320,100 L320,120 L0,120 Z" fill="rgba(0,0,0,.22)"/>' +
      '</g>' +
      '<rect x="0.5" y="0.5" width="319" height="119" rx="15.5" fill="none" stroke="rgba(255,255,255,.18)"/>' +
      '</svg>';
  }

  function renderDisplay(q) {
    const showFormula = Settings.get('showFormulas') !== false;
    const display = q.display || {};

    if (display.kind === 'mineral') {
      const m = display.mineral;
      const showGem = !Settings.get('hideMineralImage');
      return '<div class="subject">' +
        (showGem ? gemBlock(m) : '') +
        '<div class="subject__text">' +
        '<p class="q-prompt">' + esc(q.prompt) + '</p>' +
        '<h2 class="mineral-name">' + esc(m.name) + '</h2>' +
        (showFormula ? '<span class="formula">' + esc(m.formula) + '</span>' : '') +
        (q.caption ? '<p class="q-caption">' + esc(q.caption) + '</p>' : '') +
        '</div></div>';
    }

    if (display.kind === 'clues') {
      return '<p class="q-prompt q-prompt--center">' + esc(q.prompt) + '</p>' +
        '<div class="clue-list">' +
        (display.clues || []).map(function (clue) {
          const value = clue.factor === 'color'
            ? '<span class="clue-swatch" style="background:' + esc(clue.value) + '"></span><span>' + esc(clue.value) + '</span>'
            : esc(clue.value);
          return '<div class="clue-row"><span class="clue-row__label">' + esc(clue.label) + '</span>' +
            '<span class="clue-row__value">' + value + '</span></div>';
        }).join('') +
        '</div>';
    }

    if (display.kind === 'number') {
      return '<div class="number-subject">' +
        '<p class="q-prompt">' + esc(q.prompt) + '</p>' +
        '<div class="bignum">' + esc(display.value) + '</div>' +
        '<span class="bignum__label">' + esc(q.caption || I18n.t('quiz.mineral.caption', 'по шкале Мооса')) + '</span>' +
        '</div>';
    }

    if (display.kind === 'formula') {
      return '<div class="formula-subject">' +
        '<p class="q-prompt">' + esc(q.prompt) + '</p>' +
        '<div class="formula-big">' + esc(display.formula) + '</div>' +
        '<span class="bignum__label">' + esc(q.caption || I18n.t('quiz.formula.caption', 'химический состав')) + '</span>' +
        '</div>';
    }

    if (display.kind === 'duel') {
      return '<p class="q-prompt" style="text-align:center;margin-bottom:10px">' + esc(q.prompt) + '</p>' +
        '<div class="duel">' +
        '<div class="duel__side"><span class="duel__tag">A</span>' + gemBlock(display.a, true) +
        '<span class="duel__name">' + esc(display.a.name) + '</span></div>' +
        '<span class="duel__vs">VS</span>' +
        '<div class="duel__side"><span class="duel__tag">B</span>' + gemBlock(display.b, true) +
        '<span class="duel__name">' + esc(display.b.name) + '</span></div>' +
        '</div>';
    }

    return '<p class="q-prompt">' + esc(q.prompt) + '</p>';
  }

  function normalizeAnswerText(value) {
    return String(value || '').toLowerCase().replace(/ё/g,'е').replace(/[^a-zа-я0-9\s-]/giu,' ').replace(/\s+/g,' ').trim();
  }

  function answerMatchesOption(input, option) {
    const a = normalizeAnswerText(input);
    if (!a) return false;
    const candidates = [option.label, option.name, option.value, option.id];
    return candidates.some(function (c) {
      const b = normalizeAnswerText(c);
      return b && (a === b || (b.length > 4 && a === b) || (a.length > 3 && b.indexOf(a) !== -1 && a === b));
    });
  }

  function renderOptions(q) {
    const showFormula = Settings.get('showFormulas') !== false;
    const inputMode = Settings.get('answerMode') === 'input' && modeKind(state.mode) === 'quiz';

    if (inputMode) {
      $('#options').innerHTML = '<div class="answer-input-wrap">' +
        '<input id="answerInput" class="answer-input" type="text" autocomplete="off" placeholder="' + esc(I18n.t('answer.placeholder','Введите ответ…')) + '">' +
        '<button class="primary-btn" type="button" id="btnSubmitAnswer">' + esc(I18n.t('answer.submit','Ответить')) + '</button>' +
      '</div>' +
      '<div class="answer-input-note">' + esc(I18n.t('answer.note','Можно вписать название минерала/породы. Регистр не важен.')) + '</div>';
      return;
    }

    $('#options').innerHTML = q.options.map(function (option, index) {
      const hideSub = option.subType === 'formula' && !showFormula;
      return '<button class="option' + (option.num != null ? ' option--num' : '') + '" type="button" data-i="' + index + '">' +
        '<span class="option__key">' + (index + 1) + '</span>' +
        '<span class="option__body"><span class="option__label">' + esc(option.label) + '</span>' +
        (!hideSub && option.sub ? '<span class="option__sub">' + esc(option.sub) + '</span>' : '') +
        '</span>' +
        '<span class="option__mark"></span>' +
        '</button>';
    }).join('');
  }

  function renderQuestion() {
    const q = state.current;
    if (!q) return;

    $('#qEyebrow').textContent = q.eyebrow || '';
    const badge = $('#qBadge');
    badge.hidden = false;
    const badgeText = $('#qBadgeText');
    if (badgeText) badgeText.textContent = difficultyLabel(state.difficulty);
    else badge.textContent = difficultyLabel(state.difficulty);

    const body = $('#qBody');
    body.innerHTML = renderDisplay(q);

    renderOptions(q);
    syncHintButton();
    updateStreakPill();

    const feedback = $('#feedback');
    feedback.hidden = true;
    feedback.className = 'feedback';

    startTimer();
  }

  function updateStreakPill() {
    const pill = $('#streakPill');
    pill.hidden = false;
    pill.innerHTML = I18n.t('streak.pill', '<span>🔥</span> серия <b>{n}</b>', { n: state.streak });
    pill.classList.toggle('is-hot', state.streak >= 3);
  }

  function updateProgress() {
    const fill = $('#progressFill');
    if (!fill) return;
    let percent;
    if (state.total) {
      percent = Math.min(100, (state.answered / state.total) * 100);
    } else {
      percent = Math.min(100, (state.answered / 10) * 100);
    }
    fill.style.width = percent + '%';
  }

  function updateRoundCounter() {
    const totalLabel = state.total ? state.total : '∞';
    $('#roundCounter').textContent = I18n.t('round.question', 'вопрос {n} / {total}', {
      n: Math.min(state.index, state.total || state.index), total: totalLabel
    });
  }

  /* ---------------- таймер ---------------- */
  function renderTimer() {
    const ratio = state.timerTotal ? clamp(state.timeLeft / state.timerTotal, 0, 1) : 0;
    const fill = $('#timerFill');
    const text = $('#timerText');
    if (fill) fill.style.width = (ratio * 100) + '%';
    if (text) text.textContent = I18n.t('timer.seconds', '{n}с', { n: Math.ceil(state.timeLeft) });
    $('#timer').classList.toggle('is-urgent', state.timeLeft <= 5 && state.timeLeft > 0);
  }

  function resolveTimerSetting() {
    const raw = Settings.get('timer');
    if (raw === 'random') return 5 + Math.floor(Math.random() * 56);
    if (raw === 'random-0-5') return Math.floor(Math.random() * 6);
    if (raw === 'random-5-15') return 5 + Math.floor(Math.random() * 11);
    if (raw === 'random-15-30') return 15 + Math.floor(Math.random() * 16);
    if (raw === 'random-30-60') return 30 + Math.floor(Math.random() * 31);
    if (raw === 'custom') {
      const n = Number(Settings.get('timerCustom'));
      return Number.isFinite(n) ? Math.max(1, Math.min(300, n)) : 25;
    }
    const n = Number(raw);
    return Number.isFinite(n) ? n : 0;
  }

  function startTimer() {
    stopTimer();
    const total = Math.max(0, resolveTimerSetting());
    state.timerTotal = total;
    state.timeLeft = total;
    state.lastTick = null;
    state.timerPaused = false;
    $('#timer').classList.toggle('is-off', total <= 0);
    if (total <= 0) return;
    renderTimer();
    armTimer();
  }

  function armTimer() {
    if (state.timerId) return;
    state.timerId = setInterval(tickTimer, 100);
  }

  function tickTimer() {
    if (state.answeredFlag) return;
    state.timeLeft = Math.max(0, state.timeLeft - 0.1);
    renderTimer();
    const whole = Math.ceil(state.timeLeft);
    if (whole <= 3 && whole > 0 && whole !== state.lastTick) {
      state.lastTick = whole;
      Sound.tick();
    }
    if (state.timeLeft <= 0) {
      stopTimer();
      resolve(null, true);
    }
  }

  function stopTimer() {
    if (state.timerId) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function clearAuto() {
    if (state.autoId) {
      clearTimeout(state.autoId);
      state.autoId = null;
    }
  }

  /* ---------------- раунд ---------------- */
  function shuffleCopy(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
    }
    return arr;
  }

  function prepareGuessPool() {
    let source = MineralDB.all.filter(function (m) { return m && m.hardness != null && m.name; });
    if (!Settings.get('guessIncludeOutside')) source = MineralDB.quiz();
    const size = Math.max(3, Number(Settings.get('guessPool')) || 50);
    state.guessPoolMinerals = shuffleCopy(source).slice(0, Math.min(size, source.length));
  }

  function startRound(force) {
    resetRefPeek();
    if (modeKind(state.mode) === 'study') {
      enterStudy();
      return;
    }
    if (modeKind(state.mode) === 'config' && !force) {
      enterGuessSetup();
      return;
    }

    stopTimer();
    clearAuto();
    state.index = 0;
    state.total = (state.mode === 'test' || state.mode === 'coach') ? (Number(Settings.get('testCount')) || 10) : (Number(Settings.get('length')) || 0);
    if (state.customIds && state.customIds.length) state.total = state.customIds.length;
    state.mistakes = [];
    state.topicStats = {};
    state.correct = 0;
    state.answered = 0;
    state.streak = 0;
    state.roundBest = 0;
    state.score = 0;
    state.roundXp = 0;
    state.lastPoints = 0;
    state.lastId = null;
    state.roundActive = true;
    state.showingResults = false;
    state.answeredFlag = false;
    state.difficulty = activeDifficulty();
    state.guessPoolMinerals = null;
    if (state.mode === 'guess') prepareGuessPool();

    document.body.classList.remove('is-study', 'is-config');
    $('#btnRestart').hidden = false;
    $('#qBadge').hidden = false;
    $('#streakPill').hidden = false;
    $('#btnHint').hidden = false;
    $('#timer').classList.remove('is-off');
    $('#feedback').hidden = true;
    $('#feedback').className = 'feedback';
    $('#options').innerHTML = '';
    $('#options').hidden = false;
    $('#qEyebrow').textContent = '';
    updateProgress();
    updateModeChips();
    updateRefLock();
    updateStreakPill();
    renderStats();

    loadQuestion();
  }

  function loadQuestion(keepIndex) {
    const mode = GameModes.get(state.mode) || GameModes.get('hardness');
    const pool = state.mode === 'guess'
      ? (state.guessPoolMinerals || MineralDB.all)
      : MineralDB.quiz();

    const context = {
      minerals: MineralDB.quiz(),
      pool: pool,
      factors: Settings.get('guessFactors') || [],
      rocks: window.RockDB ? RockDB.all : [],
      tools: MineralDB.tools,
      difficulty: state.difficulty,
      lastId: state.lastId,
      testTopic: Settings.get('testTopic') || 'mixed',
      testClass: Settings.get('testClass') || 'general',
      testDifficulty: Settings.get('testDifficulty') || 'normal',
      testSource: Settings.get('testSource') || 'curated',
      customIds: state.customIds || [],
      index: state.index,
      answered: state.answered,
      rand: Math.random
    };

    let question = null;
    try {
      question = mode.generate(context);
    } catch (error) {
      console.error('LineMoosa: ошибка генерации вопроса', error);
      toast(I18n.t('mode.broken', 'Режим «{name}» сломался — играем в «Твёрдость»', { name: I18n.modeName(mode) }));
      state.mode = 'hardness';
      state.difficulty = activeDifficulty();
      Store.set(KEYS.mode, state.mode);
      updateModeChips();
      question = GameModes.get('hardness').generate(context);
    }

    state.current = question;
    state.lastId = question.subjectId || null;
    if (!keepIndex) state.index += 1;
    state.answeredFlag = false;
    state.hintUsed = false;
    resetRefPeek();

    updateRoundCounter();
    updateProgress();
    renderQuestion();
  }

  /* ---------------- обучение и справочник ---------------- */
  function mineralBookCard(m) {
    if (mineralCardCache.lang !== I18n.lang) mineralCardCache = { lang: I18n.lang, map: {} };
    if (mineralCardCache.map[m.id]) return mineralCardCache.map[m.id];
    const html = '<button class="book-card" type="button" data-study-mineral="' + esc(m.id) + '">' +
      '<span class="book-card__top"><strong>' + esc(m.name) + '</strong>' +
      '<span class="hardness-chip" style="--min-color:' + esc(m.color) + '">' + fmt(m.hardness) + '</span></span>' +
      '<span class="book-card__meta">' + esc(m.group) + ' · ' + esc(m.formula) + '</span>' +
      '<span class="book-card__desc">' + esc(m.description || m.fact || '') + '</span>' +
      '</button>';
    mineralCardCache.map[m.id] = html;
    return html;
  }

  function rockBookCard(r) {
    if (rockCardCache.lang !== I18n.lang) rockCardCache = { lang: I18n.lang, map: {} };
    if (rockCardCache.map[r.id]) return rockCardCache.map[r.id];
    const html = '<button class="book-card book-card--rock" type="button" data-study-rock="' + esc(r.id) + '" style="--rock-a:' + esc(r.color) + ';--rock-b:' + esc(shadeColor(r.color, 0.62)) + '">' +
      '<span class="book-card__top"><strong>' + esc(r.name) + '</strong>' +
      '<span class="rock-type rock-type--' + esc(r.type) + '">' + esc(r.type) + '</span></span>' +
      '<span class="book-card__meta">' + esc(r.texture) + ' · ' + esc(r.composition) + '</span>' +
      '<span class="book-card__desc">' + esc(r.description) + '</span>' +
      '</button>';
    rockCardCache.map[r.id] = html;
    return html;
  }

  function mineralHaystack(m) {
    if (mineralHaystackCache.lang !== I18n.lang) mineralHaystackCache = { lang: I18n.lang, map: {} };
    if (mineralHaystackCache.map[m.id]) return mineralHaystackCache.map[m.id];
    const facts = window.MineralFacts ? MineralFacts.get(m.id) : null;
    const factText = facts ? Object.keys(facts).map(function (key) { return I18n.lang === 'en' ? facts[key][1] : facts[key][0]; }).join(' ') : '';
    const haystack = [m.name, m.formula, m.group, m.description, m.where, m.use, m.fact, m.aliases, factText].join(' ').toLowerCase();
    mineralHaystackCache.map[m.id] = haystack;
    return haystack;
  }

  function rockHaystack(r) {
    if (rockHaystackCache.lang !== I18n.lang) rockHaystackCache = { lang: I18n.lang, map: {} };
    if (rockHaystackCache.map[r.id]) return rockHaystackCache.map[r.id];
    const haystack = [r.name, r.type, r.composition, r.texture, r.description, r.origin, r.use, r.fact].join(' ').toLowerCase();
    rockHaystackCache.map[r.id] = haystack;
    return haystack;
  }

  function filteredMinerals() {
    const q = state.studyQuery.trim().toLowerCase();
    const list = MineralDB.all.filter(function (m) {
      if (state.studyGroup !== 'all' && m.group !== state.studyGroup) return false;
      if (state.studyScope === 'mohs' && m.quiz === false) return false;
      if (state.studyScope === 'outside' && m.quiz !== false) return false;
      if (!q) return true;
      return mineralHaystack(m).indexOf(q) !== -1;
    });
    const sort = state.studySort || 'hardness';
    if (sort === 'name') list.sort(function (a, b) { return a.name.localeCompare(b.name, I18n.lang === 'en' ? 'en' : 'ru'); });
    else if (sort === 'popularity') list.sort(function (a, b) { return window.MineralRanks.popularity(b) - window.MineralRanks.popularity(a); });
    else if (sort === 'abundance') list.sort(function (a, b) { return window.MineralRanks.abundance(b) - window.MineralRanks.abundance(a); });
    else if (sort === 'group') list.sort(function (a, b) { return a.group.localeCompare(b.group, 'ru') || a.name.localeCompare(b.name, 'ru'); });
    else list.sort(function (a, b) { return a.hardness - b.hardness || a.name.localeCompare(b.name, 'ru'); });
    return list;
  }

  function filteredRocks() {
    const q = state.studyRockQuery.trim().toLowerCase();
    const list = RockDB.all.filter(function (r) {
      if (state.studyRockType !== 'all' && r.type !== state.studyRockType) return false;
      if (!q) return true;
      return rockHaystack(r).indexOf(q) !== -1;
    });
    const sort = state.studyRockSort || 'popularity';
    if (sort === 'name') list.sort(function (a, b) { return a.name.localeCompare(b.name, I18n.lang === 'en' ? 'en' : 'ru'); });
    else if (sort === 'type') list.sort(function (a, b) { return a.type.localeCompare(b.type, 'ru') || a.name.localeCompare(b.name, 'ru'); });
    else list.sort(function (a, b) { return window.RockRanks.popularity(b) - window.RockRanks.popularity(a); });
    return list;
  }

  function compareResultHtml() {
    const a = MineralDB.get(state.studyCompareA);
    const b = MineralDB.get(state.studyCompareB);
    if (!a || !b) return '<p class="fineprint">' + esc(I18n.t('study.chooseTwo', 'Выберите два минерала.')) + '</p>';
    if (a.id === b.id) return '<p class="compare-out">' + esc(I18n.t('study.compare.same', 'Это один и тот же минерал. Выберите два разных.')) + '</p>';
    if (a.hardness === b.hardness) {
      return '<p class="compare-out">' + esc(I18n.t('study.compare.equal', '{a} и {b} имеют одинаковую твёрдость {h} — оба оставляют лишь слабый след друг на друге.', { a: a.name, b: b.name, h: fmt(a.hardness) })) + '</p>';
    }
    const harder = a.hardness > b.hardness ? a : b;
    const softer = a.hardness > b.hardness ? b : a;
    return '<p class="compare-out">' + esc(I18n.t('study.compare.scratch', '{harder} ({h1}) царапает {softer} ({h2}), потому что твёрже по шкале Мооса.', {
      harder: harder.name, h1: fmt(harder.hardness), softer: softer.name, h2: fmt(softer.hardness)
    })) + '</p>';
  }


  function refLang(pair) {
    return I18n.lang === 'en' ? pair[1] : pair[0];
  }

  function referenceIndex() {
    const data = window.ReferenceData;
    if (!data) return null;
    if (!referenceIndexCache) {
      referenceIndexCache = {};
      data.sections.forEach(function (section) {
        section.items.forEach(function (item) {
          referenceIndexCache[item.id] = { item: item, section: section };
        });
      });
    }
    return referenceIndexCache;
  }

  function favKey(kind, id) { return kind + ':' + id; }

  function isFavorite(kind, id) {
    const key = favKey(kind, id);
    return state.favorites.some(function (item) { return favKey(item.kind, item.id) === key; });
  }

  function saveSocial() {
    Store.set(KEYS.favorites, state.favorites);
    Store.set(KEYS.recent, state.recent);
  }

  function recordRecent(kind, id) {
    if (!kind || !id) return;
    const key = favKey(kind, id);
    state.recent = state.recent.filter(function (item) { return favKey(item.kind, item.id) !== key; });
    state.recent.unshift({ kind: kind, id: id, at: Date.now() });
    state.recent = state.recent.slice(0, 24);
    saveSocial();
  }

  function toggleFavorite(kind, id) {
    const key = favKey(kind, id);
    const index = state.favorites.findIndex(function (item) { return favKey(item.kind, item.id) === key; });
    if (index === -1) state.favorites.unshift({ kind: kind, id: id, at: Date.now() });
    else state.favorites.splice(index, 1);
    saveSocial();
    return index === -1;
  }

  function favoriteButton(kind, id) {
    return '<button class="icon-btn fav-btn' + (isFavorite(kind, id) ? ' is-saved' : '') + '" type="button" data-favorite="' +
      esc(kind + ':' + id) + '" aria-label="' + esc(I18n.t('fav.toggle', 'В избранное')) + '" title="' +
      esc(I18n.t('fav.toggle', 'В избранное')) + '">' + (isFavorite(kind, id) ? '★' : '☆') + '</button>';
  }

  function mobileDockTabs() {
    return [
      ['scale', I18n.t('dock.tab.scale', 'Шкала')],
      ['library', I18n.t('dock.tab.minerals', 'Камни')],
      ['rocks', I18n.t('dock.tab.rocks', 'Породы')],
      ['categories', I18n.t('dock.tab.categories', 'Категории')],
      ['course', I18n.t('dock.tab.course', 'Курс')],
      ['olymp', I18n.t('dock.tab.olymp', 'Олимп.')],
      ['time', I18n.t('dock.tab.time', 'Время')],
      ['earth', I18n.t('dock.tab.earth', 'Земля')],
      ['deposits', I18n.t('dock.tab.deposits', 'Местор.')],
      ['saved', I18n.t('dock.tab.saved', 'Моё')],
      ['search', I18n.t('dock.tab.search', 'Поиск')]
    ];
  }

  function renderMobileDock() {
    const dock = $('#mobileDock');
    const box = $('#mobileDockTabs');
    if (!dock || !box) return;
    const study = document.body.classList.contains('is-study');
    dock.classList.toggle('is-level-only', !study);
    if (!study) {
      box.innerHTML = '';
      return;
    }
    box.innerHTML = mobileDockTabs().map(function (tab) {
      return '<button type="button" class="mobile-dock__tab' + (state.studyTab === tab[0] ? ' is-active' : '') +
        '" data-mobile-study-tab="' + tab[0] + '">' + esc(tab[1]) + '</button>';
    }).join('');
    const info = levelInfo(stats.xp);
    const rank = $('#dockRank');
    const level = $('#dockLevel');
    const xp = $('#dockXp');
    if (rank) rank.textContent = info.name;
    if (level) level.textContent = I18n.t('dock.level', 'Ур. {n}', { n: info.level });
    if (xp) xp.textContent = stats.xp + ' XP';
  }

  function studyTabsHtml(active) {
    const tabs = [
      ['scale', I18n.t('study.tab.scale', 'Шкала')],
      ['library', I18n.t('study.tab.minerals', 'Минералы · {n}', { n: MineralDB.all.length })],
      ['rocks', I18n.t('study.tab.rocks', 'Породы · {n}', { n: RockDB.all.length })],
      ['categories', I18n.t('study.tab.categories', 'Категории')],
      ['course', I18n.t('study.tab.course', 'Курс')],
      ['olymp', I18n.t('study.tab.olymp', 'Олимпиада')],
      ['time', I18n.t('study.tab.time', 'Время')],
      ['earth', I18n.t('study.tab.earth', 'Строение Земли')],
      ['deposits', I18n.t('study.tab.deposits', 'Месторождения')],
      ['saved', I18n.t('study.tab.saved', 'Моё')],
      ['search', I18n.t('study.tab.search', 'Поиск')]
    ];
    return '<div class="study-tabs" role="tablist">' + tabs.map(function (tab) {
      return '<button type="button" class="study-tab' + (tab[0] === active ? ' is-active' : '') + '" data-study-tab="' + tab[0] + '">' + esc(tab[1]) + '</button>';
    }).join('') + '</div>';
  }

  function studyCategoriesHtml() {
    const data = window.ReferenceData;
    if (!data) {
      return '<div class="study-pane"><p class="study-count">' + esc(I18n.t('study.cats.empty', 'Справочник временно недоступен.')) + '</p></div>';
    }
    const total = data.sections.reduce(function (n, s) { return n + s.items.length; }, 0);
    const sectionsHtml = data.sections.map(function (section) {
      const cards = section.items.map(function (item) {
        return '<button type="button" class="ref-card" data-ref="' + esc(item.id) + '">' +
          '<span class="ref-card__title">' + esc(refLang(item.title)) + '</span>' +
          '<span class="ref-card__desc">' + esc(refLang(item.short)) + '</span>' +
          '<span class="ref-card__arrow" aria-hidden="true">→</span>' +
          '</button>';
      }).join('');
      return '<details class="study-subdetails ref-section" open>' +
        '<summary>' + esc(refLang(section.title)) + '<span class="ref-section__count">' + section.items.length + '</span></summary>' +
        '<p class="ref-section__lead">' + esc(refLang(section.lead)) + '</p>' +
        '<div class="cat-grid cat-grid--ref">' + cards + '</div></details>';
    }).join('');

    return studyTabsHtml('categories') +
      '<div class="study-pane">' +
      '<div class="study-intro"><h2>' + esc(I18n.t('study.cats.title', 'Категории и определения')) + '</h2><p>' + esc(I18n.t('study.cats.lead2', '{n} карточек по {s} разделам: определения, классы минералов, происхождение пород, диагностика и олимпиадные термины. Нажмите на карточку, чтобы открыть объяснение.', { n: total, s: data.sections.length })) + '</p></div>' +
      '<div class="cat-sections">' + sectionsHtml + '</div></div>';
  }

  const REFERENCE_DEFS = {
    spreading: ['Спрединг — раздвижение литосферных плит в срединно-океанических хребтах.', 'Seafloor spreading is the movement of plates apart at mid-ocean ridges.'],
    subduction: ['Субдукция — погружение океанической плиты под другую литосферную плиту.', 'Subduction is the sinking of an oceanic plate beneath another plate.'],
    rifting: ['Рифтинг — растяжение и раскалывание континентальной литосферы.', 'Rifting is the extension and splitting of continental lithosphere.'],
    transform: ['Трансформный разлом — разлом, по которому плиты скользят горизонтально.', 'A transform fault is a fault where plates slide horizontally.'],
    folding: ['Складка — изгиб слоёв горных пород при сжатии.', 'A fold is a bend in rock layers caused by compression.'],
    faults: ['Разлом — разрыв в земной коре со смещением блоков.', 'A fault is a fracture in the crust with displacement of blocks.'],
    orogeny: ['Орогенез — горообразование при столкновении литосферных плит.', 'Orogeny is mountain building during plate collision.'],
    weathering: ['Выветривание — разрушение и изменение горных пород у поверхности.', 'Weathering is the breakdown and alteration of rocks at the surface.'],
    erosion: ['Эрозия — отрыв и перенос обломков водой, ветром или льдом.', 'Erosion is the detachment and transport of material by water, wind or ice.'],
    lithification: ['Литфикация — превращение рыхлого осадка в горную породу.', 'Lithification is the transformation of loose sediment into rock.'],
    metamorphism: ['Метаморфизм — изменение пород под действием давления, температуры и флюидов без плавления.', 'Metamorphism is rock change under pressure, temperature and fluids without melting.'],
    'rock-acidity': ['Кислотность магматической породы — содержание SiO₂: кислые богаты кремнезёмом, ультраосновные бедны им.', 'Igneous acidity is SiO₂ content: acidic rocks are silica-rich, ultrabasic rocks are silica-poor.'],
    'effusive-intrusive': ['Эффузивные породы застывают на поверхности, интрузивные — на глубине.', 'Extrusive rocks solidify at the surface; intrusive rocks at depth.'],
    'clastic-size': ['Обломочные породы делят по размеру зёрен: галька, песок, ил, глина.', 'Clastic rocks are classified by grain size: pebbles, sand, silt, clay.'],
    karst: ['Карст — растворение карбонатных и сульфатных пород водой с образованием пещер и воронок.', 'Karst is the dissolution of carbonate and sulfate rocks, forming caves and sinkholes.'],
    laterite: ['Латерит — остаточная порода влажных тропиков, обогащённая оксидами железа и алюминия.', 'Laterite is a residual rock of humid tropics enriched in iron and aluminium oxides.'],
    gossan: ['Госсан — окисленная железная шляпа над сульфидной рудной залежью.', 'A gossan is an oxidised iron cap above a sulfide ore body.'],
    'oxidation-zone': ['Зона окисления — верхняя часть рудной залежи, где сульфиды разрушаются кислородом и водой.', 'The oxidation zone is the upper part of an ore body where sulfides break down.'],
    'cementation-zone': ['Зона цементации — часть рудной залежи ниже уровня вод, где осаждаются вторичные сульфиды.', 'The cementation zone is below the water table, where secondary sulfides precipitate.'],
    bowen: ['Ряд Боуэна — порядок кристаллизации минералов из магмы: от оливина к кварцу.', 'Bowen’s series is the crystallisation order of minerals from magma, from olivine to quartz.']
  };

  function firstSentence(text) {
    const value = String(text || '').trim();
    if (!value) return '';
    const match = value.match(/^(.+?[.!?])(?:\s|$)/);
    return match ? match[1] : value;
  }

  function openReferenceDetail(id) {
    const index = referenceIndex();
    const entry = index && index[id];
    if (!entry) return;
    const item = entry.item;
    recordRecent('ref', id);
    const modal = document.createElement('div');
    modal.className = 'study-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');

    let facts = '';
    if (item.facts && item.facts.length) {
      facts = '<div class="detail-block ref-facts"><h3>' + esc(I18n.t('study.cats.facts', 'Ключевое')) + '</h3><ul>' +
        item.facts.map(function (f) { return '<li>' + esc(refLang(f)) + '</li>'; }).join('') + '</ul></div>';
    }
    let links = '';
    const mineralIds = (item.minerals || []).filter(function (mid) { return MineralDB.get(mid); });
    const rockIds = (item.rocks || []).filter(function (rid) { return RockDB.get(rid); });
    if (mineralIds.length || rockIds.length) {
      links = '<div class="detail-block"><h3>' + esc(I18n.t('study.cats.examples', 'Примеры в справочнике')) + '</h3><div class="ref-links">' +
        mineralIds.map(function (mid) {
          return '<button type="button" class="ref-chip" data-ref-mineral="' + esc(mid) + '">' + esc(MineralDB.get(mid).name) + '</button>';
        }).join('') +
        rockIds.map(function (rid) {
          return '<button type="button" class="ref-chip ref-chip--rock" data-ref-rock="' + esc(rid) + '">' + esc(RockDB.get(rid).name) + '</button>';
        }).join('') + '</div></div>';
    }
    const definitionPair = item.definition || REFERENCE_DEFS[item.id] || item.short;
    const definition = refLang(definitionPair) || firstSentence(refLang(item.body));
    const title = refLang(item.title);
    const quiz = '<div class="detail-block ref-quiz"><h3>' + esc(I18n.t('study.quiz.title', 'Проверь себя')) + '</h3>' +
      '<details><summary>' + esc(I18n.t('study.quiz.show', 'Показать вопрос и ответ')) + '</summary>' +
      '<p><strong>' + esc(I18n.t('study.quiz.question', 'Что такое «{title}»?', { title: title })) + '</strong></p>' +
      '<p class="ref-quiz__answer">' + esc(definition) + '</p></details></div>';

    modal.innerHTML = '<div class="study-modal__scrim" data-study-close></div>' +
      '<div class="study-modal__card"><div class="study-modal__head"><div>' +
      '<span class="eyebrow">' + esc(refLang(entry.section.title)) + '</span><h2>' + esc(title) + '</h2></div>' +
      '<div class="study-modal__actions">' + favoriteButton('ref', item.id) +
      '<button class="icon-btn" type="button" data-study-close aria-label="' + esc(I18n.t('study.close', 'Закрыть')) + '">✕</button></div></div>' +
      '<div class="study-modal__body">' +
      '<div class="ref-definition"><span>' + esc(I18n.t('study.definition', 'Определение')) + '</span><p>' + esc(definition) + '</p></div>' +
      '<p class="detail-text">' + esc(refLang(item.body)) + '</p>' + facts + links + quiz +
      '<p class="fineprint">' + esc(I18n.t('study.cats.tip', 'Связанные карточки открываются поверх этой; закройте окно, чтобы вернуться к списку.')) + '</p>' +
      '</div></div>';
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
    modal.addEventListener('click', function (event) {
      const fav = event.target.closest('[data-favorite]');
      if (fav) {
        const parts = fav.dataset.favorite.split(':');
        const saved = toggleFavorite(parts[0], parts.slice(1).join(':'));
        fav.textContent = saved ? '★' : '☆';
        fav.classList.toggle('is-saved', saved);
        Sound.click();
        return;
      }
      if (event.target.closest('[data-study-close]')) {
        closeStudyDetail();
        return;
      }
      const mineral = event.target.closest('[data-ref-mineral]');
      if (mineral) {
        Sound.click();
        closeStudyDetail();
        openStudyDetail('mineral', mineral.dataset.refMineral);
        return;
      }
      const rock = event.target.closest('[data-ref-rock]');
      if (rock) {
        Sound.click();
        closeStudyDetail();
        openStudyDetail('rock', rock.dataset.refRock);
      }
    });
    const close = modal.querySelector('[data-study-close]');
    if (close) close.focus({ preventScroll: true });
  }

  function studyScaleHtml() {
    const minerals = MineralDB.quiz().slice().sort(function (a, b) { return a.hardness - b.hardness; });
    const all = MineralDB.sorted();
    const optionsHtml = function (selected) {
      return all.map(function (m) {
        return '<option value="' + esc(m.id) + '"' + (m.id === selected ? ' selected' : '') + '>' +
          esc(m.name) + ' · ' + fmt(m.hardness) + '</option>';
      }).join('');
    };

    return studyTabsHtml('scale') +
      '<div class="study-pane">' +
      '<div class="study-intro"><h2>' + esc(I18n.t('study.scale.title', 'Шкала Мооса')) + '</h2><p>' + esc(I18n.t('study.scale.lead', 'Нажмите на минерал, чтобы открыть карточку: что он царапает, где встречается и как его узнать.')) + '</p></div>' +
      '<div class="scale-study">' +
      '<ol class="scale-big">' + minerals.map(function (m) {
        return '<li><button type="button" class="scale-big__row" data-study-mineral="' + esc(m.id) + '">' +
          '<span class="scale-big__num" style="--min-color:' + esc(m.color) + '">' + fmt(m.hardness) + '</span>' +
          '<span class="scale-big__body"><strong>' + esc(m.name) + '</strong><small>' + esc(m.formula) + ' · ' + esc(m.group) + '</small></span>' +
          '<span class="scale-big__arrow">→</span></button></li>';
      }).join('') + '</ol>' +
      '<div class="study-aside">' +
      '<div class="study-box"><h3>' + esc(I18n.t('study.compare.title', 'Сравнить')) + '</h3>' +
      '<select class="select" data-compare="a">' + optionsHtml(state.studyCompareA) + '</select>' +
      '<select class="select" data-compare="b">' + optionsHtml(state.studyCompareB) + '</select>' +
      '<div id="compareOut">' + compareResultHtml() + '</div></div>' +
      '<div class="study-box"><h3>' + esc(I18n.t('study.tools.title', 'Бытовые ориентиры')) + '</h3><ul class="tool-list">' +
      MineralDB.tools.map(function (t) {
        return '<li><strong>' + esc(t.name) + '</strong><span>' + fmt(t.hardness) + ' · ' + esc(t.note) + '</span></li>';
      }).join('') + '</ul></div>' +
      '</div></div></div>';
  }

  const GEO_ERA_COLORS = {
    archaean: '#f97316',
    proterozoic: '#38bdf8',
    palaeozoic: '#22c55e',
    mesozoic: '#eab308',
    cenozoic: '#a78bfa'
  };

  function activeGeoEra() {
    const data = window.GeoScale;
    if (!data) return null;
    return data.eras.find(function (era) { return era.id === state.geoEra; }) || data.eras[0];
  }

  function geoScaleViewHtml() {
    const data = window.GeoScale;
    if (!data) {
      return '<p class="study-count">' + esc(I18n.t('time.empty', 'Шкала временно недоступна.')) + '</p>';
    }
    const era = activeGeoEra();
    const period = era.items.find(function (item) { return item.id === state.geoPeriod; }) || era.items[0];
    const eraColor = GEO_ERA_COLORS[era.id] || 'var(--accent)';
    const eraBar = data.eras.map(function (item) {
      const color = GEO_ERA_COLORS[item.id] || 'var(--accent)';
      const active = item.id === era.id;
      return '<button type="button" class="geo-era' + (active ? ' is-active' : '') + '" data-geo-era="' + esc(item.id) + '"' +
        ' style="--era-color:' + esc(color) + '" aria-pressed="' + (active ? 'true' : 'false') + '">' +
        '<strong>' + esc(refLang(item.title)) + '</strong>' +
        '<small>' + esc(refLang(item.range)) + '</small></button>';
    }).join('');
    const periodChips = era.items.map(function (item) {
      const active = item.id === period.id;
      return '<button type="button" class="geo-period' + (active ? ' is-active' : '') + '" data-geo-period="' + esc(item.id) + '"' +
        ' aria-pressed="' + (active ? 'true' : 'false') + '">' +
        '<strong>' + esc(refLang(item.title)) + '</strong>' +
        '<small>' + esc(refLang(item.range)) + '</small></button>';
    }).join('');
    const events = (period.events || []).map(function (event) {
      return '<li>' + esc(refLang(event)) + '</li>';
    }).join('');
    return '<div class="geo-bar" role="group" aria-label="' + esc(I18n.t('time.eras', 'Эры')) + '">' + eraBar + '</div>' +
      '<div class="geo-periods" role="group" aria-label="' + esc(I18n.t('time.periods', 'Периоды')) + '">' + periodChips + '</div>' +
      '<article class="geo-detail" style="--era-color:' + esc(eraColor) + '">' +
      '<div class="geo-detail__head"><span class="eyebrow">' + esc(refLang(era.title)) + ' · ' + esc(refLang(era.range)) + '</span>' +
      '<h3>' + esc(refLang(period.title)) + '</h3>' +
      '<p class="geo-detail__range">' + esc(refLang(period.range)) + '</p></div>' +
      '<p class="geo-detail__text">' + esc(refLang(period.text)) + '</p>' +
      (events ? '<div class="geo-detail__block"><span class="geo-detail__label">' + esc(I18n.t('time.events', 'События')) + '</span><ul class="geo-events">' + events + '</ul></div>' : '') +
      '<div class="geo-detail__grid">' +
      '<div class="geo-detail__block"><span class="geo-detail__label">' + esc(I18n.t('time.rocks', 'Породы')) + '</span><p>' + esc(refLang(period.rocks)) + '</p></div>' +
      '<div class="geo-detail__block"><span class="geo-detail__label">' + esc(I18n.t('time.minerals', 'Полезные ископаемые')) + '</span><p>' + esc(refLang(period.minerals)) + '</p></div>' +
      '</div></article>';
  }

  function updateGeoScaleView() {
    const wrap = $('#geoScaleWrap');
    if (wrap) wrap.innerHTML = geoScaleViewHtml();
  }

  function studyTimeHtml() {
    const data = window.GeoScale;
    const mnemonics = data && data.mnemonics ? data.mnemonics.slice(0, 5) : [];
    const mnemonicsHtml = mnemonics.length ? '<section class="geo-mnemonics">' +
      '<div class="geo-section-head"><h3>' + esc(I18n.t('time.mnemonics.title', 'Запоминалки и скороговорки')) + '</h3>' +
      '<span>' + esc(I18n.t('time.mnemonics.count', '5 штук')) + '</span></div>' +
      '<div class="geo-mnemonic-grid">' + mnemonics.map(function (item, index) {
        return '<article class="geo-mnemonic">' +
          '<span class="geo-mnemonic__num">' + (index + 1) + '</span>' +
          '<h4>' + esc(refLang(item.title)) + '</h4>' +
          '<p class="geo-mnemonic__text">' + esc(refLang(item.text)) + '</p>' +
          '<p class="geo-mnemonic__note">' + esc(refLang(item.note)) + '</p></article>';
      }).join('') + '</div></section>' : '';
    return studyTabsHtml('time') +
      '<div class="study-pane geo-pane">' +
      '<div class="study-intro"><h2>' + esc(I18n.t('time.title', 'Стратиграфическая шкала')) + '</h2>' +
      '<p>' + esc(I18n.t('time.lead', 'Нажмите на эру, затем на период — откроется краткая характеристика: время, события, породы и полезные ископаемые.')) + '</p></div>' +
      '<div id="geoScaleWrap" class="geo-scale">' + geoScaleViewHtml() + '</div>' +
      mnemonicsHtml +
      '</div>';
  }

  function earthData() {
    return window.EarthData || null;
  }

  function earthItemByKey(key) {
    const data = earthData();
    const parts = String(key || '').split(':');
    if (!data || parts.length !== 2) return null;
    if (parts[0] === 'layer') return data.layers.find(function (item) { return item.id === parts[1]; }) || null;
    if (parts[0] === 'boundary') return data.boundaries.find(function (item) { return item.id === parts[1]; }) || null;
    if (parts[0] === 'shape' && parts[1] === 'geoid') return data.geoid || null;
    if (parts[0] === 'grid' && Array.isArray(data.gridItems)) return data.gridItems.find(function (item) { return item.id === parts[1]; }) || null;
    return null;
  }

  function earthCurrentItem() {
    const data = earthData();
    let item = earthItemByKey(state.earthSelected);
    if (!item && data) {
      item = data.geoid || data.boundaries[0] || data.layers[0] || null;
      if (item) {
        state.earthSelected = item === data.geoid ? 'shape:geoid' : ((data.boundaries.indexOf(item) !== -1 ? 'boundary:' : 'layer:') + item.id);
      }
    }
    return item;
  }

  const EARTH_LAND = [
    [[68, -168], [72, -120], [68, -75], [60, -55], [48, -52], [30, -80], [18, -96], [20, -112], [35, -124], [56, -135], [64, -152]],
    [[82, -55], [81, -20], [67, -22], [60, -44], [70, -58]],
    [[12, -79], [8, -60], [0, -50], [-10, -36], [-22, -41], [-36, -56], [-52, -69], [-55, -72], [-40, -74], [-18, -71], [-4, -81]],
    [[35, -17], [37, 10], [30, 32], [15, 44], [10, 50], [0, 42], [-15, 40], [-34, 20], [-30, 14], [-15, 10], [5, 6], [20, -16], [28, -13]],
    [[70, -10], [70, 30], [76, 70], [72, 130], [62, 165], [52, 155], [44, 135], [35, 125], [25, 120], [12, 105], [8, 98], [15, 80], [22, 68], [28, 55], [36, 45], [40, 28], [45, 15], [40, -5], [50, -10], [60, -5]],
    [[-12, 130], [-14, 145], [-25, 153], [-38, 146], [-35, 128], [-26, 114], [-16, 122]],
    [[-64, -180], [-68, -130], [-70, -70], [-73, -20], [-70, 30], [-70, 90], [-68, 150], [-72, 180], [-86, 160], [-86, 80], [-86, 0], [-86, -80]]
  ];
  const EARTH_CLOUDS = [
    [[18, -150], [24, -120], [20, -90], [16, -60], [20, -30], [26, 0], [22, 35], [18, 70]],
    [[-18, -140], [-14, -110], [-20, -80], [-24, -45], [-18, -10], [-12, 25], [-18, 60], [-22, 95]],
    [[52, -110], [56, -70], [50, -30], [54, 10], [58, 50], [52, 90], [48, 130]]
  ];
  const EARTH_CX = 235;
  const EARTH_CY = 225;
  const EARTH_R = 170;

  function earthProject(lat, lon) {
    const yaw = (state.earthYaw || 0) * Math.PI / 180;
    const pitch = (state.earthPitch || 0) * Math.PI / 180;
    const phi = lat * Math.PI / 180;
    const lam = lon * Math.PI / 180;
    const cp = Math.cos(phi);
    const x1 = cp * Math.sin(lam + yaw);
    const y1 = Math.sin(phi);
    const z1 = cp * Math.cos(lam + yaw);
    const cosP = Math.cos(pitch);
    const sinP = Math.sin(pitch);
    return { x: x1, y: y1 * cosP - z1 * sinP, z: y1 * sinP + z1 * cosP };
  }

  function earthPolyPath(latlons, cx, cy, r) {
    const X = cx == null ? EARTH_CX : cx;
    const Y = cy == null ? EARTH_CY : cy;
    const R = r == null ? EARTH_R : r;
    const pts = latlons.map(function (c) { return earthProject(c[0], c[1]); });
    const clipped = [];
    for (let i = 0; i < pts.length; i += 1) {
      const cur = pts[i];
      const prev = pts[(i + pts.length - 1) % pts.length];
      const curIn = cur.z >= 0;
      const prevIn = prev.z >= 0;
      if (curIn !== prevIn) {
        const t = prev.z / (prev.z - cur.z);
        clipped.push({ x: prev.x + (cur.x - prev.x) * t, y: prev.y + (cur.y - prev.y) * t, z: 0 });
      }
      if (curIn) clipped.push(cur);
    }
    if (clipped.length < 3) return '';
    return 'M' + clipped.map(function (p) {
      return (X + p.x * R).toFixed(1) + ',' + (Y - p.y * R).toFixed(1);
    }).join('L') + 'Z';
  }

  function earthPolylinePath(latlons, cx, cy, r) {
    const X = cx == null ? EARTH_CX : cx;
    const Y = cy == null ? EARTH_CY : cy;
    const R = r == null ? EARTH_R : r;
    let d = '';
    let drawing = false;
    latlons.forEach(function (c) {
      const p = earthProject(c[0], c[1]);
      if (p.z >= -0.02) {
        d += (drawing ? 'L' : 'M') + (X + p.x * R).toFixed(1) + ',' + (Y - p.y * R).toFixed(1);
        drawing = true;
      } else {
        drawing = false;
      }
    });
    return d;
  }

  function earthParallelPath(lat, cx, cy, r) {
    const pts = [];
    for (let lon = -180; lon <= 180; lon += 5) pts.push([lat, lon]);
    return earthPolylinePath(pts, cx, cy, r);
  }

  function earthMeridianPath(lon, cx, cy, r) {
    const pts = [];
    for (let lat = -86; lat <= 86; lat += 4) pts.push([lat, lon]);
    return earthPolylinePath(pts, cx, cy, r);
  }

  function earthCutawaySurfaceInnerSvg() {
    const realism = state.earthRealism || 'balanced';
    const cx = EARTH_CX;
    const cy = EARTH_CY;
    const r = EARTH_R;
    let html = '';
    if (realism !== 'schematic') {
      const latLines = realism === 'realistic' ? [-60, -30, 0, 30, 60] : [-30, 0, 30];
      const lonStep = realism === 'realistic' ? 30 : 60;
      latLines.forEach(function (lat) {
        const d = earthParallelPath(lat, cx, cy, r);
        if (d) html += '<path d="' + d + '" fill="none" stroke="#ffffff" stroke-opacity="' + (lat === 0 ? '.3' : '.16') + '" stroke-width="' + (lat === 0 ? '1' : '.7') + '"/>';
      });
      for (let lon = -180; lon < 180; lon += lonStep) {
        const d = earthMeridianPath(lon, cx, cy, r);
        if (d) html += '<path d="' + d + '" fill="none" stroke="#ffffff" stroke-opacity=".16" stroke-width=".7"/>';
      }
    }
    const landFill = realism === 'realistic' ? 'url(#earthLand)' : '#34d399';
    const landOpacity = realism === 'schematic' ? '.5' : '.88';
    EARTH_LAND.forEach(function (poly) {
      const d = earthPolyPath(poly, cx, cy, r);
      if (d) html += '<path d="' + d + '" fill="' + landFill + '" opacity="' + landOpacity + '" stroke="rgba(6,78,59,' + (realism === 'realistic' ? '.5' : '.25') + ')" stroke-width="' + (realism === 'realistic' ? '.8' : '.6') + '"/>';
    });
    if (realism === 'realistic') {
      EARTH_CLOUDS.forEach(function (cloud) {
        const d = earthPolylinePath(cloud, cx, cy, r);
        if (d) html += '<path d="' + d + '" fill="none" stroke="#ffffff" stroke-opacity=".22" stroke-width="4.5" stroke-linecap="round"/>';
      });
    }
    return html;
  }

  function earthGlobeSurfaceInnerSvg() {
    const realism = state.earthRealism || 'balanced';
    const selected = state.earthSelected || '';
    const detailed = realism === 'realistic';
    const cx = 350;
    const cy = 260;
    const r = 210;
    let html = '';
    const landFill = detailed ? 'url(#earthLand)' : (realism === 'schematic' ? '#2dd4bf' : '#34d399');
    const landOpacity = realism === 'schematic' ? '.46' : '.9';
    EARTH_LAND.forEach(function (poly) {
      const d = earthPolyPath(poly, cx, cy, r);
      if (d) html += '<path d="' + d + '" fill="' + landFill + '" opacity="' + landOpacity + '" stroke="rgba(6,78,59,' + (detailed ? '.5' : '.28') + ')" stroke-width="' + (detailed ? '.8' : '.65') + '"/>';
    });
    const gridBoost = selected === 'grid:meridians' ? 1.55 : 1;
    [-60, -30, 30, 60].forEach(function (lat) {
      const d = earthParallelPath(lat, cx, cy, r);
      if (d) html += '<path d="' + d + '" fill="none" stroke="#ffffff" stroke-opacity="' + (0.14 * gridBoost).toFixed(2) + '" stroke-width="' + (0.8 * gridBoost).toFixed(1) + '"/>';
    });
    const showHalf = detailed || selected === 'grid:timezones';
    for (let lon = -180; lon < 180; lon += 15) {
      if (!showHalf && Math.abs(lon) % 30 !== 0) continue;
      if (Math.abs(lon) % 30 !== 0) {
        const dHalf = earthMeridianPath(lon, cx, cy, r);
        if (dHalf) html += '<path d="' + dHalf + '" fill="none" stroke="#7dd3fc" stroke-opacity="' + (selected === 'grid:timezones' ? '.3' : '.12') + '" stroke-width=".65" stroke-dasharray="2 4"/>';
        continue;
      }
      const d = earthMeridianPath(lon, cx, cy, r);
      if (!d) continue;
      if (lon === 0) {
        html += '<path d="' + d + '" fill="none" stroke="#34d399" stroke-opacity="' + (selected === 'grid:greenwich' ? '1' : '.92') + '" stroke-width="' + (selected === 'grid:greenwich' ? '3' : '2') + '"/>';
      } else if (lon === -180) {
        html += '<path d="' + d + '" fill="none" stroke="#fb7185" stroke-opacity="' + (selected === 'grid:dateline' ? '1' : '.92') + '" stroke-width="' + (selected === 'grid:dateline' ? '3' : '2') + '" stroke-dasharray="7 4"/>';
      } else {
        html += '<path d="' + d + '" fill="none" stroke="#ffffff" stroke-opacity="' + (0.25 * gridBoost).toFixed(2) + '" stroke-width="' + (0.9 * gridBoost).toFixed(1) + '"/>';
      }
    }
    const specials = [
      [0, '#fde047', 1.8, ''],
      [23.5, '#fbbf24', 1.15, '5 4'],
      [-23.5, '#fbbf24', 1.15, '5 4'],
      [66.5, '#7dd3fc', 1.05, '4 4'],
      [-66.5, '#7dd3fc', 1.05, '4 4']
    ];
    specials.forEach(function (s) {
      const d = earthParallelPath(s[0], cx, cy, r);
      if (!d) return;
      const boost = selected === 'grid:meridians' ? 1.3 : 1;
      html += '<path d="' + d + '" fill="none" stroke="' + s[1] + '" stroke-opacity="' + (s[0] === 0 ? '.88' : '.72') + '" stroke-width="' + (s[2] * boost).toFixed(2) + '"' + (s[3] ? ' stroke-dasharray="' + s[3] + '"' : '') + '/>';
    });
    if (detailed) {
      EARTH_CLOUDS.forEach(function (cloud) {
        const d = earthPolylinePath(cloud, cx, cy, r);
        if (d) html += '<path d="' + d + '" fill="none" stroke="#ffffff" stroke-opacity=".24" stroke-width="5" stroke-linecap="round"/>';
      });
    }
    return html;
  }

  function earthGlobeLabelsSvg() {
    const cx = 350;
    const cy = 260;
    const r = 210;
    const selected = state.earthSelected || '';
    const detailed = state.earthRealism === 'realistic';
    let html = '';
    const visible = function (lat, lon, minZ) {
      const p = earthProject(lat, lon);
      if (p.z < (minZ == null ? 0.08 : minZ)) return null;
      return { x: cx + p.x * r, y: cy - p.y * r, z: p.z };
    };
    for (let lon = -150; lon <= 150; lon += 30) {
      const p = visible(-5, lon);
      if (!p) continue;
      const name = lon === 0 ? '0°' : (Math.abs(lon) + '°' + (lon > 0 ? I18n.t('earth.lonE', 'в') : I18n.t('earth.lonW', 'з')));
      html += '<text x="' + p.x.toFixed(1) + '" y="' + (p.y + 3).toFixed(1) + '" text-anchor="middle" class="earth-grid-label">' + esc(name) + '</text>';
    }
    const frontLon = -((state.earthYaw || 0)) + 38;
    [
      [0, 'earth.label.equator', 'Экватор'],
      [23.5, 'earth.label.northTropic', 'Сев. тропик'],
      [-23.5, 'earth.label.southTropic', 'Юж. тропик'],
      [66.5, 'earth.label.arcticCircle', 'Сев. полярный круг'],
      [-66.5, 'earth.label.antarcticCircle', 'Юж. полярный круг']
    ].forEach(function (item) {
      const p = visible(item[0], frontLon, 0.2);
      if (!p) return;
      const inside = Math.hypot(p.x - cx, p.y - cy) < r - 8;
      if (!inside) return;
      const anchor = p.x > cx + 95 ? 'end' : 'start';
      const dx = anchor === 'end' ? -7 : 7;
      html += '<text x="' + (p.x + dx).toFixed(1) + '" y="' + (p.y + 3).toFixed(1) + '" text-anchor="' + anchor + '" class="earth-lat-label">' + esc(I18n.t(item[1], item[2])) + '</text>';
    });
    const pill = function (lon, text, cls, selectKey) {
      const p = visible(6, lon, 0.12);
      if (!p) return '';
      const w = Math.max(72, text.length * 6.2 + 22);
      let bx = p.x + 14;
      if (bx + w > 690) bx = p.x - w - 14;
      if (bx < 8) bx = 8;
      let by = p.y - 30;
      if (by < 8) by = p.y + 16;
      const anchorX = bx > p.x + 5 ? bx : bx + w;
      const active = selected === selectKey;
      return '<g class="earth-map-pill ' + cls + (active ? ' is-active' : '') + '" data-earth-select="' + selectKey + '">' +
        '<line x1="' + p.x.toFixed(1) + '" y1="' + p.y.toFixed(1) + '" x2="' + anchorX.toFixed(1) + '" y2="' + (by + 11).toFixed(1) + '" stroke="' + (cls === 'is-greenwich' ? '#34d399' : '#fb7185') + '" stroke-opacity=".65" stroke-width="1.2"/>' +
        '<circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="4.5" fill="' + (cls === 'is-greenwich' ? '#34d399' : '#fb7185') + '" stroke="#08101f" stroke-width="1.5"/>' +
        '<rect x="' + bx.toFixed(1) + '" y="' + by.toFixed(1) + '" width="' + w.toFixed(1) + '" height="23" rx="9" fill="rgba(8,12,28,.9)" stroke="' + (cls === 'is-greenwich' ? '#34d399' : '#fb7185') + '" stroke-opacity="' + (active ? '1' : '.55') + '" stroke-width="' + (active ? '1.8' : '1') + '"/>' +
        '<text x="' + (bx + 10).toFixed(1) + '" y="' + (by + 15.5).toFixed(1) + '" class="earth-pill-text">' + esc(text) + '</text>' +
        '</g>';
    };
    html += pill(0, I18n.t('earth.label.greenwich', 'Гринвич · 0°'), 'is-greenwich', 'grid:greenwich');
    html += pill(180, I18n.t('earth.label.dateline', 'Линия перемены дат · 180°'), 'is-dateline', 'grid:dateline');
    if (selected === 'grid:timezones' || detailed) {
      html += '<text x="350" y="50" text-anchor="middle" class="earth-grid-note">' + esc(I18n.t('earth.tzNote', '15° долготы = 1 час · 24 часовых пояса')) + '</text>';
    }
    return html;
  }

  function earthGlobeSvg() {
    const realism = state.earthRealism || 'balanced';
    const selected = state.earthSelected || '';
    const stroke = selected === 'shape:geoid' ? '#38bdf8' : '#0b1b45';
    return '<svg class="earth-model-svg earth-model-svg--globe earth-realism--' + esc(realism) + '" data-earth-scene viewBox="0 0 700 520" role="img" aria-label="' +
      esc(I18n.t('earth.globe.aria', 'Полная вращаемая 3D-модель Земли (геоид) с меридианами, параллелями, экватором, Гринвичским меридианом и линией перемены дат. Потяните, чтобы вращать.')) + '">' +
      '<defs>' +
      '<radialGradient id="earthOcean" cx="32%" cy="26%" r="78%">' +
      '<stop offset="0%" stop-color="#7dd3fc"/><stop offset="42%" stop-color="#2563eb"/><stop offset="100%" stop-color="#0b1b45"/>' +
      '</radialGradient>' +
      '<linearGradient id="earthLand" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0%" stop-color="#a7f3d0"/><stop offset="52%" stop-color="#22c55e"/><stop offset="100%" stop-color="#15803d"/>' +
      '</linearGradient>' +
      '<radialGradient id="earthShade" cx="32%" cy="26%" r="78%">' +
      '<stop offset="0%" stop-color="#ffffff" stop-opacity=".2"/><stop offset="40%" stop-color="#ffffff" stop-opacity="0"/>' +
      '<stop offset="76%" stop-color="#000000" stop-opacity=".14"/><stop offset="100%" stop-color="#000000" stop-opacity=".55"/>' +
      '</radialGradient>' +
      '<clipPath id="earthGlobeClipFull"><circle cx="350" cy="260" r="210"/></clipPath>' +
      '</defs>' +
      '<ellipse cx="350" cy="492" rx="190" ry="16" fill="rgba(0,0,0,.26)"/>' +
      (realism === 'realistic' ? '<circle cx="350" cy="260" r="218" fill="none" stroke="#7dd3fc" stroke-opacity=".28" stroke-width="6"/>' : '') +
      '<circle cx="350" cy="260" r="210" fill="url(#earthOcean)" stroke="' + stroke + '" stroke-width="' + (selected === 'shape:geoid' ? '3.5' : '2.5') + '"/>' +
      '<g id="earthSurface" clip-path="url(#earthGlobeClipFull)" pointer-events="none">' + earthGlobeSurfaceInnerSvg() + '</g>' +
      '<circle cx="350" cy="260" r="210" fill="url(#earthShade)" pointer-events="none"/>' +
      '<g id="earthLabels">' + earthGlobeLabelsSvg() + '</g>' +
      '<circle cx="350" cy="260" r="210" fill="none" stroke="#bfdbfe" stroke-opacity=".34" stroke-width="1.6" pointer-events="none"/>' +
      '<text x="350" y="28" text-anchor="middle" class="earth-model-label">' + esc(I18n.t('earth.model.globeCaption', 'Земля · геоид · полный глобус')) + '</text>' +
      '<text x="22" y="506" class="earth-rotate-hint">' + esc(I18n.t('earth.model.dragHint', 'Потяните глобус, чтобы вращать')) + '</text>' +
      '</svg>';
  }

  function updateEarthSurface() {
    const surface = document.getElementById('earthSurface');
    if (!surface) return;
    if (state.earthView === 'globe') {
      surface.innerHTML = earthGlobeSurfaceInnerSvg();
      const labels = document.getElementById('earthLabels');
      if (labels) labels.innerHTML = earthGlobeLabelsSvg();
    } else {
      surface.innerHTML = earthCutawaySurfaceInnerSvg();
    }
  }

  function earthCutawaySvg() {
    const selected = state.earthSelected;
    const selLayer = selected.indexOf('layer:') === 0 ? selected.slice(6) : '';
    const selBoundary = selected.indexOf('boundary:') === 0 ? selected.slice(9) : '';
    const layerActive = function (id) {
      if (!selLayer) return false;
      if (selLayer === id) return true;
      if ((selLayer === 'lithosphere' || selLayer === 'asthenosphere') && id === 'upper-mantle') return true;
      return false;
    };
    const callout = function (id, targetX, targetY, path, boxY, title, sub) {
      const active = selBoundary === id;
      return '<g class="earth-callout' + (active ? ' is-active' : '') + '" data-earth-select="boundary:' + esc(id) + '">' +
        '<path d="' + path + '" fill="none" stroke="#fff7ed" stroke-opacity=".5" stroke-width="1.2" pointer-events="none"/>' +
        '<circle cx="' + targetX + '" cy="' + targetY + '" r="4" fill="#fff7ed" pointer-events="none"/>' +
        '<rect x="446" y="' + boxY + '" width="178" height="50" rx="11" fill="rgba(8,12,28,.86)" stroke="#fff7ed" stroke-opacity="' +
        (active ? '.85' : '.28') + '" stroke-width="' + (active ? '1.8' : '1') + '"/>' +
        '<text x="459" y="' + (boxY + 21) + '" class="earth-callout__title">' + esc(title) + '</text>' +
        '<text x="459" y="' + (boxY + 38) + '" class="earth-callout__sub">' + esc(sub) + '</text>' +
        '</g>';
    };
    const realism = state.earthRealism || 'balanced';
    return '<svg class="earth-model-svg earth-realism--' + esc(realism) + '" data-earth-scene viewBox="0 0 640 450" role="img" aria-label="' +
      esc(I18n.t('earth.model.aria', '3D-модель Земли (геоид) в разрезе: кора, мантия, внешнее и внутреннее ядро, границы Мохоровичича, Гутенберга и Леманн. Потяните, чтобы вращать.')) + '">' +
      '<defs>' +
      '<radialGradient id="earthOcean" cx="32%" cy="26%" r="78%">' +
      '<stop offset="0%" stop-color="#7dd3fc"/><stop offset="42%" stop-color="#2563eb"/><stop offset="100%" stop-color="#0b1b45"/>' +
      '</radialGradient>' +
      '<linearGradient id="earthLand" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0%" stop-color="#a7f3d0"/><stop offset="52%" stop-color="#22c55e"/><stop offset="100%" stop-color="#15803d"/>' +
      '</linearGradient>' +
      '<radialGradient id="earthShade" cx="32%" cy="26%" r="78%">' +
      '<stop offset="0%" stop-color="#ffffff" stop-opacity=".2"/><stop offset="40%" stop-color="#ffffff" stop-opacity="0"/>' +
      '<stop offset="76%" stop-color="#000000" stop-opacity=".14"/><stop offset="100%" stop-color="#000000" stop-opacity=".55"/>' +
      '</radialGradient>' +
      '<radialGradient id="earthInner" cx="36%" cy="32%" r="72%">' +
      '<stop offset="0%" stop-color="#fffde7"/><stop offset="55%" stop-color="#fde047"/><stop offset="100%" stop-color="#f59e0b"/>' +
      '</radialGradient>' +
      '<linearGradient id="earthUpperMantle" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0%" stop-color="#ea580c"/><stop offset="100%" stop-color="#9a3412"/>' +
      '</linearGradient>' +
      '<linearGradient id="earthLowerMantle" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0%" stop-color="#b91c1c"/><stop offset="100%" stop-color="#6b1111"/>' +
      '</linearGradient>' +
      '<linearGradient id="earthOuterCore" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0%" stop-color="#fbbf24"/><stop offset="100%" stop-color="#f97316"/>' +
      '</linearGradient>' +
      '<clipPath id="earthGlobeClip"><circle cx="235" cy="225" r="170"/></clipPath>' +
      '<clipPath id="earthWedge"><path d="M235 225 L379.2 134.9 A170 170 0 0 1 199.7 391.3 Z"/></clipPath>' +
      '</defs>' +
      '<ellipse cx="235" cy="411" rx="150" ry="17" fill="rgba(0,0,0,.28)"/>' +
      (realism === 'realistic' ? '<circle cx="235" cy="225" r="176" fill="none" stroke="#7dd3fc" stroke-opacity=".28" stroke-width="5"/>' : '') +
      '<circle cx="235" cy="225" r="170" fill="url(#earthOcean)" stroke="' + (selected === 'shape:geoid' ? '#38bdf8' : '#0b1b45') + '" stroke-width="' + (selected === 'shape:geoid' ? '3.5' : '2.5') + '"/>' +
      '<g id="earthSurface" clip-path="url(#earthGlobeClip)" pointer-events="none">' + earthCutawaySurfaceInnerSvg() + '</g>' +
      '<circle cx="235" cy="225" r="170" fill="url(#earthShade)" pointer-events="none"/>' +
      '<circle cx="235" cy="225" r="170" fill="transparent" data-earth-select="shape:geoid" class="earth-globe-hit" aria-label="' + esc(I18n.t('earth.shape', 'Форма планеты — геоид')) + '"/>' +
      '<circle cx="235" cy="225" r="170" fill="none" stroke="#bfdbfe" stroke-opacity=".32" stroke-width="1.4" pointer-events="none"/>' +
      '<text x="90" y="436" class="earth-rotate-hint">' + esc(I18n.t('earth.model.dragHint', 'Потяните глобус, чтобы вращать')) + '</text>' +
      '<g clip-path="url(#earthWedge)">' +
      '<circle cx="235" cy="225" r="170" fill="#fbbf24" data-earth-select="layer:crust" class="earth-layer-hit' + (layerActive('crust') ? ' is-active' : '') + '"/>' +
      '<circle cx="235" cy="225" r="167" fill="url(#earthUpperMantle)" data-earth-select="layer:upper-mantle" class="earth-layer-hit' + (layerActive('upper-mantle') ? ' is-active' : '') + '"/>' +
      '<circle cx="235" cy="225" r="152" fill="url(#earthLowerMantle)" data-earth-select="layer:lower-mantle" class="earth-layer-hit' + (layerActive('lower-mantle') ? ' is-active' : '') + '"/>' +
      '<circle cx="235" cy="225" r="92" fill="url(#earthOuterCore)" data-earth-select="layer:outer-core" class="earth-layer-hit' + (layerActive('outer-core') ? ' is-active' : '') + '"/>' +
      '<circle cx="235" cy="225" r="38" fill="url(#earthInner)" data-earth-select="layer:inner-core" class="earth-layer-hit' + (layerActive('inner-core') ? ' is-active' : '') + '"/>' +
      '<circle cx="235" cy="225" r="167" fill="none" stroke="#fff7ed" stroke-opacity=".8" stroke-width="1.5" stroke-dasharray="4 3" pointer-events="none"/>' +
      '<circle cx="235" cy="225" r="152" fill="none" stroke="#fdba74" stroke-opacity=".4" stroke-width="1.1" stroke-dasharray="3 4" pointer-events="none"/>' +
      '<circle cx="235" cy="225" r="92" fill="none" stroke="#fff7ed" stroke-opacity=".85" stroke-width="1.6" stroke-dasharray="5 3" pointer-events="none"/>' +
      '<circle cx="235" cy="225" r="38" fill="none" stroke="#fff7ed" stroke-opacity=".9" stroke-width="1.6" pointer-events="none"/>' +
      '</g>' +
      '<path d="M235 225 L379.2 134.9 A170 170 0 0 1 199.7 391.3 Z" fill="none" stroke="#fff7ed" stroke-opacity=".55" stroke-width="1.6" pointer-events="none"/>' +
      '<text x="235" y="30" text-anchor="middle" class="earth-model-label">' + esc(I18n.t('earth.model.caption', '3D-разрез Земли · геоид')) + '</text>' +
      callout('moho', 396, 182, 'M396 182 L432 182 L452 126', 96,
        I18n.t('earth.labels.moho', 'Мохо'),
        I18n.t('earth.labels.mohoSub', '5–70 км · кора/мантия')) +
      callout('gutenberg', 315, 271, 'M315 271 L446 276', 251,
        I18n.t('earth.labels.gutenberg', 'Гутенберга'),
        I18n.t('earth.labels.gutenbergSub', '~2900 км · мантия/ядро')) +
      callout('lehmann', 257, 256, 'M257 256 L418 382 L446 382', 357,
        I18n.t('earth.labels.lehmann', 'Леманн'),
        I18n.t('earth.labels.lehmannSub', '~5150 км · внешнее/внутреннее ядро')) +
      '</svg>';
  }

  function earthModelSvg() {
    return state.earthView === 'cutaway' ? earthCutawaySvg() : earthGlobeSvg();
  }

  function earthGroupInfo(selectedKey) {
    const data = earthData();
    if (!data) return null;
    if (selectedKey.indexOf('layer:') === 0) {
      const id = selectedKey.slice(6);
      const index = data.layers.findIndex(function (item) { return item.id === id; });
      return index === -1 ? null : { prefix: 'layer', list: data.layers, index: index };
    }
    if (selectedKey.indexOf('boundary:') === 0) {
      const id = selectedKey.slice(9);
      const index = data.boundaries.findIndex(function (item) { return item.id === id; });
      return index === -1 ? null : { prefix: 'boundary', list: data.boundaries, index: index };
    }
    return null;
  }

  function earthDetailHtml() {
    const item = earthCurrentItem();
    if (!item) return '<p class="study-count">' + esc(I18n.t('earth.empty', 'Данные временно недоступны.')) + '</p>';
    const selected = state.earthSelected;
    const isBoundary = selected.indexOf('boundary:') === 0;
    const isLayer = selected.indexOf('layer:') === 0;
    const isShape = selected.indexOf('shape:') === 0;
    const isGrid = selected.indexOf('grid:') === 0;
    const group = earthGroupInfo(selected);
    const kindLabel = isShape ? I18n.t('earth.kind.shape', 'Форма планеты') : (isGrid ? I18n.t('earth.kind.grid', 'Сетка и время') : (isBoundary ? I18n.t('earth.kind.boundary', 'Граница') : I18n.t('earth.kind.layer', 'Оболочка')));
    const orderLabel = group ? ' · ' + (group.index + 1) + ' / ' + group.list.length : '';
    const cutawayBtn = (isBoundary || isLayer) && state.earthView === 'globe'
      ? '<button type="button" class="ghost-btn earth-detail__cut" data-earth-view="cutaway">' + esc(I18n.t('earth.showCutaway', 'Показать в разрезе')) + '</button>'
      : '';
    const navHtml = group ? '<div class="earth-detail__nav">' +
      '<button type="button" class="ghost-btn" data-earth-step="-1"' + (group.index <= 0 ? ' disabled' : '') + '>← ' + esc(I18n.t('earth.prev', 'Выше')) + '</button>' +
      '<span>' + (group.index + 1) + ' / ' + group.list.length + '</span>' +
      '<button type="button" class="ghost-btn" data-earth-step="1"' + (group.index >= group.list.length - 1 ? ' disabled' : '') + '>' + esc(I18n.t('earth.next', 'Глубже')) + ' →</button>' +
      '</div>' : '';
    return '<article class="earth-detail" style="--earth-color:' + esc(item.color) + '">' +
      '<div class="earth-detail__top"><span class="eyebrow">' + esc(kindLabel + orderLabel) + '</span>' + navHtml + '</div>' +
      (cutawayBtn ? '<div class="earth-detail__actions">' + cutawayBtn + '</div>' : '') +
      '<h3>' + esc(refLang(item.title)) + '</h3>' +
      '<p class="earth-detail__depth">' + esc(refLang(item.depth)) + '</p>' +
      '<p class="earth-detail__text">' + esc(refLang(item.text)) + '</p>' +
      '<div class="earth-detail__block"><span class="earth-detail__label">' + esc(I18n.t('earth.composition', 'Состав и строение')) + '</span>' +
      '<p>' + esc(refLang(item.composition)) + '</p></div>' +
      '<div class="earth-detail__block"><span class="earth-detail__label">' + esc(I18n.t('earth.memory', 'Запомнить')) + '</span>' +
      '<p class="earth-detail__memory">' + esc(refLang(item.memory)) + '</p></div>' +
      '<ul class="earth-facts">' + (item.facts || []).map(function (fact) { return '<li>' + esc(refLang(fact)) + '</li>'; }).join('') + '</ul>' +
      '</article>';
  }

  function earthStructureHtml() {
    const data = earthData();
    if (!data) return '<p class="study-count">' + esc(I18n.t('earth.empty', 'Данные временно недоступны.')) + '</p>';
    const realism = state.earthRealism || 'balanced';
    const realismBtns = [
      ['schematic', I18n.t('earth.realism.schematic', 'Схема')],
      ['balanced', I18n.t('earth.realism.balanced', 'Баланс')],
      ['realistic', I18n.t('earth.realism.realistic', 'Реализм')]
    ].map(function (pair) {
      const active = realism === pair[0];
      return '<button type="button" class="earth-realism__btn' + (active ? ' is-active' : '') + '" data-earth-realism="' + pair[0] +
        '" aria-pressed="' + (active ? 'true' : 'false') + '">' + esc(pair[1]) + '</button>';
    }).join('');
    const view = state.earthView === 'cutaway' ? 'cutaway' : 'globe';
    const viewBtns = [
      ['globe', I18n.t('earth.view.globe', 'Глобус')],
      ['cutaway', I18n.t('earth.view.cutaway', 'Разрез')]
    ].map(function (pair) {
      const active = view === pair[0];
      return '<button type="button" class="earth-realism__btn' + (active ? ' is-active' : '') + '" data-earth-view="' + pair[0] +
        '" aria-pressed="' + (active ? 'true' : 'false') + '">' + esc(pair[1]) + '</button>';
    }).join('');
    const layerButtons = data.layers.map(function (item, index) {
      const key = 'layer:' + item.id;
      const active = state.earthSelected === key;
      return '<button type="button" class="earth-chip' + (active ? ' is-active' : '') + '" data-earth-select="' + esc(key) + '"' +
        ' style="--earth-color:' + esc(item.color) + '" aria-pressed="' + (active ? 'true' : 'false') + '">' +
        '<span class="earth-chip__num" aria-hidden="true">' + (index + 1) + '</span><i aria-hidden="true"></i>' +
        '<strong>' + esc(refLang(item.title)) + '</strong><small>' + esc(refLang(item.short)) + '</small></button>';
    }).join('');
    const boundaryButtons = data.boundaries.map(function (item, index) {
      const key = 'boundary:' + item.id;
      const active = state.earthSelected === key;
      return '<button type="button" class="earth-chip earth-chip--boundary' + (active ? ' is-active' : '') + '" data-earth-select="' + esc(key) + '"' +
        ' style="--earth-color:' + esc(item.color) + '" aria-pressed="' + (active ? 'true' : 'false') + '">' +
        '<span class="earth-chip__num" aria-hidden="true">' + (index + 1) + '</span><i aria-hidden="true"></i>' +
        '<strong>' + esc(refLang(item.title)) + '</strong><small>' + esc(refLang(item.short)) + '</small></button>';
    }).join('');
    const geoid = data.geoid;
    const geoidActive = state.earthSelected === 'shape:geoid';
    const geoidButton = geoid ? '<button type="button" class="earth-chip earth-chip--shape' + (geoidActive ? ' is-active' : '') +
      '" data-earth-select="shape:geoid" style="--earth-color:' + esc(geoid.color) + '" aria-pressed="' + (geoidActive ? 'true' : 'false') + '">' +
      '<span class="earth-chip__num" aria-hidden="true">◎</span><i aria-hidden="true"></i>' +
      '<strong>' + esc(refLang(geoid.title)) + '</strong><small>' + esc(refLang(geoid.short)) + '</small></button>' : '';
    const gridButtons = (data.gridItems || []).map(function (item, index) {
      const key = 'grid:' + item.id;
      const active = state.earthSelected === key;
      return '<button type="button" class="earth-chip earth-chip--grid' + (active ? ' is-active' : '') + '" data-earth-select="' + esc(key) + '"' +
        ' style="--earth-color:' + esc(item.color) + '" aria-pressed="' + (active ? 'true' : 'false') + '">' +
        '<span class="earth-chip__num" aria-hidden="true">' + (index + 1) + '</span><i aria-hidden="true"></i>' +
        '<strong>' + esc(refLang(item.title)) + '</strong><small>' + esc(refLang(item.short)) + '</small></button>';
    }).join('');
    return '<div class="earth-layout">' +
      '<section class="earth-model-card">' +
      '<div class="earth-model-head"><span class="eyebrow">' + esc(I18n.t('earth.model.eyebrow', '3D-модель · геоид')) + '</span>' +
      '<h3>' + esc(view === 'cutaway' ? I18n.t('earth.model.title', 'Внутри Земли') : I18n.t('earth.model.globeTitle', 'Земля · полный глобус')) + '</h3>' +
      '<p>' + esc(I18n.t('earth.model.hint', 'Потяните глобус, чтобы вращать. Нажмите на меридиан, слой, подпись границы или карточку — справа появится описание.')) + '</p>' +
      '<div class="earth-model-tools"><div class="earth-view-switch" role="group" aria-label="' + esc(I18n.t('earth.view.label', 'Вид модели')) + '">' + viewBtns + '</div>' +
      '<div class="earth-realism" role="group" aria-label="' + esc(I18n.t('earth.realism', 'Реалистичность модели')) + '">' +
      '<span>' + esc(I18n.t('earth.realism.label', 'Реализм')) + '</span>' + realismBtns + '</div>' +
      '<button type="button" class="ghost-btn earth-reset" data-earth-reset>' + esc(I18n.t('earth.reset', '⟲ Сброс')) + '</button></div></div>' +
      '<div class="earth-model-scroll">' + earthModelSvg() + '</div>' +
      '<div class="earth-legend"><h4>' + esc(I18n.t('earth.layers', 'Оболочки · от поверхности к центру')) + '</h4>' +
      '<div class="earth-chip-grid">' + layerButtons + '</div></div>' +
      '</section>' +
      '<aside class="earth-side">' +
      '<div class="earth-picker earth-picker--shape"><h4>' + esc(I18n.t('earth.gridTitle', 'Форма, сетка и время')) + '</h4>' +
      '<div class="earth-chip-grid earth-chip-grid--shape">' + geoidButton + gridButtons + '</div></div>' +
      '<div class="earth-picker"><h4>' + esc(I18n.t('earth.boundaries', 'Границы · сверху вниз')) + '</h4>' +
      '<div class="earth-chip-grid earth-chip-grid--bounds">' + boundaryButtons + '</div></div>' +
      earthDetailHtml() +
      '</aside></div>';
  }

  function earthDepositsHtml() {
    const data = earthData();
    if (!data || !data.deposits) return '<p class="study-count">' + esc(I18n.t('earth.empty', 'Данные временно недоступны.')) + '</p>';
    const dep = data.deposits;
    const terms = dep.terms.map(function (item) {
      return '<div class="deposit-term"><strong>' + esc(refLang(item.title)) + '</strong><p>' + esc(refLang(item.text)) + '</p></div>';
    }).join('');
    const types = dep.types.map(function (item, index) {
      return '<article class="deposit-card" style="--deposit-color:' + esc(item.color) + '">' +
        '<div class="deposit-card__head"><span class="deposit-card__num">' + (index + 1) + '</span>' +
        '<h4>' + esc(refLang(item.title)) + '</h4></div>' +
        '<p class="deposit-card__short">' + esc(refLang(item.short)) + '</p>' +
        '<p class="deposit-card__row"><span>' + esc(I18n.t('deposits.formation', 'Как образуется')) + ':</span> ' + esc(refLang(item.formation)) + '</p>' +
        '<p class="deposit-card__row"><span>' + esc(I18n.t('deposits.examples', 'Примеры')) + ':</span> ' + esc(refLang(item.examples)) + '</p>' +
        '</article>';
    }).join('');
    const resources = dep.resources.map(function (item) {
      return '<article class="deposit-resource"><h4>' + esc(refLang(item.name)) + '</h4>' +
        '<p><span>' + esc(I18n.t('deposits.types', 'Типы месторождений')) + ':</span> ' + esc(refLang(item.types)) + '</p>' +
        '<p><span>' + esc(I18n.t('deposits.examplesLabel', 'Примеры')) + ':</span> ' + esc(refLang(item.examples)) + '</p></article>';
    }).join('');
    return '<div class="deposit-pane">' +
      '<section class="deposit-def"><span class="eyebrow">' + esc(I18n.t('deposits.eyebrow', 'Полезные ископаемые')) + '</span>' +
      '<h3>' + esc(I18n.t('deposits.definitionTitle', 'Что такое месторождение')) + '</h3>' +
      '<p>' + esc(refLang(dep.definition)) + '</p>' +
      '<div class="deposit-terms">' + terms + '</div></section>' +
      '<section class="deposit-section"><div class="geo-section-head"><h3>' + esc(I18n.t('deposits.typesTitle', 'Генетические типы месторождений')) + '</h3>' +
      '<span>' + esc(I18n.t('deposits.typesCount', '8 типов')) + '</span></div>' +
      '<div class="deposit-grid">' + types + '</div></section>' +
      '<section class="deposit-section"><div class="geo-section-head"><h3>' + esc(I18n.t('deposits.resourcesTitle', 'Что и где искать')) + '</h3>' +
      '<span>' + esc(I18n.t('deposits.resourcesCount', '12 ресурсов')) + '</span></div>' +
      '<div class="deposit-resources">' + resources + '</div></section>' +
      '</div>';
  }

  function earthBodyHtml() {
    return earthStructureHtml();
  }

  function refreshEarthBody() {
    const body = $('#earthBody');
    if (body) body.innerHTML = earthBodyHtml();
  }

  function studyEarthHtml() {
    return studyTabsHtml('earth') +
      '<div class="study-pane earth-pane">' +
      '<div class="study-intro"><h2>' + esc(I18n.t('earth.title', 'Строение Земли')) + '</h2>' +
      '<p>' + esc(I18n.t('earth.lead', 'Вращаемый глобус (геоид) с меридианами, Гринвичем и линией перемены дат; переключите «Разрез», чтобы увидеть оболочки, границы и ядро.')) + '</p></div>' +
      '<div id="earthBody">' + earthBodyHtml() + '</div>' +
      '</div>';
  }

  function studyDepositsHtml() {
    return studyTabsHtml('deposits') +
      '<div class="study-pane earth-pane">' +
      '<div class="study-intro"><h2>' + esc(I18n.t('deposits.pageTitle', 'Месторождения полезных ископаемых')) + '</h2>' +
      '<p>' + esc(I18n.t('deposits.pageLead', 'Определение, ключевые термины, 8 генетических типов месторождений и таблица «что и где искать».')) + '</p></div>' +
      earthDepositsHtml() +
      '</div>';
  }

  function courseReferenceSummary() {
    const catalog = courseCatalog();
    const subtopics = catalog.topics.reduce(function (n, topic) { return n + topic.subtopics.length; }, 0);
    const cards = catalog.topics.reduce(function (n, topic) { return n + topic.subtopics.reduce(function (m, sub) { return m + sub.cards.length; }, 0); }, 0);
    return { topics: catalog.topics.length, subtopics: subtopics, cards: cards };
  }

  function courseBuilderHtml() {
    const catalog = courseCatalog();
    let initialSubs = 0;
    let initialCards = 0;
    catalog.topics.forEach(function (topic) {
      topic.subtopics.forEach(function (sub) {
        if (courseState.selected[sub.id]) { initialSubs += 1; initialCards += sub.cards.length; }
      });
    });
    const topics = catalog.topics.map(function (topic) {
      const totalCards = topic.subtopics.reduce(function (n, sub) { return n + sub.cards.length; }, 0);
      const selectedSubs = topic.subtopics.filter(function (sub) { return !!courseState.selected[sub.id]; }).length;
      const open = topic.source === 'course' || selectedSubs > 0;
      const subs = topic.subtopics.map(function (sub) {
        const checked = !!courseState.selected[sub.id];
        return '<label class="course-sub"><input type="checkbox" data-course-sub="' + esc(sub.id) + '"' + (checked ? ' checked' : '') + '>' +
          '<span class="course-sub__check" aria-hidden="true"></span>' +
          '<span class="course-sub__text"><strong>' + esc(refLang(sub.title)) + '</strong>' +
          '<small>' + esc(I18n.t('course.cardCount', '{n} карт.', { n: sub.cards.length })) + '</small></span></label>';
      }).join('');
      return '<details class="course-topic" data-course-topic="' + esc(topic.id) + '"' + (open ? ' open' : '') + '>' +
        '<summary><span class="course-topic__title">' + esc(refLang(topic.title)) + '</span>' +
        '<span class="course-topic__count" data-course-topic-count="' + esc(topic.id) + '">' + selectedSubs + '/' + topic.subtopics.length + ' · ' + totalCards + '</span></summary>' +
        '<div class="course-subtopics">' + subs + '</div></details>';
    }).join('');
    return '<section class="course-builder">' +
      '<div class="course-builder__head"><div><h3>' + esc(I18n.t('course.builderTitle', 'Конструктор курса')) + '</h3>' +
      '<p>' + esc(I18n.t('course.builderLead', 'Отметь подтемы галочками — карточки соберутся в курс справа.')) + '</p></div>' +
      '<div class="course-builder__actions">' +
      '<button type="button" class="soft-btn soft-btn--tiny" data-course-all="1">' + esc(I18n.t('course.selectAll', 'Выбрать всё')) + '</button>' +
      '<button type="button" class="soft-btn soft-btn--tiny" data-course-all="0">' + esc(I18n.t('course.clearAll', 'Снять всё')) + '</button>' +
      '</div></div>' +
      '<div class="course-builder__stat" data-course-selected-total>' +
      esc(I18n.t('course.selectedStat', 'Выбрано: {s} подтем · {n} карточек', { s: initialSubs, n: initialCards })) + '</div>' +
      '<div class="course-topics">' + topics + '</div></section>';
  }

  function courseCardHtml(card) {
    const mark = courseState.marks[card.id] || '';
    const open = !!courseOpen[card.id];
    const statusText = mark === 'known' ? I18n.t('course.known', 'Знаю') : (mark === 'unknown' ? I18n.t('course.unknown', 'Не знаю') : I18n.t('course.unmarkedState', 'Без отметки'));
    const facts = (card.facts || []).filter(function (fact) { return fact && (fact[0] || fact[1]); });
    return '<article class="course-card' + (mark ? ' is-' + mark : '') + '" data-course-card="' + esc(card.id) + '" data-mark="' + esc(mark) + '">' +
      '<div class="course-card__head">' +
      '<button type="button" class="course-card__toggle" data-course-toggle="' + esc(card.id) + '" aria-expanded="' + (open ? 'true' : 'false') + '">' +
      '<span class="course-card__caret" aria-hidden="true">' + (open ? '▾' : '▸') + '</span>' +
      '<span class="course-card__titles"><small>' + esc(refLang(card.topicTitle || card.subtopicTitle)) + '</small>' +
      '<strong>' + esc(refLang(card.title)) + '</strong></span></button>' +
      '<div class="course-card__marks">' +
      '<button type="button" class="course-mark course-mark--known' + (mark === 'known' ? ' is-active' : '') + '" data-course-mark="known" data-course-id="' + esc(card.id) + '" aria-pressed="' + (mark === 'known' ? 'true' : 'false') + '">✓ ' + esc(I18n.t('course.known', 'Знаю')) + '</button>' +
      '<button type="button" class="course-mark course-mark--unknown' + (mark === 'unknown' ? ' is-active' : '') + '" data-course-mark="unknown" data-course-id="' + esc(card.id) + '" aria-pressed="' + (mark === 'unknown' ? 'true' : 'false') + '">? ' + esc(I18n.t('course.unknown', 'Не знаю')) + '</button>' +
      '</div></div>' +
      '<div class="course-card__body"' + (open ? '' : ' hidden') + '>' +
      '<p class="course-card__summary">' + esc(refLang(card.summary)) + '</p>' +
      (card.body ? '<p class="course-card__text">' + esc(refLang(card.body)) + '</p>' : '') +
      (facts.length ? '<ul class="course-facts">' + facts.map(function (fact) { return '<li>' + esc(refLang(fact)) + '</li>'; }).join('') + '</ul>' : '') +
      '<div class="course-card__foot"><span class="course-card__state">' + esc(statusText) + '</span>' +
      '<button type="button" class="course-clear" data-course-mark="clear" data-course-id="' + esc(card.id) + '"' + (mark ? '' : ' hidden') + '>' + esc(I18n.t('course.clearMark', 'Сбросить отметку')) + '</button></div>' +
      '</div></article>';
  }

  function courseDeckHtml() {
    const stats = courseStats();
    const total = stats.counts.all;
    const known = stats.counts.known;
    const pct = total ? Math.round((known / total) * 100) : 0;
    const filter = courseState.filter || 'all';
    const cards = stats.all.filter(function (card) { return courseCardMatches(card.id, courseState.marks[card.id] || '', filter); });
    const filters = [
      ['all', I18n.t('course.filter.all', 'Все')],
      ['unmarked', I18n.t('course.filter.unmarked', 'Без отметки')],
      ['unknown', I18n.t('course.filter.unknown', 'Не знаю')],
      ['known', I18n.t('course.filter.known', 'Знаю')]
    ].map(function (pair) {
      const active = filter === pair[0];
      return '<button type="button" class="course-filter' + (active ? ' is-active' : '') + '" data-course-filter="' + pair[0] + '" aria-pressed="' + (active ? 'true' : 'false') + '">' +
        esc(pair[1]) + ' <span data-course-count="' + pair[0] + '">' + stats.counts[pair[0]] + '</span></button>';
    }).join('');
    const cardsHtml = cards.length
      ? cards.map(courseCardHtml).join('')
      : '<div class="course-empty"><strong>' + esc(I18n.t('course.emptyTitle', 'Карточек пока нет')) + '</strong><p>' +
        esc(total ? I18n.t('course.emptyFilter', 'По этому фильтру ничего нет — переключите фильтр или отметьте карточки.') : I18n.t('course.emptySelect', 'Отметьте подтемы галочками в конструкторе слева — карточки появятся здесь.')) + '</p></div>';
    return '<div class="course-deck__head">' +
      '<div class="course-progress">' +
      '<div class="course-progress__line"><span>' + esc(I18n.t('course.known', 'Знаю')) + ' <b data-course-known>' + known + '</b> ' +
      esc(I18n.t('course.of', 'из')) + ' <b data-course-total>' + total + '</b></span><strong data-course-pct>' + pct + '%</strong></div>' +
      '<div class="course-progress__bar"><i id="courseProgressBar" style="width:' + pct + '%"></i></div>' +
      '<div class="course-progress__sub">' + esc(I18n.t('course.unknown', 'Не знаю')) + ': <b data-course-unknown>' + stats.counts.unknown + '</b> · ' +
      esc(I18n.t('course.unmarkedState', 'Без отметки')) + ': <b data-course-unmarked>' + stats.counts.unmarked + '</b></div></div>' +
      '<div class="course-filters">' + filters + '</div>' +
      '<div class="course-deck__actions">' +
      '<button type="button" class="soft-btn soft-btn--tiny" data-course-open-all="1">' + esc(I18n.t('course.expandAll', 'Развернуть все')) + '</button>' +
      '<button type="button" class="soft-btn soft-btn--tiny" data-course-open-all="0">' + esc(I18n.t('course.collapseAll', 'Свернуть все')) + '</button>' +
      '<button type="button" class="primary-btn course-save-btn" data-course-save>' + esc(I18n.t('course.save', 'Сохранить курс')) + '</button>' +
      '</div></div>' +
      '<div class="course-cards">' + cardsHtml + '</div>';
  }

  function updateCourseBuilderCounts() {
    const catalog = courseCatalog();
    let selectedSubtopics = 0;
    let selectedCards = 0;
    catalog.topics.forEach(function (topic) {
      let subs = 0;
      let cards = 0;
      let totalCards = 0;
      topic.subtopics.forEach(function (sub) {
        totalCards += sub.cards.length;
        if (courseState.selected[sub.id]) { subs += 1; cards += sub.cards.length; }
      });
      selectedSubtopics += subs;
      selectedCards += cards;
      const el = document.querySelector('[data-course-topic-count="' + topic.id + '"]');
      if (el) el.textContent = subs + '/' + topic.subtopics.length + ' · ' + totalCards;
    });
    const stat = document.querySelector('[data-course-selected-total]');
    if (stat) stat.textContent = I18n.t('course.selectedStat', 'Выбрано: {s} подтем · {n} карточек', { s: selectedSubtopics, n: selectedCards });
    return { subtopics: selectedSubtopics, cards: selectedCards };
  }

  function updateCourseDeck() {
    const deck = $('#courseDeck');
    if (deck) deck.innerHTML = courseDeckHtml();
    updateCourseBuilderCounts();
  }

  function refreshCourseMetrics() {
    const stats = courseStats();
    const total = stats.counts.all;
    const known = stats.counts.known;
    const pct = total ? Math.round((known / total) * 100) : 0;
    const map = { known: known, unknown: stats.counts.unknown, unmarked: stats.counts.unmarked, all: total };
    Object.keys(map).forEach(function (key) {
      $$('[data-course-count="' + key + '"]').forEach(function (el) { el.textContent = map[key]; });
    });
    $$('[data-course-known]').forEach(function (el) { el.textContent = known; });
    $$('[data-course-total]').forEach(function (el) { el.textContent = total; });
    $$('[data-course-pct]').forEach(function (el) { el.textContent = pct + '%'; });
    $$('[data-course-unknown]').forEach(function (el) { el.textContent = stats.counts.unknown; });
    $$('[data-course-unmarked]').forEach(function (el) { el.textContent = stats.counts.unmarked; });
    const bar = document.getElementById('courseProgressBar');
    if (bar) bar.style.width = pct + '%';
  }

  function updateCourseCardDom(card, id) {
    const mark = courseState.marks[id] || '';
    card.classList.toggle('is-known', mark === 'known');
    card.classList.toggle('is-unknown', mark === 'unknown');
    card.dataset.mark = mark;
    card.querySelectorAll('[data-course-mark]').forEach(function (button) {
      const action = button.dataset.courseMark;
      if (action === 'clear') { button.hidden = !mark; return; }
      const on = action === mark;
      button.classList.toggle('is-active', on);
      button.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    const stateEl = card.querySelector('.course-card__state');
    if (stateEl) {
      stateEl.textContent = mark === 'known' ? I18n.t('course.known', 'Знаю') : (mark === 'unknown' ? I18n.t('course.unknown', 'Не знаю') : I18n.t('course.unmarkedState', 'Без отметки'));
    }
    if (!courseCardMatches(id, mark, courseState.filter || 'all')) card.hidden = true;
  }

  function studyCourseHtml() {
    const summary = courseReferenceSummary();
    return studyTabsHtml('course') +
      '<div class="study-pane course-pane">' +
      '<div class="study-intro"><h2>' + esc(I18n.t('course.title', 'Мой курс')) + '</h2>' +
      '<p>' + esc(I18n.t('course.lead', 'Собери свой курс из {t} тем и {s} подтем ({c} карточек): отмечай галочками подтемы, разворачивай карточки, ставь «Знаю» или «Не знаю». Прогресс сохраняется в профиле и попадает в файл сохранения.', { t: summary.topics, s: summary.subtopics, c: summary.cards })) + '</p></div>' +
      '<div class="course-layout">' +
      courseBuilderHtml() +
      '<section class="course-deck" id="courseDeck">' + courseDeckHtml() + '</section>' +
      '</div></div>';
  }

  function studyLibraryHtml() {
    const groups = Array.from(new Set(MineralDB.all.map(function (m) { return m.group; }))).sort(function (a, b) { return a.localeCompare(b, 'ru'); });
    const list = filteredMinerals();
    return studyTabsHtml('library') +
      '<div class="study-pane">' +
      '<div class="study-intro"><h2>' + esc(I18n.t('study.library.title', 'Книга минералов')) + '</h2><p>' + esc(I18n.t('study.library.lead', 'Все {n} минералов базы: свойства, формулы, описания и применение.', { n: MineralDB.all.length })) + '</p></div>' +
      '<div class="study-toolbar">' +
      '<label class="study-search"><span aria-hidden="true">⌕</span><input type="search" data-study-search placeholder="' + esc(I18n.t('study.search.minerals', 'Поиск по названию, формуле, классу…')) + '" value="' + esc(state.studyQuery) + '"></label>' +
      '<select class="select" data-study-group><option value="all">' + esc(I18n.t('study.allClasses', 'Все классы')) + '</option>' + groups.map(function (g) {
        return '<option value="' + esc(g) + '"' + (g === state.studyGroup ? ' selected' : '') + '>' + esc(g) + '</option>';
      }).join('') + '</select>' +
      '<select class="select" data-study-scope>' +
      '<option value="all"' + (state.studyScope === 'all' ? ' selected' : '') + '>' + esc(I18n.t('study.scope.all', 'Вся база')) + '</option>' +
      '<option value="mohs"' + (state.studyScope === 'mohs' ? ' selected' : '') + '>' + esc(I18n.t('study.scope.mohs', 'Только шкала Мооса')) + '</option>' +
      '<option value="outside"' + (state.studyScope === 'outside' ? ' selected' : '') + '>' + esc(I18n.t('study.scope.outside', 'Вне шкалы')) + '</option>' +
      '</select>' +
      '<select class="select" data-study-sort>' +
      '<option value="hardness"' + (state.studySort === 'hardness' ? ' selected' : '') + '>' + esc(I18n.t('study.sort.hardness', 'По твёрдости')) + '</option>' +
      '<option value="name"' + (state.studySort === 'name' ? ' selected' : '') + '>' + esc(I18n.t('study.sort.name', 'По названию')) + '</option>' +
      '<option value="popularity"' + (state.studySort === 'popularity' ? ' selected' : '') + '>' + esc(I18n.t('study.sort.popularity', 'По известности')) + '</option>' +
      '<option value="abundance"' + (state.studySort === 'abundance' ? ' selected' : '') + '>' + esc(I18n.t('study.sort.abundance', 'По распространённости')) + '</option>' +
      '<option value="group"' + (state.studySort === 'group' ? ' selected' : '') + '>' + esc(I18n.t('study.sort.group', 'По классу')) + '</option>' +
      '</select></div>' +
      '<p class="study-count" id="studyMineralCount">' + esc(I18n.t('study.found', 'Найдено: {n}', { n: list.length })) + '</p>' +
      '<div class="book-grid" id="studyMineralList">' + list.map(mineralBookCard).join('') + '</div>' +
      '</div>';
  }

  function studyRocksHtml() {
    const types = RockDB.types();
    const list = filteredRocks();
    return studyTabsHtml('rocks') +
      '<div class="study-pane">' +
      '<div class="study-intro"><h2>' + esc(I18n.t('study.rocks.title', 'Горные породы')) + '</h2><p>' + esc(I18n.t('study.rocks.lead', 'Справочник пород: тип, состав, текстура, происхождение и применение.')) + '</p></div>' +
      '<div class="study-toolbar">' +
      '<label class="study-search"><span aria-hidden="true">⌕</span><input type="search" data-study-rock-search placeholder="' + esc(I18n.t('study.search.rocks', 'Поиск породы, состава, текстуры…')) + '" value="' + esc(state.studyRockQuery) + '"></label>' +
      '<select class="select" data-study-rock-type><option value="all">' + esc(I18n.t('study.allTypes', 'Все типы')) + '</option>' + types.map(function (t) {
        return '<option value="' + esc(t) + '"' + (t === state.studyRockType ? ' selected' : '') + '>' + esc(t) + '</option>';
      }).join('') + '</select>' +
      '<select class="select" data-study-rock-sort>' +
      '<option value="popularity"' + (state.studyRockSort === 'popularity' ? ' selected' : '') + '>' + esc(I18n.t('study.sort.popularity', 'По известности')) + '</option>' +
      '<option value="name"' + (state.studyRockSort === 'name' ? ' selected' : '') + '>' + esc(I18n.t('study.sort.name', 'По названию')) + '</option>' +
      '<option value="type"' + (state.studyRockSort === 'type' ? ' selected' : '') + '>' + esc(I18n.t('study.sort.type', 'По типу')) + '</option>' +
      '</select></div>' +
      '<p class="study-count" id="studyRockCount">' + esc(I18n.t('study.found', 'Найдено: {n}', { n: list.length })) + '</p>' +
      '<div class="book-grid" id="studyRockList">' + list.map(rockBookCard).join('') + '</div>' +
      '</div>';
  }

  function olympFact(value) {
    return Array.isArray(value) ? (I18n.lang === 'en' ? value[1] : value[0]) : value;
  }

  function olympDeck() {
    if (state.olympDeck) return state.olympDeck;
    const deck = [];
    if (window.ReferenceData) {
      ReferenceData.sections.forEach(function (section) {
        section.items.forEach(function (item) {
          deck.push({
            kind: 'ref', id: item.id,
            tag: refLang(section.title),
            title: refLang(item.title),
            body: refLang(item.body),
            facts: (item.facts || []).map(refLang)
          });
        });
      });
    }
    if (window.MineralDB && window.MineralRanks) {
      MineralDB.all.slice().sort(function (a, b) { return MineralRanks.popularity(b) - MineralRanks.popularity(a); }).slice(0, 44).forEach(function (mineral) {
        const facts = window.MineralFacts ? MineralFacts.get(mineral.id) : {};
        deck.push({
          kind: 'mineral', id: mineral.id,
          tag: I18n.t('olymp.tag.mineral', 'Минерал'),
          title: mineral.name,
          body: mineral.description || mineral.fact || '',
          facts: [
            I18n.t('olymp.fact.hardness', 'Твёрдость: {v}', { v: fmt(mineral.hardness) }),
            I18n.t('olymp.fact.lustre', 'Блеск: {v}', { v: olympFact(facts.luster) }),
            I18n.t('olymp.fact.streak', 'Черта: {v}', { v: olympFact(facts.streak) }),
            I18n.t('olymp.fact.paragenesis', 'Ассоциации: {v}', { v: olympFact(facts.paragenesis) })
          ].filter(function (line) { return line && line.indexOf('undefined') === -1; })
        });
      });
    }
    if (window.RockDB && window.RockRanks) {
      RockDB.all.slice().sort(function (a, b) { return RockRanks.popularity(b) - RockRanks.popularity(a); }).slice(0, 24).forEach(function (rock) {
        deck.push({
          kind: 'rock', id: rock.id,
          tag: I18n.t('olymp.tag.rock', 'Горная порода'),
          title: rock.name,
          body: rock.description,
          facts: [
            I18n.t('olymp.fact.type', 'Тип: {v}', { v: rock.type }),
            I18n.t('olymp.fact.texture', 'Текстура: {v}', { v: rock.texture }),
            I18n.t('olymp.fact.origin', 'Происхождение: {v}', { v: rock.origin })
          ]
        });
      });
    }
    if (window.TestBankMeta) {
      TestBankMeta.bank.filter(function (item, index) { return index % 6 === 0; }).slice(0, 36).forEach(function (item) {
        deck.push({
          kind: 'test', id: item.id,
          tag: I18n.t('olymp.tag.question', 'Вопрос теста'),
          title: testPair(item.q),
          body: testPair(item.e),
          facts: []
        });
      });
    }
    for (let i = deck.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = deck[i]; deck[i] = deck[j]; deck[j] = tmp;
    }
    state.olympDeck = deck;
    if (state.olympIndex >= deck.length) state.olympIndex = 0;
    return deck;
  }

  function olympOpenButton(card) {
    if (card.kind === 'ref') return '<button type="button" class="ghost-btn" data-ref="' + esc(card.id) + '">' + esc(I18n.t('olymp.open', 'Открыть карточку')) + '</button>';
    if (card.kind === 'mineral') return '<button type="button" class="ghost-btn" data-study-mineral="' + esc(card.id) + '">' + esc(I18n.t('olymp.open', 'Открыть карточку')) + '</button>';
    if (card.kind === 'rock') return '<button type="button" class="ghost-btn" data-study-rock="' + esc(card.id) + '">' + esc(I18n.t('olymp.open', 'Открыть карточку')) + '</button>';
    if (card.kind === 'test') return '<button type="button" class="ghost-btn" data-olymp-test="' + esc(card.id) + '">' + esc(I18n.t('olymp.showAnswer', 'Показать ответ')) + '</button>';
    return '';
  }

  function olympCardHtml(card, index, total) {
    return '<article class="olymp-card">' +
      '<div class="olymp-card__top"><span class="olymp-card__tag">' + esc(card.tag) + '</span>' +
      (total ? '<span class="olymp-card__count">' + (index + 1) + ' / ' + total + '</span>' : '') + '</div>' +
      '<h3>' + esc(card.title) + '</h3>' +
      '<p>' + esc(card.body) + '</p>' +
      (card.facts && card.facts.length ? '<ul class="olymp-facts">' + card.facts.map(function (fact) {
        return '<li>' + esc(fact) + '</li>';
      }).join('') + '</ul>' : '') +
      '<div class="olymp-card__foot">' + olympOpenButton(card) + '</div></article>';
  }

  function olympFeedHtml() {
    const deck = olympDeck();
    if (!deck.length) return '<p class="study-count">' + esc(I18n.t('olymp.empty', 'Колода пока пуста.')) + '</p>';
    if (state.olympIndex >= deck.length) state.olympIndex = 0;
    const card = deck[state.olympIndex];
    return '<div class="olymp-feed" id="olympFeed">' +
      '<div class="olymp-progress"><i style="width:' + Math.round(((state.olympIndex + 1) / deck.length) * 100) + '%"></i></div>' +
      olympCardHtml(card, state.olympIndex, deck.length) +
      '<div class="olymp-controls">' +
      '<button type="button" class="ghost-btn" data-olymp-prev aria-label="' + esc(I18n.t('olymp.prev', 'Назад')) + '">← ' + esc(I18n.t('olymp.prev', 'Назад')) + '</button>' +
      '<button type="button" class="primary-btn" data-olymp-random>' + esc(I18n.t('olymp.random', 'Случайная')) + '</button>' +
      '<button type="button" class="ghost-btn" data-olymp-next aria-label="' + esc(I18n.t('olymp.next', 'Дальше')) + '">' + esc(I18n.t('olymp.next', 'Дальше')) + ' →</button>' +
      '</div>' +
      '<p class="olymp-hint">' + esc(I18n.t('olymp.swipeHint', 'Листайте карточки кнопками, стрелками или свайпом.')) + '</p></div>';
  }

  function olympReadHtml() {
    const deck = olympDeck().filter(function (card) { return card.kind === 'ref'; });
    return '<div class="olymp-read">' + deck.map(function (card) {
      return '<article class="olymp-read__item">' +
        '<span class="olymp-card__tag">' + esc(card.tag) + '</span>' +
        '<h3>' + esc(card.title) + '</h3>' +
        '<p>' + esc(card.body) + '</p>' +
        (card.facts && card.facts.length ? '<ul class="olymp-facts">' + card.facts.map(function (fact) { return '<li>' + esc(fact) + '</li>'; }).join('') + '</ul>' : '') +
        '<button type="button" class="ghost-btn" data-ref="' + esc(card.id) + '">' + esc(I18n.t('olymp.open', 'Открыть карточку')) + '</button>' +
        '</article>';
    }).join('') + '</div>';
  }

  function studyOlympHtml() {
    const deck = olympDeck();
    return studyTabsHtml('olymp') +
      '<div class="study-pane">' +
      '<div class="study-intro"><h2>' + esc(I18n.t('olymp.title', 'Подготовка к олимпиаде')) + '</h2>' +
      '<p>' + esc(I18n.t('olymp.lead', 'Факты, определения и диагностика в формате ленты: листайте случайные карточки или читайте подряд.')) + '</p></div>' +
      '<div class="olymp-switch">' +
      '<button type="button" class="study-tab' + (state.olympMode === 'feed' ? ' is-active' : '') + '" data-olymp-mode="feed">' + esc(I18n.t('olymp.mode.feed', 'Лента')) + '</button>' +
      '<button type="button" class="study-tab' + (state.olympMode === 'read' ? ' is-active' : '') + '" data-olymp-mode="read">' + esc(I18n.t('olymp.mode.read', 'Читать')) + '</button>' +
      '<span class="olymp-total">' + esc(I18n.t('olymp.total', '{n} карточек', { n: deck.length })) + '</span></div>' +
      '<button type="button" class="primary-btn olymp-cta" data-olymp-start>' + esc(I18n.t('olymp.startTest', 'Пройти олимпиадный тест · 20 вопросов')) + '</button>' +
      (state.olympMode === 'read' ? olympReadHtml() : olympFeedHtml()) +
      '</div>';
  }

  function testPair(value) {
    if (!value) return '';
    return I18n.lang === 'en' ? value[1] : value[0];
  }

  function searchStats() {
    let refCount = 0;
    if (window.ReferenceData) {
      window.ReferenceData.sections.forEach(function (section) { refCount += section.items.length; });
    }
    const bankCount = window.TestBankMeta && Array.isArray(window.TestBankMeta.bank) ? window.TestBankMeta.bank.length : 0;
    return { minerals: MineralDB.all.length, rocks: RockDB.all.length, refs: refCount, tests: bankCount };
  }

  function searchIntroHtml() {
    const stats = searchStats();
    const suggestions = [
      ['блеск', 'lustre'],
      ['выветривание', 'weathering'],
      ['спрединг', 'spreading'],
      ['эффузивные', 'extrusive'],
      ['оливин', 'olivine'],
      ['кимберлит', 'kimberlite'],
      ['пьезоэлектричество', 'piezoelectricity'],
      ['зона окисления', 'oxidation zone']
    ];
    return '<div class="search-hint">' +
      '<p>' + esc(I18n.t('search.hint', 'Ищите по названиям, формулам, классам, свойствам, фактам, ассоциациям и вопросам теста. Можно вводить несколько слов.')) + '</p>' +
      '<div class="search-stats">' +
      '<span><strong>' + stats.minerals + '</strong> ' + esc(I18n.t('search.stat.minerals', 'минералов')) + '</span>' +
      '<span><strong>' + stats.rocks + '</strong> ' + esc(I18n.t('search.stat.rocks', 'пород')) + '</span>' +
      '<span><strong>' + stats.refs + '</strong> ' + esc(I18n.t('search.stat.refs', 'карточек справочника')) + '</span>' +
      '<span><strong>' + stats.tests + '</strong> ' + esc(I18n.t('search.stat.tests', 'вопросов теста')) + '</span>' +
      '</div>' +
      '<div class="search-chips">' + suggestions.map(function (pair) {
        const word = I18n.lang === 'en' ? pair[1] : pair[0];
        return '<button type="button" class="search-chip" data-search-chip="' + esc(word) + '">' + esc(word) + '</button>';
      }).join('') + '</div></div>';
  }

  function searchGroupHtml(title, subtitle, items) {
    if (!items.length) return '';
    return '<section class="search-group"><header class="search-group__head"><h3>' + esc(title) + '</h3><span>' + items.length + '</span></header>' +
      (subtitle ? '<p class="search-group__lead">' + esc(subtitle) + '</p>' : '') +
      '<div class="search-group__body">' + items.join('') + '</div></section>';
  }

  function searchResultsHtml(query) {
    const q = String(query || '').trim();
    if (q.length < 2) return searchIntroHtml();
    if (!window.GlobalSearch) return '<p class="study-count">' + esc(I18n.t('search.unavailable', 'Поиск временно недоступен.')) + '</p>';
    const found = GlobalSearch.query(q, 10);
    const total = found.mineral.length + found.rock.length + found.ref.length + found.test.length;
    if (!total) {
      return '<div class="search-empty"><strong>' + esc(I18n.t('search.empty', 'Ничего не найдено по запросу «{q}».', { q: q })) + '</strong>' +
        '<p>' + esc(I18n.t('search.emptyHint', 'Попробуйте одно слово, формулу или более общий термин.')) + '</p>' +
        '<button type="button" class="ghost-btn" data-search-clear>' + esc(I18n.t('search.clear', 'Очистить')) + '</button></div>';
    }

    const mineralCards = found.mineral.map(function (hit) {
      const m = MineralDB.get(hit.id);
      if (!m) return '';
      return '<button class="book-card search-hit" type="button" data-study-mineral="' + esc(m.id) + '">' +
        '<span class="book-card__top"><strong>' + GlobalSearch.highlight(m.name, q) + '</strong>' +
        '<span class="hardness-chip" style="--min-color:' + esc(m.color) + '">' + fmt(m.hardness) + '</span></span>' +
        '<span class="book-card__meta">' + esc(m.group) + ' · ' + esc(m.formula) + '</span>' +
        '<span class="book-card__desc">' + GlobalSearch.highlight(m.description || m.fact || '', q) + '</span></button>';
    });

    const rockCards = found.rock.map(function (hit) {
      const r = RockDB.get(hit.id);
      if (!r) return '';
      return '<button class="book-card book-card--rock search-hit" type="button" data-study-rock="' + esc(r.id) + '">' +
        '<span class="book-card__top"><strong>' + GlobalSearch.highlight(r.name, q) + '</strong>' +
        '<span class="rock-type rock-type--' + esc(r.type) + '">' + esc(r.type) + '</span></span>' +
        '<span class="book-card__meta">' + esc(r.texture) + ' · ' + esc(r.composition) + '</span>' +
        '<span class="book-card__desc">' + GlobalSearch.highlight(r.description, q) + '</span></button>';
    });

    const refCards = found.ref.map(function (item) {
      return '<button type="button" class="ref-card search-hit" data-ref="' + esc(item.id) + '">' +
        '<span class="ref-card__tag">' + esc(item.subtitle) + '</span>' +
        '<span class="ref-card__title">' + GlobalSearch.highlight(item.title, q) + '</span>' +
        '<span class="ref-card__desc">' + GlobalSearch.highlight(item.body, q) + '</span>' +
        '<span class="ref-card__arrow" aria-hidden="true">→</span></button>';
    });

    const testCards = found.test.map(function (item) {
      return '<button type="button" class="search-test" data-search-test="' + esc(item.id) + '">' +
        '<span class="search-test__meta">' + esc(item.subtitle) + '</span>' +
        '<span class="search-test__q">' + GlobalSearch.highlight(item.title, q) + '</span>' +
        '<span class="search-test__a">' + GlobalSearch.highlight(item.body, q) + '</span></button>';
    });

    return '<p class="study-count">' + esc(I18n.t('search.found', 'Найдено: {n}. Показаны лучшие совпадения по разделам.', { n: total })) + '</p>' +
      searchGroupHtml(I18n.t('search.group.minerals', 'Минералы'), I18n.t('search.group.mineralsLead', 'Название, формула, свойства и факты.'), mineralCards) +
      searchGroupHtml(I18n.t('search.group.rocks', 'Горные породы'), I18n.t('search.group.rocksLead', 'Тип, состав, текстура и происхождение.'), rockCards) +
      searchGroupHtml(I18n.t('search.group.refs', 'Справочник'), I18n.t('search.group.refsLead', 'Определения, процессы и олимпиадные термины.'), refCards) +
      searchGroupHtml(I18n.t('search.group.tests', 'Вопросы теста'), I18n.t('search.group.testsLead', 'Нажмите, чтобы увидеть ответ и пояснение.'), testCards);
  }

  function savedItemHtml(item) {
    if (!item || !item.kind) return '';
    if (item.kind === 'mineral') {
      const mineral = MineralDB.get(item.id);
      return mineral ? mineralBookCard(mineral) : '';
    }
    if (item.kind === 'rock') {
      const rock = RockDB.get(item.id);
      return rock ? rockBookCard(rock) : '';
    }
    if (item.kind === 'ref') {
      const index = referenceIndex();
      const entry = index && index[item.id];
      if (!entry) return '';
      return '<button type="button" class="ref-card" data-ref="' + esc(item.id) + '">' +
        '<span class="ref-card__tag">' + esc(refLang(entry.section.title)) + '</span>' +
        '<span class="ref-card__title">' + esc(refLang(entry.item.title)) + '</span>' +
        '<span class="ref-card__desc">' + esc(refLang(entry.item.short)) + '</span>' +
        '<span class="ref-card__arrow" aria-hidden="true">→</span></button>';
    }
    return '';
  }

  function studySavedHtml() {
    const favorites = state.favorites.map(savedItemHtml).filter(Boolean).join('');
    const recent = state.recent.map(savedItemHtml).filter(Boolean).join('');
    return studyTabsHtml('saved') +
      '<div class="study-pane">' +
      '<div class="study-intro"><h2>' + esc(I18n.t('saved.title', 'Моё')) + '</h2><p>' +
      esc(I18n.t('saved.lead', 'Избранные карточки и недавно открытые материалы. Нажмите ☆ в карточке, чтобы сохранить.')) + '</p></div>' +
      '<div class="saved-section"><div class="saved-head"><h3>' + esc(I18n.t('saved.favorites', 'Избранное')) + '</h3>' +
      (state.favorites.length ? '<button type="button" class="soft-btn" data-saved-clear>' + esc(I18n.t('saved.clear', 'Очистить')) + '</button>' : '') + '</div>' +
      (favorites ? '<div class="book-grid">' + favorites + '</div>' : '<p class="study-count">' + esc(I18n.t('saved.empty', 'Пока пусто. Откройте карточку и нажмите ☆.')) + '</p>') + '</div>' +
      '<div class="saved-section"><div class="saved-head"><h3>' + esc(I18n.t('saved.recent', 'Недавнее')) + '</h3></div>' +
      (recent ? '<div class="book-grid">' + recent + '</div>' : '<p class="study-count">' + esc(I18n.t('saved.noRecent', 'Здесь появятся карточки, которые вы открывали.')) + '</p>') + '</div>' +
      '</div>';
  }

  function studySearchHtml() {
    return studyTabsHtml('search') +
      '<div class="study-pane">' +
      '<div class="study-intro"><h2>' + esc(I18n.t('search.title', 'Поиск по всей базе')) + '</h2><p>' + esc(I18n.t('search.lead', 'Один запрос — минералы, породы, справочник и тесты. Работает по формулам, свойствам, фактам и объяснениям.')) + '</p></div>' +
      '<div class="search-hero"><label class="study-search search-hero__input"><span aria-hidden="true">⌕</span>' +
      '<input type="search" data-global-search autocomplete="off" placeholder="' + esc(I18n.t('search.placeholder', 'Например: блеск, SiO₂, выветривание, кимберлит…')) + '" value="' + esc(state.globalQuery) + '">' +
      '<kbd>/</kbd></label></div>' +
      '<div id="searchResults">' + searchResultsHtml(state.globalQuery) + '</div></div>';
  }

  function updateSearchResults() {
    const box = $('#searchResults');
    if (!box) return;
    box.innerHTML = searchResultsHtml(state.globalQuery);
  }

  function openTestDetail(id) {
    const bank = window.TestBankMeta && window.TestBankMeta.bank;
    if (!bank) return;
    const item = bank.filter(function (entry) { return entry.id === id; })[0];
    if (!item) return;
    const labels = window.TestBankMeta.labels[item.topic] || ['', ''];
    const modal = document.createElement('div');
    modal.className = 'study-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    const options = item.o.map(function (option, index) {
      const correct = index === item.c;
      return '<li class="test-option' + (correct ? ' is-correct' : '') + '"><span class="test-option__mark">' +
        (correct ? '✓' : String.fromCharCode(65 + index)) + '</span><span>' + esc(testPair(option)) + '</span></li>';
    }).join('');
    modal.innerHTML = '<div class="study-modal__scrim" data-study-close></div>' +
      '<div class="study-modal__card"><div class="study-modal__head"><div>' +
      '<span class="eyebrow">' + esc(I18n.t('search.testEyebrow', 'Тест · {topic} · уровень {level}', { topic: testPair(labels), level: item.level })) + '</span>' +
      '<h2 class="test-modal__title">' + esc(testPair(item.q)) + '</h2></div>' +
      '<button class="icon-btn" type="button" data-study-close aria-label="' + esc(I18n.t('study.close', 'Закрыть')) + '">✕</button></div>' +
      '<div class="study-modal__body"><ol class="test-options">' + options + '</ol>' +
      '<div class="detail-block"><h3>' + esc(I18n.t('search.explanation', 'Пояснение')) + '</h3><p>' + esc(testPair(item.e)) + '</p></div></div></div>';
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
    modal.addEventListener('click', function (event) {
      const fav = event.target.closest('[data-favorite]');
      if (fav) {
        const parts = fav.dataset.favorite.split(':');
        const saved = toggleFavorite(parts[0], parts.slice(1).join(':'));
        fav.textContent = saved ? '★' : '☆';
        fav.classList.toggle('is-saved', saved);
        Sound.click();
        return;
      }
      if (event.target.closest('[data-study-close]')) closeStudyDetail();
    });
    const close = modal.querySelector('[data-study-close]');
    if (close) close.focus({ preventScroll: true });
  }

  function renderStudy() {
    const body = $('#qBody');
    if (!body) return;
    if (['scale', 'library', 'rocks', 'categories', 'course', 'olymp', 'time', 'earth', 'deposits', 'saved', 'search'].indexOf(state.studyTab) === -1) state.studyTab = 'scale';
    if (state.studyTab === 'library') body.innerHTML = studyLibraryHtml();
    else if (state.studyTab === 'rocks') body.innerHTML = studyRocksHtml();
    else if (state.studyTab === 'categories') body.innerHTML = studyCategoriesHtml();
    else if (state.studyTab === 'course') body.innerHTML = studyCourseHtml();
    else if (state.studyTab === 'olymp') body.innerHTML = studyOlympHtml();
    else if (state.studyTab === 'time') body.innerHTML = studyTimeHtml();
    else if (state.studyTab === 'earth') body.innerHTML = studyEarthHtml();
    else if (state.studyTab === 'deposits') body.innerHTML = studyDepositsHtml();
    else if (state.studyTab === 'saved') body.innerHTML = studySavedHtml();
    else if (state.studyTab === 'search') body.innerHTML = studySearchHtml();
    else body.innerHTML = studyScaleHtml();
    renderMobileDock();
  }

  function enterStudy() {
    resetRefPeek();
    stopTimer();
    clearAuto();
    state.roundActive = false;
    state.answeredFlag = true;
    state.showingResults = false;
    state.current = null;
    document.body.classList.add('is-study');
    document.body.classList.remove('is-config');
    $('#options').innerHTML = '';
    $('#options').hidden = true;
    $('#feedback').hidden = true;
    $('#feedback').className = 'feedback';
    $('#timer').classList.add('is-off');
    $('#btnHint').hidden = true;
    $('#streakPill').hidden = true;
    $('#qBadge').hidden = true;
    $('#btnRestart').hidden = true;
    $('#qEyebrow').textContent = I18n.t('study.eyebrow', 'справочник и обучение');
    $('#roundCounter').textContent = I18n.t('round.study', 'обучение');
    $('#progressFill').style.width = '100%';
    renderStudy();
    updateModeChips();
    updateRefLock();
    renderStats();
  }

  function guessSetupHtml() {
    const factorDef = Settings.schema().find(function (d) { return d.key === 'guessFactors'; });
    const selected = Settings.get('guessFactors') || [];
    const factorLabels = factorDef ? factorDef.options : [];
    const pool = Number(Settings.get('guessPool')) || 50;
    const diff = Settings.get('guessDifficulty') || 'normal';
    const timerDef = Settings.schema().find(function (d) { return d.key === 'timer'; });
    const answerDef = Settings.schema().find(function (d) { return d.key === 'answerMode'; });
    const timerValue = String(Settings.get('timer'));
    const answerValue = Settings.get('answerMode') || 'options';

    return '<div class="guess-setup">' +
      '<span class="eyebrow">' + esc(I18n.t('guess.eyebrow', 'настройка режима')) + '</span>' +
      '<h2>' + esc(I18n.t('guess.title', 'Угадай по описанию')) + '</h2>' +
      '<p class="guess-setup__lead">' + esc(I18n.t('guess.lead', 'Соберите портрет минерала из признаков. Варианты ответа берутся только из выбранного пула, а генератор следит, чтобы ответ был единственным.')) + '</p>' +
      '<div class="config-grid">' +
      '<label class="config-field"><span>' + esc(I18n.t('guess.pool', 'Пул минералов')) + '</span><select class="select" data-guess="guessPool">' +
      [10, 25, 50, 100, 150].map(function (n) {
        return '<option value="' + n + '"' + (n === pool ? ' selected' : '') + '>' + esc(I18n.t('guess.poolN', '{n} минералов', { n: n })) + '</option>';
      }).join('') + '</select></label>' +
      '<label class="config-field"><span>' + esc(I18n.t('guess.difficulty', 'Сложность')) + '</span><select class="select" data-guess="guessDifficulty">' +
      '<option value="easy"' + (diff === 'easy' ? ' selected' : '') + '>' + esc(I18n.t('guess.easy', 'Лёгкая · 3 варианта')) + '</option>' +
      '<option value="normal"' + (diff === 'normal' ? ' selected' : '') + '>' + esc(I18n.t('guess.normal', 'Обычная · 4 варианта')) + '</option>' +
      '<option value="hard"' + (diff === 'hard' ? ' selected' : '') + '>' + esc(I18n.t('guess.hard', 'Сложная · 5 вариантов')) + '</option>' +
      '</select></label>' +
      '<label class="config-field"><span>' + esc(I18n.t('test.time', 'Время на вопрос')) + '</span><select class="select" data-guess="timer">' +
      (timerDef ? timerDef.options.map(function (o) {
        return '<option value="' + o.value + '"' + (String(o.value) === timerValue ? ' selected' : '') + '>' + esc(I18n.settingOption(timerDef, o)) + '</option>';
      }).join('') : '') + '</select></label>' +
      '<label class="config-field"><span>' + esc(I18n.t('test.answer', 'Формат ответа')) + '</span><select class="select" data-guess="answerMode">' +
      (answerDef ? answerDef.options.map(function (o) {
        return '<option value="' + o.value + '"' + (o.value === answerValue ? ' selected' : '') + '>' + esc(I18n.settingOption(answerDef, o)) + '</option>';
      }).join('') : '') + '</select></label></div>' +
      '<div class="config-block"><h3>' + esc(I18n.t('guess.factors', 'Факторы вопроса')) + '</h3><div class="factor-grid">' +
      factorLabels.map(function (o) {
        const on = selected.indexOf(o.value) !== -1;
        return '<label class="factor-chip"><input type="checkbox" data-factor="' + esc(o.value) + '"' + (on ? ' checked' : '') + '><span>' + esc(I18n.settingOption(factorDef, o)) + '</span></label>';
      }).join('') + '</div></div>' +
      '<label class="config-toggle"><input type="checkbox" data-guess-outside' + (Settings.get('guessIncludeOutside') ? ' checked' : '') + '><span><strong>' + esc(I18n.t('guess.outside', 'Минералы вне шкалы Мооса')) + '</strong><small>' + esc(I18n.t('guess.outsideHint', 'добавить в пул всю базу, а не только 10 эталонов')) + '</small></span></label>' +
      '<div class="guess-setup__actions"><button class="primary-btn" type="button" data-guess-start>' + esc(I18n.t('guess.start', 'Начать раунд →')) + '</button>' +
      '<span class="fineprint">' + esc(I18n.t('guess.fineprint', 'Таймер, звук и длина раунда берутся из общих настроек.')) + '</span></div>' +
      '</div>';
  }

  function testSetupHtml() {
    const topic = Settings.get('testTopic') || 'mixed';
    const cls = Settings.get('testClass') || 'general';
    const count = Number(Settings.get('testCount')) || 10;
    const bankSize = (GameModes.get('test') || {}).bankSize || 0;
    const curatedSize = window.TestBankMeta ? TestBankMeta.bank.filter(function (item) { return !item.auto; }).length : bankSize;
    const autoSize = Math.max(0, bankSize - curatedSize);
    const testDiff = Settings.get('testDifficulty') || 'normal';
    const testSource = Settings.get('testSource') || 'curated';
    const optionCount = Number(Settings.get('testOptionCount')) || 4;
    const timerDef = Settings.schema().find(function (d) { return d.key === 'timer'; });
    const answerDef = Settings.schema().find(function (d) { return d.key === 'answerMode'; });
    const timerValue = String(Settings.get('timer'));
    const answerValue = Settings.get('answerMode') || 'options';
    const topicOptions = [
      ['mixed', I18n.t('test.topic.mixed', 'Смешанный (всё)')],
      ['minerals', I18n.t('test.topic.minerals', 'Минералы')],
      ['rocks', I18n.t('test.topic.rocks', 'Горные породы')],
      ['hardness', I18n.t('test.topic.hardness', 'Твёрдость / шкала Мооса')],
      ['formula', I18n.t('test.topic.formula', 'Формулы и состав')],
      ['theory', I18n.t('test.topic.theory', 'Теория (классы, происхождение)')],
      ['geology', I18n.t('test.topic.geology', 'Геология (процессы)')],
      ['geography', I18n.t('test.topic.geography', 'География месторождений')],
      ['olympiad', I18n.t('test.topic.olympiad', 'Олимпиадные задачи')]
    ];
    const classOptions = [
      ['general', I18n.t('test.class.general', 'Любой возраст')],
      ['school-5-7', I18n.t('test.class.school57', '5–7 класс · 10–13 лет')],
      ['school-8-9', I18n.t('test.class.school89', '8–9 класс · 13–16 лет')],
      ['school-10-11', I18n.t('test.class.school1011', '10–11 класс · 16–18 лет')],
      ['student', I18n.t('test.class.student', 'Студент / взрослый')],
      ['olymp-school', I18n.t('test.class.olympSchool', 'Олимпиада · школьный этап')],
      ['olymp-city', I18n.t('test.class.olympCity', 'Олимпиада · муниципальный+')]
    ];
    return '<div class="guess-setup">' +
      '<span class="eyebrow">' + esc(I18n.t('test.eyebrow','Тест')) + '</span>' +
      '<h2>' + esc(I18n.t('test.title','Тест: теория и практика')) + '</h2>' +
      '<p class="guess-setup__lead">' + esc(I18n.t('test.lead','Выбери тему, уровень и количество вопросов. Подходит для быстрой проверки и подготовки к олимпиаде.')) + '</p>' +
      '<div class="config-grid">' +
      '<label class="config-field"><span>' + esc(I18n.t('test.topic','Тема')) + '</span><select class="select" data-test="testTopic">' +
      topicOptions.map(function(o){ return '<option value="'+o[0]+'"'+(o[0]===topic?' selected':'')+'>'+esc(o[1])+'</option>'; }).join('') +
      '</select></label>' +
      '<label class="config-field"><span>' + esc(I18n.t('test.class','Уровень / класс')) + '</span><select class="select" data-test="testClass">' +
      classOptions.map(function(o){ return '<option value="'+o[0]+'"'+(o[0]===cls?' selected':'')+'>'+esc(o[1])+'</option>'; }).join('') +
      '</select></label>' +
      '<label class="config-field"><span>' + esc(I18n.t('test.count','Количество вопросов')) + '</span><select class="select" data-test="testCount">' +
      [5,10,15,20,30,50,100].map(function(n){ return '<option value="'+n+'"'+(n===count?' selected':'')+'>'+n+'</option>'; }).join('') +
      '</select></label>' +
      '<label class="config-field"><span>' + esc(I18n.t('test.difficulty', 'Сложность')) + '</span><select class="select" data-test="testDifficulty">' +
      [['easy', I18n.t('test.diff.easy', 'Лёгкая — база')], ['normal', I18n.t('test.diff.normal', 'Обычная — школа')], ['hard', I18n.t('test.diff.hard', 'Сложная — старшие классы')], ['olympiad', I18n.t('test.diff.olympiad', 'Олимпиадная')]].map(function (o) {
        return '<option value="' + o[0] + '"' + (o[0] === testDiff ? ' selected' : '') + '>' + esc(o[1]) + '</option>';
      }).join('') + '</select></label>' +
      '<label class="config-field"><span>' + esc(I18n.t('test.options', 'Вариантов ответа')) + '</span><select class="select" data-test="testOptionCount">' +
      [2, 3, 4].map(function (n) { return '<option value="' + n + '"' + (n === optionCount ? ' selected' : '') + '>' + n + '</option>'; }).join('') +
      '</select></label>' +
      '<label class="config-field"><span>' + esc(I18n.t('test.source', 'Источник вопросов')) + '</span><select class="select" data-test="testSource">' +
      [['curated', I18n.t('test.source.curated', 'Проверенные вручную')], ['all', I18n.t('test.source.all', 'Все вопросы')], ['auto', I18n.t('test.source.auto', 'Автотренировка')]].map(function (o) {
        return '<option value="' + o[0] + '"' + (o[0] === testSource ? ' selected' : '') + '>' + esc(o[1]) + '</option>';
      }).join('') + '</select></label>' +
      '<label class="config-field"><span>' + esc(I18n.t('test.time', 'Время на вопрос')) + '</span><select class="select" data-test="timer">' +
      (timerDef ? timerDef.options.map(function (o) {
        return '<option value="' + o.value + '"' + (String(o.value) === timerValue ? ' selected' : '') + '>' + esc(I18n.settingOption(timerDef, o)) + '</option>';
      }).join('') : '') + '</select></label>' +
      '<label class="config-field"><span>' + esc(I18n.t('test.answer', 'Формат ответа')) + '</span><select class="select" data-test="answerMode">' +
      (answerDef ? answerDef.options.map(function (o) {
        return '<option value="' + o.value + '"' + (o.value === answerValue ? ' selected' : '') + '>' + esc(I18n.settingOption(answerDef, o)) + '</option>';
      }).join('') : '') + '</select></label>' +
      '</div>' +
      '<div class="guess-setup__actions"><button class="primary-btn" type="button" data-test-start>' + esc(I18n.t('test.start','Начать тест')) + '</button>' +
      '<span class="fineprint">' + esc(I18n.t('test.note3','Проверенных: {curated}, автотренировка: {auto}. Вопросы идут без повторов, пока не закончится тема.', { curated: curatedSize, auto: autoSize })) + '</span></div>' +
      '</div>';
  }

  function enterTestSetup() {
    resetRefPeek();
    stopTimer();
    clearAuto();
    state.roundActive = false;
    state.answeredFlag = true;
    state.showingResults = false;
    state.current = null;
    state.customIds = [];
    state.mistakes = [];
    document.body.classList.add('is-config');
    document.body.classList.remove('is-study');
    $('#options').innerHTML = '';
    $('#options').hidden = true;
    $('#feedback').hidden = true;
    $('#feedback').className = 'feedback';
    $('#timer').classList.add('is-off');
    $('#btnHint').hidden = true;
    $('#streakPill').hidden = true;
    $('#qBadge').hidden = true;
    $('#btnRestart').hidden = true;
    $('#qEyebrow').textContent = I18n.t('test.eyebrow','Тест');
    $('#roundCounter').textContent = I18n.t('round.setup','Настройка');
    $('#progressFill').style.width = '0%';
    $('#qBody').innerHTML = testSetupHtml();
    updateModeChips();
    updateRefLock();
    renderStats();
  }

  function enterGuessSetup() {
    resetRefPeek();
    stopTimer();
    clearAuto();
    state.roundActive = false;
    state.answeredFlag = true;
    state.showingResults = false;
    state.current = null;
    document.body.classList.add('is-config');
    document.body.classList.remove('is-study');
    $('#options').innerHTML = '';
    $('#options').hidden = true;
    $('#feedback').hidden = true;
    $('#feedback').className = 'feedback';
    $('#timer').classList.add('is-off');
    $('#btnHint').hidden = true;
    $('#streakPill').hidden = true;
    $('#qBadge').hidden = true;
    $('#btnRestart').hidden = true;
    $('#qEyebrow').textContent = I18n.t('guess.eyebrow', 'угадай по описанию');
    $('#roundCounter').textContent = I18n.t('round.setup', 'настройка');
    $('#progressFill').style.width = '0%';
    $('#qBody').innerHTML = guessSetupHtml();
    updateModeChips();
    updateRefLock();
    renderStats();
  }

  function mineralFactsHtml(item) {
    if (!window.MineralFacts) return '';
    const facts = MineralFacts.get(item.id);
    const rows = MineralFacts.fields.map(function (field) {
      const value = facts[field[0]];
      if (!value) return '';
      const text = I18n.lang === 'en' ? value[1] : value[0];
      return '<div><span>' + esc(I18n.lang === 'en' ? field[2] : field[1]) + '</span><strong>' + esc(text) + '</strong></div>';
    }).join('');
    return '<div class="detail-block"><h3>' + esc(I18n.t('study.facts.title', 'Диагностические свойства')) + '</h3>' +
      '<div class="detail-grid detail-grid--facts">' + rows + '</div></div>';
  }

  function openStudyDetail(kind, id) {
    const item = kind === 'rock' ? RockDB.get(id) : MineralDB.get(id);
    if (!item) return;
    recordRecent(kind, id);
    const modal = document.createElement('div');
    modal.className = 'study-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');

    let inner;
    if (kind === 'rock') {
      inner = '<div class="study-modal__head"><div><span class="eyebrow">' + esc(I18n.t('study.rock.eyebrow', 'горная порода')) + '</span><h2>' + esc(item.name) + '</h2></div>' +
        '<div class="study-modal__actions">' + favoriteButton('rock', item.id) +
        '<button class="icon-btn" type="button" data-study-close aria-label="' + esc(I18n.t('study.close', 'Закрыть')) + '">✕</button></div></div>' +
        '<div class="study-modal__body"><div class="rock-hero" style="--rock-color:' + esc(item.color) + '">' + rockHeroSVG(item) + '</div>' +
        '<div class="detail-grid">' +
        '<div><span>' + esc(I18n.t('study.type', 'Тип')) + '</span><strong>' + esc(item.type) + '</strong></div>' +
        '<div><span>' + esc(I18n.t('study.texture', 'Текстура')) + '</span><strong>' + esc(item.texture) + '</strong></div>' +
        '<div><span>' + esc(I18n.t('study.composition', 'Состав')) + '</span><strong>' + esc(item.composition) + '</strong></div>' +
        '<div><span>' + esc(I18n.t('study.origin', 'Происхождение')) + '</span><strong>' + esc(item.origin) + '</strong></div></div>' +
        '<p class="detail-text">' + esc(item.description) + '</p>' +
        '<div class="detail-block"><h3>' + esc(I18n.t('study.use', 'Применение')) + '</h3><p>' + esc(item.use) + '</p></div>' +
        '<div class="detail-block"><h3>' + esc(I18n.t('study.fact', 'Факт')) + '</h3><p>' + esc(item.fact) + '</p></div>' +
        '<div class="detail-block ref-quiz"><h3>' + esc(I18n.t('study.quiz.title', 'Проверь себя')) + '</h3><details><summary>' +
        esc(I18n.t('study.quiz.show', 'Показать вопрос и ответ')) + '</summary>' +
        '<p><strong>' + esc(I18n.t('study.quiz.rockQ', 'К какому типу относится порода {name}?', { name: item.name })) + '</strong></p>' +
        '<p class="ref-quiz__answer">' + esc(I18n.t('study.quiz.rockA', '{name} — {type} порода. {texture}', { name: item.name, type: item.type, texture: item.texture })) + '</p>' +
        '</details></div></div>';
    } else {
      const sorted = MineralDB.sorted();
      const index = sorted.findIndex(function (m) { return m.id === item.id; });
      let harder = null;
      let softer = null;
      for (let i = index + 1; i < sorted.length; i++) {
        if (sorted[i].hardness > item.hardness) { harder = sorted[i]; break; }
      }
      for (let i = index - 1; i >= 0; i--) {
        if (sorted[i].hardness < item.hardness) { softer = sorted[i]; break; }
      }
      inner = '<div class="study-modal__head"><div><span class="eyebrow">' + esc(I18n.t('study.mineral.eyebrow', 'минерал · {group}', { group: item.group })) + '</span><h2>' + esc(item.name) + '</h2></div>' +
        '<div class="study-modal__actions">' + favoriteButton('mineral', item.id) +
        '<button class="icon-btn" type="button" data-study-close aria-label="' + esc(I18n.t('study.close', 'Закрыть')) + '">✕</button></div></div>' +
        '<div class="study-modal__body"><div class="detail-hero">' + gemBlock(item, false, true) +
        '<div class="detail-hero__meta"><span class="formula">' + esc(item.formula) + '</span>' +
        '<span class="hardness-big" style="--min-color:' + esc(item.color) + '">' + fmt(item.hardness) + '<small>' + esc(I18n.t('study.hardness', 'твёрдость')) + '</small></span>' +
        '<span class="color-line"><i style="background:' + esc(item.color) + '"></i><i style="background:' + esc(item.color2) + '"></i>' + esc(I18n.t('study.color', 'цвет камня')) + '</span></div></div>' +
        '<div class="detail-grid">' +
        '<div><span>' + esc(I18n.t('study.class', 'Класс')) + '</span><strong>' + esc(item.group) + '</strong></div>' +
        '<div><span>' + esc(I18n.t('study.where', 'Где встречается')) + '</span><strong>' + esc(item.where) + '</strong></div>' +
        '<div><span>' + esc(I18n.t('study.scratches', 'Царапает')) + '</span><strong>' + (softer ? esc(softer.name) + ' (' + fmt(softer.hardness) + ')' : esc(I18n.t('study.nothingSofter', 'ничего мягче в базе'))) + '</strong></div>' +
        '<div><span>' + esc(I18n.t('study.scratchedBy', 'Царапается')) + '</span><strong>' + (harder ? esc(harder.name) + ' (' + fmt(harder.hardness) + ')' : esc(I18n.t('study.nothingHarder', 'только твёрже нет'))) + '</strong></div></div>' +
        mineralFactsHtml(item) +
        (item.aliases ? '<p class="fineprint">' + esc(I18n.t('study.aliases', 'Синонимы: {list}', { list: item.aliases })) + '</p>' : '') +
        '<p class="detail-text">' + esc(item.description) + '</p>' +
        '<div class="detail-block"><h3>' + esc(I18n.t('study.use', 'Применение')) + '</h3><p>' + esc(item.use) + '</p></div>' +
        '<div class="detail-block"><h3>' + esc(I18n.t('study.fact', 'Факт')) + '</h3><p>' + esc(item.fact) + '</p></div>' +
        '<div class="detail-block ref-quiz"><h3>' + esc(I18n.t('study.quiz.title', 'Проверь себя')) + '</h3><details><summary>' +
        esc(I18n.t('study.quiz.show', 'Показать вопрос и ответ')) + '</summary>' +
        '<p><strong>' + esc(I18n.t('study.quiz.mineralQ', 'Какая твёрдость и цвет черты у минерала {name}?', { name: item.name })) + '</strong></p>' +
        '<p class="ref-quiz__answer">' + esc(I18n.t('study.quiz.mineralA', 'Твёрдость {h}; черта — {streak}.', { h: fmt(item.hardness), streak: (function () { const f = window.MineralFacts ? MineralFacts.get(item.id).streak : null; return f ? (I18n.lang === 'en' ? f[1] : f[0]) : '—'; })() })) + '</p>' +
        '</details></div>' +
        (item.quiz !== false ? '<p class="fineprint">' + esc(I18n.t('study.mohsRef', 'Эталон шкалы Мооса.')) + '</p>' : '<p class="fineprint">' + esc(I18n.t('study.outside', 'Минерал вне основной шкалы Мооса.')) + '</p>') +
        '</div>';
    }

    modal.innerHTML = '<div class="study-modal__scrim" data-study-close></div><div class="study-modal__card">' + inner + '</div>';
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
    modal.addEventListener('click', function (event) {
      const fav = event.target.closest('[data-favorite]');
      if (fav) {
        const parts = fav.dataset.favorite.split(':');
        const saved = toggleFavorite(parts[0], parts.slice(1).join(':'));
        fav.textContent = saved ? '★' : '☆';
        fav.classList.toggle('is-saved', saved);
        Sound.click();
        return;
      }
      if (event.target.closest('[data-study-close]')) closeStudyDetail();
    });
    const close = modal.querySelector('[data-study-close]');
    if (close) close.focus({ preventScroll: true });
  }

  function closeStudyDetail() {
    const modal = $('.study-modal');
    if (!modal) return;
    modal.remove();
    document.body.style.overflow = '';
  }

  let studyUpdateTimer = null;
  let globalSearchTimer = null;
  function scheduleStudyUpdate() {
    if (studyUpdateTimer) clearTimeout(studyUpdateTimer);
    studyUpdateTimer = setTimeout(function () {
      studyUpdateTimer = null;
      updateStudyLists();
    }, 80);
  }

  function updateStudyLists() {
    const mineralList = $('#studyMineralList');
    if (mineralList) {
      const list = filteredMinerals();
      mineralList.innerHTML = list.map(mineralBookCard).join('');
      const count = $('#studyMineralCount');
      if (count) count.textContent = I18n.t('study.found', 'Найдено: {n}', { n: list.length });
    }
    const rockList = $('#studyRockList');
    if (rockList) {
      const list = filteredRocks();
      rockList.innerHTML = list.map(rockBookCard).join('');
      const count = $('#studyRockCount');
      if (count) count.textContent = I18n.t('study.found', 'Найдено: {n}', { n: list.length });
    }
  }

  function submitTypedAnswer() {
    if (!state.roundActive || state.answeredFlag || !state.current) return;
    const input = $('#answerInput');
    const value = input ? input.value : '';
    const options = state.current.options || [];
    const correct = options.find(function (o) { return o.correct; });
    let picked = -1;
    options.forEach(function (o, i) {
      if (picked === -1 && answerMatchesOption(value, o)) picked = i;
    });
    if (picked === -1) {
      // if wrong text, mark as wrong by selecting a non-correct option index if exists
      picked = options.findIndex(function (o) { return !o.correct; });
      if (picked < 0) picked = 0;
      // store typed value for feedback
      state.typedAnswer = value;
      choose(picked, true);
      return;
    }
    state.typedAnswer = value;
    choose(picked, true);
  }

  function choose(index) {
    if (!state.roundActive || state.answeredFlag) return;
    const options = state.current ? state.current.options : [];
    if (index < 0 || index >= options.length) return;
    resolve(index, false);
  }

  function resolve(choiceIndex, timedOut) {
    if (!state.roundActive || state.answeredFlag) return;
    const options = state.current.options;
    const correctIndex = options.findIndex(function (option) { return option.correct; });
    const correctOption = options[correctIndex];
    const chosen = choiceIndex == null ? null : options[choiceIndex];
    const isCorrect = !!(chosen && chosen.correct);

    state.answeredFlag = true;
    stopTimer();
    clearAuto();

    $$('.option').forEach(function (button, index) {
      button.disabled = true;
      if (index === correctIndex) button.classList.add('is-correct');
      else if (index === choiceIndex) button.classList.add('is-wrong');
      else button.classList.add('is-dim');
    });
    const answerInput = $('#answerInput');
    const submitBtn = $('#btnSubmitAnswer');
    if (answerInput) { answerInput.disabled = true; answerInput.value = state.typedAnswer || answerInput.value || ''; }
    if (submitBtn) submitBtn.disabled = true;

    state.answered += 1;
    if (state.current && state.current.topic && state.mode === 'test') {
      const ts = state.topicStats[state.current.topic] || (state.topicStats[state.current.topic] = { answered: 0, correct: 0 });
      ts.answered += 1;
      if (isCorrect) ts.correct += 1;
    }

    let points = 0;
    let xpGain = 0;
    const modeEntry = stats.modes[state.mode] || (stats.modes[state.mode] = { played: 0, correct: 0 });
    modeEntry.played += 1;

    if (isCorrect) {
      state.correct += 1;
      state.streak += 1;
      state.roundBest = Math.max(state.roundBest, state.streak);
      stats.correct += 1;
      stats.bestStreak = Math.max(stats.bestStreak, state.streak);
      modeEntry.correct += 1;

      const timeBonus = state.timerTotal > 0 ? Math.round(40 * (state.timeLeft / state.timerTotal)) : 0;
      const streakBonus = Math.min(state.streak, 10) * 5;
      const difficultyMultiplier =
        state.difficulty === 'very-hard' ? 1.5 :
        state.difficulty === 'hard' ? 1.3 :
        state.difficulty === 'easy' ? 0.85 :
        state.difficulty === 'very-easy' ? 0.7 : 1;
      points = Math.round((100 + timeBonus + streakBonus) * difficultyMultiplier);
      if (state.hintUsed) points = Math.round(points * 0.5);
      if (state.refPeeked) points = Math.min(points, 20);
      xpGain = Math.max(1, Math.round(points / 10) + 2);

      state.score += points;
      state.roundXp += xpGain;
      stats.xp += xpGain;
      state.lastPoints = points;
    } else {
      state.streak = 0;
      state.lastPoints = 0;
      if (state.current) {
        const sourceId = state.current.sourceId || state.current.subjectId;
        if (sourceId && !state.mistakes.some(function (m) { return m.sourceId === sourceId; })) {
          state.mistakes.push({
            sourceId: sourceId,
            topic: state.current.topic || '',
            prompt: state.current.prompt,
            correct: correctOption ? correctOption.label : '',
            chosen: chosen ? chosen.label : '',
            fact: state.current.fact || ''
          });
        }
      }
    }

    stats.answered += 1;
    saveStats();

    const beforeLevel = levelInfo(stats.xp - xpGain).level;
    const afterInfo = levelInfo(stats.xp);

    updateStreakPill();
    updateProgress();
    updateRoundCounter();
    renderStats();
    syncHintButton();

    showFeedback(isCorrect, timedOut, correctOption, chosen);

    if (isCorrect) {
      Sound.correct();
      if (state.streak >= 3 && state.streak % 3 === 0) confetti(70);
    } else {
      Sound.wrong();
    }

    if (afterInfo.level > beforeLevel) {
      setTimeout(function () {
        toast(I18n.t('level.toast', 'Новый уровень: {level} · {name}', { level: afterInfo.level, name: afterInfo.name }));
        Sound.win();
        confetti(80);
      }, 500);
    }

    if (Settings.get('autoNext')) {
      state.autoId = setTimeout(function () {
        if (state.roundActive && state.answeredFlag) nextQuestion();
      }, isCorrect ? 1500 : 2600);
    }
  }

  function showFeedback(isCorrect, timedOut, correctOption, chosen) {
    const feedback = $('#feedback');
    const fact = Settings.get('facts') !== false ? state.current.fact : '';
    let title;
    let text;

    if (isCorrect) {
      title = I18n.t('feedback.correct', 'Верно! +{points} очков', { points: state.lastPoints }) +
        (state.streak >= 3 ? I18n.t('feedback.streak', ' · серия {n} 🔥', { n: state.streak }) : '');
      text = fact;
    } else {
      const answer = correctOption ? correctOption.label : '—';
      const prefix = timedOut
        ? I18n.t('feedback.timeoutAnswer', 'Время вышло. Правильный ответ — {answer}. ', { answer: answer })
        : I18n.t('feedback.answer', 'Правильный ответ — {answer}. ', { answer: answer });
      title = timedOut ? I18n.t('feedback.timeout', 'Время вышло') : I18n.t('feedback.wrong', 'Не совсем');
      text = prefix + fact;
    }

    let corrector = '';
    const correctorOn = state.mode === 'coach' || (state.mode === 'test' && Settings.get('corrector') !== false);
    if (!isCorrect && correctorOn && state.current) {
      const refMap = {
        minerals: 'lustre', rocks: 'rock', formula: 'mineral', hardness: 'hardness',
        theory: 'mineral', geology: 'weathering', geography: 'iron', olympiad: 'paragenesis'
      };
      const refId = refMap[state.current.topic] || 'mineral';
      const chosenText = chosen ? chosen.label : I18n.t('corrector.noAnswer', 'нет ответа');
      corrector = '<div class="corrector">' +
        '<span class="corrector__tag">' + esc(I18n.t('corrector.tag', 'Корректор')) + '</span>' +
        '<p>' + esc(I18n.t('corrector.why', 'Ты выбрал «{chosen}», а верно «{correct}». {fact}', {
          chosen: chosenText, correct: correctOption ? correctOption.label : '—', fact: fact || ''
        })) + '</p>' +
        '<div class="corrector__actions">' +
        '<button type="button" class="soft-btn" data-corrector-ref="' + esc(refId) + '">' + esc(I18n.t('corrector.ref', 'Разобрать теорию')) + '</button>' +
        (state.mistakes.length ? '<button type="button" class="soft-btn" data-corrector-review>' + esc(I18n.t('corrector.review', 'Повторить ошибки ({n})', { n: state.mistakes.length })) + '</button>' : '') +
        '</div></div>';
    }

    const last = state.total && state.answered >= state.total;
    feedback.className = 'feedback ' + (isCorrect ? 'is-good' : 'is-bad');
    feedback.innerHTML =
      '<div class="feedback__icon">' + (isCorrect ? '✓' : timedOut ? '⏱' : '×') + '</div>' +
      '<div class="feedback__text"><strong>' + esc(title) + '</strong>' +
      (text ? '<p>' + esc(text) + '</p>' : '') +
      corrector +
      '</div>' +
      '<button class="next-btn" type="button" data-next>' + esc(last ? I18n.t('feedback.results', 'Итоги') : I18n.t('feedback.next', 'Дальше')) + ' →</button>';
    feedback.hidden = false;
  }

  function startMistakeRound() {
    const ids = [];
    state.mistakes.forEach(function (mistake) {
      if (mistake.sourceId && ids.indexOf(mistake.sourceId) === -1) ids.push(mistake.sourceId);
    });
    if (!ids.length) {
      toast(I18n.t('corrector.noMistakes', 'Ошибок для повтора пока нет'));
      return;
    }
    closeStudyDetail();
    state.customIds = ids.slice(0, 60);
    state.mode = 'test';
    Store.set(KEYS.mode, 'test');
    updateModeChips();
    startRound(true);
  }

  function openMistakesModal() {
    if (!state.mistakes.length) {
      toast(I18n.t('corrector.noMistakes', 'Ошибок для повтора пока нет'));
      return;
    }
    const modal = document.createElement('div');
    modal.className = 'study-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    const items = state.mistakes.map(function (mistake) {
      return '<article class="mistake-item">' +
        '<p class="mistake-item__q">' + esc(mistake.prompt) + '</p>' +
        '<p class="mistake-item__a"><strong>' + esc(I18n.t('corrector.correct', 'Верно:')) + '</strong> ' + esc(mistake.correct) + '</p>' +
        (mistake.fact ? '<p class="mistake-item__e">' + esc(mistake.fact) + '</p>' : '') +
        '</article>';
    }).join('');
    modal.innerHTML = '<div class="study-modal__scrim" data-study-close></div>' +
      '<div class="study-modal__card"><div class="study-modal__head"><div><span class="eyebrow">' +
      esc(I18n.t('corrector.title', 'Разбор ошибок')) + '</span><h2>' + esc(I18n.t('corrector.count', 'Ошибок: {n}', { n: state.mistakes.length })) + '</h2></div>' +
      '<button class="icon-btn" type="button" data-study-close aria-label="' + esc(I18n.t('study.close', 'Закрыть')) + '">✕</button></div>' +
      '<div class="study-modal__body">' + items +
      '<button class="primary-btn" type="button" data-corrector-review>' + esc(I18n.t('corrector.review', 'Повторить ошибки ({n})', { n: state.mistakes.length })) + '</button>' +
      '</div></div>';
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
    modal.addEventListener('click', function (event) {
      if (event.target.closest('[data-study-close]')) closeStudyDetail();
      if (event.target.closest('[data-corrector-review]')) startMistakeRound();
    });
  }

  function nextQuestion() {
    if (!state.roundActive) return;
    if (!state.answeredFlag) return;
    if (state.total && state.answered >= state.total) {
      endRound();
      return;
    }
    clearAuto();
    const feedback = $('#feedback');
    feedback.hidden = true;
    feedback.className = 'feedback';
    state.answeredFlag = false;
    loadQuestion();
  }

  function endRound() {
    stopTimer();
    clearAuto();
    state.roundActive = false;
    state.showingResults = true;
    state.answeredFlag = true;

    stats.rounds += 1;
    saveStats();

    const accuracy = state.answered ? Math.round((state.correct / state.answered) * 100) : 0;
    const mode = GameModes.get(state.mode);
    const mistakeCount = state.mistakes.length;
    const topicRows = Object.keys(state.topicStats).map(function (key) {
      const ts = state.topicStats[key];
      const labels = (window.TestBankMeta && TestBankMeta.labels && TestBankMeta.labels[key]) || [key, key];
      const pct = ts.answered ? Math.round((ts.correct / ts.answered) * 100) : 0;
      return '<div class="topic-result"><span>' + esc(testPair(labels)) + '</span><strong>' + ts.correct + '/' + ts.answered + ' · ' + pct + '%</strong></div>';
    }).join('');
    const topicBlock = topicRows ? '<div class="results__topics"><h3>' + esc(I18n.t('end.byTopic', 'По темам')) + '</h3>' + topicRows + '</div>' : '';
    const verdict = accuracy === 100 ? I18n.t('end.perfect', 'Идеально!') :
      accuracy >= 85 ? I18n.t('end.almost', 'Почти идеально') :
      accuracy >= 65 ? I18n.t('end.good', 'Хороший темп') :
      accuracy >= 40 ? I18n.t('end.work', 'Есть над чем поработать') :
      I18n.t('end.bad', 'Камни запомнят это…');

    $('#feedback').hidden = true;
    $('#options').innerHTML = '';
    $('#timer').classList.add('is-off');
    $('#btnHint').disabled = true;
    $('#btnHint').hidden = true;
    $('#streakPill').hidden = true;
    $('#qBadge').hidden = true;
    $('#qEyebrow').textContent = I18n.t('round.done', 'раунд завершён');
    $('#roundCounter').textContent = I18n.t('round.done', 'раунд завершён');
    $('#progressFill').style.width = '100%';

    $('#qBody').innerHTML =
      '<div class="results">' +
      '<span class="eyebrow">' + esc(mode ? I18n.modeName(mode) : '') + ' · ' + esc(difficultyLabel(state.difficulty)) + '</span>' +
      '<h2>' + esc(verdict) + '</h2>' +
      '<p class="results__sub">' + esc(I18n.t('end.correctOf', '{correct} из {answered} правильных · +{xp} XP', { correct: state.correct, answered: state.answered, xp: state.roundXp })) + '</p>' +
      '<div class="results__score" style="--p:' + accuracy + '"><span>' + accuracy + '%<small>' + esc(I18n.t('stats.accuracy', 'точность')) + '</small></span></div>' +
      '<div class="results__grid">' +
      '<div class="result-metric"><span>' + esc(I18n.t('end.score', 'очки')) + '</span><strong>' + state.score + '</strong></div>' +
      '<div class="result-metric"><span>' + esc(I18n.t('end.streak', 'серия')) + '</span><strong>' + state.roundBest + '</strong></div>' +
      '<div class="result-metric"><span>' + esc(I18n.t('end.answers', 'ответы')) + '</span><strong>' + state.correct + '/' + state.answered + '</strong></div>' +
      '</div>' +
      topicBlock +
      (mistakeCount ? '<div class="results__mistakes"><span>' + esc(I18n.t('corrector.result', 'Ошибок: {n}. Их можно разобрать и повторить.', { n: mistakeCount })) + '</span>' +
        '<div class="results__mistakes-actions">' +
        '<button class="soft-btn" type="button" data-mistakes-cards>' + esc(I18n.t('corrector.list', 'Разобрать ошибки')) + '</button>' +
        '<button class="soft-btn" type="button" data-mistakes-review>' + esc(I18n.t('corrector.review', 'Повторить ошибки ({n})', { n: mistakeCount })) + '</button>' +
        '</div></div>' : '') +
      '<div class="results__actions">' +
      '<button class="primary-btn" type="button" data-action="again">' + esc(I18n.t('end.again', 'Ещё раунд →')) + '</button>' +
      '<button class="soft-btn" type="button" data-action="copy">' + esc(I18n.t('end.copy', 'Скопировать результат')) + '</button>' +
      '</div></div>';

    updateRefLock();
    renderStats();

    if (accuracy >= 70) {
      confetti(150);
      Sound.win();
    }
  }

  /* ---------------- подсказка ---------------- */
  function revealHint() {
    if (!state.roundActive || state.answeredFlag || state.hintUsed) return;
    if (state.difficulty === 'hard') {
      toast(I18n.t('hint.offHard', 'В сложном режиме подсказки отключены'));
      return;
    }
    state.hintUsed = true;
    syncHintButton();
    Sound.hint();

    const feedback = $('#feedback');
    feedback.className = 'feedback';
    feedback.innerHTML =
      '<div class="feedback__icon" style="background:color-mix(in srgb, var(--accent) 16%, transparent);color:var(--accent)">💡</div>' +
      '<div class="feedback__text"><strong>' + esc(I18n.t('hint.title', 'Подсказка')) + '</strong><p>' + esc(state.current.hint || I18n.t('hint.default', 'Присмотритесь к твёрдости соседей.')) + '</p></div>' +
      '<span class="hint-cost">' + esc(I18n.t('hint.cost', 'награда ×0,5')) + '</span>';
    feedback.hidden = false;
  }

  /* ---------------- результаты: действия ---------------- */
  function copyResult() {
    const mode = GameModes.get(state.mode);
    const accuracy = state.answered ? Math.round((state.correct / state.answered) * 100) : 0;
    const text = I18n.t('copy.text', 'LineMoosa · {mode}: {score} очков, {accuracy}% точности, серия {best} · уровень {level}', {
      mode: mode ? I18n.modeName(mode) : '', score: state.score, accuracy: accuracy,
      best: state.roundBest, level: levelInfo(stats.xp).level
    });
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () {
        toast(I18n.t('copy.done', 'Результат скопирован'));
      }, fallbackCopy);
    } else {
      fallbackCopy();
    }

    function fallbackCopy() {
      try {
        const area = document.createElement('textarea');
        area.value = text;
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();
        document.execCommand('copy');
        document.body.removeChild(area);
        toast(I18n.t('copy.done', 'Результат скопирован'));
      } catch (e) {
        toast(text);
      }
    }
  }

  /* ---------------- шторка ---------------- */
  let lastFocus = null;

  function setDrawerTab(tab) {
    $$('.tab').forEach(function (button) {
      const active = button.dataset.tab === tab;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    $$('.tabpanel').forEach(function (panel) {
      panel.classList.toggle('is-active', panel.dataset.panel === tab);
    });
    const titles = {
      themes: I18n.t('drawer.themes', 'Атмосфера'),
      settings: I18n.t('drawer.settings', 'Правила игры'),
      stats: I18n.t('drawer.stats', 'Статистика'),
      profile: I18n.t('drawer.profile', 'Профиль'),
      about: I18n.t('drawer.about', 'О проекте')
    };
    const title = $('#drawerTitle');
    if (title) title.textContent = titles[tab] || I18n.t('drawer.fallback', 'Настройки');
  }

  function openDrawer(tab) {
    const drawer = $('#drawer');
    const scrim = $('#scrim');
    lastFocus = document.activeElement;
    clearAuto();
    if (state.timerId) {
      stopTimer();
      state.timerPaused = true;
    }
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    drawer.removeAttribute('inert');
    scrim.hidden = false;
    document.body.style.overflow = 'hidden';
    setDrawerTab(tab || 'themes');
    setTimeout(function () {
      const close = drawer.querySelector('[data-close-drawer]');
      if (close) close.focus({ preventScroll: true });
    }, 80);
  }

  function closeDrawer() {
    const drawer = $('#drawer');
    const scrim = $('#scrim');
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    drawer.setAttribute('inert', '');
    scrim.hidden = true;
    document.body.style.overflow = '';
    if (state.timerPaused && state.roundActive && !state.answeredFlag) {
      state.timerPaused = false;
      armTimer();
    } else {
      state.timerPaused = false;
    }
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  /* ---------------- события ---------------- */
  function setupDifficultySelect() {
    const badge = $('#qBadge');
    const pop = $('#difficultyPop');
    if (!badge) return;
    const current = resolveDifficultyValue(Settings.get('difficulty') || 'normal');
    const text = $('#qBadgeText');
    if (text) text.textContent = difficultyLabel(current);
    else badge.textContent = difficultyLabel(current);
    if (!pop) return;
    pop.innerHTML = ['very-easy', 'easy', 'normal', 'hard', 'very-hard'].map(function (value) {
      return '<button type="button" class="difficulty-option' + (value === current ? ' is-active' : '') +
        '" data-difficulty="' + value + '"><span>' + esc(difficultyLabel(value)) + '</span><b>' +
        (value === 'very-easy' || value === 'easy' ? '2–3' : value === 'normal' ? '4' : '5–6') + '</b></button>';
    }).join('');
  }

  function setupQuickPop() {
    const timer = $('#quickTimer');
    const customWrap = $('#quickCustomWrap');
    const customInput = $('#quickCustomTimer');
    const count = $('#quickCount');
    const options = $('#quickOptions');
    const diff = $('#quickDifficulty');
    const answer = $('#quickAnswer');
    if (!timer || !count || !options || !diff || !answer) return;

    const timerDef = Settings.schema().find(function (d) { return d.key === 'timer'; });
    const diffDef = Settings.schema().find(function (d) { return d.key === 'difficulty'; });
    const answerDef = Settings.schema().find(function (d) { return d.key === 'answerMode'; });
    timer.innerHTML = timerDef ? timerDef.options.map(function (o) {
      return '<option value="' + o.value + '">' + esc(I18n.settingOption(timerDef, o)) + '</option>';
    }).join('') : '';
    count.innerHTML = [5, 10, 15, 20, 30, 50, 100].map(function (n) { return '<option value="' + n + '">' + n + '</option>'; }).join('') + '<option value="0">∞</option>';
    diff.innerHTML = diffDef ? diffDef.options.map(function (o) {
      return '<option value="' + o.value + '">' + esc(I18n.settingOption(diffDef, o)) + '</option>';
    }).join('') : '';
    answer.innerHTML = answerDef ? answerDef.options.map(function (o) {
      return '<option value="' + o.value + '">' + esc(I18n.settingOption(answerDef, o)) + '</option>';
    }).join('') : '';

    const fillOptions = function () {
      const isTest = state.mode === 'test' || state.mode === 'coach';
      const values = isTest ? [0, 2, 3, 4] : [0, 2, 3, 4, 5, 6];
      const current = Number(Settings.get('optionCount')) || 0;
      options.innerHTML = values.map(function (n) {
        return '<option value="' + n + '">' + (n === 0 ? I18n.t('quick.auto', 'авто') : n) + '</option>';
      }).join('');
      options.value = String(values.indexOf(current) !== -1 ? current : (isTest ? 4 : 0));
    };

    const sync = function () {
      fillOptions();
      timer.value = String(Settings.get('timer'));
      count.value = String(state.mode === 'test' || state.mode === 'coach' ? (Settings.get('testCount') || 10) : (Settings.get('length') || 0));
      diff.value = String(Settings.get('difficulty') || 'normal');
      answer.value = String(Settings.get('answerMode') || 'options');
      if (customWrap) {
        customWrap.hidden = timer.value !== 'custom';
        if (customInput) customInput.value = String(Number(Settings.get('timerCustom')) || 25);
      }
    };

    const open = function () {
      const pop = $('#quickPop');
      if (!pop) return;
      sync();
      pop.hidden = !pop.hidden;
      $('#btnQuick').setAttribute('aria-expanded', pop.hidden ? 'false' : 'true');
    };

    $('#btnQuick').addEventListener('click', function (event) {
      event.stopPropagation();
      open();
    });
    $('#quickClose').addEventListener('click', function () { $('#quickPop').hidden = true; });
    $('#quickPop').addEventListener('click', function (event) { event.stopPropagation(); });
    document.addEventListener('click', function () { const pop = $('#quickPop'); if (pop) pop.hidden = true; });

    const notify = function () { toast(I18n.t('quick.applied', 'Будет применено к следующему вопросу')); };
    timer.addEventListener('change', function () {
      Settings.set('timer', timer.value);
      if (timer.value === 'custom') {
        if (customWrap) customWrap.hidden = false;
        if (customInput) customInput.value = String(Number(Settings.get('timerCustom')) || 25);
        toast(I18n.t('timer.custom', 'Своё время: {n} с', { n: Number(Settings.get('timerCustom')) || 25 }));
      } else {
        if (customWrap) customWrap.hidden = true;
        toast(timer.value && timer.value !== 'custom' ? I18n.t('timer.quick', 'Время: {n} с', { n: timer.value }) : I18n.t('timer.none', 'Без лимита времени'));
        if (state.roundActive && !state.answeredFlag) startTimer();
      }
    });
    if (customInput) {
      customInput.addEventListener('change', function () {
        const seconds = clamp(Number(customInput.value) || 25, 1, 300);
        customInput.value = String(seconds);
        Settings.set('timerCustom', seconds);
        Settings.set('timer', 'custom');
        toast(I18n.t('timer.custom', 'Своё время: {n} с', { n: seconds }));
        if (state.roundActive && !state.answeredFlag) startTimer();
      });
    }
    count.addEventListener('change', function () {
      if (state.mode === 'test' || state.mode === 'coach') Settings.set('testCount', Number(count.value) || 10);
      else Settings.set('length', Number(count.value) || 0);
      notify();
    });
    options.addEventListener('change', function () {
      Settings.set('optionCount', Number(options.value) || 0);
      Settings.set('testOptionCount', Number(options.value) >= 2 ? Number(options.value) : 4);
      notify();
    });
    diff.addEventListener('change', function () {
      Settings.set('difficulty', diff.value);
      const testMap = { 'very-easy': 'easy', 'easy': 'easy', 'normal': 'normal', 'hard': 'hard', 'very-hard': 'hard', 'random': 'normal' };
      Settings.set('testDifficulty', testMap[diff.value] || 'normal');
      state.difficulty = resolveDifficultyValue(diff.value);
      setupDifficultySelect();
      notify();
    });
    answer.addEventListener('change', function () {
      Settings.set('answerMode', answer.value);
      notify();
    });
  }

  function bindEvents() {
    /* режимы */
    $('#modes').addEventListener('click', function (event) {
      const chip = event.target.closest('[data-mode]');
      if (!chip) return;
      const modeId = chip.dataset.mode;
      const mode = GameModes.get(modeId);
      if (!mode) return;
      state.mode = modeId;
      state.customIds = [];
      Store.set(KEYS.mode, modeId);
      updateModeChips();
      Sound.click();
      if (mode.kind === 'study') {
        if (modeId === 'search') state.studyTab = 'search';
        enterStudy();
      } else if (modeId === 'test') {
        enterTestSetup();
      } else if (mode.kind === 'config') {
        enterGuessSetup();
      } else {
        startRound();
      }
    });

    $('#mobileDock').addEventListener('click', function (event) {
      const tab = event.target.closest('[data-mobile-study-tab]');
      if (!tab || !document.body.classList.contains('is-study')) return;
      state.studyTab = tab.dataset.mobileStudyTab;
      Sound.click();
      renderStudy();
    });

    /* быстрый выбор сложности кликом по бейджу */
    $('#qBadge').addEventListener('click', function (event) {
      event.stopPropagation();
      const pop = $('#difficultyPop');
      if (!pop) return;
      setupDifficultySelect();
      pop.hidden = !pop.hidden;
      $('#qBadge').setAttribute('aria-expanded', pop.hidden ? 'false' : 'true');
    });
    $('#difficultyPop').addEventListener('click', function (event) {
      const option = event.target.closest('[data-difficulty]');
      if (!option) return;
      const next = option.dataset.difficulty;
      Settings.set('difficulty', next);
      state.difficulty = resolveDifficultyValue(next);
      event.stopPropagation();
      $('#difficultyPop').hidden = true;
      $('#qBadge').setAttribute('aria-expanded', 'false');
      setupDifficultySelect();
      Sound.click();
      toast(I18n.t('difficulty.quick', 'Сложность: {v}', { v: difficultyLabel(next) }));
    });
    document.addEventListener('click', function () {
      const pop = $('#difficultyPop');
      if (pop) pop.hidden = true;
    });

    $('#timer').addEventListener('click', function () {
      const values = [0, 5, 10, 15, 20, 30, 45, 60, 90];
      const current = Number(Settings.get('timer'));
      let index = values.indexOf(current);
      if (index === -1) index = values.indexOf(15);
      const next = values[(index + 1) % values.length];
      Settings.set('timer', next);
      Sound.click();
      toast(next ? I18n.t('timer.quick', 'Время: {n} с', { n: next }) : I18n.t('timer.none', 'Без лимита времени'));
      if (state.roundActive && !state.answeredFlag) startTimer();
    });

    /* ответы */
    $('#options').addEventListener('click', function (event) {
      const option = event.target.closest('.option');
      if (!option) return;
      choose(Number(option.dataset.i));
    });

    /* дальше */
    $('#feedback').addEventListener('click', function (event) {
      const ref = event.target.closest('[data-corrector-ref]');
      if (ref) {
        Sound.click();
        openReferenceDetail(ref.dataset.correctorRef);
        return;
      }
      if (event.target.closest('[data-corrector-review]')) {
        Sound.click();
        startMistakeRound();
        return;
      }
      const next = event.target.closest('[data-next]');
      if (!next) return;
      Sound.click();
      nextQuestion();
    });

    /* итоги раунда и интерактив справочника */
    $('#qBody').addEventListener('click', function (event) {
      const studyTab = event.target.closest('[data-study-tab]');
      if (studyTab) {
        state.studyTab = studyTab.dataset.studyTab;
        Sound.click();
        renderStudy();
        return;
      }
      const geoEra = event.target.closest('[data-geo-era]');
      if (geoEra) {
        const data = window.GeoScale;
        const era = data && data.eras.find(function (item) { return item.id === geoEra.dataset.geoEra; });
        if (era) {
          state.geoEra = era.id;
          state.geoPeriod = era.items[0].id;
          Sound.click();
          updateGeoScaleView();
        }
        return;
      }
      const geoPeriod = event.target.closest('[data-geo-period]');
      if (geoPeriod) {
        const data = window.GeoScale;
        const era = data && data.eras.find(function (item) {
          return item.items.some(function (entry) { return entry.id === geoPeriod.dataset.geoPeriod; });
        });
        if (era) {
          state.geoEra = era.id;
          state.geoPeriod = geoPeriod.dataset.geoPeriod;
          Sound.click();
          updateGeoScaleView();
        }
        return;
      }
      const courseAll = event.target.closest('[data-course-all]');
      if (courseAll) {
        const selectAll = courseAll.dataset.courseAll === '1';
        courseCatalog().topics.forEach(function (topic) {
          topic.subtopics.forEach(function (sub) {
            if (selectAll) courseState.selected[sub.id] = true;
            else delete courseState.selected[sub.id];
          });
        });
        $$('[data-course-sub]').forEach(function (box) { box.checked = selectAll; });
        saveCourse();
        Sound.click();
        updateCourseDeck();
        return;
      }
      const courseToggle = event.target.closest('[data-course-toggle]');
      if (courseToggle) {
        const id = courseToggle.dataset.courseToggle;
        const card = courseToggle.closest('.course-card');
        const body = card && card.querySelector('.course-card__body');
        const open = !courseOpen[id];
        courseOpen[id] = open;
        if (body) body.hidden = !open;
        courseToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        const caret = courseToggle.querySelector('.course-card__caret');
        if (caret) caret.textContent = open ? '▾' : '▸';
        return;
      }
      const courseMark = event.target.closest('[data-course-mark]');
      if (courseMark && courseMark.dataset.courseId) {
        const id = courseMark.dataset.courseId;
        const action = courseMark.dataset.courseMark;
        if (action === 'clear') delete courseState.marks[id];
        else if (action === 'known' || action === 'unknown') courseState.marks[id] = action;
        saveCourse();
        Sound.click();
        const card = courseMark.closest('.course-card');
        if (card) updateCourseCardDom(card, id);
        refreshCourseMetrics();
        return;
      }
      const courseFilter = event.target.closest('[data-course-filter]');
      if (courseFilter) {
        const value = courseFilter.dataset.courseFilter;
        if (['all', 'known', 'unknown', 'unmarked'].indexOf(value) !== -1) courseState.filter = value;
        saveCourse();
        Sound.click();
        updateCourseDeck();
        return;
      }
      const courseOpenAll = event.target.closest('[data-course-open-all]');
      if (courseOpenAll) {
        const open = courseOpenAll.dataset.courseOpenAll === '1';
        courseSelectedCards().forEach(function (card) { courseOpen[card.id] = open; });
        Sound.click();
        updateCourseDeck();
        return;
      }
      if (event.target.closest('[data-course-save]')) {
        saveCourse();
        Sound.click();
        toast(I18n.t('course.saved', 'Курс сохранён в профиле — он также попадает в файл сохранения.'));
        return;
      }
      const earthViewBtn = event.target.closest('[data-earth-view]');
      if (earthViewBtn) {
        const nextView = earthViewBtn.dataset.earthView === 'cutaway' ? 'cutaway' : 'globe';
        state.earthView = nextView;
        if (nextView === 'globe' && (state.earthSelected.indexOf('layer:') === 0 || state.earthSelected.indexOf('boundary:') === 0)) {
          state.earthSelected = 'shape:geoid';
        }
        Sound.click();
        refreshEarthBody();
        return;
      }
      const earthRealism = event.target.closest('[data-earth-realism]');
      if (earthRealism) {
        const value = earthRealism.dataset.earthRealism;
        if (value === 'schematic' || value === 'balanced' || value === 'realistic') {
          state.earthRealism = value;
          Settings.set('earthRealism', value);
          Sound.click();
          refreshEarthBody();
        }
        return;
      }
      if (event.target.closest('[data-earth-reset]')) {
        state.earthYaw = -20;
        state.earthPitch = -8;
        updateEarthSurface();
        Sound.click();
        return;
      }
      const earthStep = event.target.closest('[data-earth-step]');
      if (earthStep) {
        const group = earthGroupInfo(state.earthSelected);
        if (group) {
          const next = clamp(group.index + Number(earthStep.dataset.earthStep || 0), 0, group.list.length - 1);
          const item = group.list[next];
          if (item) state.earthSelected = group.prefix + ':' + item.id;
          Sound.click();
          refreshEarthBody();
        }
        return;
      }
      const earthMode = event.target.closest('[data-earth-mode]');
      if (earthMode) {
        state.earthMode = earthMode.dataset.earthMode === 'deposits' ? 'deposits' : 'structure';
        Sound.click();
        refreshEarthBody();
        return;
      }
      const earthSelect = event.target.closest('[data-earth-select]');
      if (earthSelect) {
        if (Date.now() - (state.earthDragAt || 0) < 260) return;
        const key = earthSelect.dataset.earthSelect || '';
        state.earthSelected = key;
        state.earthMode = 'structure';
        if (key.indexOf('layer:') === 0 || key.indexOf('boundary:') === 0) {
          state.earthView = 'cutaway';
        } else {
          state.earthView = 'globe';
          if (key === 'grid:greenwich') {
            state.earthYaw = 0;
            state.earthPitch = -8;
          } else if (key === 'grid:dateline') {
            state.earthYaw = -180;
            state.earthPitch = -8;
          } else if (key === 'shape:geoid') {
            state.earthYaw = -20;
            state.earthPitch = -8;
          }
        }
        Sound.click();
        refreshEarthBody();
        return;
      }
      if (event.target.closest('[data-olymp-start]')) {
        Settings.set('testTopic', 'olympiad');
        Settings.set('testCount', 20);
        Settings.set('testDifficulty', 'olympiad');
        Settings.set('testSource', 'curated');
        state.customIds = [];
        state.mode = 'test';
        Store.set(KEYS.mode, 'test');
        updateModeChips();
        Sound.click();
        startRound(true);
        return;
      }
      const olympMode = event.target.closest('[data-olymp-mode]');
      if (olympMode) {
        state.olympMode = olympMode.dataset.olympMode;
        Sound.click();
        renderStudy();
        return;
      }
      if (event.target.closest('[data-olymp-next]')) {
        const deck = olympDeck();
        state.olympIndex = (state.olympIndex + 1) % Math.max(1, deck.length);
        Sound.click();
        renderStudy();
        return;
      }
      if (event.target.closest('[data-olymp-prev]')) {
        const deck = olympDeck();
        state.olympIndex = (state.olympIndex - 1 + deck.length) % Math.max(1, deck.length);
        Sound.click();
        renderStudy();
        return;
      }
      if (event.target.closest('[data-olymp-random]')) {
        const deck = olympDeck();
        state.olympIndex = Math.floor(Math.random() * Math.max(1, deck.length));
        Sound.click();
        renderStudy();
        return;
      }
      const olympTest = event.target.closest('[data-olymp-test]');
      if (olympTest) {
        Sound.click();
        openTestDetail(olympTest.dataset.olympTest);
        return;
      }
      if (event.target.closest('[data-saved-clear]')) {
        state.favorites = [];
        saveSocial();
        Sound.click();
        renderStudy();
        return;
      }
      const searchChip = event.target.closest('[data-search-chip]');
      if (searchChip) {
        state.globalQuery = searchChip.dataset.searchChip;
        Sound.click();
        renderStudy();
        const input = $('[data-global-search]');
        if (input) input.focus();
        return;
      }
      if (event.target.closest('[data-search-clear]')) {
        state.globalQuery = '';
        Sound.click();
        renderStudy();
        return;
      }
      const testHit = event.target.closest('[data-search-test]');
      if (testHit) {
        Sound.click();
        openTestDetail(testHit.dataset.searchTest);
        return;
      }
      const mineral = event.target.closest('[data-study-mineral]');
      if (mineral) {
        Sound.click();
        openStudyDetail('mineral', mineral.dataset.studyMineral);
        return;
      }
      const refCard = event.target.closest('[data-ref]');
      if (refCard) {
        Sound.click();
        openReferenceDetail(refCard.dataset.ref);
        return;
      }
      const rock = event.target.closest('[data-study-rock]');
      if (rock) {
        Sound.click();
        openStudyDetail('rock', rock.dataset.studyRock);
        return;
      }
      if (event.target.closest('[data-study-close]')) {
        closeStudyDetail();
        return;
      }
      if (event.target.closest('[data-test-start]')) {
        Sound.click();
        startRound(true);
        return;
      }
      if (event.target.closest('[data-guess-start]')) {
        Sound.click();
        startRound(true);
        toast(I18n.t('guess.started', 'Раунд «Угадай по описанию» начат'));
        return;
      }

      if (event.target.closest('[data-mistakes-cards]')) {
        Sound.click();
        openMistakesModal();
        return;
      }
      if (event.target.closest('[data-mistakes-review]')) {
        Sound.click();
        startMistakeRound();
        return;
      }

      const action = event.target.closest('[data-action]');
      if (!action) return;
      if (action.dataset.action === 'again') {
        Sound.click();
        startRound((state.mode === 'guess' || state.mode === 'test' || state.mode === 'coach') ? true : undefined);
      } else if (action.dataset.action === 'copy') {
        copyResult();
      }
    });

    /* поиск и фильтры справочника, настройки «Угадая» */
    $('#qBody').addEventListener('input', function (event) {
      const el = event.target;
      if (el.matches('[data-study-search]')) {
        state.studyQuery = el.value;
        scheduleStudyUpdate();
      } else if (el.matches('[data-study-rock-search]')) {
        state.studyRockQuery = el.value;
        scheduleStudyUpdate();
      } else if (el.matches('[data-global-search]')) {
        state.globalQuery = el.value;
        if (globalSearchTimer) clearTimeout(globalSearchTimer);
        globalSearchTimer = setTimeout(function () {
          globalSearchTimer = null;
          updateSearchResults();
        }, 80);
      }
    });

    /* вращение 3D-модели Земли (геоида) пальцем или мышью */
    let earthPointer = null;
    $('#qBody').addEventListener('pointerdown', function (event) {
      const scene = event.target.closest('[data-earth-scene]');
      if (!scene || (event.button !== undefined && event.button !== 0)) return;
      earthPointer = {
        id: event.pointerId,
        x: event.clientX,
        y: event.clientY,
        yaw: state.earthYaw || 0,
        pitch: state.earthPitch || 0,
        moved: false,
        scene: scene
      };
      scene.classList.add('is-grabbing');
      try { scene.setPointerCapture(event.pointerId); } catch (err) { /* ignore */ }
    });
    window.addEventListener('pointermove', function (event) {
      if (!earthPointer || event.pointerId !== earthPointer.id) return;
      const dx = event.clientX - earthPointer.x;
      const dy = event.clientY - earthPointer.y;
      if (!earthPointer.moved && Math.sqrt(dx * dx + dy * dy) > 5) earthPointer.moved = true;
      if (!earthPointer.moved) return;
      if (event.cancelable) event.preventDefault();
      state.earthYaw = earthPointer.yaw + dx * 0.45;
      state.earthPitch = clamp(earthPointer.pitch + dy * 0.35, -65, 65);
      updateEarthSurface();
    }, { passive: false });
    function finishEarthPointer(event) {
      if (!earthPointer || event.pointerId !== earthPointer.id) return;
      if (earthPointer.scene) earthPointer.scene.classList.remove('is-grabbing');
      if (earthPointer.moved) state.earthDragAt = Date.now();
      try { earthPointer.scene.releasePointerCapture(event.pointerId); } catch (err) { /* ignore */ }
      earthPointer = null;
    }
    window.addEventListener('pointerup', finishEarthPointer);
    window.addEventListener('pointercancel', finishEarthPointer);

    /* свайп по ленте олимпиадных карточек */
    /* вертикальный свайп по ленте: тянем карточку, а не ловим случайные тапы */
    $('#qBody').addEventListener('touchstart', function (event) {
      if (event.target.closest('button, a, input, select, .search-chip')) return;
      const card = event.target.closest('#olympFeed .olymp-card');
      if (!card) return;
      const touch = event.touches && event.touches[0];
      if (!touch) return;
      olympTouch = { x: touch.clientX, y: touch.clientY, t: Date.now(), card: card };
      card.classList.add('is-dragging');
    }, { passive: true });
    $('#qBody').addEventListener('touchmove', function (event) {
      if (!olympTouch) return;
      const touch = event.touches && event.touches[0];
      if (!touch) return;
      const dy = touch.clientY - olympTouch.y;
      const dx = touch.clientX - olympTouch.x;
      if (Math.abs(dy) < Math.abs(dx) * 1.15 || Math.abs(dy) < 8) return;
      event.preventDefault();
      const card = olympTouch.card;
      card.style.transform = 'translateY(' + (dy * 0.38).toFixed(1) + 'px)';
      card.style.opacity = String(Math.max(0.7, 1 - Math.abs(dy) / 520));
    }, { passive: false });
    const finishOlympSwipe = function (event) {
      if (!olympTouch) return;
      const touch = event.changedTouches && event.changedTouches[0];
      const dy = touch ? touch.clientY - olympTouch.y : 0;
      const dx = touch ? touch.clientX - olympTouch.x : 0;
      const elapsed = Date.now() - olympTouch.t;
      const card = olympTouch.card;
      olympTouch = null;
      if (card) {
        card.classList.remove('is-dragging');
        card.style.transform = '';
        card.style.opacity = '';
      }
      if (Math.abs(dy) < 64 || Math.abs(dy) < Math.abs(dx) * 1.2 || elapsed > 1200) return;
      const deck = olympDeck();
      state.olympIndex = dy < 0
        ? (state.olympIndex + 1) % Math.max(1, deck.length)
        : (state.olympIndex - 1 + deck.length) % Math.max(1, deck.length);
      renderStudy();
    };
    $('#qBody').addEventListener('touchend', finishOlympSwipe, { passive: true });
    $('#qBody').addEventListener('touchcancel', function () {
      if (olympTouch && olympTouch.card) {
        olympTouch.card.classList.remove('is-dragging');
        olympTouch.card.style.transform = '';
        olympTouch.card.style.opacity = '';
      }
      olympTouch = null;
    }, { passive: true });

    $('#qBody').addEventListener('change', function (event) {
      const el = event.target;
      const courseBox = el.closest ? el.closest('[data-course-sub]') : null;
      if (courseBox) {
        if (courseBox.checked) courseState.selected[courseBox.dataset.courseSub] = true;
        else delete courseState.selected[courseBox.dataset.courseSub];
        saveCourse();
        Sound.click();
        updateCourseDeck();
        return;
      }
      if (el.matches('[data-study-group]')) {
        state.studyGroup = el.value;
        updateStudyLists();
      } else if (el.matches('[data-study-scope]')) {
        state.studyScope = el.value;
        updateStudyLists();
      } else if (el.matches('[data-study-sort]')) {
        state.studySort = el.value;
        updateStudyLists();
      } else if (el.matches('[data-study-rock-type]')) {
        state.studyRockType = el.value;
        updateStudyLists();
      } else if (el.matches('[data-study-rock-sort]')) {
        state.studyRockSort = el.value;
        updateStudyLists();
      } else if (el.matches('[data-compare]')) {
        if (el.dataset.compare === 'a') state.studyCompareA = el.value;
        else state.studyCompareB = el.value;
        const out = $('#compareOut');
        if (out) out.innerHTML = compareResultHtml();
        Sound.click();
      } else if (el.matches('[data-factor]')) {
        const selected = $$('[data-factor]').filter(function (box) { return box.checked; }).map(function (box) { return box.dataset.factor; });
        Settings.set('guessFactors', selected);
        Sound.click();
      } else if (el.matches('[data-guess]')) {
        Settings.set(el.dataset.guess, el.value);
        Sound.click();
      } else if (el.matches('[data-test]')) {
        Settings.set(el.dataset.test, el.value);
        Sound.click();
      } else if (el.matches('[data-guess-outside]')) {
        Settings.set('guessIncludeOutside', el.checked);
        Sound.click();
      }
    });

    /* эталон */
    $('#scale').addEventListener('click', function (event) {
      const row = event.target.closest('[data-min]');
      if (!row) return;
      const mineral = MineralDB.get(row.dataset.min);
      if (!mineral) return;
      toast(mineral.name + ' · ' + fmt(mineral.hardness) + ' — ' + mineral.fact);
    });

    /* панель */
    $('#btnTheme').addEventListener('click', function () { openDrawer('themes'); Sound.click(); });
    $('#btnSettings').addEventListener('click', function () { openDrawer('settings'); Sound.click(); });
    $('#btnStats').addEventListener('click', function () { openDrawer('stats'); Sound.click(); });
    $('#scrim').addEventListener('click', closeDrawer);
    $$('[data-close-drawer]').forEach(function (button) {
      button.addEventListener('click', closeDrawer);
    });
    $('.tabs').addEventListener('click', function (event) {
      const tab = event.target.closest('[data-tab]');
      if (!tab) return;
      setDrawerTab(tab.dataset.tab);
      Sound.click();
    });

    /* темы */
    $('#themeGrid').addEventListener('click', function (event) {
      const card = event.target.closest('[data-theme]');
      if (!card) return;
      applyTheme(card.dataset.theme, true);
      Sound.click();
    });
    $('#btnRandomTheme').addEventListener('click', randomTheme);

    /* акцент */
    $('#accentPicker').addEventListener('input', function (event) {
      const value = event.target.value;
      if (!/^#[0-9a-f]{6}$/i.test(value)) return;
      accentOverride = value;
      Store.set(KEYS.accent, value);
      applyAccent();
    });
    $('#accentReset').addEventListener('click', function () {
      accentOverride = '';
      Store.set(KEYS.accent, '');
      applyAccent();
      toast(I18n.t('accent.resetDone', 'Акцент сброшен к теме'));
      Sound.click();
    });

    /* подсмотреть шкалу */
    const btnPeekRef = $('#btnPeekRef');
    if (btnPeekRef) {
      btnPeekRef.addEventListener('click', function () {
        if (!state.roundActive || state.refPeeked || state.refPeeking) return;
        state.refPeeked = true;
        state.refPeeking = true;
        state.streak = 0;
        updateRefLock();
        updateStreakPill();
        renderStats();
        toast(I18n.t('ref.peeked', 'Шкала открыта на 6 секунд: максимум за ответ теперь 20 очков, серия сброшена.'));
        Sound.click();
        if (refPeekTimeout) clearTimeout(refPeekTimeout);
        refPeekTimeout = setTimeout(function () {
          refPeekTimeout = null;
          hideRefPeek();
        }, 6000);
      });
    }

    /* реалистичность */
    const btnRealism = $('#btnRealism');
    if (btnRealism) {
      btnRealism.addEventListener('click', function (event) {
        event.stopPropagation();
        toggleRealismPop();
        Sound.click();
      });
    }
    const realismRange = $('#realismRange');
    if (realismRange) {
      realismRange.addEventListener('input', function () {
        setRealism(realismRange.value);
      });
    }
    const realismPop = $('#realismPop');
    if (realismPop) {
      realismPop.addEventListener('click', function (event) {
        const preset = event.target.closest('[data-realism]');
        if (!preset) return;
        setRealism(preset.dataset.realism);
        Sound.click();
      });
    }
    document.addEventListener('click', function (event) {
      if (!event.target.closest('.realism-quick')) toggleRealismPop(false);
    });

    /* звук и рестарт */
    $('#btnSound').addEventListener('click', function () {
      const next = Settings.get('sound') !== false ? false : true;
      Settings.set('sound', next);
      if (next) Sound.click();
      toast(next ? I18n.t('sound.on', 'Звук включён') : I18n.t('sound.off', 'Звук выключен'));
    });

    $('#btnRestart').addEventListener('click', function () {
      Sound.click();
      startRound((state.mode === 'guess' || state.mode === 'test') ? true : undefined);
      toast(I18n.t('round.new', 'Новый раунд'));
    });

    $('#btnHint').addEventListener('click', function () {
      revealHint();
    });

    $('#brandLink').addEventListener('click', function (event) {
      event.preventDefault();
      Sound.click();
      startRound();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    /* настройки */
    const form = $('#settingsForm');
    form.addEventListener('click', function (event) {
      const toggle = event.target.closest('.switch');
      if (toggle) {
        const key = toggle.dataset.setting;
        const next = toggle.getAttribute('aria-checked') !== 'true';
        Settings.set(key, next);
        Sound.click();
        return;
      }
      const chip = event.target.closest('[data-multi-value]');
      if (chip) {
        const wrap = chip.closest('.multi-chips');
        const key = wrap && wrap.dataset.setting;
        if (!key) return;
        const current = (Settings.get(key) || []).slice();
        const value = chip.dataset.multiValue;
        const index = current.indexOf(value);
        if (index === -1) current.push(value);
        else current.splice(index, 1);
        Settings.set(key, current);
        Sound.click();
      }
    });
    form.addEventListener('input', function (event) {
      const el = event.target.closest('[data-setting]');
      if (!el) return;
      const key = el.dataset.setting;
      const def = Settings.schema().find(function (d) { return d.key === key; });
      if (!def) return;
      if (def.type === 'range') {
        Settings.set(key, Number(el.value));
        const out = form.querySelector('[data-out="' + key + '"]');
        if (out) out.textContent = el.value + (def.suffix || '');
      }
    });
    form.addEventListener('change', function (event) {
      const el = event.target.closest('select[data-setting]');
      if (!el) return;
      Settings.set(el.dataset.setting, el.value);
      Sound.click();
    });

    /* статистика */
    $('#statsDetail').addEventListener('click', function (event) {
      const reset = event.target.closest('[data-reset-stats]');
      if (!reset) return;
      if (!window.confirm(I18n.t('stats.confirm', 'Сбросить всю статистику? Это действие нельзя отменить.'))) return;
      stats = freshStats();
      saveStats();
      state.streak = 0;
      renderStats();
      updateSoundButton();
      toast(I18n.t('stats.resetDone', 'Статистика сброшена'));
      Sound.click();
    });

    /* клавиатура */
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && $('#realismPop') && !$('#realismPop').hidden) {
        toggleRealismPop(false);
        return;
      }
      if (event.key === 'Escape' && $('.study-modal')) {
        closeStudyDetail();
        return;
      }
      if (event.key === 'Escape' && $('#drawer').classList.contains('is-open')) {
        closeDrawer();
        return;
      }
      if ($('#drawer').classList.contains('is-open')) return;
      const target = event.target;
      if (target && target.closest && target.closest('input, select, textarea, [contenteditable]')) return;

      if (document.body.classList.contains('is-study') && state.studyTab === 'olymp' && state.olympMode === 'feed' && !$('.study-modal')) {
        if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
          event.preventDefault();
          const deck = olympDeck();
          state.olympIndex = (state.olympIndex + 1) % Math.max(1, deck.length);
          renderStudy();
          return;
        }
        if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
          event.preventDefault();
          const deck = olympDeck();
          state.olympIndex = (state.olympIndex - 1 + deck.length) % Math.max(1, deck.length);
          renderStudy();
          return;
        }
      }

      if (event.key === '/' && document.body.classList.contains('is-study')) {
        event.preventDefault();
        if (state.studyTab !== 'search') {
          state.studyTab = 'search';
          renderStudy();
        }
        const searchInput = $('[data-global-search]');
        if (searchInput) searchInput.focus();
        return;
      }

      if (/^[1-9]$/.test(event.key) && state.roundActive && !state.answeredFlag) {
        if (Settings.get('answerMode') === 'input') return;
        event.preventDefault();
        choose(Number(event.key) - 1);
        return;
      }

      if (event.key === ' ' || event.key === 'Enter') {
        const active = document.activeElement;
        if (active && active.classList) {
          if (active.classList.contains('next-btn')) return; // нативная активация кнопки
          if (active.classList.contains('option')) {
            if (state.answeredFlag) {
              event.preventDefault();
              nextQuestion();
            }
            return;
          }
        }
        if (state.answeredFlag && $('#feedback') && !$('#feedback').hidden) {
          event.preventDefault();
          nextQuestion();
        }
        return;
      }

      const key = event.key.toLowerCase();
      if (key === 'h') {
        if (!state.hintUsed) revealHint();
      } else if (key === 't') {
        cycleTheme();
      } else if (key === 'r') {
        startRound((state.mode === 'guess' || state.mode === 'test') ? true : undefined);
        toast(I18n.t('round.new', 'Новый раунд'));
      } else if (key === 's') {
        Settings.set('sound', Settings.get('sound') !== false ? false : true);
      }
    });

    /* курсорное свечение */
    const glow = $('#cursorGlow');
    let glowRaf = null;
    let mouseX = 0;
    let mouseY = 0;
    document.addEventListener('mousemove', function (event) {
      mouseX = event.clientX;
      mouseY = event.clientY;
      if (!glowRaf) {
        glowRaf = requestAnimationFrame(function () {
          glow.style.transform = 'translate(' + mouseX + 'px,' + mouseY + 'px) translate(-50%,-50%)';
          glowRaf = null;
        });
      }
    }, { passive: true });

    /* реакция на изменение настроек */
    Settings.subscribe(function (value, key, detail) {
      if (key === null && detail && detail.reset) {
        syncAllControls();
        applyMotion();
        Sound.setEnabled(Settings.get('sound') !== false);
        Sound.setVolume(Settings.get('volume'));
        updateSoundButton();
        updateRefLock();
        return;
      }
      syncControl(key);
      if (key === 'sound') {
        Sound.setEnabled(value !== false);
        updateSoundButton();
      } else if (key === 'volume') {
        Sound.setVolume(value);
      } else if (key === 'motion') {
        applyMotion();
      } else if (key === 'mineralRealism') {
        updateRealismButton();
        refreshRealismVisual();
      } else if (key === 'showReference' || key === 'difficulty' || key === 'guessDifficulty' || key === 'rocksDifficulty') {
        updateRefLock();
        syncHintButton();
      }
    });

    /* динамические расширения от плагинов */
    window.addEventListener('linemoosa:settings-schema', function () {
      buildSettingsForm();
    });
    window.addEventListener('linemoosa:themes-schema', function () {
      buildThemeGrid();
      applyAccent();
    });
    window.addEventListener('linemoosa:modes-schema', function () {
      buildModeChips();
    });
    window.addEventListener('linemoosa:minerals-schema', function () {
      buildScale();
      if (state.mode === 'scale' && state.roundActive === false) renderStudy();
    });
    window.addEventListener('linemoosa:rocks-schema', function () {
      if (state.mode === 'scale' && state.roundActive === false) renderStudy();
    });
  }

  function applyMotion() {
    const motion = Settings.get('motion') || 'full';
    document.body.dataset.motion = motion;
  }

  /* ---------------- смена языка ---------------- */
  function refreshLanguage() {
    state.olympDeck = null;
    state.olympIndex = 0;
    buildThemeGrid();
    buildModeChips();
    buildScale();
    buildSettingsForm();
    setupDifficultySelect();
    renderStats();
    updateSoundButton();
    updateRealismButton();
    updateRefLock();
    syncHintButton();
    const activeTab = $('.tab.is-active');
    if (activeTab) setDrawerTab(activeTab.dataset.tab);

    if (modeKind(state.mode) === 'study') {
      renderStudy();
    } else if (modeKind(state.mode) === 'config' && !state.roundActive) {
      enterGuessSetup();
    } else if (state.mode === 'test' && !state.roundActive) {
      enterTestSetup();
    } else if (state.roundActive && !state.answeredFlag) {
      loadQuestion(true);
    }
  }

  /* ---------------- запуск ---------------- */
  function init() {
    document.body.dataset.motion = Settings.get('motion') || 'full';
    applyTheme(activeThemeId, false);
    buildThemeGrid();
    buildModeChips();
    buildScale();
    buildSettingsForm();
    updateSoundButton();
    updateRealismButton();
    updateRefLock();
    Sound.setEnabled(Settings.get('sound') !== false);
    Sound.setVolume(Settings.get('volume'));

    setupQuickPop();
    setupDifficultySelect();
    bindEvents();
    renderStats();
    startRound();

    window.addEventListener('linemoosa:lang', refreshLanguage);

    window.addEventListener('resize', function () {
      if (window.innerWidth < 700) {
        // на узких экранах настройки могут оказаться под вопросом — ничего не ломаем
      }
    });
  }

  /* ---------------- публичный API ---------------- */
  window.LineMoosa = {
    version: '1.8.8',
    themes: ThemeKit,
    minerals: MineralDB,
    rocks: window.RockDB,
    modes: GameModes,
    settings: Settings,
    state: state,
    stats: function () { return stats; },
    startRound: startRound,
    applyTheme: applyTheme,
    toast: toast,
    confetti: confetti,
    sound: Sound,
    /** Подключение плагина: theme-объект, режим или функция. */
    use: function (plugin) {
      try {
        if (typeof plugin === 'function') plugin(window.LineMoosa);
        return true;
      } catch (error) {
        console.error('LineMoosa plugin error:', error);
        return false;
      }
    },
    on: function (name, handler) {
      window.addEventListener('linemoosa:' + name, handler);
      return function () { window.removeEventListener('linemoosa:' + name, handler); };
    }
  };

  init();
})();
