/* ============================================================
   LineMoosa · справочник: рекорды и интересные факты
   ============================================================ */
(function () {
  'use strict';
  if (!window.ReferenceData || !Array.isArray(window.ReferenceData.sections)) return;

  window.ReferenceData.sections.push({
    id: 'records-facts',
    title: ['Рекорды и интересные факты', 'Records and fascinating facts'],
    lead: ['Чили и медь, золото Витватерсранда, алмазы Мирного, железо КМА, литий, Байкал и другие факты, которые цепляют память.', 'Chile and copper, Witwatersrand gold, Mir diamonds, KMA iron, lithium, Lake Baikal and other facts that make geology memorable.'],
    items: [
      {
        id: 'copper-chile',
        title: ['Медь и Чили', 'Copper and Chile'],
        short: ['Чили — мировой лидер по добыче меди; Эскондида — крупнейший медный рудник.', 'Chile leads world copper output; Escondida is the largest copper mine.'],
        definition: ['Чили — крупнейший производитель меди в мире: на страну приходится около четверти мировой добычи.', 'Chile is the world’s largest copper producer, accounting for roughly a quarter of global output.'],
        body: ['Медь добывают в Чили в пустыне Атакама: рудники Эскондида, Чукикамата и Кольяуаси — среди крупнейших на планете. Основные рудные минералы — халькопирит CuFeS₂, борнит и халькозин; медь также встречается самородной. Чили и Перу вместе дают значительную часть мировой меди, а медь используют в электротехнике, кабелях и электромобилях.', 'Copper is mined in Chile’s Atacama Desert: Escondida, Chuquicamata and Collahuasi are among the largest mines on Earth. Main ore minerals are chalcopyrite CuFeS₂, bornite and chalcocite; copper also occurs native. Chile and Peru together supply a large share of world copper, used in wiring, cables and electric vehicles.'],
        facts: [
          ['Эскондида в Чили — крупнейший медный рудник мира.', 'Escondida in Chile is the world’s largest copper mine.'],
          ['Главный медный минерал — халькопирит CuFeS₂.', 'The main copper mineral is chalcopyrite CuFeS₂.'],
          ['Медь — один из лучших проводников электричества.', 'Copper is one of the best electrical conductors.']
        ],
        minerals: ['chalcopyrite', 'copper'],
        testTopic: 'geography'
      },
      {
        id: 'gold-record',
        title: ['Золото: Витватерсранд и Мурунтау', 'Gold: Witwatersrand and Muruntau'],
        short: ['Витватерсранд в ЮАР дал около 40% всего добытого золота; золото ковко.', 'Witwatersrand in South Africa yielded about 40% of all gold mined; gold is very malleable.'],
        definition: ['Золото — благородный металл и важнейший валютный ресурс; крупнейшие золотые провинции — Витватерсранд (ЮАР) и Мурунтау (Узбекистан).', 'Gold is a precious metal and monetary resource; major gold provinces include Witwatersrand (South Africa) and Muruntau (Uzbekistan).'],
        body: ['Витватерсранд — древний конгломератовый бассейн, из которого исторически добыли около 40% всего золота человечества. Мурунтау в пустыне Кызылкум — один из крупнейших карьеров мира. Золото очень пластично: из 1 грамма можно вытянуть около 3 км тончайшей проволоки или расплющить в тонкие листы. В природе оно встречается самородным и в сульфидных рудах.', 'Witwatersrand is an ancient conglomerate basin that historically produced about 40% of all gold ever mined. Muruntau in the Kyzylkum Desert is one of the world’s largest open pits. Gold is extremely malleable: 1 gram can be drawn into about 3 km of fine wire or beaten into thin leaf. In nature it occurs native and in sulfide ores.'],
        facts: [
          ['1 г золота — около 3 км тонкой проволоки.', '1 g of gold can make about 3 km of fine wire.'],
          ['Витватерсранд — около 40% исторической добычи золота.', 'Witwatersrand accounts for about 40% of historical gold output.'],
          ['Золото не тускнеет и не окисляется на воздухе.', 'Gold does not tarnish or oxidise in air.']
        ],
        minerals: ['gold'],
        testTopic: 'geography'
      },
      {
        id: 'diamonds-mirny',
        title: ['Алмазы: Мирный и кимберлиты', 'Diamonds: Mirny and kimberlites'],
        short: ['Алмазы поднимаются из мантии в кимберлитовых трубках; Мирный — якутский гигант.', 'Diamonds rise from the mantle in kimberlite pipes; Mirny is a Yakutian giant.'],
        definition: ['Алмаз — кубическая аллотропная форма углерода, самый твёрдый природный минерал (10 по Моосу).', 'Diamond is a cubic allotrope of carbon, the hardest natural mineral (10 on Mohs).'],
        body: ['Алмазы образуются на глубинах более 150 км и выносятся к поверхности магмой кимберлитовых и лампроитовых трубок. Трубка «Мир» в Якутии открыта в 1955 году; карьер глубиной более 500 м стал одним из символов алмазной промышленности России. Алмазы также добывают в Архангельской области, Ботсване, ЮАР, Канаде и Австралии.', 'Diamonds form at depths below 150 km and are carried up by kimberlite and lamproite magmas. The Mir pipe in Yakutia was discovered in 1955; its open pit, over 500 m deep, became a symbol of Russian diamond mining. Diamonds are also mined in the Arkhangelsk region, Botswana, South Africa, Canada and Australia.'],
        facts: [
          ['Только алмаз царапает алмаз.', 'Only diamond scratches diamond.'],
          ['Кимберлитовая трубка — «лифт» алмаза из мантии.', 'A kimberlite pipe is a diamond “lift” from the mantle.'],
          ['Графит и алмаз — аллотропы углерода.', 'Graphite and diamond are allotropes of carbon.']
        ],
        minerals: ['diamond', 'graphite'],
        testTopic: 'geology'
      },
      {
        id: 'iron-kma',
        title: ['Железо: КМА и железистые кварциты', 'Iron: KMA and banded iron formations'],
        short: ['Курская магнитная аномалия — крупнейший железорудный бассейн; руды — железистые кварциты.', 'The Kursk Magnetic Anomaly is a giant iron basin; ores are banded iron formations.'],
        definition: ['Железистые кварциты (джеспилиты) — древние слоистые породы из кварца и магнетита/гематита.', 'Banded iron formations (jaspilites) are ancient layered rocks of quartz and magnetite/hematite.'],
        body: ['Курская магнитная аномалия (КМА) — крупнейший железорудный бассейн мира; магнитные кварциты создают сильную магнитную аномалию. Железистые кварциты formed около 2,5–1,8 млрд лет назад, когда кислород в океане связывал растворённое железо. Магнетит Fe₃O₄ сильно магнитен, гематит Fe₂O₃ даёт вишнёво-красную черту.', 'The Kursk Magnetic Anomaly (KMA) is a giant iron-ore basin; magnetite quartzites produce a strong magnetic anomaly. Banded iron formations formed about 2.5–1.8 billion years ago as oceanic oxygen precipitated dissolved iron. Magnetite Fe₃O₄ is strongly magnetic; hematite Fe₂O₃ gives a cherry-red streak.'],
        facts: [
          ['КМА — крупнейший железорудный бассейн мира.', 'The KMA is the world’s largest iron-ore basin.'],
          ['Магнетит сильно притягивается магнитом.', 'Magnetite is strongly attracted by a magnet.'],
          ['Железистые кварциты — докембрийские породы.', 'Banded iron formations are Precambrian rocks.']
        ],
        minerals: ['magnetite', 'hematite', 'quartz'],
        testTopic: 'geology'
      },
      {
        id: 'norilsk-palladium',
        title: ['Норильск и палладий', 'Norilsk and palladium'],
        short: ['Норильские медно-никелевые руды — крупнейший источник палладия.', 'Norilsk Cu–Ni ores are a major source of palladium.'],
        definition: ['Норильский район — уникальная магматическая провинция с богатыми медно-никелевыми рудами и металлами платиновой группы.', 'The Norilsk region is a unique magmatic province with rich Cu–Ni ores and platinum-group metals.'],
        body: ['Норильские месторождения связаны с сибирскими траппами и интрузиями габбро-долеритов. Главные рудные минералы — халькопирит, пентландит, пирротин; спутники — палладий, платина, родий, золото, кобальт. Россия занимает первое место в мире по добыче палладия, значительная часть приходится на Норильск.', 'Norilsk deposits are linked to the Siberian Traps and gabbro-dolerite intrusions. Main ore minerals are chalcopyrite, pentlandite and pyrrhotite; by-products include palladium, platinum, rhodium, gold and cobalt. Russia is the world’s leading palladium producer, much of it from Norilsk.'],
        facts: [
          ['Палладий — один из металлов платиновой группы.', 'Palladium is a platinum-group metal.'],
          ['Пентландит — важный никелевый минерал.', 'Pentlandite is an important nickel mineral.']
        ],
        minerals: ['chalcopyrite', 'pentlandite', 'pyrrhotite'],
        testTopic: 'geography'
      },
      {
        id: 'khibiny-apatite',
        title: ['Хибины и апатит', 'Khibiny and apatite'],
        short: ['Хибины на Кольском полуострове — гигантские апатит-нефелиновые руды.', 'Khibiny on the Kola Peninsula host giant apatite–nepheline ores.'],
        definition: ['Хибины — щелочной массив на Кольском полуострове, знаменитый апатит-нефелиновыми месторождениями.', 'The Khibiny massif on the Kola Peninsula is famous for apatite–nepheline deposits.'],
        body: ['Апатит Ca₅(PO₄)₃(F,Cl,OH) — главный минерал фосфорных руд, сырьё для удобрений. Твёрдость апатита 5 по Моосу — эталонная ступень шкалы. В Хибинах сосредоточены крупнейшие в мире запасы апатита; вместе с ним добывают нефелин для алюминиевой и стекольной промышленности.', 'Apatite Ca₅(PO₄)₃(F,Cl,OH) is the main mineral of phosphate ores and a fertiliser raw material. Apatite hardness 5 is the reference step of the Mohs scale. The Khibiny hold huge apatite reserves; nepheline is mined alongside for aluminium and glass industries.'],
        facts: [
          ['Апатит — эталон твёрдости 5 по Моосу.', 'Apatite is the Mohs hardness 5 reference.'],
          ['Апатит — сырьё для фосфорных удобрений.', 'Apatite is a raw material for phosphate fertilisers.']
        ],
        minerals: ['apatite', 'nepheline'],
        testTopic: 'geography'
      },
      {
        id: 'malachite-urals',
        title: ['Малахит Урала', 'Ural malachite'],
        short: ['Зелёный карбонат меди; уральский малахит украшает Эрмитаж.', 'Green copper carbonate; Ural malachite decorates the Hermitage.'],
        definition: ['Малахит Cu₂(CO₃)(OH)₂ — зелёный карбонат меди, образующийся в зоне окисления медных руд.', 'Malachite Cu₂(CO₃)(OH)₂ is a green copper carbonate formed in the oxidation zone of copper ores.'],
        body: ['Малахит часто имеет почковидную, волокнистую или землистую форму и характерные зелёные концентрические полосы на срезе. На Урале (Гумёшевский и Меднорудянский рудники) добывали огромные глыбы поделочного малахита; из уральского малахита сделаны колонны и вазы Эрмитажа. Малахит — важный поисковый признак медных руд.', 'Malachite often forms botryoidal, fibrous or earthy masses with concentric green bands in cut sections. Huge ornamental blocks were mined in the Urals (Gumeshki and Mednorudyansk mines); Ural malachite was used for Hermitage columns and vases. Malachite is an important exploration indicator for copper ores.'],
        facts: [
          ['Малахит — карбонат меди зелёного цвета.', 'Malachite is a green copper carbonate.'],
          ['Уральский малахит украшает Эрмитаж.', 'Ural malachite decorates the Hermitage.']
        ],
        minerals: ['malachite', 'azurite'],
        testTopic: 'geology'
      },
      {
        id: 'salts-evaporites',
        title: ['Соли и эвапориты', 'Salts and evaporites'],
        short: ['При испарении морей образуются гипс, галит и калийные соли.', 'Evaporating seas deposit gypsum, halite and potash salts.'],
        definition: ['Эвапориты — осадочные породы и минералы, выпадающие из растворов при испарении воды.', 'Evaporites are sedimentary rocks and minerals precipitated from solutions as water evaporates.'],
        body: ['Соли Соликамска и Верхнекамья в Пермском крае — древние пермские эвапориты: галит NaCl, сильвин KCl, карналлит. При испарении морской воды сначала осаждаются карбонаты, затем гипс, галит и калийные соли. Галит кристаллизуется в кубах и имеет солёный вкус; гипс — мягкий (2 по Моосу) сульфат кальция.', 'Salts of Solikamsk and Verkhnekamye in Perm Krai are ancient Permian evaporites: halite NaCl, sylvite KCl, carnallite. Evaporating seawater deposits carbonates first, then gypsum, halite and potash salts. Halite forms cubes and tastes salty; gypsum is a soft (Mohs 2) calcium sulfate.'],
        facts: [
          ['Галит — кубический NaCl.', 'Halite is cubic NaCl.'],
          ['Калийные соли — сырьё для удобрений.', 'Potash salts are fertiliser raw materials.'],
          ['Гипс — эталон твёрдости 2 по Моосу.', 'Gypsum is the Mohs hardness 2 reference.']
        ],
        minerals: ['halite', 'gypsum', 'sylvite'],
        testTopic: 'geology'
      },
      {
        id: 'talc-graphite',
        title: ['Тальк и графит: самые мягкие', 'Talc and graphite: the softest'],
        short: ['Тальк — эталон твёрдости 1; графит пишет по бумаге.', 'Talc is the Mohs 1 reference; graphite writes on paper.'],
        definition: ['Тальк и графит имеют твёрдость 1–2 по Моосу и жирный блеск благодаря слоистой структуре.', 'Talc and graphite have Mohs hardness 1–2 and a greasy feel due to their layered structure.'],
        body: ['Тальк Mg₃Si₄O₁₀(OH)₂ — самый мягкий минерал шкалы Мооса (1); его используют в пудре, бумаге и керамике. Графит — слоистая форма углерода, оставляет серо-чёрную черту и пишет по бумаге; из графита делают карандаши и электроды. Графит и алмаз — два разных аллотропа одного элемента.', 'Talc Mg₃Si₄O₁₀(OH)₂ is the softest mineral on the Mohs scale (1), used in powder, paper and ceramics. Graphite is a layered form of carbon that leaves a grey-black streak and writes on paper; it is used in pencils and electrodes. Graphite and diamond are two allotropes of the same element.'],
        facts: [
          ['Тальк — эталон твёрдости 1.', 'Talc is the hardness 1 reference.'],
          ['Графит и алмаз состоят из углерода.', 'Graphite and diamond are both carbon.'],
          ['Графит оставляет серо-чёрную черту.', 'Graphite leaves a grey-black streak.']
        ],
        minerals: ['talc', 'graphite', 'diamond'],
        testTopic: 'minerals'
      },
      {
        id: 'quartz-power',
        title: ['Кварц: пьезоэффект и время', 'Quartz: piezoelectricity and time'],
        short: ['Кварц SiO₂ — пьезоэлектрик, основа кварцевых часов; аметист — его фиолетовая разновидность.', 'Quartz SiO₂ is piezoelectric and underpins quartz clocks; amethyst is its purple variety.'],
        definition: ['Кварц — каркасный силикат SiO₂, один из самых распространённых минералов земной коры.', 'Quartz is a framework silicate SiO₂, one of the most abundant minerals in Earth’s crust.'],
        body: ['Кварц имеет твёрдость 7, стеклянный блеск и раковистый излом. Благодаря пьезоэлектрическому эффекту пластинка кварца держит точную частоту в часах и электронике. Фиолетовый аметист, дымчатый кварц, цитрин, агат и яшма — разновидности кварца; кварц слагает песок и многие песчаники.', 'Quartz has hardness 7, vitreous lustre and conchoidal fracture. Its piezoelectric effect keeps precise frequency in watches and electronics. Purple amethyst, smoky quartz, citrine, agate and jasper are quartz varieties; quartz makes up sand and many sandstones.'],
        facts: [
          ['Кварц — эталон твёрдости 7.', 'Quartz is the Mohs hardness 7 reference.'],
          ['Пьезоэффект кварца используют в часах.', 'Quartz piezoelectricity is used in clocks.'],
          ['Аметист — фиолетовая разновидность кварца.', 'Amethyst is purple quartz.']
        ],
        minerals: ['quartz'],
        testTopic: 'minerals'
      },
      {
        id: 'oil-gas-basins',
        title: ['Нефть и газ: Западная Сибирь и Персидский залив', 'Oil and gas: West Siberia and the Persian Gulf'],
        short: ['Гигантские осадочные бассейны с ловушками-антиклиналями и рифами.', 'Giant sedimentary basins with anticlinal and reef traps.'],
        definition: ['Нефть и газ образуются из органического вещества в осадочных бассейнах при температурах «нефтяного окна».', 'Oil and gas form from organic matter in sedimentary basins within the “oil window” temperature range.'],
        body: ['Нефтяное окно — примерно 60–120 °C на глубинах 2–4 км; при больших температурах преобладает газ. Западная Сибирь — главная нефтегазовая провинция России, Персидский залив — крупнейший нефтяной регион мира (месторождение Гавар в Саудовской Аравии). Ловушки бывают антиклинальными, рифовыми и тектоническими.', 'The oil window is about 60–120 °C at depths of 2–4 km; higher temperatures favour gas. West Siberia is Russia’s main oil and gas province, while the Persian Gulf is the world’s biggest oil region (Ghawar in Saudi Arabia). Traps include anticlines, reefs and tectonic traps.'],
        facts: [
          ['«Нефтяное окно» — около 60–120 °C.', 'The “oil window” is about 60–120 °C.'],
          ['Западная Сибирь — главная нефтегазовая провинция России.', 'West Siberia is Russia’s main oil and gas province.'],
          ['Гавар в Саудовской Аравии — супергигантское месторождение.', 'Ghawar in Saudi Arabia is a supergiant oil field.']
        ],
        testTopic: 'geography'
      },
      {
        id: 'lithium-triangle',
        title: ['Литий: треугольник Чили–Аргентина–Боливия', 'Lithium: the Chile–Argentina–Bolivia triangle'],
        short: ['Рассолы солончаков Атакамы и Уюни — крупнейшие запасы лития; «белое золото» батарей.', 'Atacama and Uyuni brines hold huge lithium reserves; “white gold” for batteries.'],
        definition: ['Литий — самый лёгкий металл, ключевой компонент аккумуляторов; основные ресурсы — рассолы солончаков и пегматиты.', 'Lithium is the lightest metal and a key battery component; resources come from salt-flat brines and pegmatites.'],
        body: ['«Литиевый треугольник» Южной Америки — солончаки Атакама (Чили), Уюни (Боливия) и Оларос (Аргентина). Литий извлекают из подземных рассолов испарительными бассейнами; также его добывают из сподумена в пегматитах (Австралия — крупный производитель). Литий используют в литий-ионных батареях, керамике и стекле.', 'South America’s “lithium triangle” includes Salar de Atacama (Chile), Salar de Uyuni (Bolivia) and Salar de Olaroz (Argentina). Lithium is extracted from brines by evaporation ponds and from spodumene in pegmatites (Australia is a major producer). It is used in lithium-ion batteries, ceramics and glass.'],
        facts: [
          ['Литий — самый лёгкий металл.', 'Lithium is the lightest metal.'],
          ['Солончак Уюни — крупнейший солончак мира.', 'Salar de Uyuni is the world’s largest salt flat.'],
          ['Сподумен — главный литиевый минерал пегматитов.', 'Spodumene is the main lithium mineral of pegmatites.']
        ],
        minerals: ['spodumene'],
        testTopic: 'geography'
      },
      {
        id: 'baikal-record',
        title: ['Байкал — самое глубокое озеро', 'Lake Baikal: the deepest lake'],
        short: ['Глубина 1642 м; около 20% мировых запасов незамёрзшей пресной воды.', '1,642 m deep; about 20% of the world’s unfrozen fresh surface water.'],
        definition: ['Байкал в Сибири — самое глубокое и одно из древнейших озёр Земли, рифтовая впадина.', 'Lake Baikal in Siberia is the deepest and one of the oldest lakes on Earth, occupying a rift basin.'],
        body: ['Максимальная глубина Байкала — 1642 м, возраст — около 25–30 млн лет. Озеро лежит в континентальной рифтовой впадине и постепенно расширяется. В Байкале около 20% мировых запасов незамёрзшей поверхностной пресной воды; здесь обитает байкальская нерпа — один из немногих пресноводных тюленей.', 'Lake Baikal reaches 1,642 m depth and is about 25–30 million years old. It lies in a continental rift basin and is slowly widening. Baikal holds about 20% of the world’s unfrozen surface fresh water and is home to the Baikal seal, one of the few freshwater seals.'],
        facts: [
          ['Максимальная глубина — 1642 м.', 'Maximum depth — 1,642 m.'],
          ['Возраст Байкала — 25–30 млн лет.', 'Baikal’s age is 25–30 million years.'],
          ['Байкал — рифтовое озеро.', 'Baikal is a rift lake.']
        ],
        testTopic: 'geography'
      },
      {
        id: 'mariana-trench',
        title: ['Марианская впадина', 'Mariana Trench'],
        short: ['Самая глубокая точка океана — около 10 994 м.', 'The deepest point of the ocean — about 10,994 m.'],
        definition: ['Марианская впадина в Тихом океане — глубоководный желоб, образованный субдукцией океанической плиты.', 'The Mariana Trench in the Pacific is a deep-sea trench formed by subduction of an oceanic plate.'],
        body: ['Впадина расположена к востоку от Марианских островов; её дно в «Бездне Челленджера» достигает примерно 10 994 м. Желоб возник при погружении Тихоокеанской плиты под Филиппинскую. Несмотря на огромное давление, на дне обитают бактерии, рачки и рыбы; в 1960 году батискаф «Триест» достиг дна, а в 2012 и 2019 годах погружались одиночные аппараты.', 'The trench lies east of the Mariana Islands; its Challenger Deep reaches about 10,994 m. It formed as the Pacific Plate subducts beneath the Philippine Plate. Despite enormous pressure, bacteria, amphipods and fish live there; the bathyscaphe Trieste reached the bottom in 1960, with solo dives in 2012 and 2019.'],
        facts: [
          ['Глубина — около 10 994 м.', 'Depth — about 10,994 m.'],
          ['Желоб связан с субдукцией.', 'The trench is linked to subduction.'],
          ['«Триест» достиг дна в 1960 году.', 'The Trieste reached the bottom in 1960.']
        ],
        testTopic: 'geography'
      },
      {
        id: 'everest-record',
        title: ['Эверест (Джомолунгма)', 'Mount Everest'],
        short: ['Высочайшая вершина — 8848,86 м; растёт из-за столкновения плит.', 'The highest peak — 8,848.86 m; still rising as plates collide.'],
        definition: ['Эверест в Гималаях — высочайшая вершина Земли над уровнем моря (8848,86 м по данным 2020 года).', 'Everest in the Himalayas is Earth’s highest peak above sea level (8,848.86 m, 2020 measurement).'],
        body: ['Эверест сложен осадочными и метаморфическими породами, поднятыми столкновением Индо-Австралийской и Евразийской плит. На вершине находят морские известняки с окаменелостями — доказательство того, что породы образовались на дне древнего океана Тетис. Гора продолжает расти на несколько миллиметров в год из-за продолжающегося сжатия.', 'Everest is built of sedimentary and metamorphic rocks uplifted by the collision of the Indo-Australian and Eurasian plates. Marine limestones with fossils occur near the summit — evidence that the rocks formed on the floor of the ancient Tethys Ocean. The mountain is still rising a few millimetres per year as compression continues.'],
        facts: [
          ['Высота — 8848,86 м.', 'Height — 8,848.86 m.'],
          ['На Эвересте есть морские известняки.', 'Marine limestones occur on Everest.'],
          ['Гималаи выросли при столкновении плит.', 'The Himalayas rose from a plate collision.']
        ],
        testTopic: 'geography'
      },
      {
        id: 'antarctica-record',
        title: ['Антарктида — рекорды льда', 'Antarctica: ice records'],
        short: ['Самый холодный материк; около 70% пресной воды Земли — в её ледниках.', 'The coldest continent; about 70% of Earth’s fresh water is in its ice.'],
        definition: ['Антарктида — южный полярный материк, покрытый ледниковым щитом; самый холодный и сухой материк.', 'Antarctica is the southern polar continent covered by an ice sheet; the coldest and driest continent.'],
        body: ['На станции «Восток» в 1983 году зафиксировано −89,2 °C — рекорд самой низкой температуры воздуха на Земле. Ледниковый щит Антарктиды содержит около 70% мировых запасов пресной воды; если он полностью растает, уровень океана поднимется на десятки метров. Под льдом скрыты горы, озёра (озеро Восток) и вулканы.', 'At Vostok station in 1983, −89.2 °C was recorded — the lowest air temperature on Earth. The Antarctic ice sheet holds about 70% of the world’s fresh water; its complete melting would raise sea level by tens of metres. Hidden beneath the ice are mountains, lakes (Lake Vostok) and volcanoes.'],
        facts: [
          ['Рекорд холода: −89,2 °C (Восток, 1983).', 'Cold record: −89.2 °C (Vostok, 1983).'],
          ['В ледниках Антарктиды — около 70% пресной воды.', 'Antarctic ice holds about 70% of fresh water.'],
          ['Подо льдом есть озеро Восток.', 'Lake Vostok lies beneath the ice.']
        ],
        testTopic: 'geography'
      }
    ]
  });
})();
