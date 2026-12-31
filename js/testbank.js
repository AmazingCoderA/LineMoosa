/* ============================================================
   LineMoosa · банк вопросов для режима «Тест»
   Темы: theory, geology, geography, olympiad, minerals, rocks,
   formula, hardness. У каждого вопроса 4 варианта и пояснение.
   ============================================================ */
(function () {
  'use strict';

  const BANK = [
    /* ---------- теория ---------- */
    {
      id: 'th1', topic: 'theory', level: 1,
      q: ['Что такое минерал?', 'What is a mineral?'],
      o: [
        ['Природное кристаллическое вещество с определённым составом', 'A natural crystalline substance with a definite composition'],
        ['Любая горная порода', 'Any rock'],
        ['Только драгоценный камень', 'Only a gemstone'],
        ['Смесь любых химических элементов', 'A mixture of any chemical elements']
      ],
      c: 0,
      e: ['Минерал — природное неорганическое кристаллическое вещество с более или менее постоянным химическим составом.', 'A mineral is a natural inorganic crystalline substance with a fairly definite chemical composition.']
    },
    {
      id: 'th2', topic: 'theory', level: 1,
      q: ['К какому классу относится кальцит?', 'Which mineral class does calcite belong to?'],
      o: [['Силикаты', 'Silicates'], ['Карбонаты', 'Carbonates'], ['Сульфиды', 'Sulfides'], ['Оксиды', 'Oxides']],
      c: 1,
      e: ['Формула кальцита CaCO3 — это карбонат.', 'Calcite has the formula CaCO3, so it is a carbonate.']
    },
    {
      id: 'th3', topic: 'theory', level: 1,
      q: ['Какой минерал является силикатом?', 'Which mineral is a silicate?'],
      o: [['Оливин', 'Olivine'], ['Галит', 'Halite'], ['Пирит', 'Pyrite'], ['Гематит', 'Hematite']],
      c: 0,
      e: ['Оливин содержит кремнекислородные тетраэдры, как все силикаты.', 'Olivine contains silicon-oxygen tetrahedra, like all silicates.']
    },
    {
      id: 'th4', topic: 'theory', level: 1,
      q: ['Какой минерал является оксидом?', 'Which mineral is an oxide?'],
      o: [['Гематит', 'Hematite'], ['Галенит', 'Galena'], ['Гипс', 'Gypsum'], ['Кальцит', 'Calcite']],
      c: 0,
      e: ['Гематит Fe2O3 — оксид железа.', 'Hematite Fe2O3 is an iron oxide.']
    },
    {
      id: 'th5', topic: 'theory', level: 2,
      q: ['Какой минерал является сульфидом?', 'Which mineral is a sulfide?'],
      o: [['Галенит', 'Galena'], ['Магнетит', 'Magnetite'], ['Доломит', 'Dolomite'], ['Флюорит', 'Fluorite']],
      c: 0,
      e: ['Галенит PbS — сульфид свинца.', 'Galena PbS is lead sulfide.']
    },
    {
      id: 'th6', topic: 'theory', level: 1,
      q: ['На чём основана шкала Мооса?', 'What is the Mohs scale based on?'],
      o: [
        ['На способности минералов царапать друг друга', 'On the ability of minerals to scratch one another'],
        ['На плотности минералов', 'On mineral density'],
        ['На цвете минералов', 'On mineral colour'],
        ['На температуре плавления', 'On melting temperature']
      ],
      c: 0,
      e: ['Шкала Мооса — это относительная шкала твёрдости по царапанию.', 'The Mohs scale is a relative scratch-hardness scale.']
    },
    {
      id: 'th7', topic: 'theory', level: 2,
      q: ['Для какого минерала характерна совершенная спайность в одном направлении?', 'Which mineral has perfect cleavage in one direction?'],
      o: [['Слюда', 'Mica'], ['Кварц', 'Quartz'], ['Гранат', 'Garnet'], ['Оливин', 'Olivine']],
      c: 0,
      e: ['Слюда расщепляется на тонкие упругие пластинки — это совершенная спайность.', 'Mica splits into thin elastic sheets because of perfect basal cleavage.']
    },
    {
      id: 'th8', topic: 'theory', level: 2,
      q: ['Алмаз и графит — это…', 'Diamond and graphite are…'],
      o: [
        ['Полиморфы углерода', 'Polymorphs of carbon'],
        ['Разные химические элементы', 'Different chemical elements'],
        ['Смеси минералов', 'Mixtures of minerals'],
        ['Сульфиды', 'Sulfides']
      ],
      c: 0,
      e: ['Оба состоят из углерода, но имеют разную кристаллическую структуру.', 'Both consist of carbon but have different crystal structures.']
    },
    {
      id: 'th9', topic: 'theory', level: 1,
      q: ['Что из перечисленного не является минералом?', 'Which of these is not a mineral?'],
      o: [['Стекло', 'Glass'], ['Кварц', 'Quartz'], ['Кальцит', 'Calcite'], ['Галит', 'Halite']],
      c: 0,
      e: ['Стекло — искусственный аморфный материал, а не природное кристаллическое вещество.', 'Glass is an artificial amorphous material, not a natural crystalline substance.']
    },
    {
      id: 'th10', topic: 'theory', level: 2,
      q: ['Какая сингония у галита?', 'What is the crystal system of halite?'],
      o: [['Кубическая', 'Cubic'], ['Моноклинная', 'Monoclinic'], ['Тригональная', 'Trigonal'], ['Ромбическая', 'Orthorhombic']],
      c: 0,
      e: ['Кристаллы галита кубические, поэтому его сингония — кубическая.', 'Halite crystals are cubes, so its crystal system is cubic.']
    },
    {
      id: 'th11', topic: 'theory', level: 1,
      q: ['Как проще всего распознать карбонаты?', 'What is the easiest way to recognise carbonates?'],
      o: [
        ['По реакции с кислотой', 'By their reaction with acid'],
        ['По магнитости', 'By magnetism'],
        ['По вкусу', 'By taste'],
        ['По радиоактивности', 'By radioactivity']
      ],
      c: 0,
      e: ['Карбонаты вскипают при действии разбавленной кислоты, выделяя углекислый газ.', 'Carbonates fizz in dilute acid and release carbon dioxide.']
    },
    {
      id: 'th12', topic: 'theory', level: 2,
      q: ['Какой минерал имеет каркасную структуру силиката?', 'Which mineral has a framework silicate structure?'],
      o: [['Кварц', 'Quartz'], ['Слюда', 'Mica'], ['Асбест', 'Asbestos'], ['Тальк', 'Talc']],
      c: 0,
      e: ['В кварце тетраэдры SiO4 соединены в непрерывный трёхмерный каркас.', 'In quartz, SiO4 tetrahedra form a continuous three-dimensional framework.']
    },

    /* ---------- геология ---------- */
    {
      id: 'ge1', topic: 'geology', level: 1,
      q: ['Как называется магматическая порода, застывшая на поверхности?', 'What is an igneous rock that solidified on the surface called?'],
      o: [['Эффузивная (вулканическая)', 'Extrusive (volcanic)'], ['Интрузивная', 'Intrusive'], ['Метаморфическая', 'Metamorphic'], ['Осадочная', 'Sedimentary']],
      c: 0,
      e: ['На поверхности лава остывает быстро, поэтому порода часто мелкозернистая.', 'Lava cools quickly on the surface, so the rock is often fine-grained.']
    },
    {
      id: 'ge2', topic: 'geology', level: 1,
      q: ['Гранит по происхождению — это…', 'Granite by origin is…'],
      o: [['Интрузивная магматическая порода', 'An intrusive igneous rock'], ['Эффузивная порода', 'An extrusive rock'], ['Осадочная порода', 'A sedimentary rock'], ['Метаморфическая порода', 'A metamorphic rock']],
      c: 0,
      e: ['Гранит застывает на глубине и имеет крупные зёрна.', 'Granite crystallises at depth and has coarse grains.']
    },
    {
      id: 'ge3', topic: 'geology', level: 1,
      q: ['Из какой породы образуется мрамор?', 'Which rock turns into marble?'],
      o: [['Известняк', 'Limestone'], ['Гранит', 'Granite'], ['Песчаник', 'Sandstone'], ['Глина', 'Clay']],
      c: 0,
      e: ['При метаморфизме известняка кальцит перекристаллизуется в мрамор.', 'During metamorphism, calcite in limestone recrystallises into marble.']
    },
    {
      id: 'ge4', topic: 'geology', level: 2,
      q: ['Из чего образуется глинистый сланец?', 'What does slate form from?'],
      o: [['Из глины и глинистого сланца', 'From clay and shale'], ['Из известняка', 'From limestone'], ['Из кварца', 'From quartz'], ['Из базальта', 'From basalt']],
      c: 0,
      e: ['Сланец — метаморфизованная глинистая порода с тонкой сланцеватостью.', 'Slate is a metamorphosed clay-rich rock with fine cleavage.']
    },
    {
      id: 'ge5', topic: 'geology', level: 1,
      q: ['Лёсс — это…', 'Loess is…'],
      o: [['Ветровая пыль, слежавшаяся в породу', 'Wind-blown dust compacted into rock'], ['Вулканическое стекло', 'Volcanic glass'], ['Химический осадок', 'A chemical precipitate'], ['Интрузия', 'An intrusion']],
      c: 0,
      e: ['Лёсс состоит из мелких зёрен кварца и других минералов, принесённых ветром.', 'Loess consists of fine quartz and other mineral grains carried by wind.']
    },
    {
      id: 'ge6', topic: 'geology', level: 1,
      q: ['Под действием чего образуются песчаные дюны?', 'What forms sand dunes?'],
      o: [['Ветра', 'Wind'], ['Ледника', 'Glaciers'], ['Реки', 'Rivers'], ['Моря', 'The sea']],
      c: 0,
      e: ['Дюны — результат ветровой аккумуляции песка.', 'Dunes are the result of wind-driven sand accumulation.']
    },
    {
      id: 'ge7', topic: 'geology', level: 1,
      q: ['Какая порода является хемогенной осадочной?', 'Which rock is a chemical sedimentary rock?'],
      o: [['Каменная соль', 'Rock salt'], ['Песчаник', 'Sandstone'], ['Гранит', 'Granite'], ['Гнейс', 'Gneiss']],
      c: 0,
      e: ['Каменная соль выпадает в осадок при испарении солёной воды.', 'Rock salt precipitates when salty water evaporates.']
    },
    {
      id: 'ge8', topic: 'geology', level: 2,
      q: ['Для какой породы характерна полосчатая текстура?', 'Which rock typically has a banded texture?'],
      o: [['Гнейс', 'Gneiss'], ['Базальт', 'Basalt'], ['Известняк', 'Limestone'], ['Обсидиан', 'Obsidian']],
      c: 0,
      e: ['Гнейс — метаморфическая порода с чередованием светлых и тёмных полос.', 'Gneiss is a metamorphic rock with alternating light and dark bands.']
    },
    {
      id: 'ge9', topic: 'geology', level: 1,
      q: ['Как называется разрушение пород на месте без переноса обломков?', 'What is the breakdown of rocks in place without transport called?'],
      o: [['Выветривание', 'Weathering'], ['Эрозия', 'Erosion'], ['Метаморфизм', 'Metamorphism'], ['Литфикация', 'Lithification']],
      c: 0,
      e: ['Выветривание разрушает породы на месте, а эрозия переносит материал.', 'Weathering breaks rocks down in place, while erosion transports the material.']
    },
    {
      id: 'ge10', topic: 'geology', level: 1,
      q: ['Какая порода относится к обломочным осадочным?', 'Which rock is a clastic sedimentary rock?'],
      o: [['Песчаник', 'Sandstone'], ['Мрамор', 'Marble'], ['Базальт', 'Basalt'], ['Сланец', 'Slate']],
      c: 0,
      e: ['Песчаник сложен сцементированными зёрнами песка.', 'Sandstone consists of cemented sand grains.']
    },

    /* ---------- география ---------- */
    {
      id: 'gg1', topic: 'geography', level: 1,
      q: ['Крупнейший производитель меди в мире — это…', 'The world largest copper producer is…'],
      o: [['Чили', 'Chile'], ['Канада', 'Canada'], ['Египет', 'Egypt'], ['Норвегия', 'Norway']],
      c: 0,
      e: ['Чили лидирует по добыче меди, прежде всего благодаря месторождениям Андийского пояса.', 'Chile leads in copper mining, mainly thanks to deposits of the Andean belt.']
    },
    {
      id: 'gg2', topic: 'geography', level: 1,
      q: ['Исторически знаменитые кимберлиты с алмазами находятся в…', 'Historically famous diamond-bearing kimberlites are found in…'],
      o: [['Южной Африке', 'South Africa'], ['Бразилии', 'Brazil'], ['Австралии', 'Australia'], ['Индии', 'India']],
      c: 0,
      e: ['Месторождение Кимберли в Южной Африке дало название породе кимберлит.', 'The Kimberley deposit in South Africa gave kimberlite its name.']
    },
    {
      id: 'gg3', topic: 'geography', level: 1,
      q: ['Курская магнитная аномалия — крупное месторождение…', 'The Kursk Magnetic Anomaly is a major deposit of…'],
      o: [['Железной руды', 'Iron ore'], ['Нефти', 'Oil'], ['Золота', 'Gold'], ['Алмазов', 'Diamonds']],
      c: 0,
      e: ['КМА связана с огромными залежами железных руд в докембрийских породах.', 'The KMA is associated with huge iron ore deposits in Precambrian rocks.']
    },
    {
      id: 'gg4', topic: 'geography', level: 1,
      q: ['Главный нефтеносный регион мира — это…', 'The main oil-bearing region of the world is…'],
      o: [['Персидский залив', 'The Persian Gulf'], ['Балтийское море', 'The Baltic Sea'], ['Урал', 'The Urals'], ['Антарктида', 'Antarctica']],
      c: 0,
      e: ['В бассейне Персидского залива сосредоточена значительная часть мировых запасов нефти.', 'The Persian Gulf basin holds a large share of world oil reserves.']
    },
    {
      id: 'gg5', topic: 'geography', level: 2,
      q: ['Пустыня Атакама известна месторождениями…', 'The Atacama Desert is known for deposits of…'],
      o: [['Меди и лития', 'Copper and lithium'], ['Угля и газа', 'Coal and gas'], ['Алмазов', 'Diamonds'], ['Янтаря', 'Amber']],
      c: 0,
      e: ['В Атакаме находятся крупные медные и литиевые месторождения.', 'The Atacama hosts major copper and lithium deposits.']
    },
    {
      id: 'gg6', topic: 'geography', level: 1,
      q: ['Малахит традиционно добывали на…', 'Malachite was traditionally mined in…'],
      o: [['Урале', 'The Urals'], ['Камчатке', 'Kamchatka'], ['Сахалине', 'Sakhalin'], ['Таймыре', 'Taymyr']],
      c: 0,
      e: ['Уральский малахит известен по музеям и изделиям XVIII–XIX веков.', 'Ural malachite is famous from museum pieces and crafts of the 18th and 19th centuries.']
    },
    {
      id: 'gg7', topic: 'geography', level: 2,
      q: ['Норильск — крупный центр добычи…', 'Norilsk is a major centre for mining…'],
      o: [['Никеля и меди', 'Nickel and copper'], ['Золота', 'Gold'], ['Алмазов', 'Diamonds'], ['Фосфоритов', 'Phosphorites']],
      c: 0,
      e: ['Норильские месторождения богаты никелем, медью и платиноидами.', 'The Norilsk deposits are rich in nickel, copper and platinum-group metals.']
    },
    {
      id: 'gg8', topic: 'geography', level: 2,
      q: ['Исландский шпат исторически добывали в…', 'Iceland spar was historically mined in…'],
      o: [['Исландии', 'Iceland'], ['Италии', 'Italy'], ['Японии', 'Japan'], ['Чили', 'Chile']],
      c: 0,
      e: ['Прозрачный кальцит с двойным лучепреломлением назван по месторождению в Исландии.', 'Transparent double-refracting calcite is named after a deposit in Iceland.']
    },

    /* ---------- олимпиадные ---------- */
    {
      id: 'ol1', topic: 'olympiad', level: 3,
      q: ['Формула пирита — это…', 'The formula of pyrite is…'],
      o: [['FeS2', 'FeS2'], ['Fe2O3', 'Fe2O3'], ['CuFeS2', 'CuFeS2'], ['PbS', 'PbS']],
      c: 0,
      e: ['Пирит — дисульфид железа FeS2, известен как «золото дураков».', 'Pyrite is iron disulfide FeS2, known as fool gold.']
    },
    {
      id: 'ol2', topic: 'olympiad', level: 3,
      q: ['Минерал с твёрдостью 7 и отсутствием спайности — это…', 'A mineral with hardness 7 and no cleavage is…'],
      o: [['Кварц', 'Quartz'], ['Кальцит', 'Calcite'], ['Топаз', 'Topaz'], ['Ортоклаз', 'Orthoclase']],
      c: 0,
      e: ['Кварц имеет твёрдость 7 и раковистый излом вместо спайности.', 'Quartz has hardness 7 and a conchoidal fracture instead of cleavage.']
    },
    {
      id: 'ol3', topic: 'olympiad', level: 3,
      q: ['Какой минерал является полиморфом SiO2?', 'Which mineral is a polymorph of SiO2?'],
      o: [['Коэсит', 'Coesite'], ['Корунд', 'Corundum'], ['Кальцит', 'Calcite'], ['Галит', 'Halite']],
      c: 0,
      e: ['Коэсит, кварц, тридимит и кристобалит — полиморфы кремнезёма.', 'Coesite, quartz, tridymite and cristobalite are silica polymorphs.']
    },
    {
      id: 'ol4', topic: 'olympiad', level: 3,
      q: ['Почему алмаз твёрже графита?', 'Why is diamond harder than graphite?'],
      o: [
        ['Из-за трёхмерной ковалентной сетки', 'Because of its three-dimensional covalent network'],
        ['Из-за цвета', 'Because of its colour'],
        ['Из-за плотности', 'Because of its density'],
        ['Из-за спайности', 'Because of its cleavage']
      ],
      c: 0,
      e: ['В алмазе каждый атом углерода связан с четырьмя соседями в жёсткой трёхмерной сетке.', 'In diamond each carbon atom is bonded to four neighbours in a rigid 3D network.']
    },
    {
      id: 'ol5', topic: 'olympiad', level: 3,
      q: ['Бурно вскипает с HCl и имеет ромбоэдрическую спайность…', 'Which mineral fizzes vigorously in HCl and has rhombohedral cleavage?'],
      o: [['Кальцит', 'Calcite'], ['Доломит', 'Dolomite'], ['Кварц', 'Quartz'], ['Гипс', 'Gypsum']],
      c: 0,
      e: ['Кальцит CaCO3 бурно реагирует с кислотой и раскалывается по ромбоэдру.', 'Calcite CaCO3 reacts vigorously with acid and breaks into rhombohedra.']
    },
    {
      id: 'ol6', topic: 'olympiad', level: 3,
      q: ['Какой минерал сильно притягивается магнитом?', 'Which mineral is strongly attracted by a magnet?'],
      o: [['Магнетит', 'Magnetite'], ['Гематит', 'Hematite'], ['Пирит', 'Pyrite'], ['Галенит', 'Galena']],
      c: 0,
      e: ['Магнетит Fe3O4 обладает сильными магнитными свойствами.', 'Magnetite Fe3O4 has strong magnetic properties.']
    },
    {
      id: 'ol7', topic: 'olympiad', level: 3,
      q: ['Чем объясняется высокая плотность галенита?', 'What explains the high density of galena?'],
      o: [['Наличием свинца', 'The presence of lead'], ['Наличием кремния', 'The presence of silicon'], ['Наличием кальция', 'The presence of calcium'], ['Наличием магния', 'The presence of magnesium']],
      c: 0,
      e: ['Свинец — тяжёлый элемент, поэтому галенит PbS очень плотный.', 'Lead is a heavy element, so galena PbS is very dense.']
    },
    {
      id: 'ol8', topic: 'olympiad', level: 3,
      q: ['У какого минерала ярко выражено двойное лучепреломление?', 'Which mineral shows strong double refraction?'],
      o: [['У исландского шпата', 'Iceland spar'], ['У кварца', 'Quartz'], ['У алмаза', 'Diamond'], ['У пирита', 'Pyrite']],
      c: 0,
      e: ['Исландский шпат — прозрачная разновидность кальцита, дающая двойное изображение.', 'Iceland spar is transparent calcite that produces a double image.']
    },
    {
      id: 'ol9', topic: 'olympiad', level: 3,
      q: ['Какой минерал не относится к силикатам?', 'Which mineral is not a silicate?'],
      o: [['Корунд', 'Corundum'], ['Оливин', 'Olivine'], ['Полевой шпат', 'Feldspar'], ['Слюда', 'Mica']],
      c: 0,
      e: ['Корунд Al2O3 — оксид алюминия, а не силикат.', 'Corundum Al2O3 is aluminium oxide, not a silicate.']
    },
    {
      id: 'ol10', topic: 'olympiad', level: 3,
      q: ['В каких породах чаще всего находят алмазы?', 'In which rocks are diamonds most often found?'],
      o: [['В кимберлитах', 'In kimberlites'], ['В известняках', 'In limestones'], ['В гранитах', 'In granites'], ['В песчаниках', 'In sandstones']],
      c: 0,
      e: ['Алмазы выносятся кимберлитовыми магмами с глубины.', 'Diamonds are brought up from depth by kimberlite magmas.']
    },

    /* ---------- минералы ---------- */
    {
      id: 'mi1', topic: 'minerals', level: 1,
      q: ['Какой минерал является карбонатом?', 'Which mineral is a carbonate?'],
      o: [['Малахит', 'Malachite'], ['Гипс', 'Gypsum'], ['Галит', 'Halite'], ['Пирит', 'Pyrite']],
      c: 0,
      e: ['Малахит содержит карбонат-ионы и реагирует с кислотой.', 'Malachite contains carbonate ions and reacts with acid.']
    },
    {
      id: 'mi2', topic: 'minerals', level: 1,
      q: ['Какой минерал является сульфатом?', 'Which mineral is a sulfate?'],
      o: [['Гипс', 'Gypsum'], ['Кальцит', 'Calcite'], ['Кварц', 'Quartz'], ['Галенит', 'Galena']],
      c: 0,
      e: ['Гипс CaSO4·2H2O — водный сульфат кальция.', 'Gypsum CaSO4·2H2O is a hydrated calcium sulfate.']
    },
    {
      id: 'mi3', topic: 'minerals', level: 1,
      q: ['Какой минерал является галогенидом?', 'Which mineral is a halide?'],
      o: [['Галит', 'Halite'], ['Доломит', 'Dolomite'], ['Магнетит', 'Magnetite'], ['Тальк', 'Talc']],
      c: 0,
      e: ['Галит NaCl — хлорид натрия, типичный галогенид.', 'Halite NaCl is sodium chloride, a typical halide.']
    },
    {
      id: 'mi4', topic: 'minerals', level: 2,
      q: ['Какой минерал является самородным элементом?', 'Which mineral is a native element?'],
      o: [['Сера', 'Sulfur'], ['Пирит', 'Pyrite'], ['Гематит', 'Hematite'], ['Кальцит', 'Calcite']],
      c: 0,
      e: ['Сера встречается в самородном виде, а пирит и гематит — соединения.', 'Sulfur occurs in native form, while pyrite and hematite are compounds.']
    },
    {
      id: 'mi5', topic: 'minerals', level: 1,
      q: ['Какой минерал является фосфатом?', 'Which mineral is a phosphate?'],
      o: [['Апатит', 'Apatite'], ['Барит', 'Barite'], ['Флюорит', 'Fluorite'], ['Гематит', 'Hematite']],
      c: 0,
      e: ['Апатит Ca5(PO4)3(F,Cl,OH) — главный фосфатный минерал.', 'Apatite Ca5(PO4)3(F,Cl,OH) is the main phosphate mineral.']
    },
    {
      id: 'mi6', topic: 'minerals', level: 1,
      q: ['Зелёный минерал, руда меди и поделочный камень — это…', 'A green copper ore and ornamental stone is…'],
      o: [['Малахит', 'Malachite'], ['Лазурит', 'Lapis lazuli'], ['Бирюза', 'Turquoise'], ['Нефрит', 'Nephrite']],
      c: 0,
      e: ['Малахит имеет ярко-зелёный цвет и содержит медь.', 'Malachite is bright green and contains copper.']
    },
    {
      id: 'mi7', topic: 'minerals', level: 1,
      q: ['Главный минерал песка — это…', 'The main mineral of sand is…'],
      o: [['Кварц', 'Quartz'], ['Кальцит', 'Calcite'], ['Гипс', 'Gypsum'], ['Галит', 'Halite']],
      c: 0,
      e: ['Песок чаще всего состоит из устойчивых зёрен кварца.', 'Sand most often consists of durable quartz grains.']
    },
    {
      id: 'mi8', topic: 'minerals', level: 1,
      q: ['Руда свинца — это…', 'A lead ore is…'],
      o: [['Галенит', 'Galena'], ['Сфалерит', 'Sphalerite'], ['Халькопирит', 'Chalcopyrite'], ['Магнетит', 'Magnetite']],
      c: 0,
      e: ['Галенит PbS — главный рудный минерал свинца.', 'Galena PbS is the main lead ore mineral.']
    },

    /* ---------- породы ---------- */
    {
      id: 'ro1', topic: 'rocks', level: 1,
      q: ['Какая порода является вулканическим стеклом?', 'Which rock is volcanic glass?'],
      o: [['Обсидиан', 'Obsidian'], ['Гранит', 'Granite'], ['Базальт', 'Basalt'], ['Мрамор', 'Marble']],
      c: 0,
      e: ['Обсидиан образуется при очень быстром остывании лавы без кристаллизации.', 'Obsidian forms when lava cools very quickly without crystallising.']
    },
    {
      id: 'ro2', topic: 'rocks', level: 1,
      q: ['Какая порода крупнозернистая и интрузивная?', 'Which rock is coarse-grained and intrusive?'],
      o: [['Гранит', 'Granite'], ['Базальт', 'Basalt'], ['Обсидиан', 'Obsidian'], ['Сланец', 'Slate']],
      c: 0,
      e: ['Гранит медленно кристаллизуется на глубине, поэтому зёрна крупные.', 'Granite crystallises slowly at depth, so its grains are large.']
    },
    {
      id: 'ro3', topic: 'rocks', level: 2,
      q: ['Какая порода имеет сланцеватую текстуру?', 'Which rock has a schistose texture?'],
      o: [['Кристаллический сланец', 'Schist'], ['Песчаник', 'Sandstone'], ['Известняк', 'Limestone'], ['Базальт', 'Basalt']],
      c: 0,
      e: ['Сланец состоит из параллельно ориентированных пластинчатых минералов.', 'Schist consists of parallel-oriented platy minerals.']
    },
    {
      id: 'ro4', topic: 'rocks', level: 1,
      q: ['Какая порода относится к обломочным осадочным?', 'Which rock is clastic sedimentary?'],
      o: [['Песчаник', 'Sandstone'], ['Мрамор', 'Marble'], ['Гнейс', 'Gneiss'], ['Гранит', 'Granite']],
      c: 0,
      e: ['Песчаник сложен зёрнами песка, сцементированными минеральным веществом.', 'Sandstone consists of sand grains cemented by mineral matter.']
    },
    {
      id: 'ro5', topic: 'rocks', level: 1,
      q: ['Какая порода является хемогенной осадочной?', 'Which rock is a chemical sedimentary rock?'],
      o: [['Каменная соль', 'Rock salt'], ['Песчаник', 'Sandstone'], ['Сланец', 'Slate'], ['Обсидиан', 'Obsidian']],
      c: 0,
      e: ['Каменная соль образуется при испарении солёной воды.', 'Rock salt forms by evaporation of salty water.']
    },
    {
      id: 'ro6', topic: 'rocks', level: 1,
      q: ['Какая порода сложена в основном кальцитом?', 'Which rock consists mainly of calcite?'],
      o: [['Известняк', 'Limestone'], ['Кварцит', 'Quartzite'], ['Гранит', 'Granite'], ['Базальт', 'Basalt']],
      c: 0,
      e: ['Известняк состоит преимущественно из кальцита CaCO3.', 'Limestone consists mainly of calcite CaCO3.']
    },
    {
      id: 'ro7', topic: 'rocks', level: 2,
      q: ['Что образуется при метаморфизме песчаника?', 'What forms from metamorphosed sandstone?'],
      o: [['Кварцит', 'Quartzite'], ['Мрамор', 'Marble'], ['Сланец', 'Slate'], ['Гнейс', 'Gneiss']],
      c: 0,
      e: ['Песчаник при метаморфизме превращается в кварцит.', 'Sandstone turns into quartzite during metamorphism.']
    },
    {
      id: 'ro8', topic: 'rocks', level: 2,
      q: ['Какая порода является ультраосновной?', 'Which rock is ultramafic?'],
      o: [['Перидотит', 'Peridotite'], ['Гранит', 'Granite'], ['Базальт', 'Basalt'], ['Известняк', 'Limestone']],
      c: 0,
      e: ['Перидотит богат оливином и пироксенами и беден кремнезёмом.', 'Peridotite is rich in olivine and pyroxene and poor in silica.']
    },

    /* ---------- формулы ---------- */
    {
      id: 'fo1', topic: 'formula', level: 1,
      q: ['Какой минерал имеет формулу FeS2?', 'Which mineral has the formula FeS2?'],
      o: [['Пирит', 'Pyrite'], ['Гематит', 'Hematite'], ['Галенит', 'Galena'], ['Магнетит', 'Magnetite']],
      c: 0,
      e: ['FeS2 — пирит, дисульфид железа.', 'FeS2 is pyrite, iron disulfide.']
    },
    {
      id: 'fo2', topic: 'formula', level: 1,
      q: ['Какой минерал имеет формулу CaCO3?', 'Which mineral has the formula CaCO3?'],
      o: [['Кальцит', 'Calcite'], ['Гипс', 'Gypsum'], ['Кварц', 'Quartz'], ['Галит', 'Halite']],
      c: 0,
      e: ['CaCO3 — кальцит, карбонат кальция.', 'CaCO3 is calcite, calcium carbonate.']
    },
    {
      id: 'fo3', topic: 'formula', level: 1,
      q: ['Какой минерал имеет формулу SiO2?', 'Which mineral has the formula SiO2?'],
      o: [['Кварц', 'Quartz'], ['Корунд', 'Corundum'], ['Кальцит', 'Calcite'], ['Пирит', 'Pyrite']],
      c: 0,
      e: ['SiO2 — кварц, диоксид кремния.', 'SiO2 is quartz, silicon dioxide.']
    },
    {
      id: 'fo4', topic: 'formula', level: 1,
      q: ['Какой минерал имеет формулу NaCl?', 'Which mineral has the formula NaCl?'],
      o: [['Галит', 'Halite'], ['Сильвин', 'Sylvite'], ['Флюорит', 'Fluorite'], ['Гипс', 'Gypsum']],
      c: 0,
      e: ['NaCl — галит, каменная соль.', 'NaCl is halite, rock salt.']
    },
    {
      id: 'fo5', topic: 'formula', level: 1,
      q: ['Какой минерал имеет формулу Fe2O3?', 'Which mineral has the formula Fe2O3?'],
      o: [['Гематит', 'Hematite'], ['Магнетит', 'Magnetite'], ['Пирит', 'Pyrite'], ['Гётит', 'Goethite']],
      c: 0,
      e: ['Fe2O3 — гематит, оксид железа(III).', 'Fe2O3 is hematite, iron(III) oxide.']
    },
    {
      id: 'fo6', topic: 'formula', level: 1,
      q: ['Какой минерал имеет формулу PbS?', 'Which mineral has the formula PbS?'],
      o: [['Галенит', 'Galena'], ['Сфалерит', 'Sphalerite'], ['Халькопирит', 'Chalcopyrite'], ['Пирит', 'Pyrite']],
      c: 0,
      e: ['PbS — галенит, сульфид свинца.', 'PbS is galena, lead sulfide.']
    },
    {
      id: 'fo7', topic: 'formula', level: 2,
      q: ['Какой минерал имеет состав Cu2CO3(OH)2?', 'Which mineral has the composition Cu2CO3(OH)2?'],
      o: [['Малахит', 'Malachite'], ['Азурит', 'Azurite'], ['Халькопирит', 'Chalcopyrite'], ['Борнит', 'Bornite']],
      c: 0,
      e: ['Малахит — водный карбонат меди, формула Cu2CO3(OH)2.', 'Malachite is a hydrated copper carbonate, Cu2CO3(OH)2.']
    },
    {
      id: 'fo8', topic: 'formula', level: 1,
      q: ['Какой минерал имеет формулу Al2O3?', 'Which mineral has the formula Al2O3?'],
      o: [['Корунд', 'Corundum'], ['Кварц', 'Quartz'], ['Полевой шпат', 'Feldspar'], ['Топаз', 'Topaz']],
      c: 0,
      e: ['Al2O3 — корунд, оксид алюминия.', 'Al2O3 is corundum, aluminium oxide.']
    },

    /* ---------- твёрдость ---------- */
    {
      id: 'ha1', topic: 'hardness', level: 1,
      q: ['Самый твёрдый минерал по шкале Мооса — это…', 'The hardest mineral on the Mohs scale is…'],
      o: [['Алмаз', 'Diamond'], ['Корунд', 'Corundum'], ['Кварц', 'Quartz'], ['Топаз', 'Topaz']],
      c: 0,
      e: ['Алмаз занимает 10-ю ступень шкалы Мооса.', 'Diamond occupies step 10 of the Mohs scale.']
    },
    {
      id: 'ha2', topic: 'hardness', level: 1,
      q: ['Почему кварц царапает стекло?', 'Why does quartz scratch glass?'],
      o: [
        ['Его твёрдость выше твёрдости стекла', 'Its hardness is higher than that of glass'],
        ['Он тяжелее стекла', 'It is heavier than glass'],
        ['Он прозрачный', 'It is transparent'],
        ['Он содержит железо', 'It contains iron']
      ],
      c: 0,
      e: ['Твёрдость кварца 7, а стекла примерно 5,5.', 'Quartz has hardness 7, while glass is about 5.5.']
    },
    {
      id: 'ha3', topic: 'hardness', level: 1,
      q: ['Какие минералы можно поцарапать ногтем?', 'Which minerals can be scratched with a fingernail?'],
      o: [['Тальк и гипс', 'Talc and gypsum'], ['Кварц и топаз', 'Quartz and topaz'], ['Корунд и алмаз', 'Corundum and diamond'], ['Пирит и магнетит', 'Pyrite and magnetite']],
      c: 0,
      e: ['Ноготь имеет твёрдость около 2,5, поэтому царапает только тальк и гипс.', 'A fingernail has hardness about 2.5, so it scratches only talc and gypsum.']
    },
    {
      id: 'ha4', topic: 'hardness', level: 2,
      q: ['Что твёрже: кварц или ортоклаз?', 'Which is harder: quartz or orthoclase?'],
      o: [['Кварц', 'Quartz'], ['Ортоклаз', 'Orthoclase'], ['Одинаково', 'They are equal'], ['Зависит от цвета', 'It depends on colour']],
      c: 0,
      e: ['Кварц имеет твёрдость 7, ортоклаз — 6.', 'Quartz has hardness 7, orthoclase 6.']
    },
    {
      id: 'ha5', topic: 'hardness', level: 1,
      q: ['Какова твёрдость кальцита по шкале Мооса?', 'What is the Mohs hardness of calcite?'],
      o: [['3', '3'], ['1', '1'], ['5', '5'], ['7', '7']],
      c: 0,
      e: ['Кальцит занимает третью ступень шкалы Мооса.', 'Calcite occupies the third step of the Mohs scale.']
    },
    {
      id: 'ha6', topic: 'hardness', level: 2,
      q: ['Какой минерал царапает стекло, но не царапает топаз?', 'Which mineral scratches glass but not topaz?'],
      o: [['Кварц', 'Quartz'], ['Алмаз', 'Diamond'], ['Кальцит', 'Calcite'], ['Гипс', 'Gypsum']],
      c: 0,
      e: ['Кварц (7) твёрже стекла (5,5), но мягче топаза (8).', 'Quartz (7) is harder than glass (5.5) but softer than topaz (8).']
    }
  ].concat(window.TestBankExtra || []).concat(window.TestBankExtra2 || []).concat(window.TestBankExtra3 || []).concat(window.TestBankExtra4 || []).concat(window.TestBankExtra5 || []).concat(window.TestBankExtra6 || []).concat(window.TestBankExtra7 || []);

  const TOPIC_LABELS = {
    theory: ['Теория', 'Theory'],
    geology: ['Геология', 'Geology'],
    tectonics: ['Тектоника', 'Tectonics'],
    geography: ['География', 'Geography'],
    olympiad: ['Олимпиада', 'Olympiad'],
    minerals: ['Минералы', 'Minerals'],
    rocks: ['Породы', 'Rocks'],
    formula: ['Формулы', 'Formulas'],
    hardness: ['Твёрдость', 'Hardness']
  };

  const DYNAMIC = {
    hardness: 'hardness',
    minerals: 'mineral',
    rocks: 'rocks',
    formula: 'formula'
  };

  let roundKey = null;
  let queue = [];
  let cursor = 0;

  function lang() { return (window.I18n && I18n.lang === 'en') ? 1 : 0; }

  function levelMax(cls) {
    if (cls === 'school-5-7') return 1;
    if (cls === 'school-8-9') return 2;
    if (cls === 'school-10-11') return 3;
    if (cls === 'olymp-school' || cls === 'olymp-city') return 3;
    return 3;
  }

  function matchesTopic(item, topic) {
    if (topic === 'mixed') return true;
    if (topic === 'theory') return item.topic === 'theory' || item.topic === 'geology' || item.topic === 'geography';
    if (topic === 'geology') return item.topic === 'geology' || item.topic === 'tectonics';
    if (topic === 'olympiad') return item.topic === 'olympiad';
    return item.topic === topic;
  }

  function shuffle(arr, rand) {
    const rnd = rand || Math.random;
    for (let i = arr.length - 1; i > 0; i -= 1) {
      const j = Math.floor(rnd() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function buildQueue(topic, cls, difficulty, source, rand) {
    const max = levelMax(cls);
    const byDifficulty = {
      easy: [1],
      normal: [1, 2],
      hard: [2, 3],
      olympiad: [3]
    };
    const levels = byDifficulty[difficulty] || [1, 2, 3];
    const sourceMode = source || 'curated';
    let pool = BANK.filter(function (item) {
      if (sourceMode === 'curated' && item.auto) return false;
      if (sourceMode === 'auto' && !item.auto) return false;
      return item.level <= max && levels.indexOf(item.level) !== -1 && matchesTopic(item, topic);
    });
    const bySource = function (item) {
      if (sourceMode === 'auto') return !!item.auto;
      if (sourceMode === 'curated') return !item.auto;
      return true;
    };
    if (!pool.length) pool = BANK.filter(function (item) { return item.level <= max && matchesTopic(item, topic) && bySource(item); });
    if (!pool.length) pool = BANK.filter(function (item) { return item.level <= max && bySource(item); });
    if (!pool.length) pool = BANK.filter(function (item) { return item.level <= max; });
    return shuffle(pool.slice(), rand);
  }

  function testWord() {
    return (window.I18n && I18n.t) ? I18n.t('test.eyebrow', 'Тест') : 'Тест';
  }

  function bankQuestion(item, rand) {
    const l = lang();
    let opts = item.o.map(function (opt, index) {
      return { label: opt[l], correct: index === item.c, base: index };
    });
    const requested = window.Settings ? Number(Settings.get('testOptionCount')) || 4 : 4;
    if (requested >= 2 && requested < opts.length) {
      const correct = opts[item.c];
      const wrong = shuffle(opts.filter(function (opt, index) { return index !== item.c; }), rand).slice(0, requested - 1);
      opts = shuffle([correct].concat(wrong), rand);
    } else {
      shuffle(opts, rand);
    }
    return {
      mode: 'test',
      eyebrow: testWord() + ' · ' + (TOPIC_LABELS[item.topic] || ['', ''])[l],
      prompt: item.q[l],
      display: { kind: 'text' },
      options: opts,
      hint: '',
      fact: item.e[l],
      subjectId: 'test-' + item.id,
      sourceId: item.id,
      topic: item.topic,
      level: item.level
    };
  }

  function dynamicQuestion(topic, ctx) {
    const id = DYNAMIC[topic];
    const mode = id ? window.GameModes.get(id) : null;
    if (!mode || typeof mode.generate !== 'function' || mode.id === 'test') return null;
    const question = mode.generate(ctx);
    if (!question) return null;
    question.mode = 'test';
    question.eyebrow = testWord() + ' · ' + (question.eyebrow || '');
    question.subjectId = 'test-dyn-' + (question.subjectId || Math.random().toString(16).slice(2));
    return question;
  }

  window.GameModes.register({
    id: 'test',
    name: 'Тест',
    eyebrow: 'теория и практика',
    description: 'Вопросы по теории, геологии, географии, минералам и породам.',
    kind: 'quiz',
    generate: function (ctx) {
      const custom = Array.isArray(ctx.customIds) ? ctx.customIds : [];
      if (custom.length) {
        if (roundKey !== 'custom|' + custom.length || Number(ctx.index) <= 1) {
          roundKey = 'custom|' + custom.length;
          queue = BANK.filter(function (item) { return custom.indexOf(item.id) !== -1; });
          cursor = 0;
        }
        if (queue.length && cursor < queue.length) {
          const item = queue[cursor];
          cursor += 1;
          return bankQuestion(item, ctx.rand);
        }
      }
      const topic = ctx.testTopic || 'mixed';
      const cls = ctx.testClass || 'general';
      const difficulty = ctx.testDifficulty || 'normal';
      const source = ctx.testSource || 'curated';
      const index = Number(ctx.index) || 1;
      const key = topic + '|' + cls + '|' + difficulty + '|' + source;
      if (roundKey !== key || index <= 1) {
        roundKey = key;
        queue = buildQueue(topic, cls, difficulty, source, ctx.rand);
        cursor = 0;
      }
      if (queue.length && cursor < queue.length) {
        const item = queue[cursor];
        cursor += 1;
        return bankQuestion(item, ctx.rand);
      }
      const dynamic = dynamicQuestion(topic, ctx);
      if (dynamic) return dynamic;
      if (queue.length) {
        const item = queue[cursor % queue.length];
        cursor += 1;
        return bankQuestion(item, ctx.rand);
      }
      return dynamicQuestion('hardness', ctx) || bankQuestion(BANK[0], ctx.rand);
    }
  });

  window.GameModes.register({
    id: 'search',
    name: 'Поиск',
    eyebrow: 'поиск по всей базе',
    description: 'Поиск по минералам, породам, справочнику и тестам.',
    kind: 'study',
    generate: function () { return null; }
  });

  const registered = window.GameModes.get('test');
  if (registered) registered.bankSize = BANK.length;
  window.TestBankMeta = { bank: BANK, labels: TOPIC_LABELS };
})();
