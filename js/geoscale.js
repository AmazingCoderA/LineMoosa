/* ============================================================
   LineMoosa · стратиграфическая шкала и запоминалки
   ============================================================ */
(function () {
  'use strict';

  window.GeoScale = {
    eras: [
      {
        id: 'archaean', title: ['Архей', 'Archaean'], range: ['4,0–2,5 млрд лет назад', '4.0–2.5 Ga'],
        items: [
          {
            id: 'archaean', title: ['Архей', 'Archaean'], range: ['4,0–2,5 млрд лет', '4.0–2.5 Ga'],
            text: ['Древнейшая эра: формирование первичной коры, первые микроорганизмы, зеленокаменные пояса и древние щиты.', 'Oldest era: formation of primary crust, earliest microorganisms, greenstone belts and ancient shields.'],
            events: [['Зарождение жизни в океане', 'Life appears in the ocean'], ['Образование древних кратонов', 'Ancient cratons form']],
            rocks: ['Гнейсы, граниты, зеленокаменные породы', 'Gneisses, granites, greenstone rocks'],
            minerals: ['Золото, железо, хромиты', 'Gold, iron, chromite']
          }
        ]
      },
      {
        id: 'proterozoic', title: ['Протерозой', 'Proterozoic'], range: ['2,5 млрд–541 млн лет назад', '2.5 Ga–541 Ma'],
        items: [
          {
            id: 'proterozoic', title: ['Протерозой', 'Proterozoic'], range: ['2,5 млрд–541 млн лет', '2.5 Ga–541 Ma'],
            text: ['Долгая эра накопления кислорода, образования многоклеточных организмов, крупных осадочных толщ и железных руд.', 'A long era of oxygen accumulation, early multicellular life, thick sedimentary sequences and iron ores.'],
            events: [['Кислородная революция', 'Great Oxidation Event'], ['Первые многоклеточные', 'First multicellular organisms']],
            rocks: ['Железистые кварциты, доломиты, кварциты', 'Banded iron formations, dolomites, quartzites'],
            minerals: ['Железо, марганец, графит', 'Iron, manganese, graphite']
          }
        ]
      },
      {
        id: 'palaeozoic', title: ['Палеозой', 'Palaeozoic'], range: ['541–252 млн лет назад', '541–252 Ma'],
        items: [
          { id: 'cambrian', title: ['Кембрий', 'Cambrian'], range: ['541–485 млн лет', '541–485 Ma'], text: ['Взрыв разнообразия морских животных; трилобиты, брахиоподы, древние хордовые.', 'Explosion of marine animal diversity; trilobites, brachiopods, early chordates.'], events: [['Кембрийский взрыв', 'Cambrian explosion']], rocks: ['Морские глины, песчаники, известняки', 'Marine shales, sandstones, limestones'], minerals: ['Фосфориты, соли', 'Phosphorites, salts'] },
          { id: 'ordovician', title: ['Ордовик', 'Ordovician'], range: ['485–444 млн лет', '485–444 Ma'], text: ['Разнообразие морской фауны, первые наземные растения, обширные мелководные моря.', 'Diverse marine life, first land plants, extensive shallow seas.'], events: [['Выход растений на сушу', 'Plants colonise land']], rocks: ['Известняки, глинистые сланцы', 'Limestones, shales'], minerals: ['Нефть и газ', 'Oil and gas'] },
          { id: 'silurian', title: ['Силур', 'Silurian'], range: ['444–419 млн лет', '444–419 Ma'], text: ['Появление первых сосудистых растений и паукообразных, рифы, эвапориты.', 'First vascular plants and arachnids, reefs, evaporites.'], events: [['Первые сосудистые растения', 'First vascular plants']], rocks: ['Рифовые известняки, доломиты, соли', 'Reef limestones, dolomites, salts'], minerals: ['Соли, гипс', 'Salts, gypsum'] },
          { id: 'devonian', title: ['Девон', 'Devonian'], range: ['419–359 млн лет', '419–359 Ma'], text: ['Век рыб и первых лесов; выход позвоночных на сушу.', 'Age of fishes and first forests; vertebrates move onto land.'], events: [['Первые леса', 'First forests'], ['Земноводные выходят на сушу', 'Early amphibians on land']], rocks: ['Красноцветы, песчаники, сланцы', 'Red beds, sandstones, shales'], minerals: ['Нефть, соли', 'Oil, salts'] },
          { id: 'carboniferous', title: ['Карбон', 'Carboniferous'], range: ['359–299 млн лет', '359–299 Ma'], text: ['Обширные болотные леса, гигантские насекомые, крупнейшие угольные пласты.', 'Vast swamp forests, giant insects, major coal seams.'], events: [['Угленакопление', 'Coal formation'], ['Гигантские насекомые', 'Giant insects']], rocks: ['Угленосные толщи, известняки', 'Coal measures, limestones'], minerals: ['Каменный уголь, нефть', 'Coal, oil'] },
          { id: 'permian', title: ['Пермь', 'Permian'], range: ['299–252 млн лет', '299–252 Ma'], text: ['Формирование Пангеи, засушливый климат, массовое вымирание в конце периода.', 'Formation of Pangaea, arid climate, mass extinction at the end.'], events: [['Массовое пермское вымирание', 'End-Permian mass extinction']], rocks: ['Красноцветы, соли, эвапориты', 'Red beds, salts, evaporites'], minerals: ['Соли, гипс, медь', 'Salts, gypsum, copper'] }
        ]
      },
      {
        id: 'mesozoic', title: ['Мезозой', 'Mesozoic'], range: ['252–66 млн лет назад', '252–66 Ma'],
        items: [
          { id: 'triassic', title: ['Триас', 'Triassic'], range: ['252–201 млн лет', '252–201 Ma'], text: ['Восстановление после пермского вымирания, первые динозавры и млекопитающие, тёплый климат.', 'Recovery after the Permian extinction, first dinosaurs and mammals, warm climate.'], events: [['Первые динозавры', 'First dinosaurs']], rocks: ['Красноцветы, известняки, соли', 'Red beds, limestones, salts'], minerals: ['Соли, нефть', 'Salts, oil'] },
          { id: 'jurassic', title: ['Юра', 'Jurassic'], range: ['201–145 млн лет', '201–145 Ma'], text: ['Расцвет динозавров, появление птиц, тёплые моря и рифы.', 'Dinosaurs flourish, birds appear, warm seas and reefs.'], events: [['Первые птицы', 'First birds']], rocks: ['Известняки, песчаники, сланцы', 'Limestones, sandstones, shales'], minerals: ['Нефть, газ, железо', 'Oil, gas, iron'] },
          { id: 'cretaceous', title: ['Мел', 'Cretaceous'], range: ['145–66 млн лет', '145–66 Ma'], text: ['Пик разнообразия динозавров, цветковые растения, мел, вымирание на границе с палеогеном.', 'Peak dinosaur diversity, flowering plants, chalk, extinction at the Palaeogene boundary.'], events: [['Вымирание динозавров ~66 млн лет', 'Dinosaur extinction ~66 Ma']], rocks: ['Мел, мергели, флиш', 'Chalk, marl, flysch'], minerals: ['Нефть, бокситы, фосфориты', 'Oil, bauxite, phosphorites'] }
        ]
      },
      {
        id: 'cenozoic', title: ['Кайнозой', 'Cenozoic'], range: ['66 млн лет назад — наши дни', '66 Ma–present'],
        items: [
          { id: 'paleogene', title: ['Палеоген', 'Palaeogene'], range: ['66–23 млн лет', '66–23 Ma'], text: ['Расцвет млекопитающих и цветковых растений, формирование Альп и Гималаев.', 'Mammals and flowering plants diversify, Alps and Himalayas form.'], events: [['Расцвет млекопитающих', 'Mammals diversify']], rocks: ['Мергели, песчаники, глины', 'Marls, sandstones, clays'], minerals: ['Нефть, газ, бурый уголь', 'Oil, gas, lignite'] },
          { id: 'neogene', title: ['Неоген', 'Neogene'], range: ['23–2,6 млн лет', '23–2.6 Ma'], text: ['Появление человекообразных, современные ландшафты, интенсивное горообразование.', 'Hominids appear, modern landscapes, intense mountain building.'], events: [['Первые гоминиды', 'First hominids']], rocks: ['Молласы, пески, глины', 'Molasse, sands, clays'], minerals: ['Нефть, соли', 'Oil, salts'] },
          { id: 'quaternary', title: ['Четвертичный', 'Quaternary'], range: ['2,6 млн лет — наши дни', '2.6 Ma–present'], text: ['Ледниковые эпохи, появление человека, формирование современного рельефа и почв.', 'Ice ages, human evolution, modern relief and soils.'], events: [['Ледниковые периоды', 'Ice ages'], ['Появление человека', 'Appearance of humans']], rocks: ['Лёсс, морены, аллювий', 'Loess, moraines, alluvium'], minerals: ['Торф, стройматериалы', 'Peat, building materials'] }
        ]
      }
    ],
    mnemonics: [
      {
        title: ['Палеозойские периоды', 'Palaeozoic periods'],
        text: ['«Каждый отличный студент должен курить папиросы»', '“King Philip Came Over For Good Soup”'],
        note: ['Кембрий, ордовик, силур, девон, карбон, пермь.', 'Cambrian, Ordovician, Silurian, Devonian, Carboniferous, Permian.']
      },
      {
        title: ['Мезозойские периоды', 'Mesozoic periods'],
        text: ['«Три Юрких Меловых друга»', '“Three Jurassic Cretaceous friends”'],
        note: ['Триас, юра, мел.', 'Triassic, Jurassic, Cretaceous.']
      },
      {
        title: ['Пять эр', 'Five eras'],
        text: ['«Архип Протерозой Палеозой Мезозой Кайнозой»', '“Arch Proter Palaeo Meso Ceno”'],
        note: ['Архей → протерозой → палеозой → мезозой → кайнозой.', 'Archaean → Proterozoic → Palaeozoic → Mesozoic → Cenozoic.']
      },
      {
        title: ['Шкала Мооса', 'Mohs scale'],
        text: ['«Тальк-гипс-кальцит, флюорит-апатит, ортоклаз-кварц, топаз-корунд-алмаз»', '“Talc-gypsum-calcite, fluorite-apatite, orthoclase-quartz, topaz-corundum-diamond”'],
        note: ['Ритмично повторяй по три-четыре минерала — запоминается быстрее.', 'Repeat in groups of three or four to memorise faster.']
      },
      {
        title: ['Самые твёрдые', 'Hardest four'],
        text: ['«Кварц, топаз, корунд, алмаз — твёрже всех, в добрый час»', '“Quartz, topaz, corundum, diamond — hardest four, keep on shining”'],
        note: ['Твёрдость 7, 8, 9 и 10 по Моосу.', 'Hardness 7, 8, 9 and 10 on the Mohs scale.']
      }
    ]
  };
})();
