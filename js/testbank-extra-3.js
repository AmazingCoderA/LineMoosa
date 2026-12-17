/* ============================================================
   LineMoosa · олимпиадные задания-определители
   Не «какой цвет у X», а «дан портрет — определи минерал/породу».
   ============================================================ */
(function () {
  'use strict';

  const out = [];
  if (!window.MineralDB || !window.MineralFacts || !window.RockDB) {
    window.TestBankExtra3 = out;
    return;
  }

  const EN = window.LineMoosaEN || {};
  const enMinerals = EN.minerals || {};
  const enRocks = EN.rocks || {};

  function namePair(item, table) {
    const tr = table[item.id];
    return [item.name, tr && tr.name ? tr.name : item.name];
  }

  function uniqueNames(correct, pool, size, seed) {
    const options = [correct];
    const start = pool.length ? (Number(seed) || 0) % pool.length : 0;
    const step = pool.length > 7 ? 17 : 1;
    for (let i = 0; i < pool.length && options.length < size; i += 1) {
      const candidate = pool[(start + i * step) % pool.length];
      if (!candidate || candidate[0] === correct[0]) continue;
      if (options.some(function (o) { return o[0] === candidate[0]; })) continue;
      options.push(candidate);
    }
    return options;
  }

  let seq = 0;
  function add(item) {
    seq += 1;
    item.id = 'z' + seq;
    item.topic = item.topic || 'minerals';
    item.level = item.level || 2;
    out.push(item);
  }

  const mineralIds = [
    'gold', 'copper', 'pyrite', 'galena', 'sphalerite', 'cinnabar',
    'hematite', 'magnetite', 'graphite', 'talc', 'gypsum', 'calcite',
    'fluorite', 'quartz', 'diamond', 'sulfur', 'halite', 'muscovite',
    'kaolinite', 'dolomite', 'malachite', 'azurite', 'barite',
    'cerussite', 'limonite', 'opal', 'rhodonite', 'olivine'
  ];
  const mineralPool = MineralDB.all.map(function (m) { return namePair(m, enMinerals); });
  const factFields = ['luster', 'streak'];

  function factLine(mineral, key) {
    const value = MineralFacts.get(mineral.id)[key];
    if (!value) return '';
    return value;
  }

  mineralIds.forEach(function (id) {
    const mineral = MineralDB.get(id);
    if (!mineral) return;
    const luster = factLine(mineral, 'luster');
    const streak = factLine(mineral, 'streak');
    if (!luster || !streak) return;
    const hardnessRu = String(mineral.hardness).replace('.', ',');
    const hardnessEn = String(mineral.hardness);
    const name = namePair(mineral, enMinerals);
    const sameGroup = MineralDB.all.filter(function (m) { return m.group === mineral.group; }).map(function (m) { return namePair(m, enMinerals); });
    const options = uniqueNames(name, sameGroup.concat(mineralPool), 4, seq);
    if (options.length < 4) return;
    add({
      topic: 'minerals', level: 2, auto: true,
      q: [
        'Блеск: ' + luster[0] + '; черта: ' + streak[0] + '; твёрдость: ' + hardnessRu + '. Определите минерал.',
        'Lustre: ' + luster[1] + '; streak: ' + streak[1] + '; hardness: ' + hardnessEn + '. Identify the mineral.'
      ],
      o: options, c: 0,
      e: [
        name[0] + ' — ' + luster[0] + ' блеск, ' + streak[0] + ' черта, твёрдость ' + hardnessRu + '. ' + (mineral.fact || ''),
        name[1] + ' has ' + luster[1] + ' lustre, a ' + streak[1] + ' streak and hardness ' + hardnessEn + '. ' + (mineral.fact || '')
      ]
    });
  });

  const rockIds = [
    'granite', 'basalt', 'obsidian', 'pumice', 'limestone', 'sandstone',
    'shale', 'marble', 'gneiss', 'schist', 'slate', 'quartzite',
    'kimberlite', 'carbonatite', 'komatiite', 'diabase', 'dacite',
    'phonolite', 'pyroxenite', 'anthracite', 'loess', 'bauxite', 'tillite'
  ];
  const rockPool = RockDB.all.map(function (r) { return namePair(r, enRocks); });

  rockIds.forEach(function (id) {
    const rock = RockDB.get(id);
    if (!rock) return;
    const name = namePair(rock, enRocks);
    const sameType = RockDB.all.filter(function (r) { return r.type === rock.type; }).map(function (r) { return namePair(r, enRocks); });
    const options = uniqueNames(name, sameType.concat(rockPool), 4, seq);
    if (options.length < 4) return;
    add({
      topic: 'rocks', level: 2, auto: true,
      q: [
        'Состав: ' + rock.composition + '. Текстура: ' + rock.texture + '. Происхождение: ' + rock.origin + '. Что это за порода?',
        'Composition: ' + rock.composition + '. Texture: ' + rock.texture + '. Origin: ' + rock.origin + '. Which rock is it?'
      ],
      o: options, c: 0,
      e: [name[0] + ' — ' + rock.type + ' порода. ' + (rock.fact || ''), name[1] + ' is a ' + rock.type + ' rock. ' + (rock.fact || '')]
    });
  });

  const diagnostics = [
    {
      q: ['У какого минерала вишнёво-красная черта?', 'Which mineral gives a cherry-red streak?'],
      correct: 'hematite', wrong: ['magnetite', 'pyrite', 'cinnabar'],
      e: ['Гематит Fe₂O₃ даёт вишнёво-красную черту — это его главный диагностический признак.', 'Hematite Fe₂O₃ gives a cherry-red streak, its key diagnostic feature.']
    },
    {
      q: ['Какой минерал бурно вскипает с соляной кислотой?', 'Which mineral fizzes vigorously with hydrochloric acid?'],
      correct: 'calcite', wrong: ['quartz', 'halite', 'gypsum'],
      e: ['Кальцит — карбонат, при реакции с HCl выделяется CO₂.', 'Calcite is a carbonate; HCl releases CO₂.']
    },
    {
      q: ['Какой газ выделяется при реакции кальцита с HCl?', 'Which gas is released when calcite reacts with HCl?'],
      options: [['Углекислый газ CO₂', 'Carbon dioxide CO₂'], ['Кислород O₂', 'Oxygen O₂'], ['Водород H₂', 'Hydrogen H₂'], ['Азот N₂', 'Nitrogen N₂']],
      c: 0,
      e: ['CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑.', 'CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑.']
    },
    {
      q: ['Какой минерал притягивается магнитом?', 'Which mineral is attracted by a magnet?'],
      correct: 'magnetite', wrong: ['hematite', 'pyrite', 'galena'],
      e: ['Магнетит Fe₃O₄ сильно магнитный; гематит обычно нет.', 'Magnetite Fe₃O₄ is strongly magnetic; hematite usually is not.']
    },
    {
      q: ['У какого минерала алмазный блеск и твёрдость 10?', 'Which mineral has adamantine lustre and hardness 10?'],
      correct: 'diamond', wrong: ['quartz', 'corundum', 'topaz'],
      e: ['Алмаз — самый твёрдый минерал, его блеск называют алмазным.', 'Diamond is the hardest mineral and has adamantine lustre.']
    },
    {
      q: ['Для какого минерала типичен матовый, землистый блеск?', 'Which mineral typically has a dull, earthy lustre?'],
      correct: 'kaolinite', wrong: ['quartz', 'galena', 'diamond'],
      e: ['Каолинит — мягкий глинистый минерал с матовым землистым блеском.', 'Kaolinite is a soft clay mineral with a dull, earthy lustre.']
    },
    {
      q: ['У какого минерала шелковистый блеск?', 'Which mineral has a silky lustre?'],
      correct: 'gypsum', wrong: ['pyrite', 'galena', 'magnetite'],
      e: ['Волокнистый гипс даёт шелковистый блеск.', 'Fibrous gypsum shows a silky lustre.']
    },
    {
      q: ['Какой минерал имеет металлический блеск и серую черту?', 'Which mineral has metallic lustre and a grey streak?'],
      correct: 'galena', wrong: ['quartz', 'calcite', 'sulfur'],
      e: ['Галенит PbS — металлический блеск, серая черта, высокая плотность.', 'Galena PbS has metallic lustre, a grey streak and high density.']
    }
  ];

  diagnostics.forEach(function (item) {
    let options;
    let correctIndex = 0;
    if (item.options) {
      options = item.options;
      correctIndex = item.c || 0;
    } else {
      const correctMineral = MineralDB.get(item.correct);
      if (!correctMineral) return;
      const correct = namePair(correctMineral, enMinerals);
      const pool = item.wrong.map(function (id) { const m = MineralDB.get(id); return m ? namePair(m, enMinerals) : null; }).filter(Boolean);
      options = uniqueNames(correct, pool.concat(mineralPool), 4);
    }
    add({
      topic: 'olympiad', level: 3,
      q: item.q, o: options, c: correctIndex, e: item.e
    });
  });

  window.TestBankExtra3 = out;
})();
