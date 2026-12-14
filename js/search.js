/* ============================================================
   LineMoosa · единый поиск по минералам, породам, справочнику
   и банку тестов. Ищет по названиям, формулам, свойствам,
   фактам, ассоциациям и вариантам ответов.
   ============================================================ */
(function () {
  'use strict';

  function norm(value) {
    const subs = '₀₁₂₃₄₅₆₇₈₉';
    const sups = '⁰¹²³⁴⁵⁶⁷⁸⁹';
    return String(value == null ? '' : value)
      .toLowerCase()
      .replace(/[₀-₉]/g, function (ch) { return String(subs.indexOf(ch)); })
      .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, function (ch) { return String(sups.indexOf(ch)); })
      .replace(/ё/g, 'е')
      .replace(/[^a-zа-я0-9]+/gi, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function pair(value) {
    if (!value) return '';
    if (Array.isArray(value)) return (window.I18n && I18n.lang === 'en' ? value[1] : value[0]) || '';
    return value;
  }

  function tokensOf(query) {
    return norm(query).split(' ').filter(function (t) { return t.length > 0; });
  }

  function entries() {
    const out = [];
    const push = function (entry) {
      entry.key = norm([entry.title, entry.subtitle, entry.body, entry.extra].join(' '));
      entry.compact = entry.key.replace(/ /g, '');
      out.push(entry);
    };
    const enName = function (type, id) {
      const dict = window.LineMoosaEN && window.LineMoosaEN[type];
      return dict && dict[id] && dict[id].name ? dict[id].name : '';
    };

    if (window.MineralDB) {
      MineralDB.all.forEach(function (mineral) {
        const facts = window.MineralFacts ? MineralFacts.get(mineral.id) : {};
        const factText = Object.keys(facts).map(function (key) { return Array.isArray(facts[key]) ? facts[key].join(' ') : facts[key]; }).join(' ');
        push({
          type: 'mineral',
          id: mineral.id,
          title: mineral.name,
          subtitle: mineral.group + ' · ' + mineral.formula,
          body: [mineral.description, mineral.where, mineral.use, mineral.fact].filter(Boolean).join(' '),
          extra: [mineral.aliases, mineral.formula, mineral.where, mineral.use, mineral.fact, factText, enName('minerals', mineral.id)].filter(Boolean).join(' '),
          meta: mineral.hardness
        });
      });
    }

    if (window.RockDB) {
      RockDB.all.forEach(function (rock) {
        push({
          type: 'rock',
          id: rock.id,
          title: rock.name,
          subtitle: rock.type + ' · ' + rock.texture,
          body: [rock.description, rock.origin, rock.use, rock.fact].filter(Boolean).join(' '),
          extra: [rock.composition, rock.origin, rock.use, rock.fact, enName('rocks', rock.id)].filter(Boolean).join(' '),
          meta: rock.type
        });
      });
    }

    const ref = window.ReferenceData;
    if (ref) {
      ref.sections.forEach(function (section) {
        section.items.forEach(function (item) {
          const facts = (item.facts || []).map(pair).join(' ');
          push({
            type: 'ref',
            id: item.id,
            title: pair(item.title),
            subtitle: pair(section.title),
            body: pair(item.short) + ' ' + pair(item.body),
            extra: facts,
            sectionId: section.id
          });
        });
      });
    }

    const test = window.TestBankMeta;
    if (test && Array.isArray(test.bank)) {
      test.bank.forEach(function (item) {
        const opts = item.o.map(pair).join(' ');
        const label = test.labels[item.topic] || ['', ''];
        push({
          type: 'test',
          id: item.id,
          title: pair(item.q),
          subtitle: pair(label) + ' · ' + (item.level === 3 ? '3' : String(item.level)),
          body: pair(item.e),
          extra: opts,
          meta: item.topic
        });
      });
    }

    return out;
  }

  function scoreEntry(entry, tokenList, phrase) {
    let score = 0;
    const title = norm(entry.title);
    if (title === phrase) score += 260;
    else if (title.indexOf(phrase) === 0) score += 160;
    else if (title.indexOf(phrase) !== -1) score += 110;
    if (entry.key.indexOf(phrase) !== -1) score += 26;
    tokenList.forEach(function (token) {
      if (title.indexOf(token) === 0) score += 40;
      else if (title.indexOf(token) !== -1) score += 28;
      if (norm(entry.subtitle).indexOf(token) !== -1) score += 12;
      if (entry.key.indexOf(token) !== -1) score += 6;
    });
    if (entry.type === 'mineral') score += 5;
    else if (entry.type === 'rock') score += 4;
    else if (entry.type === 'ref') score += 3;
    else score += 1;
    return score;
  }

  function query(text, limitPerType) {
    const phrase = norm(text);
    if (phrase.length < 2) return [];
    const tokenList = tokensOf(text);
    if (!tokenList.length) return [];
    const all = entries();
    const found = [];
    all.forEach(function (entry) {
      for (let i = 0; i < tokenList.length; i += 1) {
        const token = tokenList[i];
        const compactToken = token.replace(/ /g, '');
        if (entry.key.indexOf(token) === -1 && entry.compact.indexOf(compactToken) === -1) return;
      }
      found.push({ entry: entry, score: scoreEntry(entry, tokenList, phrase) });
    });
    found.sort(function (a, b) { return b.score - a.score; });

    const grouped = { mineral: [], rock: [], ref: [], test: [] };
    const cap = limitPerType || 12;
    found.forEach(function (hit) {
      if (grouped[hit.entry.type] && grouped[hit.entry.type].length < cap) {
        grouped[hit.entry.type].push(hit.entry);
      }
    });
    return grouped;
  }

  function escapeRegExp(text) {
    return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function escapeHtml(text) {
    return String(text == null ? '' : text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function highlight(text, queryText) {
    const safe = escapeHtml(text);
    const parts = String(queryText || '').trim().split(/\s+/).filter(function (t) { return t.length >= 2; }).map(escapeRegExp);
    if (!parts.length) return safe;
    try {
      return safe.replace(new RegExp('(' + parts.join('|') + ')', 'gi'), '<mark>$1</mark>');
    } catch (err) {
      return safe;
    }
  }

  window.GlobalSearch = {
    query: query,
    highlight: highlight,
    norm: norm,
    tokens: tokensOf
  };
})();
