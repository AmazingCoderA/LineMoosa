/* ============================================================
   LineMoosa · диагностический генератор вопросов
   Строит задания по блеску, цвету черты, спайности, реакции
   с HCl и типу горной породы из базы минералов и пород.
   ============================================================ */
(function () {
  'use strict';

  const out = [];
  if (!window.MineralDB || !window.MineralFacts) {
    window.TestBankExtra3 = out;
    return;
  }

  const EN = window.LineMoosaEN || {};
  const enMinerals = EN.minerals || {};
  const enRocks = EN.rocks || {};

  function namePair(mineral) {
    const tr = enMinerals[mineral.id];
    return [mineral.name, tr && tr.name ? tr.name : mineral.name];
  }

  function uniqueOptions(correct, pool, size) {
    const options = [correct];
    const seen = {};
    seen[correct[0]] = true;
    for (let i = 0; i < pool.length && options.length < size; i += 1) {
      const value = pool[i];
      if (!value || !value[0] || seen[value[0]]) continue;
      seen[value[0]] = true;
      options.push(value);
    }
    return options;
  }

  function allValues(key) {
    const values = [];
    Object.keys(MineralFacts.overrides).forEach(function (id) {
      const value = MineralFacts.overrides[id][key];
      if (value && value[0]) values.push(value);
    });
    return values;
  }

  let seq = 0;
  function add(item) {
    seq += 1;
    item.id = 'z' + seq;
    item.topic = item.topic || 'minerals';
    item.level = item.level || 2;
    out.push(item);
  }

  function addProperty(ids, key, topic, level) {
    let pool = allValues(key);
    if (key === 'streak') pool = pool.filter(function (value) { return value[0] !== 'белая' && value[0] !== 'бесцветная'; });
    ids.forEach(function (id) {
      const mineral = MineralDB.get(id);
      if (!mineral) return;
      const facts = MineralFacts.get(id);
      const correct = facts[key];
      if (!correct) return;
      if (key === 'streak' && (correct[0] === 'белая' || correct[0] === 'бесцветная')) return;
      if (key === 'luster' && correct[0].indexOf('стеклянный или смешанный') === 0) return;
      if (key === 'cleavage' && correct[0].indexOf('обычно отсутствует') === 0) return;
      const options = uniqueOptions(correct, pool, 4);
      if (options.length < 4) return;
      const name = namePair(mineral);
      let q;
      let e;
      if (key === 'streak') {
        q = ['Какой цвет черты у минерала ' + name[0] + '?', 'What is the streak of ' + name[1] + '?'];
        e = ['У минерала ' + name[0] + ' черта ' + correct[0] + '.', 'The streak of ' + name[1] + ' is ' + correct[1] + '.'];
      } else if (key === 'luster') {
        q = ['Какой блеск у минерала ' + name[0] + '?', 'What is the lustre of ' + name[1] + '?'];
        e = ['Для ' + name[0] + ' характерен ' + correct[0] + ' блеск.', name[1] + ' shows ' + correct[1] + ' lustre.'];
      } else {
        q = ['Какая спайность у минерала ' + name[0] + '?', 'What is the cleavage of ' + name[1] + '?'];
        e = ['У ' + name[0] + ' ' + correct[0] + '.', name[1] + ' has ' + correct[1] + ' cleavage.'];
      }
      add({ topic: topic, level: level, q: q, o: options, c: 0, e: e });
    });
  }

  const diagnostic = [
    'talc', 'gypsum', 'calcite', 'fluorite', 'apatite', 'orthoclase',
    'quartz', 'topaz', 'corundum', 'diamond', 'gold', 'copper',
    'sulfur', 'graphite', 'halite', 'sylvite', 'biotite', 'muscovite',
    'kaolinite', 'dolomite', 'siderite', 'malachite', 'azurite',
    'pyrite', 'galena', 'sphalerite', 'chalcopyrite', 'cinnabar',
    'hematite', 'magnetite', 'goethite', 'rutile', 'cassiterite',
    'beryl', 'tourmaline', 'olivine', 'augite', 'hornblende',
    'plagioclase', 'zircon', 'kyanite', 'staurolite', 'opal',
    'rhodonite', 'barite', 'cerussite', 'anglesite', 'wulfenite',
    'crocoite', 'limonite', 'antigorite', 'monazite'
  ];

  addProperty(diagnostic, 'streak', 'minerals', 2);
  addProperty(diagnostic.slice(0, 34), 'luster', 'minerals', 2);
  addProperty(diagnostic.slice(0, 28), 'cleavage', 'minerals', 3);

  /* реакция с HCl */
  const acidOptions = [
    ['Бурно вскипает', 'Vigorous fizzing'],
    ['Слабо вскипает', 'Weak fizzing'],
    ['Не реагирует', 'No reaction'],
    ['Растворяется без газа', 'Dissolves without gas']
  ];
  ['calcite', 'dolomite', 'malachite', 'siderite', 'magnesite', 'cerussite', 'azurite', 'smithsonite'].forEach(function (id) {
    const mineral = MineralDB.get(id);
    if (!mineral) return;
    const facts = MineralFacts.get(id);
    const text = facts.acid ? facts.acid[0].toLowerCase() : '';
    const correct = text.indexOf('бурно') !== -1 ? 0 : (text.indexOf('вскипает') !== -1 || text.indexOf('слабо') !== -1 ? 1 : 2);
    const name = namePair(mineral);
    add({
      topic: 'minerals', level: 2,
      q: ['Как реагирует с соляной кислотой минерал ' + name[0] + '?', 'How does ' + name[1] + ' react with hydrochloric acid?'],
      o: acidOptions, c: correct,
      e: ['У ' + name[0] + ' ' + facts.acid[0] + '.', name[1] + ': ' + facts.acid[1] + '.']
    });
  });

  /* тип горной породы */
  const rockTypes = [
    ['магматическая', 'igneous'],
    ['осадочная', 'sedimentary'],
    ['метаморфическая', 'metamorphic']
  ];
  const rockIds = [
    'granite', 'basalt', 'obsidian', 'pumice', 'gabbro', 'andesite',
    'rhyolite', 'limestone', 'sandstone', 'shale', 'conglomerate',
    'breccia', 'coal', 'chalk', 'rock-salt', 'marble', 'gneiss',
    'schist', 'slate', 'quartzite', 'amphibolite', 'hornfels',
    'eclogite', 'kimberlite', 'carbonatite', 'komatiite', 'loess',
    'marl', 'bauxite', 'diabase', 'dacite', 'phonolite', 'pyroxenite'
  ];
  rockIds.forEach(function (id) {
    const rock = RockDB.get(id);
    if (!rock) return;
    const typeIndex = rockTypes.findIndex(function (pair) { return pair[0] === rock.type; });
    if (typeIndex === -1) return;
    const tr = enRocks[id];
    const name = [rock.name, tr && tr.name ? tr.name : rock.name];
    const options = rockTypes.map(function (pair) { return [pair[0], pair[1]]; });
    add({
      topic: 'rocks', level: 1,
      q: ['К какому типу относится порода ' + name[0] + '?', 'What type of rock is ' + name[1] + '?'],
      o: options, c: typeIndex,
      e: [name[0] + ' — ' + rock.type + ' порода.', name[1] + ' is a ' + rockTypes[typeIndex][1] + ' rock.']
    });
  });

  /* отдельные вопросы про CO₂ и кислотный тест */
  add({
    topic: 'minerals', level: 1,
    q: ['Какой газ выделяется при реакции кальцита с соляной кислотой?', 'Which gas is released when calcite reacts with hydrochloric acid?'],
    o: [['Углекислый газ CO₂', 'Carbon dioxide CO₂'], ['Кислород O₂', 'Oxygen O₂'], ['Водород H₂', 'Hydrogen H₂'], ['Азот N₂', 'Nitrogen N₂']],
    c: 0,
    e: ['CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑.', 'CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑.']
  });
  add({
    topic: 'minerals', level: 2,
    q: ['Почему кальцит считают простым в диагностике?', 'Why is calcite easy to identify?'],
    o: [
      ['Он бурно вскипает с HCl', 'It fizzes vigorously with HCl'],
      ['Он магнитен', 'It is magnetic'],
      ['Он имеет металлический блеск', 'It has a metallic lustre'],
      ['Он растворяется в воде', 'It dissolves in water']
    ],
    c: 0,
    e: ['Выделение CO₂ при реакции с кислотой — быстрый полевой тест на карбонаты.', 'CO₂ release with acid is a quick field test for carbonates.']
  });
  add({
    topic: 'minerals', level: 2,
    q: ['Как отличить кальцит от кварца без приборов?', 'How can you distinguish calcite from quartz without instruments?'],
    o: [
      ['Капнуть HCl: кальцит вскипает', 'Add HCl: calcite fizzes'],
      ['Проверить магнитность', 'Test magnetism'],
      ['Понюхать', 'Smell it'],
      ['Опустить в воду', 'Put it in water']
    ],
    c: 0,
    e: ['Кальцит — карбонат и реагирует с кислотой, кварц — нет.', 'Calcite is a carbonate and reacts with acid; quartz does not.']
  });

  window.TestBankExtra3 = out;
})();
