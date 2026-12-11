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
  function fmt(n) { return String(n).replace('.', ','); }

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

  const DIFFICULTY_LABEL = { easy: 'лёгкий', normal: 'обычный', hard: 'сложный' };

  function modeKind(id) {
    const mode = GameModes.get(id);
    return mode && mode.kind ? mode.kind : 'quiz';
  }

  function activeDifficulty() {
    if (state.mode === 'guess') return Settings.get('guessDifficulty') || 'normal';
    if (state.mode === 'rocks') return Settings.get('rocksDifficulty') || 'normal';
    return Settings.get('difficulty') || 'normal';
  }

  const KEYS = {
    theme: 'linemoosa.theme',
    mode: 'linemoosa.mode',
    accent: 'linemoosa.accent',
    stats: 'linemoosa.stats.v1'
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
      name: current.name,
      nextAt: next ? next.min : null,
      progress: next ? clamp((xp - current.min) / span, 0, 1) : 1,
      remaining: next ? Math.max(0, next.min - xp) : 0
    };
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
    studyRockQuery: '',
    studyRockType: 'all',
    studyCompareA: 'talc',
    studyCompareB: 'diamond'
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
  let activeThemeId = Store.get(KEYS.theme, 'aurora');
  if (!ThemeKit.get(activeThemeId)) activeThemeId = 'aurora';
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
    if (announce) toast('Тема: ' + theme.label);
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
        '<span class="theme-card__meta"><strong>' + esc(theme.label) + '</strong><small>' + esc(theme.vibe) + '</small></span>' +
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
        '" title="' + esc(mode.description || '') + '">' + esc(mode.name) + '</button>';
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
      let control = '';

      if (def.type === 'toggle') {
        control = '<button class="switch" type="button" role="switch" data-setting="' + esc(def.key) + '" aria-checked="' +
          (value ? 'true' : 'false') + '" aria-label="' + esc(def.label) + '"></button>';
      } else if (def.type === 'select') {
        control = '<div class="select-wrap"><select class="select" data-setting="' + esc(def.key) + '">' +
          (def.options || []).map(function (option) {
            const selected = String(option.value) === String(value) ? ' selected' : '';
            return '<option value="' + esc(option.value) + '"' + selected + '>' + esc(option.label) + '</option>';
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
              esc(option.value) + '" aria-pressed="' + (on ? 'true' : 'false') + '">' + esc(option.label) + '</button>';
          }).join('') + '</div>';
      }

      return '<div class="set-row" data-row="' + esc(def.key) + '">' +
        '<div class="set-row__label"><strong>' + esc(def.label) + '</strong>' +
        (def.hint ? '<small>' + esc(def.hint) + '</small>' : '') +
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
    btn.title = enabled ? 'Звук включён (S)' : 'Звук выключен (S)';
  }

  function updateRefLock() {
    const panel = $('#refPanel');
    if (!panel) return;
    panel.classList.toggle('is-off', !Settings.get('showReference'));
    panel.classList.toggle('is-locked', activeDifficulty() === 'hard' && state.roundActive);
  }

  function syncHintButton() {
    const btn = $('#btnHint');
    if (!btn) return;
    const hard = activeDifficulty() === 'hard';
    btn.disabled = !state.roundActive || state.answeredFlag || state.hintUsed || hard;
    btn.title = hard ? 'В сложном режиме подсказки отключены' : 'Подсказка уменьшит награду вдвое (H)';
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
      ? stats.xp + ' XP · до следующего ' + info.remaining
      : stats.xp + ' XP · максимум';

    const circumference = 163.36;
    const ring = $('#levelRing');
    if (ring) ring.style.strokeDashoffset = String(circumference * (1 - info.progress));

    $('#statAnswered').textContent = stats.answered;
    $('#statAccuracy').textContent = accuracy == null ? '—' : accuracy + '%';
    $('#statStreak').textContent = stats.bestStreak;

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
        '<div class="mode-stat__top"><strong>' + esc(mode.name) + '</strong>' +
        '<span>' + entry.correct + ' / ' + entry.played + ' · ' + percent + '%</span></div>' +
        '<div class="mode-stat__bar"><i style="width:' + percent + '%"></i></div>' +
        '</div>';
    }).join('');

    box.innerHTML =
      '<div class="stat-grid">' +
      '<div class="stat-card"><span>ответов</span><strong>' + stats.answered + '</strong></div>' +
      '<div class="stat-card"><span>точность</span><strong>' + (accuracy == null ? '—' : accuracy + '%') + '</strong></div>' +
      '<div class="stat-card"><span>лучшая серия</span><strong>' + stats.bestStreak + '</strong></div>' +
      '<div class="stat-card"><span>раундов</span><strong>' + stats.rounds + '</strong></div>' +
      '</div>' +
      '<div class="xp-block">' +
      '<div class="xp-block__top"><strong>' + esc(info.name) + '</strong><span>' + stats.xp + ' XP</span></div>' +
      '<div class="xp-bar"><i style="width:' + Math.round(info.progress * 100) + '%"></i></div>' +
      '<div class="xp-block__top" style="margin-top:7px"><span>уровень ' + info.level + ' из ' + RANKS.length + '</span>' +
      '<span>' + (info.nextAt ? 'ещё ' + info.remaining + ' XP' : 'потолок') + '</span></div>' +
      '</div>' +
      '<div class="section-title"><h3>По режимам</h3><p>Точность в каждом режиме тренировки.</p></div>' +
      modesHtml +
      '<button class="danger-btn" type="button" data-reset-stats>Сбросить статистику</button>';
  }

  /* ---------------- рендер вопроса ---------------- */
  let gemSeq = 0;

  function gemSVG(mineral, forceDetail) {
    const id = 'gem' + (++gemSeq);
    const raw = forceDetail ? 100 : Number(Settings.get('mineralRealism'));
    const realism = clamp(isFinite(raw) ? raw : 70, 0, 100);

    if (realism < 24) {
      return '<svg viewBox="0 0 120 120" role="img" aria-label="' + esc(mineral.name) + '">' +
        '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1">' +
        '<stop offset="0" stop-color="' + mineral.color + '"/><stop offset="1" stop-color="' + mineral.color2 + '"/>' +
        '</linearGradient></defs>' +
        '<polygon points="60,12 104,38 104,84 60,108 16,84 16,38" fill="url(#' + id + ')" opacity="0.55" stroke="rgba(255,255,255,0.7)" stroke-width="2"/>' +
        '<polygon points="60,12 60,58 16,38" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="1.2"/>' +
        '<polygon points="60,58 104,38 104,84 60,108" fill="none" stroke="rgba(255,255,255,0.3)" stroke-width="1.1"/>' +
        '</svg>';
    }

    const facets = realism < 62
      ? '<polygon points="60,6 98,25 74,55 46,55 22,25" fill="url(#' + id + 'b)" opacity="0.5"/>' +
        '<line x1="46" y1="55" x2="74" y2="55" stroke="rgba(255,255,255,0.32)" stroke-width="1.1"/>'
      : '<polygon points="60,6 98,25 74,55 46,55 22,25" fill="url(#' + id + 'b)" opacity="0.82"/>' +
        '<polyline points="22,25 46,55 32,105" fill="none" stroke="rgba(255,255,255,0.38)" stroke-width="1.2"/>' +
        '<polyline points="98,25 74,55 88,105" fill="none" stroke="rgba(255,255,255,0.38)" stroke-width="1.2"/>' +
        '<line x1="46" y1="55" x2="74" y2="55" stroke="rgba(255,255,255,0.45)" stroke-width="1.2"/>' +
        '<line x1="60" y1="6" x2="60" y2="55" stroke="rgba(255,255,255,0.3)" stroke-width="1"/>' +
        '<line x1="60" y1="55" x2="60" y2="105" stroke="rgba(255,255,255,0.22)" stroke-width="1"/>' +
        '<circle cx="88" cy="34" r="2.1" fill="#ffffff" opacity="0.85"/>' +
        '<circle cx="34" cy="70" r="1.6" fill="#ffffff" opacity="0.6"/>';

    return '<svg viewBox="0 0 120 120" role="img" aria-label="' + esc(mineral.name) + '">' +
      '<defs>' +
      '<linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="' + mineral.color + '"/>' +
      '<stop offset="1" stop-color="' + mineral.color2 + '"/>' +
      '</linearGradient>' +
      '<linearGradient id="' + id + 'b" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#ffffff" stop-opacity="0.55"/>' +
      '<stop offset="0.55" stop-color="#ffffff" stop-opacity="0"/>' +
      '</linearGradient>' +
      '</defs>' +
      '<polygon points="60,6 98,25 112,62 88,105 32,105 8,62 22,25" fill="url(#' + id + ')" stroke="rgba(255,255,255,0.6)" stroke-width="1.6"/>' +
      facets +
      '</svg>';
  }

  function gemBlock(mineral, small, forceDetail) {
    const raw = forceDetail ? 100 : Number(Settings.get('mineralRealism'));
    const realism = clamp(isFinite(raw) ? raw : 70, 0, 100);
    const opacity = forceDetail ? 1 : 0.45 + realism * 0.0055;
    return '<div class="gem' + (small ? ' gem--sm' : '') + (realism < 35 ? ' gem--schematic' : '') +
      '" style="--gem-1:' + mineral.color + ';--gem-2:' + mineral.color2 + ';opacity:' + opacity.toFixed(2) + '">' +
      gemSVG(mineral, forceDetail) + '</div>';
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
        '<span class="bignum__label">' + esc(q.caption || 'по шкале Мооса') + '</span>' +
        '</div>';
    }

    if (display.kind === 'formula') {
      return '<div class="formula-subject">' +
        '<p class="q-prompt">' + esc(q.prompt) + '</p>' +
        '<div class="formula-big">' + esc(display.formula) + '</div>' +
        '<span class="bignum__label">' + esc(q.caption || 'химический состав') + '</span>' +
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

  function renderOptions(q) {
    const showFormula = Settings.get('showFormulas') !== false;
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
    badge.textContent = DIFFICULTY_LABEL[state.difficulty] || 'обычный';

    const body = $('#qBody');
    body.innerHTML = renderDisplay(q);
    body.style.animation = 'none';
    void body.offsetWidth; // перезапуск анимации появления
    body.style.animation = '';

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
    pill.innerHTML = '<span>🔥</span> серия <b>' + state.streak + '</b>';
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
    $('#roundCounter').textContent = 'вопрос ' + Math.min(state.index, state.total || state.index) + ' / ' + totalLabel;
  }

  /* ---------------- таймер ---------------- */
  function renderTimer() {
    const ratio = state.timerTotal ? clamp(state.timeLeft / state.timerTotal, 0, 1) : 0;
    const fill = $('#timerFill');
    const text = $('#timerText');
    if (fill) fill.style.width = (ratio * 100) + '%';
    if (text) text.textContent = Math.ceil(state.timeLeft) + 'с';
    $('#timer').classList.toggle('is-urgent', state.timeLeft <= 5 && state.timeLeft > 0);
  }

  function startTimer() {
    stopTimer();
    const total = Number(Settings.get('timer')) || 0;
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
    state.total = Number(Settings.get('length')) || 0;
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

  function loadQuestion() {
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
      rand: Math.random
    };

    let question = null;
    try {
      question = mode.generate(context);
    } catch (error) {
      console.error('LineMoosa: ошибка генерации вопроса', error);
      toast('Режим «' + mode.name + '» сломался — играем в «Твёрдость»');
      state.mode = 'hardness';
      state.difficulty = activeDifficulty();
      Store.set(KEYS.mode, state.mode);
      updateModeChips();
      question = GameModes.get('hardness').generate(context);
    }

    state.current = question;
    state.lastId = question.subjectId || null;
    state.index += 1;
    state.answeredFlag = false;
    state.hintUsed = false;

    updateRoundCounter();
    updateProgress();
    renderQuestion();
  }

  /* ---------------- обучение и справочник ---------------- */
  function mineralBookCard(m) {
    return '<button class="book-card" type="button" data-study-mineral="' + esc(m.id) + '">' +
      '<span class="book-card__top"><strong>' + esc(m.name) + '</strong>' +
      '<span class="hardness-chip" style="--min-color:' + esc(m.color) + '">' + fmt(m.hardness) + '</span></span>' +
      '<span class="book-card__meta">' + esc(m.group) + ' · ' + esc(m.formula) + '</span>' +
      '<span class="book-card__desc">' + esc(m.description || m.fact || '') + '</span>' +
      '</button>';
  }

  function rockBookCard(r) {
    return '<button class="book-card book-card--rock" type="button" data-study-rock="' + esc(r.id) + '">' +
      '<span class="book-card__top"><strong>' + esc(r.name) + '</strong>' +
      '<span class="rock-type rock-type--' + esc(r.type) + '">' + esc(r.type) + '</span></span>' +
      '<span class="book-card__meta">' + esc(r.texture) + ' · ' + esc(r.composition) + '</span>' +
      '<span class="book-card__desc">' + esc(r.description) + '</span>' +
      '</button>';
  }

  function filteredMinerals() {
    const q = state.studyQuery.trim().toLowerCase();
    return MineralDB.sorted().filter(function (m) {
      if (state.studyGroup !== 'all' && m.group !== state.studyGroup) return false;
      if (state.studyScope === 'mohs' && m.quiz === false) return false;
      if (state.studyScope === 'outside' && m.quiz !== false) return false;
      if (!q) return true;
      const haystack = [m.name, m.formula, m.group, m.description, m.where, m.use, m.fact].join(' ').toLowerCase();
      return haystack.indexOf(q) !== -1;
    });
  }

  function filteredRocks() {
    const q = state.studyRockQuery.trim().toLowerCase();
    return RockDB.all.filter(function (r) {
      if (state.studyRockType !== 'all' && r.type !== state.studyRockType) return false;
      if (!q) return true;
      const haystack = [r.name, r.type, r.composition, r.texture, r.description, r.origin, r.use, r.fact].join(' ').toLowerCase();
      return haystack.indexOf(q) !== -1;
    });
  }

  function compareResultHtml() {
    const a = MineralDB.get(state.studyCompareA);
    const b = MineralDB.get(state.studyCompareB);
    if (!a || !b) return '<p class="fineprint">Выберите два минерала.</p>';
    if (a.id === b.id) return '<p class="compare-out">Это один и тот же минерал. Выберите два разных.</p>';
    if (a.hardness === b.hardness) {
      return '<p class="compare-out">' + esc(a.name) + ' и ' + esc(b.name) +
        ' имеют одинаковую твёрдость ' + fmt(a.hardness) + ' — оба оставляют лишь слабый след друг на друге.</p>';
    }
    const harder = a.hardness > b.hardness ? a : b;
    const softer = a.hardness > b.hardness ? b : a;
    return '<p class="compare-out"><strong>' + esc(harder.name) + '</strong> (' + fmt(harder.hardness) +
      ') царапает <strong>' + esc(softer.name) + '</strong> (' + fmt(softer.hardness) +
      '), потому что твёрже по шкале Мооса.</p>';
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

    return '<div class="study-tabs" role="tablist">' +
      '<button type="button" class="study-tab is-active" data-study-tab="scale">Шкала</button>' +
      '<button type="button" class="study-tab" data-study-tab="library">Минералы · ' + MineralDB.all.length + '</button>' +
      '<button type="button" class="study-tab" data-study-tab="rocks">Породы · ' + RockDB.all.length + '</button>' +
      '</div>' +
      '<div class="study-pane">' +
      '<div class="study-intro"><h2>Шкала Мооса</h2><p>Нажмите на минерал, чтобы открыть карточку: что он царапает, где встречается и как его узнать.</p></div>' +
      '<div class="scale-study">' +
      '<ol class="scale-big">' + minerals.map(function (m) {
        return '<li><button type="button" class="scale-big__row" data-study-mineral="' + esc(m.id) + '">' +
          '<span class="scale-big__num" style="--min-color:' + esc(m.color) + '">' + fmt(m.hardness) + '</span>' +
          '<span class="scale-big__body"><strong>' + esc(m.name) + '</strong><small>' + esc(m.formula) + ' · ' + esc(m.group) + '</small></span>' +
          '<span class="scale-big__arrow">→</span></button></li>';
      }).join('') + '</ol>' +
      '<div class="study-aside">' +
      '<div class="study-box"><h3>Сравнить</h3>' +
      '<select class="select" data-compare="a">' + optionsHtml(state.studyCompareA) + '</select>' +
      '<select class="select" data-compare="b">' + optionsHtml(state.studyCompareB) + '</select>' +
      '<div id="compareOut">' + compareResultHtml() + '</div></div>' +
      '<div class="study-box"><h3>Бытовые ориентиры</h3><ul class="tool-list">' +
      MineralDB.tools.map(function (t) {
        return '<li><strong>' + esc(t.name) + '</strong><span>' + fmt(t.hardness) + ' · ' + esc(t.note) + '</span></li>';
      }).join('') + '</ul></div>' +
      '</div></div></div>';
  }

  function studyLibraryHtml() {
    const groups = Array.from(new Set(MineralDB.all.map(function (m) { return m.group; }))).sort(function (a, b) { return a.localeCompare(b, 'ru'); });
    const list = filteredMinerals();
    return '<div class="study-tabs" role="tablist">' +
      '<button type="button" class="study-tab" data-study-tab="scale">Шкала</button>' +
      '<button type="button" class="study-tab is-active" data-study-tab="library">Минералы · ' + MineralDB.all.length + '</button>' +
      '<button type="button" class="study-tab" data-study-tab="rocks">Породы · ' + RockDB.all.length + '</button>' +
      '</div>' +
      '<div class="study-pane">' +
      '<div class="study-intro"><h2>Книга минералов</h2><p>Все ' + MineralDB.all.length + ' минералов базы: свойства, формулы, описания и применение.</p></div>' +
      '<div class="study-toolbar">' +
      '<label class="study-search"><span aria-hidden="true">⌕</span><input type="search" data-study-search placeholder="Поиск по названию, формуле, классу…" value="' + esc(state.studyQuery) + '"></label>' +
      '<select class="select" data-study-group><option value="all">Все классы</option>' + groups.map(function (g) {
        return '<option value="' + esc(g) + '"' + (g === state.studyGroup ? ' selected' : '') + '>' + esc(g) + '</option>';
      }).join('') + '</select>' +
      '<select class="select" data-study-scope>' +
      '<option value="all"' + (state.studyScope === 'all' ? ' selected' : '') + '>Вся база</option>' +
      '<option value="mohs"' + (state.studyScope === 'mohs' ? ' selected' : '') + '>Только шкала Мооса</option>' +
      '<option value="outside"' + (state.studyScope === 'outside' ? ' selected' : '') + '>Вне шкалы</option>' +
      '</select></div>' +
      '<p class="study-count" id="studyMineralCount">Найдено: ' + list.length + '</p>' +
      '<div class="book-grid" id="studyMineralList">' + list.map(mineralBookCard).join('') + '</div>' +
      '</div>';
  }

  function studyRocksHtml() {
    const types = RockDB.types();
    const list = filteredRocks();
    return '<div class="study-tabs" role="tablist">' +
      '<button type="button" class="study-tab" data-study-tab="scale">Шкала</button>' +
      '<button type="button" class="study-tab" data-study-tab="library">Минералы · ' + MineralDB.all.length + '</button>' +
      '<button type="button" class="study-tab is-active" data-study-tab="rocks">Породы · ' + RockDB.all.length + '</button>' +
      '</div>' +
      '<div class="study-pane">' +
      '<div class="study-intro"><h2>Горные породы</h2><p>Справочник пород: тип, состав, текстура, происхождение и применение.</p></div>' +
      '<div class="study-toolbar">' +
      '<label class="study-search"><span aria-hidden="true">⌕</span><input type="search" data-study-rock-search placeholder="Поиск породы, состава, текстуры…" value="' + esc(state.studyRockQuery) + '"></label>' +
      '<select class="select" data-study-rock-type><option value="all">Все типы</option>' + types.map(function (t) {
        return '<option value="' + esc(t) + '"' + (t === state.studyRockType ? ' selected' : '') + '>' + esc(t) + '</option>';
      }).join('') + '</select></div>' +
      '<p class="study-count" id="studyRockCount">Найдено: ' + list.length + '</p>' +
      '<div class="book-grid" id="studyRockList">' + list.map(rockBookCard).join('') + '</div>' +
      '</div>';
  }

  function renderStudy() {
    const body = $('#qBody');
    if (!body) return;
    if (['scale', 'library', 'rocks'].indexOf(state.studyTab) === -1) state.studyTab = 'scale';
    if (state.studyTab === 'library') body.innerHTML = studyLibraryHtml();
    else if (state.studyTab === 'rocks') body.innerHTML = studyRocksHtml();
    else body.innerHTML = studyScaleHtml();
    body.style.animation = 'none';
    void body.offsetWidth;
    body.style.animation = '';
  }

  function enterStudy() {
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
    $('#qEyebrow').textContent = 'справочник и обучение';
    $('#roundCounter').textContent = 'обучение';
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

    return '<div class="guess-setup">' +
      '<span class="eyebrow">настройка режима</span>' +
      '<h2>Угадай по описанию</h2>' +
      '<p class="guess-setup__lead">Соберите портрет минерала из признаков. Варианты ответа берутся только из выбранного пула, а генератор следит, чтобы ответ был единственным.</p>' +
      '<div class="config-grid">' +
      '<label class="config-field"><span>Пул минералов</span><select class="select" data-guess="guessPool">' +
      [10, 25, 50, 100, 150].map(function (n) {
        return '<option value="' + n + '"' + (n === pool ? ' selected' : '') + '>' + n + ' минералов</option>';
      }).join('') + '</select></label>' +
      '<label class="config-field"><span>Сложность</span><select class="select" data-guess="guessDifficulty">' +
      '<option value="easy"' + (diff === 'easy' ? ' selected' : '') + '>Лёгкая · 3 варианта</option>' +
      '<option value="normal"' + (diff === 'normal' ? ' selected' : '') + '>Обычная · 4 варианта</option>' +
      '<option value="hard"' + (diff === 'hard' ? ' selected' : '') + '>Сложная · 5 вариантов</option>' +
      '</select></label></div>' +
      '<div class="config-block"><h3>Факторы вопроса</h3><div class="factor-grid">' +
      factorLabels.map(function (o) {
        const on = selected.indexOf(o.value) !== -1;
        return '<label class="factor-chip"><input type="checkbox" data-factor="' + esc(o.value) + '"' + (on ? ' checked' : '') + '><span>' + esc(o.label) + '</span></label>';
      }).join('') + '</div></div>' +
      '<label class="config-toggle"><input type="checkbox" data-guess-outside' + (Settings.get('guessIncludeOutside') ? ' checked' : '') + '><span><strong>Минералы вне шкалы Мооса</strong><small>добавить в пул всю базу, а не только 10 эталонов</small></span></label>' +
      '<div class="guess-setup__actions"><button class="primary-btn" type="button" data-guess-start>Начать раунд →</button>' +
      '<span class="fineprint">Таймер, звук и длина раунда берутся из общих настроек.</span></div>' +
      '</div>';
  }

  function enterGuessSetup() {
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
    $('#qEyebrow').textContent = 'угадай по описанию';
    $('#roundCounter').textContent = 'настройка';
    $('#progressFill').style.width = '0%';
    $('#qBody').innerHTML = guessSetupHtml();
    updateModeChips();
    updateRefLock();
    renderStats();
  }

  function openStudyDetail(kind, id) {
    const item = kind === 'rock' ? RockDB.get(id) : MineralDB.get(id);
    if (!item) return;
    const modal = document.createElement('div');
    modal.className = 'study-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');

    let inner;
    if (kind === 'rock') {
      inner = '<div class="study-modal__head"><div><span class="eyebrow">горная порода</span><h2>' + esc(item.name) + '</h2></div>' +
        '<button class="icon-btn" type="button" data-study-close aria-label="Закрыть">✕</button></div>' +
        '<div class="study-modal__body"><div class="rock-hero" style="--rock-color:' + esc(item.color) + '"></div>' +
        '<div class="detail-grid">' +
        '<div><span>Тип</span><strong>' + esc(item.type) + '</strong></div>' +
        '<div><span>Текстура</span><strong>' + esc(item.texture) + '</strong></div>' +
        '<div><span>Состав</span><strong>' + esc(item.composition) + '</strong></div>' +
        '<div><span>Происхождение</span><strong>' + esc(item.origin) + '</strong></div></div>' +
        '<p class="detail-text">' + esc(item.description) + '</p>' +
        '<div class="detail-block"><h3>Применение</h3><p>' + esc(item.use) + '</p></div>' +
        '<div class="detail-block"><h3>Факт</h3><p>' + esc(item.fact) + '</p></div></div>';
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
      inner = '<div class="study-modal__head"><div><span class="eyebrow">минерал · ' + esc(item.group) + '</span><h2>' + esc(item.name) + '</h2></div>' +
        '<button class="icon-btn" type="button" data-study-close aria-label="Закрыть">✕</button></div>' +
        '<div class="study-modal__body"><div class="detail-hero">' + gemBlock(item, false, true) +
        '<div class="detail-hero__meta"><span class="formula">' + esc(item.formula) + '</span>' +
        '<span class="hardness-big" style="--min-color:' + esc(item.color) + '">' + fmt(item.hardness) + '<small>твёрдость</small></span>' +
        '<span class="color-line"><i style="background:' + esc(item.color) + '"></i><i style="background:' + esc(item.color2) + '"></i>цвет камня</span></div></div>' +
        '<div class="detail-grid">' +
        '<div><span>Класс</span><strong>' + esc(item.group) + '</strong></div>' +
        '<div><span>Где встречается</span><strong>' + esc(item.where) + '</strong></div>' +
        '<div><span>Царапает</span><strong>' + (softer ? esc(softer.name) + ' (' + fmt(softer.hardness) + ')' : 'ничего мягче в базе') + '</strong></div>' +
        '<div><span>Царапается</span><strong>' + (harder ? esc(harder.name) + ' (' + fmt(harder.hardness) + ')' : 'только твёрже нет') + '</strong></div></div>' +
        '<p class="detail-text">' + esc(item.description) + '</p>' +
        '<div class="detail-block"><h3>Применение</h3><p>' + esc(item.use) + '</p></div>' +
        '<div class="detail-block"><h3>Факт</h3><p>' + esc(item.fact) + '</p></div>' +
        (item.quiz !== false ? '<p class="fineprint">Эталон шкалы Мооса.</p>' : '<p class="fineprint">Минерал вне основной шкалы Мооса.</p>') +
        '</div>';
    }

    modal.innerHTML = '<div class="study-modal__scrim" data-study-close></div><div class="study-modal__card">' + inner + '</div>';
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
    modal.addEventListener('click', function (event) {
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

  function updateStudyLists() {
    const mineralList = $('#studyMineralList');
    if (mineralList) {
      const list = filteredMinerals();
      mineralList.innerHTML = list.map(mineralBookCard).join('');
      const count = $('#studyMineralCount');
      if (count) count.textContent = 'Найдено: ' + list.length;
    }
    const rockList = $('#studyRockList');
    if (rockList) {
      const list = filteredRocks();
      rockList.innerHTML = list.map(rockBookCard).join('');
      const count = $('#studyRockCount');
      if (count) count.textContent = 'Найдено: ' + list.length;
    }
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

    state.answered += 1;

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
      const difficultyMultiplier = state.difficulty === 'hard' ? 1.3 : state.difficulty === 'easy' ? 0.8 : 1;
      points = Math.round((100 + timeBonus + streakBonus) * difficultyMultiplier);
      if (state.hintUsed) points = Math.round(points * 0.5);
      xpGain = Math.max(1, Math.round(points / 10) + 2);

      state.score += points;
      state.roundXp += xpGain;
      stats.xp += xpGain;
      state.lastPoints = points;
    } else {
      state.streak = 0;
      state.lastPoints = 0;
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
        toast('Новый уровень: ' + afterInfo.level + ' · ' + afterInfo.name);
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
      title = 'Верно! +' + state.lastPoints + ' очков' + (state.streak >= 3 ? ' · серия ' + state.streak + ' 🔥' : '');
      text = fact;
    } else {
      const prefix = timedOut
        ? 'Время вышло. Правильный ответ — ' + (correctOption ? correctOption.label : '—') + '. '
        : 'Правильный ответ — ' + (correctOption ? correctOption.label : '—') + '. ';
      title = timedOut ? 'Время вышло' : 'Не совсем';
      text = prefix + fact;
    }

    const last = state.total && state.answered >= state.total;
    feedback.className = 'feedback ' + (isCorrect ? 'is-good' : 'is-bad');
    feedback.innerHTML =
      '<div class="feedback__icon">' + (isCorrect ? '✓' : timedOut ? '⏱' : '×') + '</div>' +
      '<div class="feedback__text"><strong>' + esc(title) + '</strong>' +
      (text ? '<p>' + esc(text) + '</p>' : '') +
      '</div>' +
      '<button class="next-btn" type="button" data-next>' + (last ? 'Итоги' : 'Дальше') + ' →</button>';
    feedback.hidden = false;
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
    const verdict = accuracy === 100 ? 'Идеально!' :
      accuracy >= 85 ? 'Почти идеально' :
      accuracy >= 65 ? 'Хороший темп' :
      accuracy >= 40 ? 'Есть над чем поработать' :
      'Камни запомнят это…';

    $('#feedback').hidden = true;
    $('#options').innerHTML = '';
    $('#timer').classList.add('is-off');
    $('#btnHint').disabled = true;
    $('#btnHint').hidden = true;
    $('#streakPill').hidden = true;
    $('#qBadge').hidden = true;
    $('#qEyebrow').textContent = 'раунд завершён';
    $('#roundCounter').textContent = 'раунд завершён';
    $('#progressFill').style.width = '100%';

    $('#qBody').innerHTML =
      '<div class="results">' +
      '<span class="eyebrow">' + esc(mode ? mode.name : '') + ' · ' + esc(DIFFICULTY_LABEL[state.difficulty] || '') + '</span>' +
      '<h2>' + esc(verdict) + '</h2>' +
      '<p class="results__sub">' + state.correct + ' из ' + state.answered + ' правильных · +' + state.roundXp + ' XP</p>' +
      '<div class="results__score" style="--p:' + accuracy + '"><span>' + accuracy + '%<small>точность</small></span></div>' +
      '<div class="results__grid">' +
      '<div class="result-metric"><span>очки</span><strong>' + state.score + '</strong></div>' +
      '<div class="result-metric"><span>серия</span><strong>' + state.roundBest + '</strong></div>' +
      '<div class="result-metric"><span>ответы</span><strong>' + state.correct + '/' + state.answered + '</strong></div>' +
      '</div>' +
      '<div class="results__actions">' +
      '<button class="primary-btn" type="button" data-action="again">Ещё раунд →</button>' +
      '<button class="soft-btn" type="button" data-action="copy">Скопировать результат</button>' +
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
      toast('В сложном режиме подсказки отключены');
      return;
    }
    state.hintUsed = true;
    syncHintButton();
    Sound.hint();

    const feedback = $('#feedback');
    feedback.className = 'feedback';
    feedback.innerHTML =
      '<div class="feedback__icon" style="background:color-mix(in srgb, var(--accent) 16%, transparent);color:var(--accent)">💡</div>' +
      '<div class="feedback__text"><strong>Подсказка</strong><p>' + esc(state.current.hint || 'Присмотритесь к твёрдости соседей.') + '</p></div>' +
      '<span class="hint-cost">награда ×0,5</span>';
    feedback.hidden = false;
  }

  /* ---------------- результаты: действия ---------------- */
  function copyResult() {
    const mode = GameModes.get(state.mode);
    const accuracy = state.answered ? Math.round((state.correct / state.answered) * 100) : 0;
    const text = 'LineMoosa · ' + (mode ? mode.name : '') + ': ' + state.score + ' очков, ' +
      accuracy + '% точности, серия ' + state.roundBest + ' · уровень ' + levelInfo(stats.xp).level;
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () {
        toast('Результат скопирован');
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
        toast('Результат скопирован');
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
    const titles = { themes: 'Атмосфера', settings: 'Правила игры', stats: 'Статистика', about: 'О проекте' };
    const title = $('#drawerTitle');
    if (title) title.textContent = titles[tab] || 'Настройки';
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
  function bindEvents() {
    /* режимы */
    $('#modes').addEventListener('click', function (event) {
      const chip = event.target.closest('[data-mode]');
      if (!chip) return;
      const modeId = chip.dataset.mode;
      const mode = GameModes.get(modeId);
      if (!mode) return;
      state.mode = modeId;
      Store.set(KEYS.mode, modeId);
      updateModeChips();
      Sound.click();
      if (mode.kind === 'study') {
        enterStudy();
      } else if (mode.kind === 'config') {
        enterGuessSetup();
      } else {
        startRound();
      }
    });

    /* ответы */
    $('#options').addEventListener('click', function (event) {
      const option = event.target.closest('.option');
      if (!option) return;
      choose(Number(option.dataset.i));
    });

    /* дальше */
    $('#feedback').addEventListener('click', function (event) {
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
      const mineral = event.target.closest('[data-study-mineral]');
      if (mineral) {
        Sound.click();
        openStudyDetail('mineral', mineral.dataset.studyMineral);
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
      if (event.target.closest('[data-guess-start]')) {
        Sound.click();
        startRound(true);
        toast('Раунд «Угадай по описанию» начат');
        return;
      }

      const action = event.target.closest('[data-action]');
      if (!action) return;
      if (action.dataset.action === 'again') {
        Sound.click();
        startRound(state.mode === 'guess' ? true : undefined);
      } else if (action.dataset.action === 'copy') {
        copyResult();
      }
    });

    /* поиск и фильтры справочника, настройки «Угадая» */
    $('#qBody').addEventListener('input', function (event) {
      const el = event.target;
      if (el.matches('[data-study-search]')) {
        state.studyQuery = el.value;
        updateStudyLists();
      } else if (el.matches('[data-study-rock-search]')) {
        state.studyRockQuery = el.value;
        updateStudyLists();
      }
    });

    $('#qBody').addEventListener('change', function (event) {
      const el = event.target;
      if (el.matches('[data-study-group]')) {
        state.studyGroup = el.value;
        updateStudyLists();
      } else if (el.matches('[data-study-scope]')) {
        state.studyScope = el.value;
        updateStudyLists();
      } else if (el.matches('[data-study-rock-type]')) {
        state.studyRockType = el.value;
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
      toast('Акцент сброшен к теме');
      Sound.click();
    });

    /* звук и рестарт */
    $('#btnSound').addEventListener('click', function () {
      const next = Settings.get('sound') !== false ? false : true;
      Settings.set('sound', next);
      if (next) Sound.click();
      toast(next ? 'Звук включён' : 'Звук выключен');
    });

    $('#btnRestart').addEventListener('click', function () {
      Sound.click();
      startRound(state.mode === 'guess' ? true : undefined);
      toast('Новый раунд');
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
      if (!window.confirm('Сбросить всю статистику? Это действие нельзя отменить.')) return;
      stats = freshStats();
      saveStats();
      state.streak = 0;
      renderStats();
      updateSoundButton();
      toast('Статистика сброшена');
      Sound.click();
    });

    /* клавиатура */
    document.addEventListener('keydown', function (event) {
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

      if (/^[1-9]$/.test(event.key) && state.roundActive && !state.answeredFlag) {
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
        startRound(state.mode === 'guess' ? true : undefined);
        toast('Новый раунд');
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

  /* ---------------- запуск ---------------- */
  function init() {
    document.body.dataset.motion = Settings.get('motion') || 'full';
    applyTheme(activeThemeId, false);
    buildThemeGrid();
    buildModeChips();
    buildScale();
    buildSettingsForm();
    updateSoundButton();
    updateRefLock();
    Sound.setEnabled(Settings.get('sound') !== false);
    Sound.setVolume(Settings.get('volume'));

    bindEvents();
    renderStats();
    startRound();

    window.addEventListener('resize', function () {
      if (window.innerWidth < 700) {
        // на узких экранах настройки могут оказаться под вопросом — ничего не ломаем
      }
    });
  }

  /* ---------------- публичный API ---------------- */
  window.LineMoosa = {
    version: '1.2.0',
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
