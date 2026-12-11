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
    return difficulty === 'easy' ? 3 : difficulty === 'hard' ? 5 : 4;
  }

  function fmt(n) {
    return String(n).replace('.', ',');
  }

  function glassClue(mineral) {
    return mineral.hardness > 5.5
      ? mineral.name + ' оставляет царапину на стекле.'
      : 'Стекло (5,5) оставляет царапину на ' + mineral.name + '.';
  }

  function makeHint(mineral) {
    return [mineral.hint, glassClue(mineral)].filter(Boolean).join(' ');
  }

  function mineralFact(mineral) {
    return mineral.fact + ' Твёрдость по Моосу — ' + fmt(mineral.hardness) + ' из 10.';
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
        eyebrow: 'угадайте твёрдость',
        prompt: 'Чему равна твёрдость этого минерала?',
        caption: 'Одна из ступеней шкалы Мооса',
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
        eyebrow: 'найдите минерал',
        prompt: 'Какой минерал имеет такую твёрдость?',
        caption: 'По шкале Мооса',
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
          label: a.name + ' царапает ' + b.name,
          sub: 'у ' + a.name + ' твёрдость выше',
          correct: a.hardness > b.hardness
        },
        {
          label: b.name + ' царапает ' + a.name,
          sub: 'у ' + b.name + ' твёрдость выше',
          correct: b.hardness > a.hardness
        },
        {
          label: 'Никто — твёрдость одинаковая',
          sub: 'оба оставляют лишь слабый след',
          correct: a.hardness === b.hardness
        }
      ], rand);

      const harder = a.hardness > b.hardness ? a : b;
      const softer = a.hardness > b.hardness ? b : a;
      const hintMineral = rand() < 0.5 ? a : b;

      return {
        mode: 'duel',
        eyebrow: 'кто кого царапает',
        prompt: 'Кто оставит царапину?',
        caption: 'Твёрдый минерал чертит более мягкий',
        display: { kind: 'duel', a: a, b: b },
        options: options,
        hint: hintMineral.name + ' имеет твёрдость ' + fmt(hintMineral.hardness) + ' по шкале Мооса.',
        fact: 'Твёрдости: ' + a.name + ' — ' + fmt(a.hardness) + ', ' + b.name + ' — ' + fmt(b.hardness) +
          '. Более твёрдый ' + harder.name + ' оставляет след на ' + softer.name + '.',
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
        eyebrow: 'определите по формуле',
        prompt: 'Кому принадлежит эта формула?',
        caption: 'Химический состав минерала',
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
        return { factor: f, label: FACTOR_LABEL[f], value: factorValue(target, f), color: f === 'color' ? target.color : null };
      });

      const others = sampleOthers(pool, target.id, Math.max(1, optionCount(ctx.difficulty) - 1), rand);
      const options = shuffle([target].concat(others).map(function (m) {
        return { label: m.name, sub: m.group, correct: m.id === target.id };
      }), rand);

      return {
        mode: 'guess',
        eyebrow: 'угадай по описанию',
        prompt: 'Какой минерал описывают эти признаки?',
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
        prompt = 'Что это за горная порода?';
        clues = [
          { label: 'Описание', value: target.description },
          { label: 'Текстура', value: target.texture },
          { label: 'Происхождение', value: target.origin }
        ];
        options = shuffle([target].concat(sampleOthers(rocks, target.id, optionCount(ctx.difficulty) - 1, rand)).map(function (r) {
          return { label: r.name, sub: r.type, correct: r.id === target.id };
        }), rand);
      } else {
        prompt = 'Какая порода имеет такой состав?';
        clues = [
          { label: 'Состав', value: target.composition },
          { label: 'Текстура', value: target.texture }
        ];
        options = shuffle([target].concat(sampleOthers(rocks, target.id, optionCount(ctx.difficulty) - 1, rand)).map(function (r) {
          return { label: r.name, sub: r.type, correct: r.id === target.id };
        }), rand);
      }

      return {
        mode: 'rocks',
        eyebrow: 'тренировка горных пород',
        prompt: prompt,
        display: { kind: 'clues', clues: clues },
        options: options,
        hint: target.type + ' порода, ' + target.texture + '.',
        fact: target.description + ' ' + target.fact,
        subjectId: target.id
      };
    }
  });

  window.GameModes = {
    register: register,
    get: get,
    list: list,
    helpers: { pick: pick, shuffle: shuffle, fmt: fmt, optionCount: optionCount }
  };
})();
