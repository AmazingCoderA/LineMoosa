/* ============================================================
   LineMoosa · реестр тем
   Новая тема: ThemeKit.register({ id, label, vibe, scheme, bg, tokens })
   ============================================================ */
(function () {
  'use strict';

  const TOKEN_KEYS = [
    '--bg', '--bg-2', '--panel', '--panel-2', '--line',
    '--ink', '--muted', '--accent', '--accent-2', '--accent-ink',
    '--good', '--bad', '--orb-1', '--orb-2', '--orb-3',
    '--shadow', '--grain', '--font-display'
  ];

  const AURORA_TOKENS = {
    '--bg': '#070b18',
    '--bg-2': '#0c1329',
    '--panel': 'rgba(19, 27, 52, 0.58)',
    '--panel-2': 'rgba(28, 38, 72, 0.82)',
    '--line': 'rgba(160, 180, 255, 0.15)',
    '--ink': '#eef2ff',
    '--muted': '#99a5ce',
    '--accent': '#7c5cff',
    '--accent-2': '#2ee6a8',
    '--accent-ink': '#ffffff',
    '--good': '#3ee08a',
    '--bad': '#ff5d7a',
    '--orb-1': '#4b2cff',
    '--orb-2': '#00d6b2',
    '--orb-3': '#ff3fbf',
    '--shadow': 'rgba(2, 6, 20, 0.55)',
    '--grain': '0.06',
    '--font-display': '"Segoe UI Variable Display", "Segoe UI", system-ui, sans-serif'
  };

  const themes = new Map();
  let currentId = null;

  function register(def) {
    if (!def || !def.id || !def.label) throw new Error('ThemeKit: тема должна иметь id и label');
    const theme = {
      id: def.id,
      label: def.label,
      vibe: def.vibe || '',
      scheme: def.scheme || 'dark',
      bg: def.bg || 'blobs',
      tokens: Object.assign({}, AURORA_TOKENS, def.tokens || {})
    };
    themes.set(theme.id, theme);
    if (theme.id === currentId) apply(theme.id);
    window.dispatchEvent(new CustomEvent('linemoosa:themes-schema', { detail: theme }));
    return theme;
  }

  function list() {
    return Array.from(themes.values());
  }

  function get(id) {
    return themes.get(id) || null;
  }

  function apply(id) {
    const theme = themes.get(id) || themes.get('aurora');
    if (!theme) return null;
    const root = document.documentElement;

    TOKEN_KEYS.forEach(function (key) {
      if (!(key in theme.tokens)) root.style.removeProperty(key);
    });
    Object.keys(theme.tokens).forEach(function (key) {
      root.style.setProperty(key, theme.tokens[key]);
    });

    root.dataset.theme = theme.id;
    root.style.colorScheme = theme.scheme;
    if (document.body) document.body.dataset.bg = theme.bg;

    const meta = document.getElementById('metaTheme');
    if (meta) meta.setAttribute('content', theme.tokens['--bg']);

    currentId = theme.id;
    window.dispatchEvent(new CustomEvent('linemoosa:theme', { detail: theme }));
    return theme;
  }

  function current() {
    return currentId ? themes.get(currentId) : null;
  }

  function preview(theme) {
    const t = theme.tokens;
    return 'linear-gradient(135deg, ' + t['--bg'] + ' 0%, ' + t['--bg-2'] + ' 48%, ' +
      t['--orb-1'] + ' 82%, ' + t['--accent'] + ' 130%)';
  }

  /* ---- базовая коллекция ---- */
  register({
    id: 'aurora', label: 'Аврора', vibe: 'полярное сияние', scheme: 'dark', bg: 'blobs',
    tokens: AURORA_TOKENS
  });
  register({
    id: 'neon', label: 'Неон', vibe: 'киберпанк-клуб', scheme: 'dark', bg: 'grid',
    tokens: {
      '--bg': '#05030a', '--bg-2': '#0e0619',
      '--panel': 'rgba(20, 9, 34, 0.6)', '--panel-2': 'rgba(32, 14, 54, 0.85)',
      '--line': 'rgba(255, 64, 220, 0.18)',
      '--ink': '#fdf2ff', '--muted': '#b394c7',
      '--accent': '#ff2fd6', '--accent-2': '#22e6ff', '--accent-ink': '#1a0018',
      '--good': '#8dff5a', '--bad': '#ff4d6d',
      '--orb-1': '#ff00b8', '--orb-2': '#00e5ff', '--orb-3': '#7a00ff',
      '--shadow': 'rgba(8, 0, 18, 0.6)', '--grain': '0.04'
    }
  });
  register({
    id: 'vapor', label: 'Вейпорвейв', vibe: 'закат 1984', scheme: 'dark', bg: 'sun',
    tokens: {
      '--bg': '#150a30', '--bg-2': '#2b1156',
      '--panel': 'rgba(44, 23, 82, 0.55)', '--panel-2': 'rgba(60, 33, 104, 0.85)',
      '--line': 'rgba(255, 113, 206, 0.22)',
      '--ink': '#fff1ff', '--muted': '#c3a6e6',
      '--accent': '#ff71ce', '--accent-2': '#01cdfe', '--accent-ink': '#260625',
      '--good': '#05ffa1', '--bad': '#ff4f7b',
      '--orb-1': '#ff71ce', '--orb-2': '#01cdfe', '--orb-3': '#b967ff',
      '--shadow': 'rgba(16, 3, 40, 0.6)', '--grain': '0.05'
    }
  });
  register({
    id: 'lava', label: 'Лава', vibe: 'магма и пепел', scheme: 'dark', bg: 'lava',
    tokens: {
      '--bg': '#130705', '--bg-2': '#220c06',
      '--panel': 'rgba(44, 18, 12, 0.6)', '--panel-2': 'rgba(62, 25, 16, 0.85)',
      '--line': 'rgba(255, 120, 40, 0.2)',
      '--ink': '#ffece3', '--muted': '#c79a8a',
      '--accent': '#ff6b1a', '--accent-2': '#ffc145', '--accent-ink': '#1c0800',
      '--good': '#7ee787', '--bad': '#ff3b30',
      '--orb-1': '#ff3d00', '--orb-2': '#ffb300', '--orb-3': '#8a1c00',
      '--shadow': 'rgba(16, 3, 0, 0.65)', '--grain': '0.07'
    }
  });
  register({
    id: 'ocean', label: 'Океан', vibe: 'глубина и волны', scheme: 'dark', bg: 'waves',
    tokens: {
      '--bg': '#03121a', '--bg-2': '#062532',
      '--panel': 'rgba(8, 36, 49, 0.55)', '--panel-2': 'rgba(11, 48, 65, 0.85)',
      '--line': 'rgba(56, 189, 248, 0.18)',
      '--ink': '#e6fbff', '--muted': '#86b7c9',
      '--accent': '#22d3ee', '--accent-2': '#3b82f6', '--accent-ink': '#001a22',
      '--good': '#34d399', '--bad': '#fb7185',
      '--orb-1': '#0891b2', '--orb-2': '#2563eb', '--orb-3': '#14b8a6',
      '--shadow': 'rgba(0, 10, 18, 0.55)', '--grain': '0.05'
    }
  });
  register({
    id: 'forest', label: 'Лес', vibe: 'мох и светлячки', scheme: 'dark', bg: 'stars',
    tokens: {
      '--bg': '#07130c', '--bg-2': '#0d2215',
      '--panel': 'rgba(15, 40, 25, 0.55)', '--panel-2': 'rgba(21, 54, 35, 0.85)',
      '--line': 'rgba(163, 230, 53, 0.16)',
      '--ink': '#f0fff4', '--muted': '#96b8a2',
      '--accent': '#a3e635', '--accent-2': '#10b981', '--accent-ink': '#0a1707',
      '--good': '#4ade80', '--bad': '#ff6b6b',
      '--orb-1': '#2f7d32', '--orb-2': '#84cc16', '--orb-3': '#0d9488',
      '--shadow': 'rgba(0, 12, 5, 0.55)', '--grain': '0.07'
    }
  });
  register({
    id: 'matrix', label: 'Матрица', vibe: 'цифровой дождь', scheme: 'dark', bg: 'scan',
    tokens: {
      '--bg': '#010604', '--bg-2': '#03120a',
      '--panel': 'rgba(2, 22, 11, 0.66)', '--panel-2': 'rgba(3, 32, 16, 0.88)',
      '--line': 'rgba(57, 255, 136, 0.2)',
      '--ink': '#d8ffe6', '--muted': '#74b58c',
      '--accent': '#39ff88', '--accent-2': '#00ffc8', '--accent-ink': '#001a0c',
      '--good': '#39ff88', '--bad': '#ff5c5c',
      '--orb-1': '#00ff88', '--orb-2': '#008f4c', '--orb-3': '#00bfa5',
      '--shadow': 'rgba(0, 8, 3, 0.7)', '--grain': '0.09',
      '--font-display': '"Cascadia Code", "Consolas", ui-monospace, monospace'
    }
  });
  register({
    id: 'solar', label: 'Солар', vibe: 'тёплый полдень', scheme: 'light', bg: 'sun',
    tokens: {
      '--bg': '#fff6e9', '--bg-2': '#ffe3bd',
      '--panel': 'rgba(255, 255, 255, 0.62)', '--panel-2': 'rgba(255, 255, 255, 0.9)',
      '--line': 'rgba(146, 84, 20, 0.16)',
      '--ink': '#2c1a0b', '--muted': '#8a6a4f',
      '--accent': '#f97316', '--accent-2': '#eab308', '--accent-ink': '#2a1300',
      '--good': '#16a34a', '--bad': '#dc2626',
      '--orb-1': '#ffb703', '--orb-2': '#fb8500', '--orb-3': '#ffd6a5',
      '--shadow': 'rgba(120, 60, 10, 0.16)', '--grain': '0.05'
    }
  });
  register({
    id: 'paper', label: 'Бумага', vibe: 'старый атлас', scheme: 'light', bg: 'paper',
    tokens: {
      '--bg': '#f6f1e7', '--bg-2': '#ece3d2',
      '--panel': 'rgba(255, 255, 255, 0.66)', '--panel-2': 'rgba(255, 255, 255, 0.92)',
      '--line': 'rgba(59, 46, 32, 0.14)',
      '--ink': '#211c16', '--muted': '#7c7263',
      '--accent': '#2f6f5e', '--accent-2': '#b4552d', '--accent-ink': '#ffffff',
      '--good': '#2f7d4f', '--bad': '#c0392b',
      '--orb-1': '#d9cbb3', '--orb-2': '#c2d4c7', '--orb-3': '#e7d2b8',
      '--shadow': 'rgba(70, 50, 20, 0.12)', '--grain': '0.08',
      '--font-display': 'Georgia, "Times New Roman", serif'
    }
  });
  register({
    id: 'candy', label: 'Карамель', vibe: 'пастельный сахар', scheme: 'light', bg: 'blobs',
    tokens: {
      '--bg': '#fff0f8', '--bg-2': '#e6f3ff',
      '--panel': 'rgba(255, 255, 255, 0.6)', '--panel-2': 'rgba(255, 255, 255, 0.88)',
      '--line': 'rgba(214, 80, 150, 0.16)',
      '--ink': '#33112e', '--muted': '#9a7391',
      '--accent': '#ff4fa3', '--accent-2': '#5b8cff', '--accent-ink': '#ffffff',
      '--good': '#12b886', '--bad': '#e0315c',
      '--orb-1': '#ffb3d9', '--orb-2': '#b3d4ff', '--orb-3': '#fff3a3',
      '--shadow': 'rgba(120, 30, 90, 0.14)', '--grain': '0.045'
    }
  });
  register({
    id: 'ice', label: 'Лёд', vibe: 'арктический день', scheme: 'light', bg: 'waves',
    tokens: {
      '--bg': '#edf7ff', '--bg-2': '#d9ecff',
      '--panel': 'rgba(255, 255, 255, 0.6)', '--panel-2': 'rgba(255, 255, 255, 0.9)',
      '--line': 'rgba(30, 90, 140, 0.14)',
      '--ink': '#0b2740', '--muted': '#5d7a94',
      '--accent': '#0284c7', '--accent-2': '#06b6d4', '--accent-ink': '#ffffff',
      '--good': '#0d9488', '--bad': '#e11d48',
      '--orb-1': '#bae6fd', '--orb-2': '#a5f3fc', '--orb-3': '#c7d2fe',
      '--shadow': 'rgba(20, 60, 100, 0.14)', '--grain': '0.04'
    }
  });
  register({
    id: 'mono', label: 'Моно', vibe: 'чистый графит', scheme: 'dark', bg: 'grain',
    tokens: {
      '--bg': '#0a0a0a', '--bg-2': '#161616',
      '--panel': 'rgba(255, 255, 255, 0.05)', '--panel-2': 'rgba(255, 255, 255, 0.09)',
      '--line': 'rgba(255, 255, 255, 0.14)',
      '--ink': '#fafafa', '--muted': '#a3a3a3',
      '--accent': '#f5f5f5', '--accent-2': '#8a8a8a', '--accent-ink': '#111111',
      '--good': '#d4d4d4', '--bad': '#737373',
      '--orb-1': '#333333', '--orb-2': '#555555', '--orb-3': '#222222',
      '--shadow': 'rgba(0, 0, 0, 0.7)', '--grain': '0.1'
    }
  });
  register({
    id: 'retro', label: 'Ретро', vibe: 'плёнка 70-х', scheme: 'dark', bg: 'sun',
    tokens: {
      '--bg': '#1c120b', '--bg-2': '#2c1a10',
      '--panel': 'rgba(54, 32, 20, 0.58)', '--panel-2': 'rgba(72, 43, 27, 0.86)',
      '--line': 'rgba(255, 170, 90, 0.18)',
      '--ink': '#ffe9d6', '--muted': '#c7a389',
      '--accent': '#ff8a3d', '--accent-2': '#4ecdc4', '--accent-ink': '#241006',
      '--good': '#9ccc65', '--bad': '#ef5350',
      '--orb-1': '#ff8a3d', '--orb-2': '#4ecdc4', '--orb-3': '#ffd166',
      '--shadow': 'rgba(18, 8, 2, 0.6)', '--grain': '0.08',
      '--font-display': '"Palatino Linotype", Palatino, Georgia, serif'
    }
  });
  register({
    id: 'obsidian', label: 'Обсидиан', vibe: 'золото на камне', scheme: 'dark', bg: 'stars',
    tokens: {
      '--bg': '#060607', '--bg-2': '#101012',
      '--panel': 'rgba(22, 22, 24, 0.62)', '--panel-2': 'rgba(30, 30, 33, 0.88)',
      '--line': 'rgba(212, 175, 55, 0.18)',
      '--ink': '#f4f0e4', '--muted': '#a49d8c',
      '--accent': '#d4af37', '--accent-2': '#f0e6c8', '--accent-ink': '#1a1405',
      '--good': '#9bbf6a', '--bad': '#d96c5f',
      '--orb-1': '#d4af37', '--orb-2': '#6b5a24', '--orb-3': '#3a3a3a',
      '--shadow': 'rgba(0, 0, 0, 0.65)', '--grain': '0.07',
      '--font-display': '"Palatino Linotype", Palatino, Georgia, serif'
    }
  });

  window.ThemeKit = {
    register: register,
    list: list,
    get: get,
    apply: apply,
    current: current,
    preview: preview,
    tokens: TOKEN_KEYS,
    base: AURORA_TOKENS
  };
})();
