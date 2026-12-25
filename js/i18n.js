/* ============================================================
   LineMoosa · i18n (Russian by default, English optional)
   Русский — язык по умолчанию, английский включается кнопкой.
   ============================================================ */
(function () {
  'use strict';

  const STORAGE_KEY = 'linemoosa.lang';
  const SUPPORTED = ['ru', 'en'];
  const EN = window.LineMoosaEN || (window.LineMoosaEN = {});
  EN.minerals = EN.minerals || {};
  EN.rocks = EN.rocks || {};

  /* ---------- ручные переводы базовых минералов ---------- */
  const BASE_MINERALS = {
    talc: {
      name: 'Talc',
      clue: 'Its name is almost a synonym for softness: it is used in powders and talcum.',
      hint: 'It is softer than a fingernail and leaves a greasy mark on your fingers.',
      fact: 'The softest reference on the scale: scratched by a fingernail. Talc is the base of talcum powder and a paper filler.',
      where: 'soapstone, steatite', use: 'talcum powder, paper, ceramics'
    },
    gypsum: {
      name: 'Gypsum',
      clue: 'It is used for medical casts and building mixes.',
      hint: 'A fingernail leaves a clear scratch on it.',
      fact: 'Scratched by a fingernail. When heated, gypsum loses water and becomes builder’s plaster.',
      where: 'gypsum mines, selenite', use: 'plaster, drywall, cement'
    },
    calcite: {
      name: 'Calcite',
      clue: 'It fizzes in a drop of acid, releasing carbon dioxide.',
      hint: 'A copper coin scratches it, but a fingernail no longer does.',
      fact: 'Scratched by a copper coin and a steel knife. It reacts vigorously with acid — geologists use this to recognise carbonates.',
      where: 'limestone, marble, Iceland spar', use: 'cement, lime, optical instruments'
    },
    fluorite: {
      name: 'Fluorite',
      clue: 'Its name gave rise to the word for glowing under ultraviolet light.',
      hint: 'A knife scratches it, but a fingernail is powerless.',
      fact: 'Scratched by a steel knife. Many specimens fluoresce under UV — hence the term “fluorescence”.',
      where: 'fluorite veins, “fluorspar”', use: 'metallurgy, optics, enamels'
    },
    apatite: {
      name: 'Apatite',
      clue: 'Its phosphates build our bones and teeth.',
      hint: 'It is softer than glass but harder than fluorite.',
      fact: 'A knife leaves a mark, but it does not scratch glass. Apatite phosphate is the mineral basis of bones and tooth enamel.',
      where: 'phosphorites, tooth enamel', use: 'fertilisers, phosphoric acid'
    },
    orthoclase: {
      name: 'Orthoclase',
      clue: 'This is a feldspar — a relative of granite and pegmatites.',
      hint: 'It already scratches glass.',
      fact: 'A feldspar that scratches glass. On weathering it turns into clay minerals.',
      where: 'granite, feldspar', use: 'ceramics, glass, glazes'
    },
    quartz: {
      name: 'Quartz',
      clue: 'The main mineral of sand and the piezoelectric element in watches.',
      hint: 'It scratches glass and steel, but topaz overcomes it.',
      fact: 'Scratches glass and many metals. A piezoelectric mineral and the main component of sand; amethyst and citrine are its coloured varieties.',
      where: 'sand, granite, amethyst', use: 'electronics, glass, jewellery'
    },
    topaz: {
      name: 'Topaz',
      clue: 'A gemstone harder than quartz but brittle along its cleavage.',
      hint: 'It scratches quartz, though corundum is harder.',
      fact: 'Scratches quartz. A gemstone; despite hardness 8, it splits easily along cleavage planes.',
      where: 'granitic pegmatites, gemstones', use: 'jewellery, collections'
    },
    corundum: {
      name: 'Corundum',
      clue: 'Ruby and sapphire are its coloured varieties.',
      hint: 'Second only to diamond; it scratches topaz.',
      fact: 'Ruby and sapphire are varieties of corundum. It scratches topaz and everything softer; only diamond surpasses it.',
      where: 'ruby, sapphire, emery', use: 'jewellery, abrasives, optics'
    },
    diamond: {
      name: 'Diamond',
      clue: 'The hardest mineral, yet brittle — it can be split by a blow.',
      hint: 'The hardest of all: it scratches corundum and everything else.',
      fact: 'The hardest natural mineral and the reference for 10. It scratches everything but is brittle along cleavage: hardness is not toughness.',
      where: 'kimberlites, gemstones, cutting tools', use: 'jewellery, cutting tools, electronics'
    },
    gold: {
      name: 'Gold',
      clue: 'A noble metal that can be scratched by a fingernail.',
      hint: 'Softer than quartz and even gypsum? No — but softer than calcite.',
      fact: 'Native gold is soft: hardness about 2.5–3. That is why it is easy to scratch and bend.',
      where: 'placers, veins, jewellery alloys', use: 'jewellery, electronics, reserves'
    },
    copper: {
      name: 'Copper',
      clue: 'The metal of wires and old coins.',
      hint: 'Roughly at the level of calcite.',
      fact: 'Native copper has a hardness of about 3 — a fingernail struggles, a coin scratches it easily.',
      where: 'native copper, wires, bronze', use: 'wires, coins, alloys'
    },
    steel: {
      name: 'Steel',
      clue: 'Not a mineral, but a handy everyday reference.',
      hint: 'A knife is usually harder than glass? About the same level.',
      fact: 'A steel knife is an everyday reference near 5.5: it scratches apatite and glass but yields to quartz.',
      where: 'knives, tools, files', use: 'knives, tools, structures'
    },
    'iceland-spar': {
      name: 'Iceland spar',
      clue: 'A transparent variety of calcite that doubles an image.',
      hint: 'The hardness of calcite — 3, scratched by a copper coin.',
      fact: 'Iceland spar is optically clear calcite with strong double refraction: letters seen through it appear doubled.',
      where: 'Icelandic basalts, calcite veins', use: 'optics, polarisers, collections'
    },
    feldspar: {
      name: 'Feldspar',
      clue: 'The family of the most abundant minerals in the crust — from orthoclase to plagioclase.',
      hint: 'Hardness around 6: it scratches glass but yields to quartz.',
      fact: 'Feldspars make up more than half of the Earth’s crust. On weathering they become clay minerals, and their varieties include moonstone and amazonite.',
      where: 'granite, pegmatites, gneiss', use: 'ceramics, glass, building materials'
    }
  };

  Object.keys(BASE_MINERALS).forEach(function (id) {
    EN.minerals[id] = Object.assign({}, BASE_MINERALS[id], EN.minerals[id] || {});
  });

  /* ---------- группы, типы пород, инструменты ---------- */
  const GROUPS = {
    'силикат': 'silicate',
    'сульфат': 'sulfate',
    'карбонат': 'carbonate',
    'галогенид': 'halide',
    'фосфат': 'phosphate',
    'оксид': 'oxide',
    'самородный элемент': 'native element',
    'самородный металл': 'native metal',
    'сплав': 'alloy',
    'борат': 'borate',
    'ванадат': 'vanadate',
    'уранилфосфат': 'uranyl phosphate',
    'арсенат': 'arsenate',
    'сульфид': 'sulfide',
    'сульфосоль': 'sulfosalt',
    'арсенид': 'arsenide',
    'антимонид': 'antimonide',
    'гидроксид': 'hydroxide',
    'вольфрамат': 'tungstate',
    'молибдат': 'molybdate',
    'хромат': 'chromate'
  };

  const ROCK_TYPES = {
    'магматическая': 'igneous',
    'осадочная': 'sedimentary',
    'метаморфическая': 'metamorphic'
  };

  const TOOLS = [
    { name: 'Fingernail', note: 'scratches gypsum and talc' },
    { name: 'Copper coin', note: 'takes calcite' },
    { name: 'Bronze coin', note: 'takes calcite' },
    { name: 'Iron nail', note: 'scratches fluorite' },
    { name: 'Tooth enamel', note: 'about the same as apatite' },
    { name: 'Glass', note: 'scratched by quartz' },
    { name: 'Steel knife', note: 'takes apatite' },
    { name: 'Ceramic tile', note: 'scratches orthoclase' },
    { name: 'File', note: 'scratches orthoclase' },
    { name: 'Porcelain', note: 'scratches orthoclase' },
    { name: 'Quartz', note: 'scratches glass' },
    { name: 'Sandpaper', note: 'grinds quartz' },
    { name: 'Carbide saw', note: 'takes topaz' },
    { name: 'Diamond file', note: 'scratches corundum' },
    { name: 'Whetstone', note: 'scratches glass' }
  ];

  /* ---------- интерфейс ---------- */
  const UI = {
    'meta.title': 'LineMoosa — Mohs scale trainer',
    'meta.description': 'Bilingual mineralogy trainer: Mohs scale, 170+ minerals, 65 rocks, global search, olympiad feed and nine modes.',
    'brand.tagline': 'Mohs scale trainer',
    'brand.aria': 'LineMoosa — home',
    'hud.aria': 'Your progress',
    'hud.streak': 'streak',
    'hud.streakTitle': 'Current streak of correct answers',
    'hud.record': 'record',
    'hud.recordTitle': 'Best streak of all time',
    'hud.level': 'level',
    'hud.levelTitle': 'Mineralogist level',
    'btn.sound.title': 'Sound (S)',
    'btn.sound.aria': 'Toggle sound',
    'btn.realism.title': 'Crystal realism',
    'btn.realism.aria': 'Adjust crystal realism',
    'realism.title': 'Crystal realism',
    'realism.schematic': 'Schematic',
    'realism.balanced': 'Balanced',
    'realism.detailed': 'Detailed',
    'realism.note': 'Changes crystal detail: from a simple outline to facets and inclusions.',
    'btn.theme.title': 'Themes (T)',
    'btn.theme.aria': 'Open themes',
    'btn.settings.title': 'Settings',
    'btn.settings.aria': 'Open settings',
    'stage.aria': 'Game area',
    'modes.aria': 'Training mode',
    'round.question': 'question {n} / {total}',
    'round.study': 'study',
    'round.setup': 'setup',
    'round.done': 'round complete',
    'round.start': 'question 1 / 10',
    'btn.restart.title': 'Restart the round (R)',
    'btn.restart.aria': 'Restart the round',
    'btn.restart.text': 'restart',
    'q.eyebrow.default': 'guess the hardness',
    'q.badge.default': 'normal',
    'streak.pill': '<span>🔥</span> streak <b>{n}</b>',
    'btn.hint.text': 'Hint',
    'options.aria': 'Answer options',
    'ref.title': 'Mohs scale',
    'ref.subtitle': 'reference of relative hardness',
    'ref.note': 'Harder means it scratches. Diamond leaves a mark on every mineral in the scale.',
    'progress.title': 'Progress',
    'progress.subtitle': 'saved in your browser',
    'progress.all': 'all →',
    'level.xp.default': '0 XP · {remaining} to next',
    'level.of': 'level {level} of {total}',
    'level.next': 'another {remaining} XP',
    'level.max': 'max',
    'level.captionNext': '{xp} XP · {remaining} to next',
    'level.captionMax': '{xp} XP · maximum',
    'mini.answers': 'answers',
    'mini.accuracy': 'accuracy',
    'mini.streak': 'streak',
    'footer.tagline': 'LineMoosa · a tiny mineralogy trainer',
    'footer.keys': 'Keys <kbd>1</kbd>–<kbd>5</kbd> — answer · <kbd>Space</kbd> — next · <kbd>H</kbd> — hint · <kbd>T</kbd> — theme',
    'drawer.aria': 'Settings panel',
    'drawer.eyebrow': 'personal cabinet',
    'drawer.close': 'Close panel',
    'drawer.themes': 'Atmosphere',
    'drawer.settings': 'Game rules',
    'drawer.stats': 'Statistics',
    'drawer.profile': 'Profile',
    'drawer.about': 'About',
    'drawer.fallback': 'Settings',
    'tabs.aria': 'Panel sections',
    'tab.themes': 'Themes',
    'tab.game': 'Game',
    'tab.stats': 'Statistics',
    'tab.profile': 'Profile',
    'tab.about': 'More',
    'profile.heading': 'Profiles on this device',
    'profile.note': 'Progress is saved locally in this browser. You can create several profiles and switch between them.',
    'profile.device': 'Device',
    'profile.created': 'created {date}',
    'profile.question': 'Control question',
    'profile.noProfile': 'No active profile yet. Progress is already saved locally — create a profile so you can switch and protect entry with a control question.',
    'profile.nickname': 'Nickname',
    'profile.nicknamePlaceholder': 'e.g. mineralog',
    'profile.questionLabel': 'Control question',
    'profile.customQuestion': 'Your own question',
    'profile.customQuestionPlaceholder': 'e.g. Favourite mineral?',
    'profile.answer': 'Answer',
    'profile.answerPlaceholder': 'at least 2 characters',
    'profile.answerHint': 'The answer is stored only as a hash and is not included in the save file.',
    'profile.create': 'Create profile',
    'profile.export': 'Download save file',
    'profile.import': 'Load save file',
    'profile.reset': 'Forget this profile',
    'profile.resetConfirm': 'Forget the profile on this device? Progress and statistics will stay.',
    'profile.importConfirm': 'Replace the current progress with the data from this file?',
    'profile.importInvalid': 'This is not a LineMoosa save file.',
    'profile.importVersion': 'Unsupported save file version.',
    'profile.importDone': 'Save loaded — reloading…',
    'profile.createdToast': 'Profile created',
    'profile.exportedToast': 'Save file downloaded',
    'profile.exportEmpty': 'No data to save yet',
    'profile.nickShort': 'Nickname must be 2–24 characters.',
    'profile.answerShort': 'Answer must be at least 2 characters.',
    'profile.questionEmpty': 'Choose or write a control question.',
    'profile.answerHash': 'Answer hash',
    'profile.autoSave': 'Autosave is on: answers, settings and themes are stored locally in this browser.',
    'profile.fileNote': 'The file contains progress, settings, theme and language. It does not contain your control answer.',
    'profile.deviceOnly': 'Local only for now: no server, no account. Use the control question to switch profiles on this device.',
    'profile.question1': 'Favourite mineral?',
    'profile.question2': 'Where were you born?',
    'profile.question3': 'Name of your first pet?',
    'profile.question4': 'Your first city?',
    'profile.questionCustom': 'My own question…',
    'profile.list': 'Profiles',
    'profile.active': 'Active',
    'profile.switch': 'Switch',
    'profile.login': 'Log in',
    'profile.logout': 'Switch profile',
    'profile.delete': 'Delete profile',
    'profile.deleteConfirm': 'Delete this profile from this site? This cannot be undone.',
    'profile.deleteActiveConfirm': 'Delete the active profile from this site? Local progress will remain in the browser until you clear it.',
    'profile.loginPrompt': 'Answer the control question to enter profile "{name}"',
    'profile.wrongAnswer': 'Wrong answer.',
    'profile.switched': 'Profile switched',
    'profile.deleted': 'Profile deleted',
    'profile.saved': 'Saved locally',
    'profile.noStorage': 'Browser storage unavailable — use save file',
    'profile.noStorageNote': 'The browser does not allow keeping data after reload (common for file:// or private mode). The game works, but download a save file and load it next time.',
    'profile.exportActive': 'Export current profile',
    'profile.importAsProfile': 'Import as profile',
    'profile.current': 'Current progress',
    'themes.heading': 'Choose a mood',
    'themes.note': '17 themes, including plugins. Switching is instant.',
    'themes.random': '🎲 random',
    'accent.title': 'Your accent',
    'accent.note': 'recolours buttons and highlights',
    'accent.pick': 'Pick an accent colour',
    'accent.reset': 'reset',
    'accent.resetDone': 'Accent reset to theme',
    'settings.heading': 'Game rules',
    'settings.note': 'Some changes apply from the next question or round.',
    'settings.fineprint': 'Hard mode hides the reference scale and disables hints, but earns more points.',
    'stats.heading': 'Statistics',
    'stats.note': 'Everything is stored locally — no accounts, no servers.',
    'about.heading': 'What is this?',
    'about.lead': 'A tiny mineralogy trainer: {minerals} minerals, the Mohs scale, a rock reference and nine modes — from hardness to coached preparation.',
    'about.scale.title': 'The Mohs scale',
    'about.scale.text': 'In 1812 Friedrich Mohs ordered minerals by their ability to scratch one another. Talc is 1, diamond is 10. This is not absolute hardness but relative: the steps are not equally spaced.',
    'about.marks.title': 'Everyday references',
    'about.marks.text': 'Fingernail ≈ 2.5 · copper coin ≈ 3.5 · glass ≈ 5.5 · steel knife ≈ 5.5 · file ≈ 6.5.',
    'about.ext.title': 'Extending',
    'about.ext.text': 'Themes, modes and settings are registered through <code>LineMoosa</code>. Add your JS file after <code>app.js</code> and it appears in the interface. Examples are in <code>README.md</code> and <code>js/plugins/theme-pack.js</code>.',
    'about.fineprint': 'LineMoosa v{version} · {minerals} minerals, {rocks} rocks · made with love for stones.',
    'lang.aria': 'Language',
    'lang.ru': 'RU',
    'lang.en': 'EN',
    'lang.changed': 'Language: English',

    'test.eyebrow': 'Test',
    'test.title': 'Test: theory and practice',
    'test.lead': 'Choose a topic, level and number of questions. Great for a quick check and olympiad preparation.',
    'test.topic': 'Topic',
    'test.class': 'Age / grade',
    'test.count': 'Number of questions',
    'test.start': 'Start test',
    'test.note': 'Questions come from the built-in test bank and adapt to the chosen level.',
    'test.note2': 'The bank has {n} questions with explanations. Questions do not repeat until the chosen topic is exhausted.',
    'test.topic.mixed': 'Mixed (all)',
    'test.topic.minerals': 'Minerals',
    'test.topic.rocks': 'Rocks',
    'test.topic.hardness': 'Hardness / Mohs scale',
    'test.topic.formula': 'Formulas and composition',
    'test.topic.theory': 'Theory (classes, origin)',
    'test.topic.geology': 'Geology (processes)',
    'test.topic.geography': 'Geography of deposits',
    'test.topic.olympiad': 'Olympiad problems',
    'test.class.general': 'Any age',
    'test.class.school57': 'Grades 5–7 · ages 10–13',
    'test.class.school89': 'Grades 8–9 · ages 13–16',
    'test.class.school1011': 'Grades 10–11 · ages 16–18',
    'test.class.student': 'Student / adult',
    'test.class.olympSchool': 'Olympiad · school stage',
    'test.class.olympCity': 'Olympiad · municipal and above',
    'test.difficulty': 'Difficulty',
    'test.options': 'Answer options',
    'test.source': 'Question source',
    'test.source.curated': 'Curated',
    'test.source.all': 'All questions',
    'test.source.auto': 'Auto-training',
    'test.note3': 'Curated: {curated}, auto-training: {auto}. Questions do not repeat until the topic is exhausted.',
    'test.time': 'Time per question',
    'test.answer': 'Answer format',
    'test.diff.easy': 'Easy — basics',
    'test.diff.normal': 'Normal — school',
    'test.diff.hard': 'Hard — senior grades',
    'test.diff.olympiad': 'Olympiad',
    'timer.quick': 'Time: {n} s',
    'timer.none': 'No time limit',
    'timer.custom': 'Custom time: {n} s',
    'end.byTopic': 'By topic',
    'difficulty.quick': 'Difficulty: {v}',
    'quick.title': 'Quick settings',
    'quick.time': 'Time',
    'quick.count': 'Questions',
    'quick.options': 'Options',
    'quick.difficulty': 'Difficulty',
    'quick.answer': 'Answer format',
    'quick.note': 'Applies to the next question or round.',
    'quick.auto': 'auto',
    'quick.applied': 'Will apply to the next question',
    'corrector.tag': 'Corrector',
    'corrector.why': 'You chose “{chosen}”, but the correct answer is “{correct}”. {fact}',
    'corrector.ref': 'Open theory',
    'corrector.review': 'Repeat mistakes ({n})',
    'corrector.noMistakes': 'No mistakes to repeat yet',
    'corrector.title': 'Mistake review',
    'corrector.count': 'Mistakes: {n}',
    'corrector.correct': 'Correct:',
    'corrector.result': 'Mistakes: {n}. Review and repeat them.',
    'corrector.list': 'Review mistakes',
    'corrector.noAnswer': 'no answer',
    'coach.eyebrow': 'Coach',

    'theme.toast': 'Theme: {name}',
    'sound.on': 'Sound on',
    'sound.off': 'Sound off',
    'sound.onTitle': 'Sound on (S)',
    'sound.offTitle': 'Sound off (S)',
    'round.new': 'New round',
    'guess.started': '“Guess by description” round started',
    'mode.broken': 'Mode “{name}” crashed — switching to Hardness',
    'hint.offHard': 'Hints are disabled in hard mode',
    'hint.title': 'Hint',
    'hint.default': 'Look at the hardness of neighbouring minerals.',
    'hint.cost': 'reward ×0.5',
    'hint.btnTitle': 'The hint halves the reward (H)',
    'hint.btnTitleHard': 'Hints are disabled in hard mode',
    'stats.byMode': 'By mode',
    'stats.byModeSub': 'Accuracy in each training mode.',
    'stats.reset': 'Reset statistics',
    'stats.confirm': 'Reset all statistics? This action cannot be undone.',
    'stats.resetDone': 'Statistics reset',
    'stats.answers': 'answers',
    'stats.accuracy': 'accuracy',
    'stats.bestStreak': 'best streak',
    'stats.rounds': 'rounds',
    'streak.label': 'streak',
    'timer.seconds': '{n}s',
    'feedback.correct': 'Correct! +{points} points',
    'feedback.streak': ' · streak {n} 🔥',
    'feedback.timeout': 'Time’s up',
    'feedback.wrong': 'Not quite',
    'feedback.answer': 'Correct answer — {answer}. ',
    'feedback.timeoutAnswer': 'Time’s up. Correct answer — {answer}. ',
    'feedback.next': 'Next',
    'feedback.results': 'Results',
    'end.perfect': 'Perfect!',
    'end.almost': 'Almost perfect',
    'end.good': 'Good pace',
    'end.work': 'Room to improve',
    'end.bad': 'The stones will remember this…',
    'end.correctOf': '{correct} of {answered} correct · +{xp} XP',
    'end.score': 'points',
    'end.streak': 'streak',
    'end.answers': 'answers',
    'end.again': 'Another round →',
    'end.copy': 'Copy result',
    'copy.done': 'Result copied',
    'copy.text': 'LineMoosa · {mode}: {score} points, {accuracy}% accuracy, streak {best} · level {level}',
    'level.toast': 'New level: {level} · {name}',

    'study.eyebrow': 'reference and study',
    'study.tab.scale': 'Scale',
    'study.tab.time': 'Time scale',
    'study.tab.earth': 'Earth structure',
    'study.tab.course': 'Course',
    'study.tab.deposits': 'Deposits',
    'study.tab.minerals': 'Minerals · {n}',
    'study.tab.rocks': 'Rocks · {n}',
    'study.tab.categories': 'Categories',
    'time.title': 'Stratigraphic scale',
    'time.lead': 'Tap an era, then a period to see its summary: age, events, rocks and mineral resources.',
    'time.eras': 'Eras',
    'time.periods': 'Periods',
    'time.events': 'Events',
    'time.rocks': 'Rocks',
    'time.minerals': 'Mineral resources',
    'time.empty': 'The scale is temporarily unavailable.',
    'time.mnemonics.title': 'Memory aids and tongue twisters',
    'time.mnemonics.count': '5 items',
    'earth.title': 'Earth’s structure',
    'earth.lead': 'An interactive 3D cutaway of the Earth: layers, the Moho, Gutenberg and Lehmann boundaries, plus mineral deposits.',
    'earth.mode.structure': 'Earth structure',
    'earth.mode.deposits': 'Mineral deposits',
    'earth.model.eyebrow': '3D model · geoid',
    'earth.model.title': 'Inside the Earth',
    'earth.model.hint': 'Drag the globe to rotate it. Tap a meridian, a layer, a boundary label or a card — the description appears on the right.',
    'earth.model.globeTitle': 'Earth · full globe',
    'earth.model.globeCaption': 'Earth · geoid · full globe',
    'earth.model.caption': 'Earth 3D cutaway · geoid',
    'earth.globe.aria': 'Full rotatable 3D model of Earth (geoid) with meridians, parallels, equator, Greenwich meridian and the International Date Line. Drag to rotate.',
    'earth.gridTitle': 'Shape, grid and time',
    'earth.kind.grid': 'Grid and time',
    'earth.showCutaway': 'Show in cutaway',
    'earth.view.label': 'Model view',
    'earth.view.globe': 'Globe',
    'earth.view.cutaway': 'Cutaway',
    'earth.label.equator': 'Equator',
    'earth.label.northTropic': 'Tropic of Cancer',
    'earth.label.southTropic': 'Tropic of Capricorn',
    'earth.label.arcticCircle': 'Arctic Circle',
    'earth.label.antarcticCircle': 'Antarctic Circle',
    'earth.label.greenwich': 'Greenwich · 0°',
    'earth.label.dateline': 'Date Line · 180°',
    'earth.tzNote': '15° longitude = 1 hour · 24 time zones',
    'earth.lonE': 'E',
    'earth.lonW': 'W',
    'earth.model.dragHint': 'Drag the globe to rotate',
    'earth.model.aria': '3D model of Earth (geoid) in cutaway: crust, mantle, outer and inner core, Moho, Gutenberg and Lehmann boundaries. Drag to rotate.',
    'earth.layers': 'Layers · surface to centre',
    'earth.boundaries': 'Boundaries · top to bottom',
    'earth.kind.layer': 'Layer',
    'earth.kind.boundary': 'Boundary',
    'earth.kind.shape': 'Planet’s shape',
    'earth.shape': 'Planet’s shape — geoid',
    'earth.shapeTitle': 'Planet’s shape',
    'earth.prev': 'Up',
    'earth.next': 'Deeper',
    'earth.reset': '⟲ Reset',
    'earth.realism': 'Model realism',
    'earth.realism.label': 'Realism',
    'earth.realism.schematic': 'Schematic',
    'earth.realism.balanced': 'Balanced',
    'earth.realism.realistic': 'Realistic',
    'earth.composition': 'Composition and structure',
    'earth.memory': 'Remember',
    'earth.empty': 'Data is temporarily unavailable.',
    'earth.labels.moho': 'Moho',
    'earth.labels.mohoSub': '5–70 km · crust/mantle',
    'earth.labels.gutenberg': 'Gutenberg',
    'earth.labels.gutenbergSub': '~2900 km · mantle/core',
    'earth.labels.lehmann': 'Lehmann',
    'earth.labels.lehmannSub': '~5150 km · outer/inner core',
    'deposits.pageTitle': 'Mineral deposits',
    'deposits.pageLead': 'Definition, key terms, 8 genetic types of deposits and the “what and where to look for” table.',
    'course.title': 'My course',
    'course.lead': 'Build your own course from {t} topics and {s} subtopics ({c} cards): tick subtopics, expand cards and mark “Know” or “Don’t know”. Progress is saved in your profile and included in the save file.',
    'course.builderTitle': 'Course builder',
    'course.builderLead': 'Tick subtopics — cards will be collected in the course on the right.',
    'course.selectAll': 'Select all',
    'course.clearAll': 'Clear all',
    'course.cardCount': '{n} cards',
    'course.selectedStat': 'Selected: {s} subtopics · {n} cards',
    'course.known': 'Know',
    'course.unknown': 'Don’t know',
    'course.unmarkedState': 'Unmarked',
    'course.of': 'of',
    'course.filter.all': 'All',
    'course.filter.unmarked': 'Unmarked',
    'course.filter.unknown': 'Don’t know',
    'course.filter.known': 'Know',
    'course.expandAll': 'Expand all',
    'course.collapseAll': 'Collapse all',
    'course.save': 'Save course',
    'course.clearMark': 'Clear mark',
    'course.saved': 'Course saved in your profile — it is also included in the save file.',
    'course.emptyTitle': 'No cards yet',
    'course.emptyFilter': 'Nothing matches this filter — switch the filter or mark some cards.',
    'course.emptySelect': 'Tick subtopics in the builder on the left — cards will appear here.',
    'deposits.eyebrow': 'Mineral resources',
    'deposits.definitionTitle': 'What is a mineral deposit?',
    'deposits.formation': 'How it forms',
    'deposits.examples': 'Examples',
    'deposits.types': 'Deposit types',
    'deposits.examplesLabel': 'Examples',
    'deposits.typesTitle': 'Genetic types of deposits',
    'deposits.typesCount': '8 types',
    'deposits.resourcesTitle': 'What to look for and where',
    'deposits.resourcesCount': '12 resources',
    'study.cats.title': 'Categories & definitions',
    'study.cats.type': 'Object type',
    'study.cats.mineral': 'Mineral',
    'study.cats.mineralDesc': 'A natural substance with a defined composition and structure.',
    'study.cats.rock': 'Rock',
    'study.cats.rockDesc': 'A natural aggregate of minerals or rock bodies.',
    'study.cats.minClasses': 'Mineral classes',
    'study.cats.rockOrigin': 'Rock origin',
    'study.cats.lead': 'Quick classification: what is what, by class and origin.',
    'study.cats.lead2': '{n} cards in {s} sections: definitions, mineral classes, rock origins, diagnostics and olympiad terms. Tap a card to open the explanation.',
    'study.cats.facts': 'Key points',
    'study.cats.examples': 'Examples in the reference',
    'study.cats.tip': 'Linked cards open on top of this one; close the window to return to the list.',
    'study.cats.empty': 'The reference is temporarily unavailable.',
    'study.facts.title': 'Diagnostic properties',
    'study.definition': 'Definition',
    'study.quiz.title': 'Check yourself',
    'study.quiz.show': 'Show question and answer',
    'study.quiz.question': 'What is “{title}”?',
    'study.quiz.mineralQ': 'What are the hardness and streak of {name}?',
    'study.quiz.mineralA': 'Hardness {h}; streak — {streak}.',
    'study.quiz.rockQ': 'What type of rock is {name}?',
    'study.quiz.rockA': '{name} is a {type} rock. {texture}',
    'study.aliases': 'Synonyms: {list}',
    'study.tab.search': 'Search',
    'study.tab.saved': 'Mine',
    'dock.tab.saved': 'Mine',
    'fav.toggle': 'Save to favourites',
    'saved.title': 'Mine',
    'saved.lead': 'Favourite cards and recently opened material. Tap ☆ in a card to save it.',
    'saved.favorites': 'Favourites',
    'saved.clear': 'Clear',
    'saved.empty': 'Nothing saved yet. Open a card and tap ☆.',
    'saved.recent': 'Recently opened',
    'saved.noRecent': 'Cards you open will appear here.',
    'dock.tab.scale': 'Scale',
    'dock.tab.minerals': 'Minerals',
    'dock.tab.rocks': 'Rocks',
    'dock.tab.categories': 'Topics',
    'dock.tab.olymp': 'Olymp.',
    'dock.tab.time': 'Time',
    'dock.tab.earth': 'Earth',
    'dock.tab.course': 'Course',
    'dock.tab.deposits': 'Deposits',
    'dock.tab.search': 'Search',
    'dock.level': 'Lv. {n}',
    'search.title': 'Search the whole database',
    'search.lead': 'One query for minerals, rocks, the reference and tests. It searches formulas, properties, facts and explanations.',
    'search.placeholder': 'For example: lustre, SiO₂, weathering, kimberlite…',
    'search.hint': 'Search names, formulas, classes, properties, facts, associations and test questions. Several words work together.',
    'search.stat.minerals': 'minerals',
    'search.stat.rocks': 'rocks',
    'search.stat.refs': 'reference cards',
    'search.stat.tests': 'test questions',
    'search.found': 'Found: {n}. Best matches by section are shown.',
    'search.group.minerals': 'Minerals',
    'search.group.mineralsLead': 'Name, formula, properties and facts.',
    'search.group.rocks': 'Rocks',
    'search.group.rocksLead': 'Type, composition, texture and origin.',
    'search.group.refs': 'Reference',
    'search.group.refsLead': 'Definitions, processes and olympiad terms.',
    'search.group.tests': 'Test questions',
    'search.group.testsLead': 'Tap to see the answer and explanation.',
    'search.empty': 'Nothing found for “{q}”.',
    'search.emptyHint': 'Try one word, a formula or a broader term.',
    'search.clear': 'Clear',
    'search.unavailable': 'Search is temporarily unavailable.',
    'search.explanation': 'Explanation',
    'search.testEyebrow': 'Test · {topic} · level {level}',
    'study.sort.hardness': 'By hardness',
    'study.sort.name': 'By name',
    'study.sort.popularity': 'By popularity',
    'study.sort.abundance': 'By abundance',
    'study.sort.group': 'By class',
    'study.sort.type': 'By type',
    'study.tab.olymp': 'Olympiad',
    'olymp.title': 'Olympiad preparation',
    'olymp.lead': 'Facts, definitions and diagnostics as a feed: swipe random cards or read them in order.',
    'olymp.mode.feed': 'Feed',
    'olymp.mode.read': 'Read',
    'olymp.total': '{n} cards',
    'olymp.startTest': 'Take the olympiad test · 20 questions',
    'olymp.prev': 'Back',
    'olymp.next': 'Next',
    'olymp.random': 'Random',
    'olymp.open': 'Open card',
    'olymp.showAnswer': 'Show answer',
    'olymp.swipeHint': 'Swipe or use the buttons and arrow keys.',
    'olymp.empty': 'The deck is empty.',
    'olymp.tag.mineral': 'Mineral',
    'olymp.tag.rock': 'Rock',
    'olymp.tag.question': 'Test question',
    'olymp.fact.hardness': 'Hardness: {v}',
    'olymp.fact.lustre': 'Lustre: {v}',
    'olymp.fact.streak': 'Streak: {v}',
    'olymp.fact.paragenesis': 'Associations: {v}',
    'olymp.fact.type': 'Type: {v}',
    'olymp.fact.texture': 'Texture: {v}',
    'olymp.fact.origin': 'Origin: {v}',
    'ref.peek': 'Open / peek',
    'ref.peekHint': 'Peeking lowers the max to 20 points and resets your streak.',
    'ref.peeked': 'Scale opened: max 20 points per answer now, streak reset.',
    'study.scale.title': 'Mohs scale',
    'study.scale.lead': 'Tap a mineral to open its card: what it scratches, where it occurs and how to recognise it.',
    'study.compare.title': 'Compare',
    'study.compare.empty': 'Choose two minerals.',
    'study.compare.same': 'This is the same mineral. Choose two different ones.',
    'study.compare.equal': '{a} and {b} have the same hardness {h} — each leaves only a faint mark on the other.',
    'study.compare.scratch': '{harder} ({h1}) scratches {softer} ({h2}) because it is harder on the Mohs scale.',
    'study.tools.title': 'Everyday references',
    'study.library.title': 'Mineral book',
    'study.library.lead': 'All {n} minerals in the database: properties, formulas, descriptions and uses.',
    'study.search.minerals': 'Search by name, formula, class…',
    'study.search.rocks': 'Search rock, composition, texture…',
    'study.allClasses': 'All classes',
    'study.scope.all': 'Whole database',
    'study.scope.mohs': 'Mohs scale only',
    'study.scope.outside': 'Outside the scale',
    'study.allTypes': 'All types',
    'study.found': 'Found: {n}',
    'study.rocks.title': 'Rocks',
    'study.rocks.lead': 'Rock reference: type, composition, texture, origin and uses.',
    'study.rock.eyebrow': 'rock',
    'study.mineral.eyebrow': 'mineral · {group}',
    'study.close': 'Close',
    'study.type': 'Type',
    'study.texture': 'Texture',
    'study.composition': 'Composition',
    'study.origin': 'Origin',
    'study.class': 'Class',
    'study.where': 'Where it occurs',
    'study.scratches': 'Scratches',
    'study.scratchedBy': 'Scratched by',
    'study.hardness': 'hardness',
    'study.color': 'stone colour',
    'study.use': 'Uses',
    'study.fact': 'Fact',
    'study.nothingSofter': 'nothing softer in the database',
    'study.nothingHarder': 'nothing harder',
    'study.mohsRef': 'A Mohs scale reference mineral.',
    'study.outside': 'A mineral outside the main Mohs scale.',
    'study.chooseTwo': 'Choose two minerals.',

    'guess.eyebrow': 'mode setup',
    'guess.title': 'Guess by description',
    'guess.lead': 'Build a portrait of the mineral from clues. Answer options come only from the selected pool, and the generator ensures the answer is unique.',
    'guess.pool': 'Mineral pool',
    'guess.poolN': '{n} minerals',
    'guess.difficulty': 'Difficulty',
    'guess.easy': 'Easy · 3 options',
    'guess.normal': 'Normal · 4 options',
    'guess.hard': 'Hard · 5 options',
    'guess.factors': 'Question factors',
    'guess.outside': 'Minerals outside the Mohs scale',
    'guess.outsideHint': 'add the whole database to the pool, not just the 10 reference minerals',
    'guess.start': 'Start round →',
    'guess.fineprint': 'Timer, sound and round length come from the general settings.',

    'factor.description': 'Description',
    'factor.formula': 'Formula',
    'factor.hardness': 'Hardness',
    'factor.class': 'Class',
    'factor.color': 'Colour',
    'factor.where': 'Where it occurs',
    'factor.use': 'Uses',

    'rocks.promptDescription': 'What rock is this?',
    'rocks.promptComposition': 'Which rock has this composition?',
    'rocks.labelDescription': 'Description',
    'rocks.labelTexture': 'Texture',
    'rocks.labelOrigin': 'Origin',
    'rocks.labelComposition': 'Composition',
    'rocks.hint': '{type} rock, {texture}.',

    'quiz.hardness.eyebrow': 'guess the hardness',
    'quiz.hardness.prompt': 'What is the hardness of this mineral?',
    'quiz.hardness.caption': 'One step of the Mohs scale',
    'quiz.mineral.eyebrow': 'find the mineral',
    'quiz.mineral.prompt': 'Which mineral has this hardness?',
    'quiz.mineral.caption': 'On the Mohs scale',
    'quiz.duel.eyebrow': 'who scratches whom',
    'quiz.duel.prompt': 'Which one will leave a scratch?',
    'quiz.duel.caption': 'A harder mineral scratches a softer one',
    'quiz.duel.nobody': 'Neither — the hardness is the same',
    'quiz.duel.nobodySub': 'both leave only a faint mark',
    'quiz.duel.scratches': '{a} scratches {b}',
    'quiz.duel.higher': '{name} is harder',
    'quiz.duel.hint': '{name} has a hardness of {hardness} on the Mohs scale.',
    'quiz.duel.fact': 'Hardness: {a} — {ha}, {b} — {hb}. The harder {harder} leaves a mark on {softer}.',
    'quiz.formula.eyebrow': 'identify by formula',
    'quiz.formula.prompt': 'Which mineral has this formula?',
    'quiz.formula.caption': 'Chemical composition of the mineral',
    'quiz.guess.eyebrow': 'guess by description',
    'quiz.guess.prompt': 'Which mineral do these clues describe?',
    'quiz.rocks.eyebrow': 'rock training',
    'quiz.fact.hardness': 'Hardness on the Mohs scale — {hardness} out of 10.',
    'quiz.glass.harder': '{name} leaves a scratch on glass.',
    'quiz.glass.softer': 'Glass (5.5) leaves a scratch on {name}.',
    'quiz.clue.description': 'Description',
    'quiz.clue.formula': 'Formula',
    'quiz.clue.hardness': 'Hardness',
    'quiz.clue.class': 'Class',
    'quiz.clue.color': 'Colour',
    'quiz.clue.where': 'Where it occurs',
    'quiz.clue.use': 'Uses'
  };

  const THEMES = {
    aurora: { label: 'Aurora', vibe: 'polar lights' },
    neon: { label: 'Neon', vibe: 'cyberpunk club' },
    vapor: { label: 'Vaporwave', vibe: 'sunset 1984' },
    lava: { label: 'Lava', vibe: 'magma and ash' },
    ocean: { label: 'Ocean', vibe: 'depth and waves' },
    forest: { label: 'Forest', vibe: 'moss and fireflies' },
    matrix: { label: 'Matrix', vibe: 'digital rain' },
    solar: { label: 'Solar', vibe: 'warm noon' },
    paper: { label: 'Paper', vibe: 'old atlas' },
    candy: { label: 'Candy', vibe: 'pastel sugar' },
    ice: { label: 'Ice', vibe: 'arctic day' },
    mono: { label: 'Mono', vibe: 'pure graphite' },
    retro: { label: 'Retro', vibe: '70s film' },
    obsidian: { label: 'Obsidian', vibe: 'gold on stone' },
    sakura: { label: 'Sakura', vibe: 'plugin · gentle spring' },
    toxic: { label: 'Toxic', vibe: 'plugin · acid' },
    coffee: { label: 'Coffee', vibe: 'plugin · warm evening' }
  };

  const SETTINGS = {
    sound: { label: 'Sound', hint: 'short synthesised feedback' },
    volume: { label: 'Volume' },
    motion: {
      label: 'Animations', hint: 'background blobs, cursor glow and transitions',
      options: { full: 'Full', subtle: 'Subtle', none: 'Off' }
    },
    timer: {
      label: 'Timer per question', hint: '0 — no limit',
      options: { 0: 'Off', 10: '10 seconds', 15: '15 seconds', 20: '20 seconds', 30: '30 seconds' }
    },
    length: {
      label: 'Round length',
      options: { 10: '10 questions', 20: '20 questions', 30: '30 questions', 0: 'Endless' }
    },
    difficulty: {
      label: 'Difficulty', hint: 'affects the number of options, hints and the reference',
      options: { easy: 'Easy · 3 options', normal: 'Normal · 4 options', hard: 'Hard · 5 options' }
    },
    showReference: { label: 'Show scale', hint: 'reference column on the right' },
    showFormulas: { label: 'Show formulas', hint: 'chemical compositions on cards' },
    facts: { label: 'Facts after answering', hint: 'a short note about the mineral' },
    confetti: { label: 'Confetti', hint: 'for streaks and good rounds' },
    autoNext: { label: 'Auto-advance', hint: 'opens the next question automatically' },
    mineralRealism: { label: 'Crystal realism', hint: '0 — schematic, 100 — detailed crystal' },
    earthRealism: {
      label: 'Earth model realism', hint: 'schematic, balanced or realistic globe',
      options: { schematic: 'Schematic', balanced: 'Balanced', realistic: 'Realistic' }
    },
    hideMineralImage: { label: 'Hide mineral image', hint: 'do not show the mineral picture in questions' },
    guessPool: {
      label: '“Guess” pool', hint: 'how many minerals take part in a round',
      options: { 10: '10 minerals', 25: '25 minerals', 50: '50 minerals', 100: '100 minerals', 150: '150 minerals' }
    },
    guessDifficulty: {
      label: '“Guess” difficulty',
      options: { easy: 'Easy · 3 options', normal: 'Normal · 4 options', hard: 'Hard · 5 options' }
    },
    guessIncludeOutside: { label: 'Minerals outside the scale', hint: 'include the whole database in the pool' },
    guessFactors: {
      label: '“Guess” factors', hint: 'what to show in the question description',
      options: {
        description: 'Description', formula: 'Formula', hardness: 'Hardness', class: 'Class',
        color: 'Colour', where: 'Where it occurs', use: 'Uses'
      }
    },
    rocksDifficulty: {
      label: '“Rocks” difficulty',
      options: { easy: 'Easy · 3 options', normal: 'Normal · 4 options', hard: 'Hard · 5 options' }
    }
  };

  const MODES = {
    hardness: {
      name: 'Hardness', eyebrow: 'guess the hardness',
      description: 'Given a mineral — choose its step on the scale.'
    },
    mineral: {
      name: 'Mineral', eyebrow: 'find the mineral',
      description: 'Given a hardness — choose a mineral with that hardness.'
    },
    duel: {
      name: 'Duel', eyebrow: 'who scratches whom',
      description: 'Two minerals — decide which one leaves a mark.'
    },
    formula: {
      name: 'Formula', eyebrow: 'identify by formula',
      description: 'Given a chemical formula — name the mineral.'
    },
    scale: {
      name: 'Mohs scale', eyebrow: 'reference and study',
      description: 'Scale, mineral cards, rocks and search across the whole database.'
    },
    guess: {
      name: 'Guess', eyebrow: 'guess by description',
      description: 'Choose factors, difficulty and a mineral pool — then guess from the clues.'
    },
    rocks: {
      name: 'Rocks', eyebrow: 'rock training',
      description: 'Identify the rock by description, texture or composition.'
    },
    test: {
      name: 'Test', eyebrow: 'theory and practice',
      description: 'Exam-style questions with explanations and a mistake corrector.'
    },
    search: {
      name: 'Search', eyebrow: 'search the whole database',
      description: 'Search minerals, rocks, the reference and test questions.'
    }
  };

  const RANKS = ['Sand grain', 'Pebble', 'Crystal', 'Lapidary', 'Jeweller', 'Mineralogist', 'Mohs Master', 'Diamond Mind'];

  /* ---------- состояние ---------- */
  let lang = 'ru';
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'ru') lang = saved;
  } catch (e) { /* no-op */ }

  function t(key, fallback, vars) {
    let value = lang === 'en' && UI[key] != null ? UI[key] : fallback;
    if (value == null) value = key;
    if (vars) {
      value = String(value).replace(/\{(\w+)\}/g, function (match, name) {
        return vars[name] == null ? '' : String(vars[name]);
      });
    }
    return value;
  }

  function num(value) {
    return String(value).replace('.', lang === 'en' ? '.' : ',');
  }

  /* ---------- локализация данных ---------- */
  const MINERAL_FIELDS = ['name', 'group', 'description', 'clue', 'hint', 'fact', 'where', 'use'];
  const ROCK_FIELDS = ['name', 'type', 'composition', 'texture', 'description', 'origin', 'use', 'fact'];

  function snapshot(item, fields) {
    if (item.__i18nRu) return item.__i18nRu;
    const copy = {};
    fields.forEach(function (field) { copy[field] = item[field]; });
    Object.defineProperty(item, '__i18nRu', { value: copy, writable: true, configurable: true, enumerable: false });
    return copy;
  }

  function localizeMineral(mineral) {
    if (!mineral || !mineral.id) return mineral;
    const ru = snapshot(mineral, MINERAL_FIELDS);
    if (lang === 'en') {
      const tr = EN.minerals[mineral.id] || {};
      mineral.name = tr.name || ru.name;
      mineral.group = GROUPS[ru.group] || ru.group;
      mineral.description = tr.description || ru.description || ru.clue || ru.fact || '';
      mineral.clue = tr.clue || ru.clue || '';
      mineral.hint = tr.hint || ru.hint || '';
      mineral.fact = tr.fact || ru.fact || '';
      mineral.where = tr.where || ru.where;
      mineral.use = tr.use || ru.use;
    } else {
      MINERAL_FIELDS.forEach(function (field) { mineral[field] = ru[field]; });
    }
    return mineral;
  }

  function localizeRock(rock) {
    if (!rock || !rock.id) return rock;
    const ru = snapshot(rock, ROCK_FIELDS);
    if (lang === 'en') {
      const tr = EN.rocks[rock.id] || {};
      rock.name = tr.name || ru.name;
      rock.type = ROCK_TYPES[ru.type] || ru.type;
      rock.composition = tr.composition || ru.composition;
      rock.texture = tr.texture || ru.texture;
      rock.description = tr.description || ru.description;
      rock.origin = tr.origin || ru.origin;
      rock.use = tr.use || ru.use;
      rock.fact = tr.fact || ru.fact;
    } else {
      ROCK_FIELDS.forEach(function (field) { rock[field] = ru[field]; });
    }
    return rock;
  }

  let toolRu = null;

  function localizeTools() {
    if (!window.MineralDB || !Array.isArray(window.MineralDB.tools)) return;
    const tools = window.MineralDB.tools;
    if (!toolRu) {
      toolRu = tools.map(function (tool) { return { name: tool.name, note: tool.note }; });
    }
    tools.forEach(function (tool, index) {
      const source = toolRu[index] || { name: tool.name, note: tool.note };
      if (lang === 'en' && TOOLS[index]) {
        tool.name = TOOLS[index].name;
        tool.note = TOOLS[index].note;
      } else {
        tool.name = source.name;
        tool.note = source.note;
      }
    });
  }

  function applyData() {
    if (window.MineralDB && Array.isArray(window.MineralDB.all)) {
      window.MineralDB.all.forEach(localizeMineral);
    }
    if (window.RockDB && Array.isArray(window.RockDB.all)) {
      window.RockDB.all.forEach(localizeRock);
    }
    localizeTools();
  }

  /* ---------- статические подписи ---------- */
  const ruText = new WeakMap();
  const ruHtml = new WeakMap();
  const ruAttrs = new WeakMap();

  function applyStatic(root) {
    const scope = root || document;
    if (!scope.querySelectorAll) return;

    Array.prototype.forEach.call(scope.querySelectorAll('[data-i18n]'), function (element) {
      const key = element.dataset.i18n;
      if (!ruText.has(element)) ruText.set(element, element.textContent);
      element.textContent = lang === 'en' ? t(key, ruText.get(element)) : ruText.get(element);
    });

    Array.prototype.forEach.call(scope.querySelectorAll('[data-i18n-html]'), function (element) {
      const key = element.dataset.i18nHtml;
      if (!ruHtml.has(element)) ruHtml.set(element, element.innerHTML);
      element.innerHTML = lang === 'en' ? t(key, ruHtml.get(element)) : ruHtml.get(element);
    });

    ['title', 'aria-label', 'placeholder', 'content'].forEach(function (attr) {
      const selector = '[data-i18n-' + attr + ']';
      Array.prototype.forEach.call(scope.querySelectorAll(selector), function (element) {
        let store = ruAttrs.get(element);
        if (!store) { store = {}; ruAttrs.set(element, store); }
        if (!(attr in store)) store[attr] = element.getAttribute(attr) || '';
        const key = element.getAttribute('data-i18n-' + attr);
        element.setAttribute(attr, lang === 'en' ? t(key, store[attr]) : store[attr]);
      });
    });
  }

  /* ---------- переключение ---------- */
  function updateSwitches() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-lang-btn]'), function (button) {
      const active = button.dataset.langBtn === lang;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  function setLang(next, options) {
    const value = SUPPORTED.indexOf(next) === -1 ? 'ru' : next;
    const changed = value !== lang;
    lang = value;
    try { localStorage.setItem(STORAGE_KEY, value); } catch (e) { /* no-op */ }
    document.documentElement.lang = value;
    applyData();
    applyStatic(document);
    updateSwitches();
    if (changed && !(options && options.silent)) {
      window.dispatchEvent(new CustomEvent('linemoosa:lang', { detail: { lang: value } }));
    }
    return value;
  }

  function init() {
    document.documentElement.lang = lang;
    applyData();
    // Markup is Russian on load, so capture it before applying English.
    applyStatic(document);
    updateSwitches();
    document.addEventListener('click', function (event) {
      const button = event.target.closest && event.target.closest('[data-lang-btn]');
      if (!button) return;
      setLang(button.dataset.langBtn);
    });
    window.addEventListener('linemoosa:lang', updateSwitches);
  }

  window.I18n = {
    get lang() { return lang; },
    t: t,
    num: num,
    setLang: setLang,
    applyStatic: applyStatic,
    refreshData: function () { applyData(); },
    mineral: localizeMineral,
    rock: localizeRock,
    group: function (value) { return lang === 'en' ? (GROUPS[value] || value) : value; },
    rockType: function (value) { return lang === 'en' ? (ROCK_TYPES[value] || value) : value; },
    rankName: function (index, fallback) { return lang === 'en' ? (RANKS[index] || fallback) : fallback; },
    modeName: function (mode) {
      const tr = mode && MODES[mode.id];
      return lang === 'en' && tr ? tr.name : (mode ? mode.name : '');
    },
    modeEyebrow: function (mode) {
      const tr = mode && MODES[mode.id];
      return lang === 'en' && tr ? tr.eyebrow : (mode ? mode.eyebrow : '');
    },
    modeDescription: function (mode) {
      const tr = mode && MODES[mode.id];
      return lang === 'en' && tr ? tr.description : (mode ? mode.description : '');
    },
    settingLabel: function (def) {
      const tr = def && SETTINGS[def.key];
      return lang === 'en' && tr && tr.label ? tr.label : (def ? def.label : '');
    },
    settingHint: function (def) {
      const tr = def && SETTINGS[def.key];
      return lang === 'en' && tr && tr.hint ? tr.hint : (def ? def.hint : '');
    },
    settingOption: function (def, option) {
      const tr = def && SETTINGS[def.key];
      if (lang === 'en' && tr && tr.options && tr.options[option.value] != null) return tr.options[option.value];
      return option.label;
    },
    themeLabel: function (theme) {
      const tr = theme && THEMES[theme.id];
      return lang === 'en' && tr ? tr.label : (theme ? theme.label : '');
    },
    themeVibe: function (theme) {
      const tr = theme && THEMES[theme.id];
      return lang === 'en' && tr ? tr.vibe : (theme ? theme.vibe : '');
    },
    difficulty: function (value) {
      if (lang !== 'en') {
        return {
          'very-easy': 'очень лёгкий',
          easy: 'лёгкий',
          normal: 'обычный',
          hard: 'сложный',
          'very-hard': 'очень сложный',
          random: 'случайный'
        }[value] || 'обычный';
      }
      return {
        'very-easy': 'very easy',
        easy: 'easy',
        normal: 'normal',
        hard: 'hard',
        'very-hard': 'very hard',
        random: 'random'
      }[value] || 'normal';
    }
  };

  init();
})();
