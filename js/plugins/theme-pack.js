/* ============================================================
   LineMoosa · плагин «Theme Pack»
   Пример расширения: три дополнительные темы.
   Подключён в index.html после js/modes.js и до js/app.js.
   ============================================================ */
(function () {
  'use strict';
  if (!window.ThemeKit) return;

  ThemeKit.register({
    id: 'sakura',
    label: 'Сакура',
    vibe: 'плагин · нежная весна',
    scheme: 'light',
    bg: 'blobs',
    tokens: {
      '--bg': '#fff6f7', '--bg-2': '#ffe0e9',
      '--panel': 'rgba(255, 255, 255, 0.64)', '--panel-2': 'rgba(255, 255, 255, 0.9)',
      '--line': 'rgba(220, 90, 130, 0.16)',
      '--ink': '#3a1622', '--muted': '#a06d7c',
      '--accent': '#e8618c', '--accent-2': '#7c9cf5', '--accent-ink': '#ffffff',
      '--good': '#2fa36b', '--bad': '#d23c5a',
      '--orb-1': '#ffc2d1', '--orb-2': '#ffd9a8', '--orb-3': '#c9d6ff',
      '--shadow': 'rgba(120, 40, 70, 0.13)', '--grain': '0.045',
      '--font-display': 'Georgia, "Times New Roman", serif'
    }
  });

  ThemeKit.register({
    id: 'toxic',
    label: 'Токсик',
    vibe: 'плагин · кислота',
    scheme: 'dark',
    bg: 'grid',
    tokens: {
      '--bg': '#050a04', '--bg-2': '#0a1407',
      '--panel': 'rgba(10, 24, 8, 0.62)', '--panel-2': 'rgba(16, 34, 12, 0.88)',
      '--line': 'rgba(180, 255, 60, 0.18)',
      '--ink': '#efffe0', '--muted': '#96b57a',
      '--accent': '#b6ff2e', '--accent-2': '#00ffd0', '--accent-ink': '#102000',
      '--good': '#8bff3c', '--bad': '#ff5252',
      '--orb-1': '#7cff00', '--orb-2': '#00ffa8', '--orb-3': '#4d7c00',
      '--shadow': 'rgba(0, 10, 0, 0.7)', '--grain': '0.05'
    }
  });

  ThemeKit.register({
    id: 'coffee',
    label: 'Кофе',
    vibe: 'плагин · тёплый вечер',
    scheme: 'dark',
    bg: 'stars',
    tokens: {
      '--bg': '#1a110c', '--bg-2': '#2a1b12',
      '--panel': 'rgba(52, 35, 24, 0.6)', '--panel-2': 'rgba(66, 45, 31, 0.88)',
      '--line': 'rgba(214, 160, 110, 0.18)',
      '--ink': '#f7e8d7', '--muted': '#c2a68b',
      '--accent': '#d9a066', '--accent-2': '#8ab17d', '--accent-ink': '#241508',
      '--good': '#9ec27a', '--bad': '#e06c5a',
      '--orb-1': '#b5713a', '--orb-2': '#6f8f55', '--orb-3': '#e8c39e',
      '--shadow': 'rgba(12, 5, 2, 0.65)', '--grain': '0.07',
      '--font-display': 'Georgia, "Times New Roman", serif'
    }
  });
})();
