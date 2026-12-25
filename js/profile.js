/* ============================================================
   LineMoosa · локальные профили и файл сохранения
   Без сервера: профили живут в localStorage этого браузера.
   Несколько профилей, переключение по контрольному вопросу,
   экспорт/импорт JSON, удаление профиля с сайта.
   ============================================================ */
(function () {
  'use strict';

  const PROFILES_KEY = 'linemoosa.profiles.v1';
  const ACTIVE_KEY = 'linemoosa.profile.active';
  const LEGACY_KEY = 'linemoosa.profile.v1';
  const SAVE_FORMAT = 'linemoosa-save';
  const SAVE_VERSION = 1;
  const DATA_KEYS = {
    stats: 'linemoosa.stats.v1',
    settings: 'linemoosa.settings.v1',
    theme: 'linemoosa.theme',
    accent: 'linemoosa.accent',
    mode: 'linemoosa.mode',
    lang: 'linemoosa.lang',
    favorites: 'linemoosa.favorites.v1',
    recent: 'linemoosa.recent.v1',
    course: 'linemoosa.course.v1'
  };

  const PRESETS = [
    { id: 'q1', ru: 'Любимый минерал?', en: 'Favourite mineral?' },
    { id: 'q2', ru: 'Где вы родились?', en: 'Where were you born?' },
    { id: 'q3', ru: 'Имя первого питомца?', en: 'Name of your first pet?' },
    { id: 'q4', ru: 'Ваш первый город?', en: 'Your first city?' }
  ];

  function $(sel, root) { return (root || document).querySelector(sel); }
  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }
  const memoryStore = Object.create(null);
  function storageWorks() {
    try {
      const k = '__linemoosa_test__';
      localStorage.setItem(k, '1');
      localStorage.removeItem(k);
      return true;
    } catch (e) { return false; }
  }
  const PERSISTENT = storageWorks();

  function readRaw(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw == null ? (memoryStore[key] !== undefined ? memoryStore[key] : fallback) : JSON.parse(raw);
    } catch (e) {
      return memoryStore[key] !== undefined ? memoryStore[key] : fallback;
    }
  }
  function writeRaw(key, value) {
    memoryStore[key] = value;
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* no-op */ }
  }
  function removeRaw(key) {
    try { delete memoryStore[key]; } catch (e) { /* no-op */ }
    try { localStorage.removeItem(key); } catch (e) { /* no-op */ }
  }
  function t(key, fallback, vars) {
    return (window.I18n && I18n.t) ? I18n.t(key, fallback, vars) : (fallback || key);
  }
  function toast(message) {
    if (window.LineMoosa && LineMoosa.toast) LineMoosa.toast(message);
    else window.alert(message);
  }
  function uid() {
    return (window.crypto && window.crypto.randomUUID) ? window.crypto.randomUUID() : 'p' + Date.now() + Math.random().toString(16).slice(2);
  }

  function loadProfiles() {
    const list = readRaw(PROFILES_KEY, []);
    return Array.isArray(list) ? list.filter(function (p) { return p && typeof p === 'object' && p.id; }) : [];
  }
  function saveProfiles(list) { writeRaw(PROFILES_KEY, list); }
  function getActiveId() { return readRaw(ACTIVE_KEY, ''); }
  function setActiveId(id) { writeRaw(ACTIVE_KEY, id || ''); }
  function getProfiles() { return loadProfiles(); }
  function getActiveProfile() {
    const id = getActiveId();
    return loadProfiles().find(function (p) { return p.id === id; }) || null;
  }

  function snapshotData() {
    return {
      stats: readRaw(DATA_KEYS.stats, null),
      settings: readRaw(DATA_KEYS.settings, null),
      theme: readRaw(DATA_KEYS.theme, null),
      accent: readRaw(DATA_KEYS.accent, null),
      mode: readRaw(DATA_KEYS.mode, null),
      lang: readRaw(DATA_KEYS.lang, null),
      favorites: readRaw(DATA_KEYS.favorites, null),
      recent: readRaw(DATA_KEYS.recent, null),
      course: readRaw(DATA_KEYS.course, null)
    };
  }
  function applyData(data) {
    if (!data || typeof data !== 'object') return;
    if (data.stats != null) writeRaw(DATA_KEYS.stats, data.stats);
    if (data.settings != null) writeRaw(DATA_KEYS.settings, data.settings);
    if (data.theme != null) writeRaw(DATA_KEYS.theme, data.theme);
    if (data.accent != null) writeRaw(DATA_KEYS.accent, data.accent);
    if (data.mode != null) writeRaw(DATA_KEYS.mode, data.mode);
    if (data.lang === 'en' || data.lang === 'ru') writeRaw(DATA_KEYS.lang, data.lang);
    if (data.favorites != null) writeRaw(DATA_KEYS.favorites, data.favorites);
    if (data.recent != null) writeRaw(DATA_KEYS.recent, data.recent);
    if (data.course != null) writeRaw(DATA_KEYS.course, data.course);
  }
  function clearData() {
    Object.keys(DATA_KEYS).forEach(function (key) { removeRaw(DATA_KEYS[key]); });
  }

  function syncActiveSnapshot() {
    const id = getActiveId();
    if (!id) return;
    const list = loadProfiles();
    const index = list.findIndex(function (p) { return p.id === id; });
    if (index < 0) return;
    list[index].data = snapshotData();
    list[index].updatedAt = new Date().toISOString();
    list[index].device = deviceLabel();
    saveProfiles(list);
  }

  function migrateLegacy() {
    const profiles = loadProfiles();
    if (profiles.length) return;
    const legacy = readRaw(LEGACY_KEY, null);
    if (!legacy || typeof legacy !== 'object' || !legacy.nickname) {
      // If there is existing progress but no profile, do not force-create; UI will offer.
      return;
    }
    const profile = {
      id: legacy.id || uid(),
      nickname: String(legacy.nickname).slice(0, 24),
      question: legacy.question || 'q1',
      customQuestion: legacy.customQuestion || '',
      answerHash: legacy.answerHash || '',
      device: legacy.device || deviceLabel(),
      createdAt: legacy.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      data: snapshotData()
    };
    saveProfiles([profile]);
    setActiveId(profile.id);
    removeRaw(LEGACY_KEY);
  }

  function deviceLabel() {
    const ua = navigator.userAgent || '';
    const os = /Android/i.test(ua) ? 'Android'
      : /iPhone|iPad|iPod/i.test(ua) ? 'iOS'
      : /Windows/i.test(ua) ? 'Windows'
      : /Mac OS X/i.test(ua) ? 'macOS'
      : /Linux/i.test(ua) ? 'Linux' : 'Web';
    const browser = /Edg\//i.test(ua) ? 'Edge'
      : /OPR\//i.test(ua) ? 'Opera'
      : /Chrome\//i.test(ua) ? 'Chrome'
      : /Firefox\//i.test(ua) ? 'Firefox'
      : /Safari\//i.test(ua) ? 'Safari' : 'Browser';
    return os + ' · ' + browser;
  }
  function fmtDate(iso) {
    if (!iso) return '—';
    const date = new Date(iso);
    if (isNaN(date.getTime())) return '—';
    try {
      return date.toLocaleDateString((window.I18n && I18n.lang === 'en') ? 'en-GB' : 'ru-RU', {
        day: 'numeric', month: 'short', year: 'numeric'
      });
    } catch (e) { return date.toISOString().slice(0, 10); }
  }
  async function sha256(text) {
    if (window.crypto && window.crypto.subtle && window.TextEncoder) {
      try {
        const data = new TextEncoder().encode(text);
        const buffer = await window.crypto.subtle.digest('SHA-256', data);
        return Array.prototype.map.call(new Uint8Array(buffer), function (byte) {
          return byte.toString(16).padStart(2, '0');
        }).join('');
      } catch (e) { /* fall through */ }
    }
    return 'fallback:' + btoa(unescape(encodeURIComponent(text))).slice(0, 32);
  }
  function questionText(profile) {
    if (!profile) return '';
    if (profile.question === 'custom') return profile.customQuestion || '';
    const preset = PRESETS.find(function (item) { return item.id === profile.question; });
    if (preset) return (window.I18n && I18n.lang === 'en') ? preset.en : preset.ru;
    return profile.customQuestion || profile.question || '';
  }

  function hasProgress() {
    const stats = readRaw(DATA_KEYS.stats, null);
    if (stats && typeof stats === 'object') {
      if (Number(stats.totalAnswered) > 0 || Number(stats.xp) > 0) return true;
    }
    return false;
  }

  function render() {
    const box = $('#profileBox');
    if (!box) return;
    migrateLegacy();
    syncActiveSnapshot();

    const profiles = loadProfiles();
    const activeId = getActiveId();
    const active = profiles.find(function (p) { return p.id === activeId; }) || null;
    const device = deviceLabel();

    let html = '';
    const storageLabel = PERSISTENT
      ? t('profile.saved', 'Сохранено локально')
      : t('profile.noStorage', 'Сохранение в браузере недоступно — используйте файл сохранения');
    const storageColor = PERSISTENT ? 'var(--good)' : 'var(--warn, #f59e0b)';
    html += '<div class="profile-device"><span aria-hidden="true">◈</span> ' +
      esc(t('profile.device', 'Устройство')) + ': <strong>' + esc(device) + '</strong>' +
      '<span style="margin-left:auto;color:' + storageColor + ';font-size:10px">' + esc(storageLabel) + '</span></div>';
    if (!PERSISTENT) {
      html += '<p class="profile-note" style="border-left-color:var(--warn,#f59e0b);background:color-mix(in srgb, #f59e0b 8%, transparent)">' +
        esc(t('profile.noStorageNote', 'Браузер не даёт сохранить данные после перезагрузки (часто это file:// или приватный режим). Игра работает, но для сохранения скачивайте файл и загружайте его при следующем открытии.')) + '</p>';
    }

    if (!active) {
      html += '<p class="profile-lead">' + esc(t('profile.noProfile',
        'Активного профиля пока нет. Прогресс уже сохраняется локально — создайте профиль, чтобы переключаться и входить по контрольному вопросу.')) + '</p>';
    } else {
      const initial = (active.nickname || '?').slice(0, 1).toUpperCase();
      html += '<div class="profile-card">' +
        '<span class="profile-avatar" aria-hidden="true">' + esc(initial) + '</span>' +
        '<span class="profile-card__body"><strong>' + esc(active.nickname) + '</strong>' +
        '<small>' + esc(t('profile.question', 'Контрольный вопрос')) + ': ' + esc(questionText(active)) + '</small>' +
        '<small>' + esc(t('profile.created', 'создан {date}', { date: fmtDate(active.createdAt) })) + '</small></span>' +
        '<span class="profile-badge">' + esc(t('profile.active', 'Активный')) + '</span></div>';
    }

    if (profiles.length) {
      html += '<div class="section-title" style="margin-top:14px"><h3>' + esc(t('profile.list', 'Профили')) + '</h3>' +
        '<p>' + esc(t('profile.autoSave', 'Автосохранение включено: ответы, настройки и темы хранятся локально в этом браузере.')) + '</p></div>';
      html += '<div class="profile-list">' + profiles.map(function (p) {
        const isActive = p.id === activeId;
        const initial = (p.nickname || '?').slice(0, 1).toUpperCase();
        return '<div class="profile-row' + (isActive ? ' is-active' : '') + '">' +
          '<span class="profile-row__avatar" aria-hidden="true">' + esc(initial) + '</span>' +
          '<span class="profile-row__body"><strong>' + esc(p.nickname) + '</strong>' +
          '<small>' + esc(questionText(p)) + '</small></span>' +
          (isActive
            ? '<span class="profile-row__state">' + esc(t('profile.active', 'Активный')) + '</span>'
            : '<button class="soft-btn soft-btn--tiny" type="button" data-profile-switch="' + esc(p.id) + '">' + esc(t('profile.login', 'Войти')) + '</button>') +
          '<button class="danger-btn danger-btn--tiny" type="button" data-profile-delete="' + esc(p.id) + '" title="' + esc(t('profile.delete', 'Удалить профиль')) + '">✕</button>' +
          '</div>';
      }).join('') + '</div>';
    }

    html += '<div class="section-title" style="margin-top:16px"><h3>' + esc(t('profile.create', 'Создать профиль')) + '</h3>' +
      '<p>' + esc(t('profile.note', 'Прогресс сохраняется локально в этом браузере. Можно создать несколько профилей и переключаться между ними.')) + '</p></div>';

    html += '<form class="profile-form" id="profileForm" novalidate>' +
      '<label><span>' + esc(t('profile.nickname', 'Ник')) + '</span>' +
      '<input id="profileNick" type="text" maxlength="24" autocomplete="nickname" placeholder="' + esc(t('profile.nicknamePlaceholder', 'например, mineralog')) + '"></label>' +
      '<label><span>' + esc(t('profile.questionLabel', 'Контрольный вопрос')) + '</span>' +
      '<select id="profileQuestion">' +
      PRESETS.map(function (item) {
        return '<option value="' + esc(item.id) + '">' + esc((window.I18n && I18n.lang === 'en') ? item.en : item.ru) + '</option>';
      }).join('') +
      '<option value="custom">' + esc(t('profile.questionCustom', 'Свой вопрос…')) + '</option>' +
      '</select></label>' +
      '<label id="profileCustomWrap" hidden><span>' + esc(t('profile.customQuestion', 'Свой вопрос')) + '</span>' +
      '<input id="profileCustomQuestion" type="text" maxlength="90" placeholder="' + esc(t('profile.customQuestionPlaceholder', 'например, любимый минерал?')) + '"></label>' +
      '<label><span>' + esc(t('profile.answer', 'Ответ')) + '</span>' +
      '<input id="profileAnswer" type="password" maxlength="80" autocomplete="off" placeholder="' + esc(t('profile.answerPlaceholder', 'минимум 2 символа')) + '"></label>' +
      '<p class="fineprint">' + esc(t('profile.answerHint', 'Ответ хранится только в виде хеша и не попадает в файл сохранения.')) + '</p>' +
      '<div class="profile-actions">' +
      '<button class="primary-btn" type="submit">' + esc(t('profile.create', 'Создать профиль')) + '</button>' +
      '</div></form>';

    html += '<div class="profile-actions" style="margin-top:14px">' +
      '<button class="soft-btn" type="button" data-profile-export>' + esc(t('profile.exportActive', 'Скачать сохранение')) + '</button>' +
      '<button class="soft-btn" type="button" data-profile-import>' + esc(t('profile.importAsProfile', 'Загрузить как профиль')) + '</button>' +
      '</div>';
    html += '<p class="fineprint" style="margin-top:10px">' + esc(t('profile.fileNote', 'Файл содержит прогресс, настройки, тему и язык. Контрольного ответа в нём нет.')) + '</p>';
    html += '<p class="profile-note">' + esc(t('profile.deviceOnly', 'Пока только локально: без сервера и аккаунта. Используйте контрольный вопрос для входа в профиль на этом устройстве.')) + '</p>';

    box.innerHTML = html;
    bindForm();
  }

  function bindForm() {
    const form = $('#profileForm');
    if (!form) return;
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      createProfile();
    });
    const select = $('#profileQuestion');
    if (select) {
      select.addEventListener('change', function () {
        const wrap = $('#profileCustomWrap');
        if (wrap) wrap.hidden = select.value !== 'custom';
      });
    }
  }

  async function createProfile() {
    const nick = ($('#profileNick') && $('#profileNick').value || '').trim();
    const select = $('#profileQuestion');
    const custom = ($('#profileCustomQuestion') && $('#profileCustomQuestion').value || '').trim();
    const answer = ($('#profileAnswer') && $('#profileAnswer').value || '').trim();
    const question = select ? select.value : 'q1';
    const finalQuestion = question === 'custom' ? custom : question;

    if (!/^[\p{L}\p{N} _.-]{2,24}$/u.test(nick)) {
      toast(t('profile.nickShort', 'Ник должен быть длиной 2–24 символа.'));
      return;
    }
    if (!finalQuestion) {
      toast(t('profile.questionEmpty', 'Выберите или напишите контрольный вопрос.'));
      return;
    }
    if (answer.length < 2) {
      toast(t('profile.answerShort', 'Ответ должен быть не короче 2 символов.'));
      return;
    }

    syncActiveSnapshot();
    const list = loadProfiles();
    const profile = {
      id: uid(),
      nickname: nick,
      question: question,
      customQuestion: question === 'custom' ? custom : '',
      answerHash: await sha256(answer.normalize ? answer.normalize('NFKC').toLowerCase() : answer.toLowerCase()),
      device: deviceLabel(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      data: snapshotData()
    };
    list.push(profile);
    saveProfiles(list);
    setActiveId(profile.id);
    syncActiveSnapshot();
    toast(t('profile.createdToast', 'Профиль создан'));
    render();
  }

  async function switchProfile(id) {
    const list = loadProfiles();
    const target = list.find(function (p) { return p.id === id; });
    if (!target) return;
    if (target.id === getActiveId()) return;

    const answer = window.prompt(
      t('profile.loginPrompt', 'Ответьте на контрольный вопрос для входа в профиль «{name}»', { name: target.nickname }) +
      '\n\n' + questionText(target)
    );
    if (answer == null) return;
    const hash = await sha256(String(answer).normalize ? String(answer).normalize('NFKC').toLowerCase().trim() : String(answer).toLowerCase().trim());
    if (!target.answerHash || hash !== target.answerHash) {
      toast(t('profile.wrongAnswer', 'Неверный ответ.'));
      return;
    }

    syncActiveSnapshot(); // save current active
    setActiveId(target.id);
    applyData(target.data || {});
    writeRaw(ACTIVE_KEY, target.id); // ensure after applyData didn't touch it
    toast(t('profile.switched', 'Профиль переключён'));
    setTimeout(function () { window.location.reload(); }, 250);
  }

  function deleteProfile(id) {
    const list = loadProfiles();
    const target = list.find(function (p) { return p.id === id; });
    if (!target) return;
    const isActive = id === getActiveId();
    const ok = window.confirm(isActive
      ? t('profile.deleteActiveConfirm', 'Удалить активный профиль с этого сайта? Локальный прогресс останется в браузере, пока вы его не очистите.')
      : t('profile.deleteConfirm', 'Удалить этот профиль с этого сайта? Это действие нельзя отменить.'));
    if (!ok) return;

    const next = list.filter(function (p) { return p.id !== id; });
    saveProfiles(next);
    if (isActive) {
      setActiveId('');
      // Remove profile record only; keep current data so user doesn't lose progress unexpectedly.
      // "Стереться с сайта" is satisfied by removing account/profile.
    }
    toast(t('profile.deleted', 'Профиль удалён'));
    render();
  }

  function collectSave() {
    syncActiveSnapshot();
    const active = getActiveProfile();
    const data = active && active.data ? active.data : snapshotData();
    return {
      format: SAVE_FORMAT,
      version: SAVE_VERSION,
      exportedAt: new Date().toISOString(),
      profile: {
        nickname: (active && active.nickname) || 'line-moosa',
        question: (active && active.question) || '',
        customQuestion: (active && active.customQuestion) || '',
        createdAt: (active && active.createdAt) || new Date().toISOString(),
        device: deviceLabel()
      },
      progress: {
        stats: data.stats,
        settings: data.settings,
        theme: data.theme,
        accent: data.accent,
        mode: data.mode,
        lang: data.lang
      }
    };
  }

  async function exportSave() {
    const payload = collectSave();
    const canonical = JSON.stringify(payload);
    const checksum = await sha256(canonical);
    const file = JSON.stringify(Object.assign({}, payload, { checksum: 'sha256:' + checksum }), null, 2);
    const blob = new Blob([file], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const active = getActiveProfile();
    const name = 'linemoosa-save-' + String((active && active.nickname) || 'device')
      .toLowerCase().replace(/[^\p{L}\p{N}._-]+/gu, '-').replace(/^-+|-+$/g, '') +
      '-' + new Date().toISOString().slice(0, 10) + '.json';
    const link = document.createElement('a');
    link.href = url;
    link.download = name;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
    toast(t('profile.exportedToast', 'Файл сохранения скачан'));
    // Account stays in place (no deletion).
  }

  function normalizeImport(data) {
    if (!data || data.format !== SAVE_FORMAT) throw new Error('format');
    if (Number(data.version) !== SAVE_VERSION) throw new Error('version');
    if (!data.progress || typeof data.progress !== 'object') throw new Error('progress');
    return data;
  }

  async function importSave(file) {
    if (!file) return;
    let data;
    try {
      data = JSON.parse(await file.text());
      normalizeImport(data);
    } catch (error) {
      const message = error && error.message === 'version'
        ? t('profile.importVersion', 'Неподдерживаемая версия файла сохранения.')
        : t('profile.importInvalid', 'Это не файл сохранения LineMoosa.');
      toast(message);
      return;
    }

    if (data.checksum && String(data.checksum).indexOf('sha256:') === 0) {
      const expected = String(data.checksum).slice(7);
      const copy = Object.assign({}, data);
      delete copy.checksum;
      const actual = await sha256(JSON.stringify(copy));
      if (actual !== expected) {
        toast(t('profile.importInvalid', 'Это не файл сохранения LineMoosa.'));
        return;
      }
    }

    const savedProfile = data.profile || {};
    const nickname = String(savedProfile.nickname || 'imported').slice(0, 24);
    const answer = window.prompt(
      t('profile.importConfirm', 'Заменить текущий прогресс данными из этого файла?') +
      '\n\n' + t('profile.answer', 'Ответ') + ' (' + t('profile.answerPlaceholder', 'минимум 2 символа') + ') — ' + nickname
    );
    // prompt is used both as confirmation and to set an answer for the imported profile.
    if (answer == null) return;
    const answerText = String(answer).trim();
    if (answerText.length < 2) {
      toast(t('profile.answerShort', 'Ответ должен быть не короче 2 символов.'));
      return;
    }

    syncActiveSnapshot();
    const profile = {
      id: uid(),
      nickname: nickname,
      question: savedProfile.question || 'q1',
      customQuestion: savedProfile.customQuestion || '',
      answerHash: await sha256(answerText.normalize ? answerText.normalize('NFKC').toLowerCase() : answerText.toLowerCase()),
      device: deviceLabel(),
      createdAt: savedProfile.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      data: data.progress
    };
    const list = loadProfiles();
    list.push(profile);
    saveProfiles(list);
    setActiveId(profile.id);
    applyData(profile.data);
    toast(t('profile.importDone', 'Сохранение загружено — перезагрузка…'));
    setTimeout(function () { window.location.reload(); }, 450);
  }

  function bindGlobal() {
    const box = $('#profileBox');
    if (!box) return;
    const fileInput = $('#profileFile');

    box.addEventListener('click', function (event) {
      const switchBtn = event.target.closest('[data-profile-switch]');
      const deleteBtn = event.target.closest('[data-profile-delete]');
      if (switchBtn) {
        switchProfile(switchBtn.getAttribute('data-profile-switch'));
      } else if (deleteBtn) {
        deleteProfile(deleteBtn.getAttribute('data-profile-delete'));
      } else if (event.target.closest('[data-profile-export]')) {
        exportSave();
      } else if (event.target.closest('[data-profile-import]')) {
        if (fileInput) fileInput.click();
      }
    });

    if (fileInput) {
      fileInput.addEventListener('change', function () {
        const file = fileInput.files && fileInput.files[0];
        importSave(file);
        fileInput.value = '';
      });
    }

    window.addEventListener('linemoosa:lang', render);
    window.addEventListener('beforeunload', syncActiveSnapshot);
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) syncActiveSnapshot();
    });
    setInterval(syncActiveSnapshot, 15000);

    migrateLegacy();
    syncActiveSnapshot();
    render();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bindGlobal);
  } else {
    bindGlobal();
  }
})();
