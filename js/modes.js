/* ============================================================
   LineMoosa · режимы игры
   Новый режим: GameModes.register({ id, name, eyebrow, generate })
   ============================================================ */
(function () {
  'use strict';

  const modes = new Map();

  function register(def) {
    if (!def || !def.id || !def.name || typeof def.generate !== 'function') {
      throw new Error('GameModes: нужны id, name и generate()');
    }
    modes.set(def.id, def);
    window.dispatchEvent(new CustomEvent('linemoosa:modes-schema', { detail: def }));
    return def;
  }

  function get(id) { return modes.get(id) || null; }
  function list() { return Array.from(modes.values()); }

  /* ---------- утилиты ---------- */
  function randInt(max, rand) { return Math.floor((rand || Math.random)() * max); }

  function pick(arr, rand) { return arr[randInt(arr.length, rand)]; }

  function pickDifferent(arr, lastId, rand) {
    if (arr.length < 2) return arr[0];
    let item = pick(arr, rand);
    let guard = 0;
    while (item.id === lastId && guard++ < 24) item = pick(arr, rand);
    return item;
  }

  function shuffle(arr, rand) {
    const rnd = rand || Math.random;
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      const tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
    }
    return arr;
  }

  function sampleOthers(pool, excludeId, n, rand) {
    return shuffle(pool.filter(function (m) { return m.id !== excludeId; }), rand).slice(0, n);
  }

  function optionCount(difficulty) {
    const override = window.Settings ? Number(Settings.get('optionCount')) || 0 : 0;
    if (override >= 2) return override;
    if (difficulty === 'very-easy') return 2;
    if (difficulty === 'easy') return 3;
    if (difficulty === 'hard') return 5;
    if (difficulty === 'very-hard') return 6;
    return 4;
  }

  function fmt(n) {
    return I18n.num(n);
  }

  function glassClue(mineral) {
    return mineral.hardness > 5.5
      ? I18n.t('quiz.glass.harder', '{name} оставляет царапину на стекле.', { name: mineral.name })
      : I18n.t('quiz.glass.softer', 'Стекло (5,5) оставляет царапину на {name}.', { name: mineral.name });
  }

  function makeHint(mineral) {
    return [mineral.hint, glassClue(mineral)].filter(Boolean).join(' ');
  }

  function mineralFact(mineral) {
    return mineral.fact + ' ' + I18n.t('quiz.fact.hardness', 'Твёрдость по Моосу — {hardness} из 10.', { hardness: fmt(mineral.hardness) });
  }

  /* ---------- 1. твёрдость минерала ---------- */
  register({
    id: 'hardness',
    name: 'Твёрдость',
    eyebrow: 'угадайте твёрдость',
    description: 'Дан минерал — выберите его ступень на шкале.',
    generate: function (ctx) {
      const rand = ctx.rand;
      const mineral = pickDifferent(ctx.minerals, ctx.lastId, rand);
      const count = optionCount(ctx.difficulty);
      const values = [mineral.hardness];
      while (values.length < count) {
        const v = 1 + randInt(10, rand);
        if (values.indexOf(v) === -1) values.push(v);
      }
      const options = shuffle(values.map(function (v) {
        return { label: String(v), num: v, correct: v === mineral.hardness };
      }), rand);

      return {
        mode: 'hardness',
        eyebrow: I18n.t('quiz.hardness.eyebrow', 'угадайте твёрдость'),
        prompt: I18n.t('quiz.hardness.prompt', 'Чему равна твёрдость этого минерала?'),
        caption: I18n.t('quiz.hardness.caption', 'Одна из ступеней шкалы Мооса'),
        display: { kind: 'mineral', mineral: mineral },
        options: options,
        hint: makeHint(mineral),
        fact: mineralFact(mineral),
        subjectId: mineral.id
      };
    }
  });

  /* ---------- 2. минерал по твёрдости ---------- */
  register({
    id: 'mineral',
    name: 'Минерал',
    eyebrow: 'найдите минерал',
    description: 'Дана ступень — выберите минерал с такой твёрдостью.',
    generate: function (ctx) {
      const rand = ctx.rand;
      const target = pickDifferent(ctx.minerals, ctx.lastId, rand);
      const others = sampleOthers(ctx.minerals, target.id, optionCount(ctx.difficulty) - 1, rand);
      const options = shuffle([target].concat(others).map(function (m) {
        return {
          label: m.name,
          sub: m.formula,
          subType: 'formula',
          correct: m.id === target.id
        };
      }), rand);

      return {
        mode: 'mineral',
        eyebrow: I18n.t('quiz.mineral.eyebrow', 'найдите минерал'),
        prompt: I18n.t('quiz.mineral.prompt', 'Какой минерал имеет такую твёрдость?'),
        caption: I18n.t('quiz.mineral.caption', 'По шкале Мооса'),
        display: { kind: 'number', value: fmt(target.hardness) },
        options: options,
        hint: target.clue,
        fact: mineralFact(target),
        subjectId: target.id
      };
    }
  });

  /* ---------- 3. дуэль: кто кого царапает ---------- */
  register({
    id: 'duel',
    name: 'Дуэль',
    eyebrow: 'кто кого царапает',
    description: 'Два минерала — определите, кто оставит след.',
    generate: function (ctx) {
      const rand = ctx.rand;
      const a = pick(ctx.minerals, rand);
      let b = pick(ctx.minerals, rand);
      let guard = 0;
      while ((b.id === a.id || b.hardness === a.hardness) && guard++ < 40) b = pick(ctx.minerals, rand);

      const options = shuffle([
        {
          label: I18n.t('quiz.duel.scratches', '{a} царапает {b}', { a: a.name, b: b.name }),
          sub: I18n.t('quiz.duel.higher', 'у {name} твёрдость выше', { name: a.name }),
          correct: a.hardness > b.hardness
        },
        {
          label: I18n.t('quiz.duel.scratches', '{a} царапает {b}', { a: b.name, b: a.name }),
          sub: I18n.t('quiz.duel.higher', 'у {name} твёрдость выше', { name: b.name }),
          correct: b.hardness > a.hardness
        },
        {
          label: I18n.t('quiz.duel.nobody', 'Никто — твёрдость одинаковая'),
          sub: I18n.t('quiz.duel.nobodySub', 'оба оставляют лишь слабый след'),
          correct: a.hardness === b.hardness
        }
      ], rand);

      const harder = a.hardness > b.hardness ? a : b;
      const softer = a.hardness > b.hardness ? b : a;
      const hintMineral = rand() < 0.5 ? a : b;

      return {
        mode: 'duel',
        eyebrow: I18n.t('quiz.duel.eyebrow', 'кто кого царапает'),
        prompt: I18n.t('quiz.duel.prompt', 'Кто оставит царапину?'),
        caption: I18n.t('quiz.duel.caption', 'Твёрдый минерал чертит более мягкий'),
        display: { kind: 'duel', a: a, b: b },
        options: options,
        hint: I18n.t('quiz.duel.hint', '{name} имеет твёрдость {hardness} по шкале Мооса.', { name: hintMineral.name, hardness: fmt(hintMineral.hardness) }),
        fact: I18n.t('quiz.duel.fact', 'Твёрдости: {a} — {ha}, {b} — {hb}. Более твёрдый {harder} оставляет след на {softer}.', {
          a: a.name, ha: fmt(a.hardness), b: b.name, hb: fmt(b.hardness), harder: harder.name, softer: softer.name
        }),
        subjectId: null
      };
    }
  });

  /* ---------- 4. формула ---------- */
  register({
    id: 'formula',
    name: 'Формула',
    eyebrow: 'определите по формуле',
    description: 'Дана химическая формула — назовите минерал.',
    generate: function (ctx) {
      const rand = ctx.rand;
      const target = pickDifferent(ctx.minerals, ctx.lastId, rand);
      const others = sampleOthers(ctx.minerals, target.id, optionCount(ctx.difficulty) - 1, rand);
      const options = shuffle([target].concat(others).map(function (m) {
        return { label: m.name, sub: m.group, correct: m.id === target.id };
      }), rand);

      return {
        mode: 'formula',
        eyebrow: I18n.t('quiz.formula.eyebrow', 'определите по формуле'),
        prompt: I18n.t('quiz.formula.prompt', 'Кому принадлежит эта формула?'),
        caption: I18n.t('quiz.formula.caption', 'Химический состав минерала'),
        display: { kind: 'formula', formula: target.formula },
        options: options,
        hint: target.clue,
        fact: mineralFact(target),
        subjectId: target.id
      };
    }
  });

  /* ---------- 5. шкала Мооса: обучение и справочник ---------- */
  register({
    id: 'scale',
    name: 'Шкала Мооса',
    kind: 'study',
    eyebrow: 'справочник и обучение',
    description: 'Шкала, карточки минералов, породы и поиск по всей базе.',
    generate: function () { return null; }
  });

  /* ---------- 6. угадай по описанию ---------- */
  const FACTOR_LABEL = {
    description: 'Описание', formula: 'Формула', hardness: 'Твёрдость', class: 'Класс',
    color: 'Цвет', where: 'Где встречается', use: 'Применение'
  };
  const ALL_FACTORS = Object.keys(FACTOR_LABEL);

  function factorValue(mineral, factor) {
    switch (factor) {
      case 'description': return mineral.description || mineral.clue || mineral.fact || '';
      case 'formula': return mineral.formula || '—';
      case 'hardness': return fmt(mineral.hardness);
      case 'class': return mineral.group || '—';
      case 'color': return mineral.color || '#999999';
      case 'where': return mineral.where || '—';
      case 'use': return mineral.use || '—';
      default: return '';
    }
  }

  register({
    id: 'guess',
    name: 'Угадай',
    kind: 'config',
    eyebrow: 'угадай по описанию',
    description: 'Выберите факторы, сложность и пул минералов — и угадывайте по подсказкам.',
    generate: function (ctx) {
      const rand = ctx.rand;
      const pool = (ctx.pool && ctx.pool.length ? ctx.pool : ctx.minerals).slice();
      const target = pickDifferent(pool, ctx.lastId, rand);
      let factors = Array.isArray(ctx.factors) && ctx.factors.length ? ctx.factors.slice() : ['description'];

      function signature(list, mineral) {
        return list.map(function (f) { return String(factorValue(mineral, f)); }).join('|');
      }
      function isUnique(list) {
        const sig = signature(list, target);
        let count = 0;
        pool.forEach(function (m) { if (signature(list, m) === sig) count += 1; });
        return count === 1;
      }

      let guard = 0;
      while (!isUnique(factors) && guard++ < ALL_FACTORS.length) {
        const extra = ALL_FACTORS.find(function (f) { return factors.indexOf(f) === -1; });
        if (!extra) break;
        factors.push(extra);
      }

      const clues = factors.map(function (f) {
        return { factor: f, label: I18n.t('factor.' + f, FACTOR_LABEL[f]), value: factorValue(target, f), color: f === 'color' ? target.color : null };
      });

      const others = sampleOthers(pool, target.id, Math.max(1, optionCount(ctx.difficulty) - 1), rand);
      const options = shuffle([target].concat(others).map(function (m) {
        return { label: m.name, sub: m.group, correct: m.id === target.id };
      }), rand);

      return {
        mode: 'guess',
        eyebrow: I18n.t('quiz.guess.eyebrow', 'угадай по описанию'),
        prompt: I18n.t('quiz.guess.prompt', 'Какой минерал описывают эти признаки?'),
        display: { kind: 'clues', clues: clues },
        options: options,
        hint: target.hint || target.description,
        fact: (target.description ? target.description + ' ' : '') + target.fact,
        subjectId: target.id
      };
    }
  });

  /* ---------- 7. тренировка горных пород ---------- */
  register({
    id: 'rocks',
    name: 'Породы',
    eyebrow: 'тренировка горных пород',
    description: 'Определите породу по описанию, строению или составу.',
    generate: function (ctx) {
      const rand = ctx.rand;
      const rocks = ctx.rocks && ctx.rocks.length ? ctx.rocks : [];
      if (!rocks.length) throw new Error('RockDB пуст');
      const target = pickDifferent(rocks, ctx.lastId, rand);
      const variant = rand() < 0.65 ? 'description' : 'composition';
      let prompt;
      let clues;
      let options;

      if (variant === 'description') {
        prompt = I18n.t('rocks.promptDescription', 'Что это за горная порода?');
        clues = [
          { label: I18n.t('rocks.labelDescription', 'Описание'), value: target.description },
          { label: I18n.t('rocks.labelTexture', 'Текстура'), value: target.texture },
          { label: I18n.t('rocks.labelOrigin', 'Происхождение'), value: target.origin }
        ];
        options = shuffle([target].concat(sampleOthers(rocks, target.id, optionCount(ctx.difficulty) - 1, rand)).map(function (r) {
          return { label: r.name, sub: r.type, correct: r.id === target.id };
        }), rand);
      } else {
        prompt = I18n.t('rocks.promptComposition', 'Какая порода имеет такой состав?');
        clues = [
          { label: I18n.t('rocks.labelComposition', 'Состав'), value: target.composition },
          { label: I18n.t('rocks.labelTexture', 'Текстура'), value: target.texture }
        ];
        options = shuffle([target].concat(sampleOthers(rocks, target.id, optionCount(ctx.difficulty) - 1, rand)).map(function (r) {
          return { label: r.name, sub: r.type, correct: r.id === target.id };
        }), rand);
      }

      return {
        mode: 'rocks',
        eyebrow: I18n.t('quiz.rocks.eyebrow', 'тренировка горных пород'),
        prompt: prompt,
        display: { kind: 'clues', clues: clues },
        options: options,
        hint: I18n.t('rocks.hint', '{type} порода, {texture}.', { type: target.type, texture: target.texture }),
        fact: target.description + ' ' + target.fact,
        subjectId: target.id
      };
    }
  });

  /* Режим: Тест (смешанная теория) */
  register({
    id: 'test',
    name: 'Тест',
    desc: 'теория, геология, олимпиада',
    kind: 'quiz',
    generate: function (ctx) {
      const topic = (ctx && ctx.testTopic) || 'mixed';
      let pool;
      if (topic === 'minerals') pool = ['mineral', 'compare', 'guess', 'formula'];
      else if (topic === 'rocks') pool = ['rocks'];
      else if (topic === 'hardness') pool = ['hardness', 'compare'];
      else if (topic === 'formula') pool = ['formula', 'mineral'];
      else if (topic === 'theory') pool = ['guess', 'rocks', 'mineral'];
      else pool = ['hardness', 'mineral', 'formula', 'compare', 'guess', 'rocks'];
      pool = pool.filter(function (id) { const m = get(id); return m && (m.kind === 'quiz' || !m.kind); });
      const pick = pool[Math.floor((ctx.rand ? ctx.rand() : Math.random()) * pool.length)] || 'hardness';
      const mode = get(pick);
      const q = mode.generate(ctx);
      q.mode = 'test';
      q.eyebrow = (I18n.t('test.eyebrow','Тест')) + ' · ' + (q.eyebrow || '');
      return q;
    }
  });

  window.GameModes = {
    register: register,
    get: get,
    list: list,
    helpers: { pick: pick, shuffle: shuffle, fmt: fmt, optionCount: optionCount }
  };
})();
