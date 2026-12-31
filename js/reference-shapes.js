/* ============================================================
   LineMoosa · справочник: формы кристаллов и минеральные агрегаты
   ============================================================ */
(function () {
  'use strict';
  if (!window.ReferenceData || !Array.isArray(window.ReferenceData.sections)) return;

  window.ReferenceData.sections.push({
    id: 'crystal-forms',
    title: ['Формы кристаллов и агрегаты', 'Crystal forms and aggregates'],
    lead: ['Ромбоэдр, куб, октаэдр, призмы, друзы, дендриты и другие формы, по которым узнают минералы.', 'Rhombohedra, cubes, octahedra, prisms, druses, dendrites and other habits used to recognise minerals.'],
    items: [
      {
        id: 'rhombohedron',
        title: ['Ромбоэдр', 'Rhombohedron'],
        short: ['Параллелепипед из шести равных ромбов; классическая форма кальцита.', 'A parallelepiped of six equal rhombic faces; the classic form of calcite.'],
        definition: ['Ромбоэдр — многогранник с шестью гранями-ромбами; его кристаллы имеют ось симметрии третьего порядка.', 'A rhombohedron is a polyhedron with six rhombic faces; its crystals have a threefold symmetry axis.'],
        body: ['Ромбоэдр — частный случай параллелепипеда: все рёбра равны, а грани — ромбы. Классический пример — кальцит CaCO₃: его кристаллы и спайные выколки имеют форму ромбоэдра. Также ромбоэдры образуют доломит, сидерит, родохрозит и некоторые другие карбонаты. У кварца ромбоэдрические грани слагают головку кристалла вместе с призмой.', 'A rhombohedron is a special parallelepiped: all edges are equal and faces are rhombi. Calcite CaCO₃ is the classic example — its crystals and cleavage fragments are rhombohedra. Dolomite, siderite, rhodochrosite and some other carbonates also form rhombohedra. In quartz, rhombohedral faces form the crystal termination together with the prism.'],
        facts: [
          ['Кальцит раскалывается на ромбоэдры.', 'Calcite cleaves into rhombohedra.'],
          ['У ромбоэдра 6 граней, 8 вершин и 12 рёбер.', 'A rhombohedron has 6 faces, 8 vertices and 12 edges.'],
          ['Ромбоэдр — частный случай параллелепипеда.', 'A rhombohedron is a special kind of parallelepiped.']
        ],
        minerals: ['calcite', 'dolomite', 'siderite', 'quartz'],
        testTopic: 'geology'
      },
      {
        id: 'cube-form',
        title: ['Куб (гексаэдр)', 'Cube (hexahedron)'],
        short: ['Шесть квадратных граней под прямым углом; галит, пирит, флюорит.', 'Six square faces at right angles; halite, pyrite, fluorite.'],
        definition: ['Куб — правильный многогранник с шестью квадратными гранями, 12 рёбрами и 8 вершинами.', 'A cube is a regular polyhedron with six square faces, 12 edges and 8 vertices.'],
        body: ['Куб характерен для минералов кубической сингонии: галита NaCl, галенита PbS, пирита FeS₂, флюорита CaF₂, магнетита и граната. У пирита грани куба часто покрыты тонкой взаимно перпендикулярной штриховкой — по ней пирит легко отличить от золота. Флюорит нередко даёт кубы с фиолетовой и зелёной зональной окраской.', 'Cubes are typical of cubic minerals: halite NaCl, galena PbS, pyrite FeS₂, fluorite CaF₂, magnetite and garnet. Pyrite cube faces often show fine perpendicular striations that help distinguish it from gold. Fluorite commonly forms cubes with purple and green zoning.'],
        facts: [
          ['Галит и пирит часто образуют кубы.', 'Halite and pyrite often form cubes.'],
          ['Штриховка на гранях пирита помогает его узнать.', 'Striations on pyrite faces help identify it.'],
          ['У куба 6 граней и 12 рёбер.', 'A cube has 6 faces and 12 edges.']
        ],
        minerals: ['halite', 'galena', 'pyrite', 'fluorite'],
        testTopic: 'geology'
      },
      {
        id: 'octahedron',
        title: ['Октаэдр', 'Octahedron'],
        short: ['Восемь треугольных граней; магнетит, шпинель, алмаз.', 'Eight triangular faces; magnetite, spinel, diamond.'],
        definition: ['Октаэдр — правильный многогранник с восемью треугольными гранями, 12 рёбрами и 6 вершинами.', 'An octahedron is a regular polyhedron with eight triangular faces, 12 edges and 6 vertices.'],
        body: ['Октаэдры типичны для магнетита, хромита, шпинели и алмаза. Природные алмазы часто имеют октаэдрические кристаллы с округлыми гранями; флюорит и магнетит могут давать как октаэдры, так и кубы. Октаэдр — две четырёхугольные пирамиды, соединённые основаниями.', 'Octahedra are typical of magnetite, chromite, spinel and diamond. Natural diamonds often form octahedral crystals with rounded faces; fluorite and magnetite can show both octahedra and cubes. An octahedron is two four-sided pyramids joined at their bases.'],
        facts: [
          ['Алмаз часто кристаллизуется в октаэдрах.', 'Diamond often crystallises as octahedra.'],
          ['Магнетит и шпинель образуют октаэдры.', 'Magnetite and spinel form octahedra.'],
          ['У октаэдра 8 граней и 6 вершин.', 'An octahedron has 8 faces and 6 vertices.']
        ],
        minerals: ['magnetite', 'chromite', 'diamond', 'spinel'],
        testTopic: 'geology'
      },
      {
        id: 'tetrahedron',
        title: ['Тетраэдр', 'Tetrahedron'],
        short: ['Четыре треугольные грани; тетраэдрит, сфалерит, борацит.', 'Four triangular faces; tetrahedrite, sphalerite, boracite.'],
        definition: ['Тетраэдр — правильный многогранник с четырьмя треугольными гранями, 6 рёбрами и 4 вершинами.', 'A tetrahedron is a regular polyhedron with four triangular faces, 6 edges and 4 vertices.'],
        body: ['Тетраэдрические кристаллы характерны для тетраэдрита (медная сульфосоль), сфалерита и борацита; в виде тетраэдров иногда кристаллизуется халькопирит. Тетраэдр — простейший правильный многогранник; в кристаллографии он связан с кубической сингонией.', 'Tetrahedral crystals are typical of tetrahedrite (a copper sulfosalt), sphalerite and boracite; chalcopyrite sometimes forms tetrahedra. The tetrahedron is the simplest regular polyhedron and is linked to the cubic crystal system.'],
        facts: [
          ['Тетраэдрит назван по тетраэдрической форме кристаллов.', 'Tetrahedrite is named for its tetrahedral crystals.'],
          ['У тетраэдра 4 грани и 4 вершины.', 'A tetrahedron has 4 faces and 4 vertices.']
        ],
        minerals: ['sphalerite', 'chalcopyrite'],
        testTopic: 'geology'
      },
      {
        id: 'dodecahedron',
        title: ['Додекаэдр и пиритоэдр', 'Dodecahedron and pyritohedron'],
        short: ['Двенадцать пятиугольных граней; пирит, гранат, алмаз.', 'Twelve pentagonal faces; pyrite, garnet, diamond.'],
        definition: ['Додекаэдр — многогранник с двенадцатью гранями; у пирита частый пентагон-додекаэдр («пиритоэдр»).', 'A dodecahedron is a polyhedron with twelve faces; pyrite commonly forms a pentagonal dodecahedron (“pyritohedron”).'],
        body: ['Пирит нередко образует пентагон-додекаэдры с двенадцатью пятиугольными гранями. Гранат (например, альмандин) часто встречается в форме ромбического додекаэдра — 12 ромбов. Правильный додекаэдр имеет 12 пятиугольников и относится к платоновым телам.', 'Pyrite often forms pentagonal dodecahedra with twelve pentagonal faces. Garnet (e.g. almandine) commonly occurs as rhombic dodecahedra — 12 rhombi. The regular dodecahedron has 12 pentagons and is one of the Platonic solids.'],
        facts: [
          ['Пирит часто образует пентагон-додекаэдры.', 'Pyrite often forms pentagonal dodecahedra.'],
          ['Гранат — классический ромбический додекаэдр.', 'Garnet is a classic rhombic dodecahedron.']
        ],
        minerals: ['pyrite', 'garnet', 'diamond'],
        testTopic: 'geology'
      },
      {
        id: 'prism-pyramid',
        title: ['Призмы и пирамиды', 'Prisms and pyramids'],
        short: ['Вытянутые кристаллы с гранями-призмами и головкой-пирамидой.', 'Elongated crystals with prism faces and a pyramidal termination.'],
        definition: ['Призма — многогранник с двумя параллельными основаниями и боковыми гранями; пирамида — многогранник с вершиной и треугольными боковыми гранями.', 'A prism has two parallel bases and lateral faces; a pyramid has an apex and triangular lateral faces.'],
        body: ['Кварц образует шестигранные призмы с ромбоэдрической или пирамидальной головкой. Берилл, турмалин, апатит, циркон и корунд также дают призматические кристаллы. Пирамидальные кристаллы характерны для кварца (горный хрусталь, аметист), а также для некоторых сульфидов и оксидов.', 'Quartz forms six-sided prisms with a rhombohedral or pyramidal termination. Beryl, tourmaline, apatite, zircon and corundum also form prismatic crystals. Pyramidal crystals are typical of quartz (rock crystal, amethyst) and some sulfides and oxides.'],
        facts: [
          ['Кварц — шестигранная призма с ромбоэдрической головкой.', 'Quartz is a six-sided prism with a rhombohedral termination.'],
          ['Берилл и турмалин образуют вытянутые призмы.', 'Beryl and tourmaline form elongated prisms.']
        ],
        minerals: ['quartz', 'beryl', 'tourmaline', 'apatite'],
        testTopic: 'geology'
      },
      {
        id: 'scalenohedron',
        title: ['Скаленоэдр', 'Scalenohedron'],
        short: ['Двенадцать разносторонних треугольных граней; «собачий клык» кальцита.', 'Twelve scalene triangular faces; calcite “dog-tooth” crystals.'],
        definition: ['Скаленоэдр — многогранник с треугольными гранями-скаленами; у кальцита известны острые скаленоэдры.', 'A scalenohedron is a polyhedron with scalene triangular faces; calcite forms sharp scalenohedra.'],
        body: ['Скаленоэдрические кристаллы кальцита похожи на острые зубы и известны как «собачий клык». Скаленоэдры также встречаются у других карбонатов и сульфидов. В отличие от ромбоэдра, у скаленоэдра грани — разносторонние треугольники.', 'Scalenohedral calcite crystals look like sharp teeth and are known as “dog-tooth spar”. Scalenohedra also occur in other carbonates and sulfides. Unlike a rhombohedron, a scalenohedron has scalene triangular faces.'],
        facts: [
          ['«Собачий клык» — скаленоэдр кальцита.', '“Dog-tooth spar” is scalenohedral calcite.'],
          ['Скаленоэдр — 12 треугольных граней.', 'A scalenohedron has 12 triangular faces.']
        ],
        minerals: ['calcite'],
        testTopic: 'geology'
      },
      {
        id: 'tabular-platy',
        title: ['Таблитчатые и пластинчатые кристаллы', 'Tabular and platy crystals'],
        short: ['Плоские кристаллы и листоватые агрегаты: барит, слюда, графит.', 'Flat crystals and foliated aggregates: barite, mica, graphite.'],
        definition: ['Таблитчатые кристаллы имеют сильно развитые две грани, а пластинчатые агрегаты состоят из тонких листочков.', 'Tabular crystals have two strongly developed faces; platy aggregates consist of thin sheets.'],
        body: ['Барит часто образует таблитчатые кристаллы, слюды (мусковит, биотит) — листоватые агрегаты, графит — чешуйчатые массы. Гематит в листоватой разновидности называют «железной слюдкой» (спекулярит), а гипс может образовывать пластины и «розы пустыни».', 'Barite often forms tabular crystals, micas (muscovite, biotite) form foliated aggregates, and graphite forms flaky masses. Platy hematite is called specularite (“iron mica”), and gypsum can form plates and desert roses.'],
        facts: [
          ['Слюда легко расщепляется на тонкие листочки.', 'Mica splits into thin flexible sheets.'],
          ['Барит часто таблитчатый.', 'Barite is often tabular.']
        ],
        minerals: ['barite', 'muscovite', 'graphite', 'hematite'],
        testTopic: 'geology'
      },
      {
        id: 'acicular-fibrous',
        title: ['Игольчатые и волокнистые агрегаты', 'Acicular and fibrous aggregates'],
        short: ['Тонкие иглы и волокна: рутил, гипс, малахит.', 'Thin needles and fibres: rutile, gypsum, malachite.'],
        definition: ['Игольчатые кристаллы вытянуты как иглы, а волокнистые агрегаты состоят из тонких параллельных волокон.', 'Acicular crystals are needle-like; fibrous aggregates consist of thin parallel fibres.'],
        body: ['Рутил образует тонкие иглы и включения в кварце («волосатик»), гипс — шелковистые волокнистые массы, малахит — волокнистые и почковидные агрегаты. Игольчатый облик характерен также для турмалина (шерл) и некоторых амфиболов.', 'Rutile forms thin needles and inclusions in quartz (“Venus hair”), gypsum forms silky fibrous masses, and malachite forms fibrous and botryoidal aggregates. Acicular habit is also typical of tourmaline (schorl) and some amphiboles.'],
        facts: [
          ['Рутил в кварце называют «волосатиком».', 'Rutile needles in quartz are called “Venus hair”.'],
          ['Малахит часто волокнистый или почковидный.', 'Malachite is often fibrous or botryoidal.']
        ],
        minerals: ['rutile', 'gypsum', 'malachite', 'tourmaline'],
        testTopic: 'geology'
      },
      {
        id: 'dendrites-nuggets',
        title: ['Дендриты и самородки', 'Dendrites and nuggets'],
        short: ['Ветвящиеся дендриты и крупные самородки золота, серебра, меди.', 'Branching dendrites and large native nuggets of gold, silver, copper.'],
        definition: ['Дендриты — ветвящиеся древовидные сростки кристаллов; самородки — крупные обособления самородных металлов.', 'Dendrites are branching tree-like crystal aggregates; nuggets are large masses of native metals.'],
        body: ['Самородная медь, серебро и золото образуют дендриты, проволоки и пластины; оксиды марганца дают тёмные дендриты на стенках трещин в известняках. Крупнейшие самородки золота находили в Австралии («Плита Холтермана»), а самородную медь — на Верхнем озере в США.', 'Native copper, silver and gold form dendrites, wires and plates; manganese oxides create dark dendrites on limestone fractures. Huge gold nuggets were found in Australia (“Holtermann’s Nugget”), and native copper near Lake Superior in the USA.'],
        facts: [
          ['Дендрит растёт быстрее всего по ветвям.', 'A dendrite grows fastest along its branches.'],
          ['Самородная медь встречается в крупных массах.', 'Native copper occurs in large masses.']
        ],
        minerals: ['gold', 'silver', 'copper'],
        testTopic: 'geology'
      },
      {
        id: 'druse-brush',
        title: ['Друзы и щётки', 'Druses and crystal brushes'],
        short: ['Сростки кристаллов на общей подложке: аметист, флюорит, пирит.', 'Crystal clusters on a common base: amethyst, fluorite, pyrite.'],
        definition: ['Друза — группа кристаллов, наросших на общую подложку; щётка — мелкокристаллическая друза.', 'A druse is a group of crystals grown on a common base; a brush is a fine-crystalline druse.'],
        body: ['Друзы кварца (аметист, горный хрусталь), флюорита, пирита, кальцита и цеолитов формируются в пустотах и трещинах. Если кристаллы растут навстречу друг другу в полости, образуется «щётка»; пустоты с друзами называют жеодами или занорышами.', 'Druses of quartz (amethyst, rock crystal), fluorite, pyrite, calcite and zeolites form in cavities and fractures. Crystals growing inward from a cavity form a brush; mineral-lined cavities are called geodes or vugs.'],
        facts: [
          ['Аметист — друза кварца с фиолетовой окраской.', 'Amethyst is a purple quartz druse.'],
          ['Жеода — полость, выстланная друзой.', 'A geode is a cavity lined with a druse.']
        ],
        minerals: ['quartz', 'fluorite', 'pyrite', 'calcite'],
        testTopic: 'geology'
      },
      {
        id: 'concretion-oolite',
        title: ['Конкреции, оолиты и сферолиты', 'Concretions, ooids and spherulites'],
        short: ['Округлые стяжения вокруг центра: кремень, пирит, оолитовые руды.', 'Rounded bodies grown around a centre: chert, pyrite, oolitic ores.'],
        definition: ['Конкреция — стяжение минерального вещества вокруг центра; оолит — мелкие округлые зёрна; сферолит — радиально-лучистый шарик.', 'A concretion is a mineral mass grown around a centre; an ooid is a small rounded grain; a spherulite is a radially fibrous sphere.'],
        body: ['Кремнёвые конкреции встречаются в меловых и известняковых толщах, пиритовые — в глинах; оолитовые железные руды и известняки сложены мелкими шариками. Сферолиты характерны для малахита, гётита и цеолитов. Конкреции помогают отличать конкреционную текстуру от обломочной.', 'Chert concretions occur in chalk and limestone, pyrite concretions in clays; oolitic iron ores and limestones consist of small rounded grains. Spherulites are typical of malachite, goethite and zeolites. Concretions help distinguish concretionary texture from clastic texture.'],
        facts: [
          ['Оолит — шарик диаметром обычно менее 2 мм.', 'An ooid is a sphere usually less than 2 mm across.'],
          ['Кремнёвые конкреции — характерная черта мела.', 'Chert concretions are typical of chalk.']
        ],
        minerals: ['quartz', 'pyrite', 'malachite', 'hematite'],
        testTopic: 'geology'
      },
      {
        id: 'twin-crystals',
        title: ['Двойники кристаллов', 'Crystal twins'],
        short: ['Закономерное срастание двух кристаллов: «ласточкин хвост» гипса.', 'Regular intergrowth of two crystals: gypsum “swallowtail” twins.'],
        definition: ['Двойник — закономерное срастание двух или нескольких кристаллов одного минерала с общей осью или плоскостью.', 'A twin is a regular intergrowth of two or more crystals of the same mineral sharing an axis or plane.'],
        body: ['Гипс образует двойники в форме «ласточкина хвоста», кальцит — двойники по ромбоэдру, полевые шпаты — карлсбадские двойники, кварц — «японские» двойники. Двойники возникают при росте или деформации и часто узнаются по входящему углу между кристаллами.', 'Gypsum forms “swallowtail” twins, calcite twins on the rhombohedron, feldspars form Carlsbad twins, and quartz forms “Japanese” twins. Twins arise during growth or deformation and are often recognised by a re-entrant angle between crystals.'],
        facts: [
          ['Гипс: двойники «ласточкин хвост».', 'Gypsum: “swallowtail” twins.'],
          ['Полевые шпаты: карлсбадские двойники.', 'Feldspars: Carlsbad twins.']
        ],
        minerals: ['gypsum', 'calcite', 'orthoclase', 'quartz'],
        testTopic: 'geology'
      },
      {
        id: 'pseudomorph',
        title: ['Псевдоморфозы', 'Pseudomorphs'],
        short: ['Минерал сохраняет форму другого минерала: лимонит по пириту.', 'A mineral preserving the shape of another: limonite after pyrite.'],
        definition: ['Псевдоморфоза — кристалл или агрегат одного минерала, сохраняющий внешнюю форму другого минерала.', 'A pseudomorph is a crystal or aggregate of one mineral that preserves the outward form of another mineral.'],
        body: ['Лиммонит часто образует псевдоморфозы по кубическим кристаллам пирита, кварц — по древесине (окремнелое дерево), малахит — по азуриту. Псевдоморфозы показывают последовательность минералообразования и помогают читать историю породы.', 'Limonite often forms pseudomorphs after cubic pyrite crystals, quartz after wood (silicified wood), and malachite after azurite. Pseudomorphs reveal the sequence of mineral formation and help read a rock’s history.'],
        facts: [
          ['Лиммонит по пириту сохраняет кубическую форму.', 'Limonite after pyrite keeps the cubic shape.'],
          ['Окремнелое дерево — псевдоморфоза кварца по дереву.', 'Silicified wood is quartz replacing wood.']
        ],
        minerals: ['pyrite', 'quartz', 'malachite'],
        testTopic: 'geology'
      }
    ]
  });
})();
