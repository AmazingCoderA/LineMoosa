/* ============================================================
   LineMoosa · карточки курса: новые темы, подтемы и мини-конспекты
   ============================================================ */
(function () {
  'use strict';

  window.CourseData = {
    topics: [
      {
        id: 'mineralogy',
        title: ['Минералогия', 'Mineralogy'],
        subtopics: [
          {
            id: 'min-props',
            title: ['Физические свойства', 'Physical properties'],
            cards: [
              {
                id: 'c-hardness',
                title: ['Твёрдость и шкала Мооса', 'Hardness and the Mohs scale'],
                summary: ['Твёрдость — сопротивление царапанию; шкала Мооса от талька (1) до алмаза (10).', 'Hardness is resistance to scratching; the Mohs scale runs from talc (1) to diamond (10).'],
                body: ['Шкала относительная: минерал с большим номером царапает меньший. Ориентиры: ноготь — 2,5, медная монета — 3,5, стекло — 5,5, стальной нож — 5,5–6, кварц — 7. Полевой шпат (6) царапает стекло, но не кварц.', 'The scale is relative: a mineral with a higher number scratches a lower one. Benchmarks: fingernail 2.5, copper coin 3.5, glass 5.5, steel knife 5.5–6, quartz 7. Feldspar (6) scratches glass but not quartz.'],
                facts: [['Тальк — 1, гипс — 2, кальцит — 3, флюорит — 4, апатит — 5.', 'Talc 1, gypsum 2, calcite 3, fluorite 4, apatite 5.'], ['Ортоклаз — 6, кварц — 7, топаз — 8, корунд — 9, алмаз — 10.', 'Orthoclase 6, quartz 7, topaz 8, corundum 9, diamond 10.']]
              },
              {
                id: 'c-cleavage',
                title: ['Спайность и излом', 'Cleavage and fracture'],
                summary: ['Спайность — раскалывание по плоскостям кристаллической решётки; излом — по случайным поверхностям.', 'Cleavage is splitting along crystal lattice planes; fracture is breaking along irregular surfaces.'],
                body: ['Спайность бывает весьма совершенной (слюда, графит), совершенной (кальцит, галит), средней (полевые шпаты), несовершенной (кварц, корунд). Излом: раковистый (кварц, стекло), неровный, занозистый, землистый.', 'Cleavage can be perfect (mica, graphite), good (calcite, halite), fair (feldspars) or poor (quartz, corundum). Fracture types: conchoidal (quartz, glass), uneven, splintery, earthy.'],
                facts: [['Кальцит раскалывается по ромбоэдру.', 'Calcite cleaves into rhombohedra.'], ['У кварца спайности нет — только раковистый излом.', 'Quartz has no cleavage — only conchoidal fracture.']]
              },
              {
                id: 'c-luster-streak',
                title: ['Блеск и черта', 'Lustre and streak'],
                summary: ['Блеск описывает отражение света, черта — цвет порошка.', 'Lustre describes light reflection; streak is the colour of the powder.'],
                body: ['Блеск: металлический (пирит, галенит), полуметаллический (гематит), стеклянный (кварц, кальцит), перламутровый (слюда), шелковистый (гипс), жирный (тальк), алмазный. Цвет черты на бисквитном фарфоре часто точнее цвета образца.', 'Lustre: metallic (pyrite, galena), submetallic (hematite), vitreous (quartz, calcite), pearly (mica), silky (gypsum), greasy (talc), adamantine. Streak on unglazed porcelain is often more reliable than specimen colour.'],
                facts: [['Гематит снаружи чёрный или красный, а черта у него вишнёво-красная.', 'Hematite may look black or red, but its streak is cherry-red.'], ['Пирит даёт зеленовато-чёрную черту.', 'Pyrite leaves a greenish-black streak.']]
              }
            ]
          },
          {
            id: 'min-classes',
            title: ['Классы минералов', 'Mineral classes'],
            cards: [
              {
                id: 'c-silicates',
                title: ['Силикаты', 'Silicates'],
                summary: ['Самый обширный класс: основа — кремнекислородные тетраэдры SiO₄.', 'The largest class: built on SiO₄ tetrahedra.'],
                body: ['Тетраэдры соединяются в островные (оливин), цепочечные (пироксены, амфиболы), слоистые (слюды, глины), каркасные (кварц, полевые шпаты) структуры. Силикаты слагают большую часть коры и мантии.', 'Tetrahedra form island (olivine), chain (pyroxenes, amphiboles), sheet (micas, clays) and framework (quartz, feldspars) structures. Silicates make up most of the crust and mantle.'],
                facts: [['Кварц — каркасный силикат, формула SiO₂.', 'Quartz is a framework silicate, SiO₂.'], ['Оливин — островной силикат магния и железа.', 'Olivine is an island silicate of magnesium and iron.']]
              },
              {
                id: 'c-sulfides-oxides',
                title: ['Сульфиды, оксиды и самородные', 'Sulfides, oxides and native elements'],
                summary: ['Сульфиды — соединения с серой, оксиды — с кислородом, самородные — простые вещества.', 'Sulfides contain sulfur, oxides oxygen, native elements occur uncombined.'],
                body: ['Сульфиды: пирит FeS₂, галенит PbS, сфалерит ZnS, халькопирит CuFeS₂. Оксиды: гематит Fe₂O₃, магнетит Fe₃O₄, корунд Al₂O₃. Самородные: золото, серебро, медь, сера, графит, алмаз.', 'Sulfides: pyrite FeS₂, galena PbS, sphalerite ZnS, chalcopyrite CuFeS₂. Oxides: hematite Fe₂O₃, magnetite Fe₃O₄, corundum Al₂O₃. Native elements: gold, silver, copper, sulfur, graphite, diamond.'],
                facts: [['Пирит называют «золотом дураков» за латунный блеск.', 'Pyrite is called “fool’s gold” for its brassy lustre.'], ['Магнетит сильно притягивается магнитом.', 'Magnetite is strongly attracted to a magnet.']]
              },
              {
                id: 'c-carbonates-sulfates',
                title: ['Карбонаты, сульфаты и галогениды', 'Carbonates, sulfates and halides'],
                summary: ['Карбонаты содержат CO₃, сульфаты — SO₄, галогениды — хлор и фтор.', 'Carbonates contain CO₃, sulfates SO₄, halides chlorine and fluorine.'],
                body: ['Кальцит CaCO₃ вскипает в кислоте, доломит CaMg(CO₃)₂ реагирует слабее. Гипс CaSO₄·2H₂O и ангидрит CaSO₄ — сульфаты. Галит NaCl и флюорит CaF₂ — галогениды.', 'Calcite CaCO₃ fizzes in acid; dolomite CaMg(CO₃)₂ reacts weakly. Gypsum CaSO₄·2H₂O and anhydrite CaSO₄ are sulfates. Halite NaCl and fluorite CaF₂ are halides.'],
                facts: [['Кальцит — главный минерал известняка и мрамора.', 'Calcite is the main mineral of limestone and marble.'], ['Флюорит светится в ультрафиолете — отсюда «флуоресценция».', 'Fluorite glows under UV — hence “fluorescence”.']]
              }
            ]
          },
          {
            id: 'min-diag',
            title: ['Диагностика минералов', 'Mineral diagnostics'],
            cards: [
              {
                id: 'c-density-magnetic',
                title: ['Плотность, магнитность и реакции', 'Density, magnetism and reactions'],
                summary: ['Плотность измеряют в г/см³; магнитность и реакция с кислотой — быстрые тесты.', 'Density is measured in g/cm³; magnetism and acid reaction are quick field tests.'],
                body: ['Кварц и полевые шпаты имеют плотность около 2,6–2,7 г/см³, галенит — около 7,5, золото — 19,3. Магнетит притягивается магнитом, кальцит вскипает в соляной кислоте, галит растворяется в воде.', 'Quartz and feldspars have density about 2.6–2.7 g/cm³, galena about 7.5, gold 19.3. Magnetite is magnetic, calcite fizzes in hydrochloric acid, halite dissolves in water.'],
                facts: [['Плотность — масса единицы объёма.', 'Density is mass per unit volume.'], ['Реакция с HCl — надёжный тест карбонатов.', 'Reaction with HCl reliably identifies carbonates.']]
              },
              {
                id: 'c-special-props',
                title: ['Особые свойства', 'Special properties'],
                summary: ['Пьезоэлектричество, двойное лучепреломление, побежалость, вкус и запах.', 'Piezoelectricity, double refraction, tarnish, taste and smell.'],
                body: ['Кварц пьезоэлектричен, исландский шпат (кальцит) даёт двойное лучепреломление, пирит и борнит имеют побежалость, галит солёный, сера пахнет при трении, тальк жирный на ощупь.', 'Quartz is piezoelectric, Iceland spar (calcite) shows double refraction, pyrite and bornite tarnish, halite tastes salty, sulfur smells when rubbed, talc feels greasy.'],
                facts: [['Двойное лучепреломление видно сквозь прозрачный кальцит.', 'Double refraction is visible through transparent calcite.'], ['Пьезоэффект кварца используют в часах.', 'Quartz piezoelectricity is used in watches.']]
              }
            ]
          },
          {
            id: 'min-forms',
            title: ['Формы кристаллов', 'Crystal forms'],
            cards: [
              {
                id: 'c-rhombohedron',
                title: ['Ромбоэдр', 'Rhombohedron'],
                summary: ['Параллелепипед из шести равных ромбов; классическая форма кальцита.', 'A parallelepiped of six equal rhombi; the classic form of calcite.'],
                body: ['Ромбоэдр — частный случай параллелепипеда: все рёбра равны, грани — ромбы, есть ось третьего порядка. Кальцит образует ромбоэдрические кристаллы и спайные выколки; ромбоэдры дают доломит и сидерит. У кварца ромбоэдрические грани слагают головку кристалла.', 'A rhombohedron is a special parallelepiped with equal edges, rhombic faces and a threefold axis. Calcite forms rhombohedral crystals and cleavage fragments; dolomite and siderite also form rhombohedra. In quartz, rhombohedral faces form the crystal termination.'],
                facts: [['Кальцит раскалывается по ромбоэдру.', 'Calcite cleaves into rhombohedra.'], ['6 граней, 8 вершин, 12 рёбер.', '6 faces, 8 vertices, 12 edges.']]
              },
              {
                id: 'c-cube-octa-tetra',
                title: ['Куб, октаэдр и тетраэдр', 'Cube, octahedron and tetrahedron'],
                summary: ['Правильные многогранники: галит и пирит — кубы, магнетит — октаэдр, тетраэдрит — тетраэдр.', 'Regular polyhedra: halite and pyrite are cubic, magnetite octahedral, tetrahedrite tetrahedral.'],
                body: ['Куб — 6 квадратов: галит, галенит, пирит, флюорит. Октаэдр — 8 треугольников: магнетит, хромит, шпинель, алмаз. Тетраэдр — 4 треугольника: тетраэдрит, сфалерит, борацит. У пирита на гранях куба видна взаимно перпендикулярная штриховка.', 'Cube — 6 squares: halite, galena, pyrite, fluorite. Octahedron — 8 triangles: magnetite, chromite, spinel, diamond. Tetrahedron — 4 triangles: tetrahedrite, sphalerite, boracite. Pyrite cubes show perpendicular striations.'],
                facts: [['Только алмаз царапает алмаз.', 'Only diamond scratches diamond.'], ['Пирит часто даёт кубы со штриховкой.', 'Pyrite often forms striated cubes.']]
              },
              {
                id: 'c-dodecahedron',
                title: ['Додекаэдр и пиритоэдр', 'Dodecahedron and pyritohedron'],
                summary: ['12 пятиугольных граней у пирита, 12 ромбов у граната.', '12 pentagons in pyrite, 12 rhombi in garnet.'],
                body: ['Пирит нередко образует пентагон-додекаэдры («пиритоэдры») с 12 пятиугольными гранями. Гранат часто встречается в форме ромбического додекаэдра из 12 ромбов. Правильный додекаэдр — одно из платоновых тел.', 'Pyrite often forms pentagonal dodecahedra (“pyritohedra”) with 12 pentagonal faces. Garnet commonly forms rhombic dodecahedra of 12 rhombi. The regular dodecahedron is a Platonic solid.'],
                facts: [['Пиритоэдр — визитная карточка пирита.', 'The pyritohedron is pyrite’s hallmark.'], ['Гранат — ромбический додекаэдр.', 'Garnet is a rhombic dodecahedron.']]
              },
              {
                id: 'c-prisms-pyramids',
                title: ['Призмы, пирамиды и скаленоэдры', 'Prisms, pyramids and scalenohedra'],
                summary: ['Кварц — шестигранная призма с головкой; «собачий клык» кальцита — скаленоэдр.', 'Quartz is a six-sided prism with a termination; calcite “dog-tooth” is a scalenohedron.'],
                body: ['Кварц образует шестигранные призмы с ромбоэдрической или пирамидальной головкой; берилл, турмалин, апатит и циркон тоже призматические. Скаленоэдр — 12 разносторонних треугольных граней; острые скаленоэдры кальцита называют «собачьим клыком».', 'Quartz forms six-sided prisms with rhombohedral or pyramidal terminations; beryl, tourmaline, apatite and zircon are also prismatic. A scalenohedron has 12 scalene triangular faces; sharp calcite scalenohedra are called “dog-tooth spar”.'],
                facts: [['Кварц: призма + ромбоэдр.', 'Quartz: prism + rhombohedron.'], ['«Собачий клык» — скаленоэдр кальцита.', '“Dog-tooth” is scalenohedral calcite.']]
              },
              {
                id: 'c-aggregates-forms',
                title: ['Друзы, дендриты, конкреции и двойники', 'Druses, dendrites, concretions and twins'],
                summary: ['Агрегаты и сростки: щётки кварца, дендриты золота, конкреции кремня, двойники гипса.', 'Aggregates and intergrowths: quartz druses, gold dendrites, chert concretions, gypsum twins.'],
                body: ['Друза — кристаллы на общей подложке (аметист, флюорит, пирит); дендриты — ветвящиеся сростки (золото, серебро, медь); конкреции — стяжения вокруг центра (кремень, пирит); оолиты — шарики менее 2 мм. Двойники — закономерные срастания: «ласточкин хвост» гипса, карлсбадские двойники полевого шпата. Псевдоморфозы сохраняют форму другого минерала.', 'A druse is crystals on a common base (amethyst, fluorite, pyrite); dendrites are branching aggregates (gold, silver, copper); concretions grow around a centre (chert, pyrite); ooids are spheres under 2 mm. Twins are regular intergrowths: gypsum swallowtails, Carlsbad feldspar twins. Pseudomorphs preserve the shape of another mineral.'],
                facts: [['Друза — щётка кристаллов на подложке.', 'A druse is a brush of crystals on a base.'], ['Псевдоморфоза лимонита по пириту сохраняет куб.', 'Limonite after pyrite keeps the cube shape.']]
              }
            ]
          }
        ]
      },
      {
        id: 'rocks',
        title: ['Горные породы', 'Rocks'],
        subtopics: [
          {
            id: 'rock-magma',
            title: ['Магматические породы', 'Igneous rocks'],
            cards: [
              {
                id: 'c-magma-types',
                title: ['Классификация магматических пород', 'Classifying igneous rocks'],
                summary: ['По содержанию SiO₂: кислые, средние, основные, ультраосновные.', 'By SiO₂ content: felsic, intermediate, mafic, ultramafic.'],
                body: ['Кислые (SiO₂ > 65%) — гранит, риолит; средние — диорит, андезит; основные (45–52%) — габбро, базальт; ультраосновные (<45%) — перидотит, дунит, пироксенит. Цвет темнеет с ростом содержания железа и магния.', 'Felsic (SiO₂ > 65%): granite, rhyolite; intermediate: diorite, andesite; mafic (45–52%): gabbro, basalt; ultramafic (<45%): peridotite, dunite, pyroxenite. Colour darkens with more iron and magnesium.'],
                facts: [['Гранит — кислая интрузивная порода.', 'Granite is a felsic intrusive rock.'], ['Перидотит — главная порода мантии.', 'Peridotite is the main mantle rock.']]
              },
              {
                id: 'c-intrusive-effusive',
                title: ['Интрузивные и эффузивные', 'Intrusive and extrusive'],
                summary: ['Глубинные породы кристаллизуются медленно и имеют крупные зёрна; излившиеся — быстро и мелкие.', 'Plutonic rocks cool slowly with coarse grains; volcanic rocks cool quickly with fine grains.'],
                body: ['Пары по составу: гранит — риолит, диорит — андезит, габбро — базальт. Стекловатые породы (обсидиан) застывают мгновенно, пористые (пемза, туф) образуются при вулканических взрывах.', 'Pairs by composition: granite–rhyolite, diorite–andesite, gabbro–basalt. Glassy rocks (obsidian) cool instantly; porous rocks (pumice, tuff) form in explosive eruptions.'],
                facts: [['Базальт слагает океаническую кору.', 'Basalt makes up oceanic crust.'], ['Обсидиан — вулканическое стекло.', 'Obsidian is volcanic glass.']]
              }
            ]
          },
          {
            id: 'rock-sed',
            title: ['Осадочные породы', 'Sedimentary rocks'],
            cards: [
              {
                id: 'c-sed-clastic',
                title: ['Обломочные породы', 'Clastic rocks'],
                summary: ['Классифицируются по размеру обломков: конгломерат, песчаник, алевролит, глина.', 'Classified by grain size: conglomerate, sandstone, siltstone, clay.'],
                body: ['Грубообломочные (псефиты) — конгломераты и брекчии; песчаные (псаммиты) — песчаники; пылеватые (алевриты) — алевролиты; глинистые (пелиты) — глины и аргиллиты. Окатанность зёрен отличает конгломерат от брекчии.', 'Coarse (psephites): conglomerates and breccias; sandy (psammites): sandstones; silty (aleurolites): siltstones; clayey (pelites): clays and mudstones. Rounded clasts distinguish conglomerate from breccia.'],
                facts: [['Конгломерат — окатанные обломки, брекчия — угловатые.', 'Conglomerate has rounded clasts; breccia has angular ones.'], ['Песчаник — сцементированный песок.', 'Sandstone is cemented sand.']]
              },
              {
                id: 'c-sed-chem-org',
                title: ['Химические и органогенные породы', 'Chemical and organic rocks'],
                summary: ['Известняк, мел, доломит, гипс, соли, уголь, нефть и горючие сланцы.', 'Limestone, chalk, dolomite, gypsum, salts, coal, oil and oil shale.'],
                body: ['Карбонатные породы образуются из остатков организмов и химического осаждения; эвапориты — при испарении воды (гипс, галит, калийные соли). Органогенные: мел, ракушечник, торф, уголь, нефть, газ.', 'Carbonates form from organisms and chemical precipitation; evaporites form by evaporation (gypsum, halite, potash salts). Organic rocks include chalk, shell limestone, peat, coal, oil and gas.'],
                facts: [['Мел — скопление микроводорослей-кокколитов.', 'Chalk is a accumulation of coccolithophores.'], ['Соли — эвапориты, остатки высохших морей.', 'Salts are evaporites left by dried seas.']]
              }
            ]
          },
          {
            id: 'rock-meta',
            title: ['Метаморфические породы', 'Metamorphic rocks'],
            cards: [
              {
                id: 'c-meta-types',
                title: ['Типы метаморфизма и породы', 'Metamorphic types and rocks'],
                summary: ['Метаморфизм меняет породу без плавления под действием давления и температуры.', 'Metamorphism alters rock without melting under pressure and temperature.'],
                body: ['Глинистые сланцы → филлиты → слюдяные сланцы → гнейсы; известняк → мрамор; песчаник → кварцит; гранит → гнейс. Контактовый метаморфизм возникает у интрузий, региональный — в складчатых поясах.', 'Clay/shale → phyllite → mica schist → gneiss; limestone → marble; sandstone → quartzite; granite → gneiss. Contact metamorphism occurs near intrusions; regional metamorphism in fold belts.'],
                facts: [['Мрамор — метаморфизованный известняк.', 'Marble is metamorphosed limestone.'], ['Кварцит — метаморфизованный песчаник.', 'Quartzite is metamorphosed sandstone.']]
              },
              {
                id: 'c-texture-structure',
                title: ['Текстура и структура пород', 'Rock texture and structure'],
                summary: ['Текстура — сложение породы, структура — строение зёрен.', 'Texture is the rock’s fabric; structure is the grain pattern.'],
                body: ['Текстуры: массивная, слоистая, сланцеватая, полосчатая, пористая, миндалекаменная. Структуры: крупнозернистая, мелкозернистая, стекловатая, порфировая, обломочная.', 'Textures: massive, layered, schistose, banded, porous, amygdaloidal. Structures: coarse-grained, fine-grained, glassy, porphyritic, clastic.'],
                facts: [['Сланцеватость характерна для метаморфических пород.', 'Schistosity is typical of metamorphic rocks.'], ['Порфировая структура — крупные вкрапленники в мелкой массе.', 'Porphyritic texture: large crystals in a fine matrix.']]
              }
            ]
          }
        ]
      },
      {
        id: 'geology',
        title: ['Геология и тектоника', 'Geology and tectonics'],
        subtopics: [
          {
            id: 'tectonics',
            title: ['Тектоника плит', 'Plate tectonics'],
            cards: [
              {
                id: 'c-plates',
                title: ['Литосферные плиты и их границы', 'Lithospheric plates and boundaries'],
                summary: ['Плиты движутся по астеносфере; границы бывают дивергентными, конвергентными и трансформными.', 'Plates move over the asthenosphere; boundaries are divergent, convergent and transform.'],
                body: ['Дивергентные — расходятся, образуя срединно-океанические хребты; конвергентные — сталкиваются, давая субдукцию, горы и вулканы; трансформные — скользят горизонтально, как Сан-Андреас. Крупнейшие плиты: Тихоокеанская, Северо-Американская, Евразийская, Африканская, Индо-Австралийская, Антарктическая, Южно-Американская.', 'Divergent boundaries spread and build mid-ocean ridges; convergent ones collide, producing subduction, mountains and volcanoes; transform ones slide horizontally, like the San Andreas Fault. Major plates: Pacific, North American, Eurasian, African, Indo-Australian, Antarctic, South American.'],
                facts: [['Срединно-океанические хребты — дивергентные границы.', 'Mid-ocean ridges are divergent boundaries.'], ['Сан-Андреас — трансформная граница.', 'The San Andreas Fault is a transform boundary.']]
              },
              {
                id: 'c-spreading-subduction',
                title: ['Спрединг и субдукция', 'Spreading and subduction'],
                summary: ['Спрединг рождает океаническую кору, субдукция её поглощает.', 'Spreading creates oceanic crust; subduction consumes it.'],
                body: ['В зонах спрединга базальтовая магма поднимается в рифтах, кора расширяется и фиксирует магнитные аномалии. В зонах субдукции тяжёлая океаническая плита уходит в мантию, возникают глубоководные желоба, вулканические дуги и землетрясения до 700 км.', 'At spreading centres basaltic magma rises in rifts, creating crust with magnetic stripes. At subduction zones dense oceanic lithosphere sinks into the mantle, forming trenches, volcanic arcs and earthquakes down to 700 km.'],
                facts: [['Субдукция — причина глубоководных желобов.', 'Subduction forms deep-sea trenches.'], ['Магнитные аномалии океанского дна подтверждают спрединг.', 'Sea-floor magnetic anomalies confirm spreading.']]
              },
              {
                id: 'c-folds-faults',
                title: ['Складки и разломы', 'Folds and faults'],
                summary: ['Складки — изгибы слоёв, разломы — разрывы со смещением.', 'Folds are bends of layers; faults are fractures with displacement.'],
                body: ['Антиклиналь выпукла вверх, синклиналь — вниз. Сброс — висячее крыло опущено, взброс — поднято, надвиг — пологий взброс, сдвиг — горизонтальное смещение. Горст поднят между сбросами, грабен опущен.', 'An anticline arches upward, a syncline downward. In a normal fault the hanging wall drops; in a reverse fault it rises; a thrust is a low-angle reverse fault; a strike-slip fault moves horizontally. A horst is uplifted between faults, a graben down-dropped.'],
                facts: [['Антиклиналь — замок вверх.', 'An anticline arches upward.'], ['Грабен — опущенный блок, рифт.', 'A graben is a down-dropped block, a rift.']]
              }
            ]
          },
          {
            id: 'processes',
            title: ['Геологические процессы', 'Geological processes'],
            cards: [
              {
                id: 'c-weathering-erosion',
                title: ['Выветривание и эрозия', 'Weathering and erosion'],
                summary: ['Выветривание разрушает на месте, эрозия смывает и переносит.', 'Weathering breaks rock in place; erosion removes and transports it.'],
                body: ['Физическое выветривание — морозное растрескивание, десквамация; химическое — растворение, окисление, гидролиз; биологическое — корни и лишайники. Эрозия бывает водной, ветровой, ледниковой, морской; перенос завершается аккумуляцией.', 'Physical weathering includes frost wedging and exfoliation; chemical weathering includes dissolution, oxidation and hydrolysis; biological weathering involves roots and lichens. Erosion may be fluvial, aeolian, glacial or marine; transport ends in deposition.'],
                facts: [['Элювий остаётся на месте, аллювий переносится рекой.', 'Eluvium stays in place; alluvium is transported by rivers.'], ['Лёсс — ветровая аккумуляция.', 'Loess is wind-blown accumulation.']]
              },
              {
                id: 'c-karst-groundwater',
                title: ['Карст и подземные воды', 'Karst and groundwater'],
                summary: ['Карст — растворение известняков и гипсов водой; пещеры, воронки, сталактиты.', 'Karst is dissolution of limestone and gypsum by water; caves, sinkholes, stalactites.'],
                body: ['Водоносный горизонт — проницаемый слой, водоупор — слабопроницаемый. Грунтовые воды залегают на первом водоупоре, артезианские — под напором. Карстовые формы: кары, воронки, полья, пещеры, сталактиты и сталагмиты.', 'An aquifer is a permeable layer; an aquiclude is poorly permeable. Groundwater sits above the first aquiclude; artesian water is under pressure. Karst forms include karren, sinkholes, poljes, caves, stalactites and stalagmites.'],
                facts: [['Сталактит растёт сверху, сталагмит — снизу.', 'Stalactites grow from the ceiling, stalagmites from the floor.'], ['Известняк растворяется водой с CO₂.', 'Limestone dissolves in water containing CO₂.']]
              },
              {
                id: 'c-quakes-waves',
                title: ['Землетрясения и сейсмические волны', 'Earthquakes and seismic waves'],
                summary: ['Очаг — место разрыва, эпицентр — проекция на поверхность; P- и S-волны.', 'The focus is the rupture point; the epicentre is its surface projection; P- and S-waves.'],
                body: ['P-волны продольные, быстрейшие, проходят через твёрдые и жидкие среды; S-волны поперечные, медленнее, не проходят через жидкость. Магнитуда — энергия очага, интенсивность — сила сотрясения в баллах. Сейсмограф записывает колебания.', 'P-waves are compressional and fastest, travelling through solids and liquids; S-waves are shear, slower and blocked by liquids. Magnitude measures source energy; intensity measures shaking at a place. Seismographs record vibrations.'],
                facts: [['S-волны не проходят через внешнее ядро — оно жидкое.', 'S-waves cannot cross the outer core, so it is liquid.'], ['Большинство землетрясений — на границах плит.', 'Most earthquakes occur at plate boundaries.']]
              }
            ]
          }
        ]
      },
      {
        id: 'earth',
        title: ['Строение Земли и геодезия', 'Earth structure and geodesy'],
        subtopics: [
          {
            id: 'earth-layers',
            title: ['Оболочки и границы', 'Layers and boundaries'],
            cards: [
              {
                id: 'c-crust-moho',
                title: ['Земная кора и граница Мохоровичича', 'Crust and the Mohorovičić discontinuity'],
                summary: ['Кора — 5–10 км под океанами и 30–70 км под континентами; Мохо — её нижняя граница.', 'Crust is 5–10 km under oceans and 30–70 km under continents; the Moho is its base.'],
                body: ['Мохоровичич открыл границу в 1909 году по землетрясению в долине Купы. P-волны ускоряются с ~6–7 до ~8 км/с; под горами Мохо глубже, под океаном мельче.', 'Mohorovičić discovered the boundary in 1909 from the Kupa valley earthquake. P-wave velocity jumps from ~6–7 to ~8 km/s; the Moho is deeper under mountains and shallower beneath oceans.'],
                facts: [['Средняя глубина Мохо около 35 км.', 'Average Moho depth is about 35 km.'], ['Мохо разделяет кору и мантию.', 'The Moho separates crust and mantle.']]
              },
              {
                id: 'c-mantle-core',
                title: ['Мантия, ядро и границы Гутенберга и Леманн', 'Mantle, core, Gutenberg and Lehmann boundaries'],
                summary: ['Мантия до 2900 км, внешнее ядро до 5150 км, внутреннее — до центра 6371 км.', 'Mantle to 2900 km, outer core to 5150 km, inner core to the centre at 6371 km.'],
                body: ['Граница Гутенберга (~2900 км) — мантия/жидкое внешнее ядро, S-волны исчезают. Граница Леманн (~5150 км) — внешнее/твёрдое внутреннее ядро, открыта в 1936 году. Верхняя мантия включает астеносферу и переходную зону 410–660 км.', 'The Gutenberg discontinuity (~2900 km) separates mantle and liquid outer core; S-waves vanish. The Lehmann discontinuity (~5150 km) separates outer and solid inner core, discovered in 1936. The upper mantle includes the asthenosphere and 410–660 km transition zone.'],
                facts: [['Внешнее ядро жидкое, внутреннее твёрдое.', 'The outer core is liquid; the inner core is solid.'], ['Радиус внутреннего ядра около 1220 км.', 'The inner core radius is about 1220 km.']]
              }
            ]
          },
          {
            id: 'earth-geoid',
            title: ['Геоид и форма Земли', 'Geoid and Earth’s shape'],
            cards: [
              {
                id: 'c-geoid',
                title: ['Геоид: почему Земля не шар', 'Geoid: why Earth is not a sphere'],
                summary: ['Геоид — поверхность равного гравитационного потенциала, близкая к уровню океана.', 'The geoid is an equipotential surface of gravity close to sea level.'],
                body: ['Из-за вращения возникает центробежная сила: экватор вздувается, полюса сплющиваются. Экваториальный радиус 6378,1 км, полярный 6356,8 км, разница ≈21,4 км, сжатие ≈1/298,257. Неоднородности масс дают отклонения геоида от эллипсоида до ±100 м.', 'Rotation creates centrifugal force: the equator bulges, poles flatten. Equatorial radius is 6378.1 km, polar 6356.8 km, difference ≈21.4 km, flattening ≈1/298.257. Uneven mass causes geoid deviations from the ellipsoid up to ±100 m.'],
                facts: [['Термин «геоид» ввёл Листинг в 1873 году.', 'The term “geoid” was introduced by Listing in 1873.'], ['Геоид — не физическая поверхность суши.', 'The geoid is not the physical land surface.']]
              },
              {
                id: 'c-ellipsoid-wgs',
                title: ['Эллипсоид WGS 84 и квазигеоид', 'WGS 84 ellipsoid and quasigeoid'],
                summary: ['Для карт и GPS используют эллипсоид, для высот — геоид или квазигеоид.', 'Maps and GPS use an ellipsoid; heights use the geoid or quasigeoid.'],
                body: ['WGS 84 — референц-эллипсоид спутниковой навигации. Ортометрические высоты отсчитывают от геоида, геодезические — от эллипсоида. Над сушей вместо геоида часто используют квазигеоид; модели геоида — EGM2008 и EGM2020.', 'WGS 84 is the reference ellipsoid of satellite navigation. Orthometric heights are measured from the geoid, ellipsoidal heights from the ellipsoid. Over land the quasigeoid often replaces the geoid; geoid models include EGM2008 and EGM2020.'],
                facts: [['UTC и GPS связаны с Гринвичем и WGS 84.', 'UTC and GPS are tied to Greenwich and WGS 84.'], ['EGM2020 — современная модель геоида.', 'EGM2020 is a modern geoid model.']]
              }
            ]
          },
          {
            id: 'earth-grid',
            title: ['Сетка, Гринвич и время', 'Grid, Greenwich and time'],
            cards: [
              {
                id: 'c-meridians-parallels',
                title: ['Меридианы и параллели', 'Meridians and parallels'],
                summary: ['Меридианы сходятся в полюсах, параллели идут вокруг Земли; экватор — 0° широты.', 'Meridians converge at the poles, parallels circle Earth; the equator is 0° latitude.'],
                body: ['Долгота от 0° до 180° в.д. и з.д., широта от 0° до 90° с.ш. и ю.ш. Экватор около 40 075 км, тропики — 23,5°, полярные круги — 66,5°. Градус широты ≈111 км, градус долготы уменьшается к полюсам.', 'Longitude runs 0–180° E/W, latitude 0–90° N/S. The equator is about 40,075 km; tropics are 23.5°, polar circles 66.5°. A degree of latitude is ≈111 km; a degree of longitude shrinks toward the poles.'],
                facts: [['Все меридианы сходятся в полюсах.', 'All meridians converge at the poles.'], ['Экватор — самая длинная параллель.', 'The equator is the longest parallel.']]
              },
              {
                id: 'c-greenwich',
                title: ['Гринвичский меридиан и UTC', 'Greenwich meridian and UTC'],
                summary: ['Нулевой меридиан 0° проходит через Гринвич; от него считают долготу и UTC.', 'The prime meridian 0° passes through Greenwich; longitude and UTC are measured from it.'],
                body: ['Положение меридиана утвердили в 1884 году в Вашингтоне. К востоку долгота и время обычно растут, к западу — уменьшаются. GMT — среднее солнечное время Гринвича, UTC — эталон атомных часов.', 'Its position was adopted in Washington in 1884. Longitude and time generally increase east and decrease west. GMT is Greenwich mean solar time; UTC is the atomic-clock standard.'],
                facts: [['Долгота Гринвича — 0°.', 'Greenwich longitude is 0°.'], ['UTC+3 — московское время зимой.', 'UTC+3 is Moscow winter time.']]
              },
              {
                id: 'c-dateline',
                title: ['Линия перемены дат', 'International Date Line'],
                summary: ['Граница дат около 180-го меридиана в Тихом океане.', 'The date boundary near the 180th meridian in the Pacific.'],
                body: ['С запада на восток (из Азии в Америку) дата уменьшается на сутки, с востока на запад — увеличивается. Линия отклоняется вокруг Чукотки, Аляски, Кирибати и Самоа, чтобы не разделять страны и острова.', 'West to east (Asia to America) subtracts one day; east to west adds one day. The line bends around Chukotka, Alaska, Kiribati and Samoa to avoid splitting countries and islands.'],
                facts: [['Запад → восток: минус день.', 'West → east: minus one day.'], ['Восток → запад: плюс день.', 'East → west: plus one day.']]
              },
              {
                id: 'c-timezones',
                title: ['Часовые пояса: 15° = 1 час', 'Time zones: 15° = 1 hour'],
                summary: ['Земля вращается на 360° за 24 часа, то есть на 15° в час; выделяют 24 пояса.', 'Earth rotates 360° in 24 hours, or 15° per hour; there are 24 zones.'],
                body: ['Нулевой пояс связан с Гринвичем и UTC. На практике границы поясов идут по странам: в России 11 поясов, в Китае официально один. Летнее время и политические решения могут сдвигать местные часы.', 'The zero zone is tied to Greenwich and UTC. Real borders follow countries: Russia has 11 zones, China officially one. Daylight saving and politics can shift local clocks.'],
                facts: [['15° долготы = 1 час.', '15° longitude = 1 hour.'], ['UTC — всемирное координированное время.', 'UTC is Coordinated Universal Time.']]
              }
            ]
          }
        ]
      },
      {
        id: 'deposits',
        title: ['Месторождения', 'Mineral deposits'],
        subtopics: [
          {
            id: 'dep-magma',
            title: ['Магматические и гидротермальные', 'Magmatic and hydrothermal'],
            cards: [
              {
                id: 'c-magmatic-pegmatite',
                title: ['Магматические и пегматитовые месторождения', 'Magmatic and pegmatitic deposits'],
                summary: ['Кристаллизация магмы и остаточных расплавов: алмазы, хромиты, Cu–Ni, пегматиты.', 'Magma and residual melt crystallisation: diamonds, chromite, Cu–Ni, pegmatites.'],
                body: ['Магматические: алмазы кимберлитов Якутии и Африки, хромиты, титаномагнетиты, медно-никелевые руды Норильска, апатит Хибин. Пегматиты: полевой шпат, кварц, слюда, турмалин, берилл, топаз, сподумен, тантал и ниобий.', 'Magmatic: Yakutian and African kimberlite diamonds, chromite, titanomagnetite, Norilsk Cu–Ni ores, Khibiny apatite. Pegmatites: feldspar, quartz, mica, tourmaline, beryl, topaz, spodumene, tantalum and niobium.'],
                facts: [['Алмазы связаны с кимберлитами и лампроитами.', 'Diamonds are linked to kimberlites and lamproites.'], ['Пегматиты — источник редких металлов и самоцветов.', 'Pegmatites supply rare metals and gemstones.']]
              },
              {
                id: 'c-skarn-hydrothermal',
                title: ['Скарновые и гидротермальные месторождения', 'Skarn and hydrothermal deposits'],
                summary: ['Контактовые скарны и отложения горячих растворов: золото, медь, вольфрам, полиметаллы.', 'Contact skarns and hot-fluid deposits: gold, copper, tungsten, polymetals.'],
                body: ['Скарны возникают на контакте интрузий с известняками: магнетит, вольфрам, медь. Гидротермальные жилы и штокверки дают золото (Колыма, Урал, Витватерсранд), медно-порфировые руды Чили, олово, вольфрам, свинец, цинк, ртуть, сурьму, уран.', 'Skarns form where intrusions meet limestone: magnetite, tungsten, copper. Hydrothermal veins and stockworks yield gold (Kolyma, Urals, Witwatersrand), Chilean porphyry copper, tin, tungsten, lead, zinc, mercury, antimony and uranium.'],
                facts: [['Порфировые руды дают основную часть меди.', 'Porphyry ores supply most copper.'], ['Золото часто связано с кварцевыми жилами.', 'Gold is often hosted in quartz veins.']]
              }
            ]
          },
          {
            id: 'dep-sed',
            title: ['Осадочные, россыпи и выветривание', 'Sedimentary, placers and weathering'],
            cards: [
              {
                id: 'c-sedimentary-deposits',
                title: ['Осадочные и стратиформные месторождения', 'Sedimentary and stratiform deposits'],
                summary: ['Нефть, газ, уголь, железо, соли и фосфориты в осадочных бассейнах.', 'Oil, gas, coal, iron, salts and phosphorites in sedimentary basins.'],
                body: ['Нефть и газ Западной Сибири и Персидского залива, уголь Кузбасса и Донбасса, железистые кварциты КМА, марганец, бокситы, фосфориты, соли Соликамска и Прикаспия. Пласты выдержаны по площади.', 'Oil and gas of West Siberia and the Persian Gulf, coal of Kuzbass and Donbas, KMA iron formations, manganese, bauxite, phosphorites, salts of Solikamsk and the Caspian. Layers are laterally extensive.'],
                facts: [['Нефть и газ залегают в ловушках-антиклиналях и рифах.', 'Oil and gas occur in anticlinal and reef traps.'], ['Соли — эвапориты древних морей.', 'Salts are evaporites of ancient seas.']]
              },
              {
                id: 'c-placer-weathering',
                title: ['Россыпи и коры выветривания', 'Placers and weathering deposits'],
                summary: ['Россыпи — тяжёлые устойчивые минералы в рыхлых отложениях; коры — остаточные скопления.', 'Placers are heavy durable minerals in loose sediments; weathering crusts are residual concentrations.'],
                body: ['Россыпи дают золото, платину, алмазы, ильменит, рутил, циркон, касситерит. Коры выветривания — латеритные бокситы, железные и никелевые силикатные руды, каолин, урановые и медные инфильтрационные руды; метаморфогенные — железистые кварциты, графит, слюда, гранат.', 'Placers yield gold, platinum, diamonds, ilmenite, rutile, zircon, cassiterite. Weathering crusts host lateritic bauxite, iron and nickel silicate ores, kaolin, uranium and copper infiltration ores; metamorphic deposits include banded iron formations, graphite, mica and garnet.'],
                facts: [['Бокситы часто латеритные.', 'Bauxite is often lateritic.'], ['Россыпное золото накапливается в речных отложениях.', 'Placer gold accumulates in river sediments.']]
              }
            ]
          }
        ]
      },
      {
        id: 'time',
        title: ['Геохронология', 'Geochronology'],
        subtopics: [
          {
            id: 'time-eras',
            title: ['Эры и периоды', 'Eras and periods'],
            cards: [
              {
                id: 'c-eras',
                title: ['Эры и периоды геологической истории', 'Eras and periods of geological history'],
                summary: ['Архей → протерозой → палеозой → мезозой → кайнозой.', 'Archaean → Proterozoic → Palaeozoic → Mesozoic → Cenozoic.'],
                body: ['Палеозой: кембрий, ордовик, силур, девон, карбон, пермь (541–252 млн лет). Мезозой: триас, юра, мел (252–66 млн лет). Кайнозой: палеоген, неоген, четвертичный (66 млн лет — наши дни).', 'Palaeozoic: Cambrian, Ordovician, Silurian, Devonian, Carboniferous, Permian (541–252 Ma). Mesozoic: Triassic, Jurassic, Cretaceous (252–66 Ma). Cenozoic: Palaeogene, Neogene, Quaternary (66 Ma–present).'],
                facts: [['Кембрийский взрыв — 541 млн лет назад.', 'Cambrian explosion — 541 Ma.'], ['Вымирание динозавров — около 66 млн лет назад.', 'Dinosaur extinction — about 66 Ma.']]
              },
              {
                id: 'c-extinctions',
                title: ['Массовые вымирания и границы', 'Mass extinctions and boundaries'],
                summary: ['Крупнейшие вымирания: конец ордовика, перми, триаса и мела.', 'Major extinctions: end-Ordovician, end-Permian, end-Triassic and end-Cretaceous.'],
                body: ['Пермское вымирание (~252 млн лет) уничтожило большинство морских видов и завершило палеозой. На границе мела и палеогена (~66 млн лет) исчезли нептичьи динозавры; связывают с падением астероида и вулканизмом.', 'The end-Permian extinction (~252 Ma) wiped out most marine species and ended the Palaeozoic. At the Cretaceous–Palaeogene boundary (~66 Ma) non-avian dinosaurs vanished, linked to an asteroid impact and volcanism.'],
                facts: [['Пермское вымирание — крупнейшее в истории.', 'The end-Permian extinction was the largest in history.'], ['Граница мел–палеоген — 66 млн лет.', 'The K–Pg boundary is 66 Ma.']]
              }
            ]
          },
          {
            id: 'time-mnemo',
            title: ['Запоминалки', 'Memory aids'],
            cards: [
              {
                id: 'c-mnemonics-mohs',
                title: ['Скороговорки и порядок периодов', 'Mnemonics and period order'],
                summary: ['Пять скороговорок помогают запомнить эры, периоды и шкалу Мооса.', 'Five memory aids help recall eras, periods and the Mohs scale.'],
                body: ['Палеозой: «Каждый отличный студент должен курить папиросы». Мезозой: «Три Юрких Меловых друга». Эры: «Архип Протерозой Палеозой Мезозой Кайнозой». Моос: «Тальк-гипс-кальцит, флюорит-апатит, ортоклаз-кварц, топаз-корунд-алмаз».', 'Palaeozoic: “King Philip Came Over For Good Soup”. Mesozoic: “Three Jurassic Cretaceous friends”. Eras: “Arch Proter Palaeo Meso Ceno”. Mohs: “Talc-gypsum-calcite, fluorite-apatite, orthoclase-quartz, topaz-corundum-diamond”.'],
                facts: [['Повторяй вслух по 3 раза.', 'Repeat aloud three times.'], ['Группируй периоды по эрам.', 'Group periods by era.']]
              }
            ]
          }
        ]
      },
      {
        id: 'facts',
        title: ['Рекорды и факты', 'Records and facts'],
        subtopics: [
          {
            id: 'facts-metals',
            title: ['Металлы и рудники', 'Metals and mines'],
            cards: [
              {
                id: 'c-copper-chile',
                title: ['Медь и Чили', 'Copper and Chile'],
                summary: ['Чили — мировой лидер по меди; Эскондида — крупнейший медный рудник.', 'Chile leads in copper; Escondida is the largest copper mine.'],
                body: ['На Чили приходится около четверти мировой добычи меди; в пустыне Атакама находятся Эскондида, Чукикамата и Кольяуаси. Главные минералы — халькопирит CuFeS₂, борнит, халькозин; медь встречается и самородной. Медь — один из лучших проводников электричества.', 'Chile produces about a quarter of the world’s copper; Escondida, Chuquicamata and Collahuasi lie in the Atacama Desert. Main minerals are chalcopyrite CuFeS₂, bornite and chalcocite; copper also occurs native. Copper is an excellent electrical conductor.'],
                facts: [['Эскондида — крупнейший медный рудник.', 'Escondida is the largest copper mine.'], ['Халькопирит — главный медный минерал.', 'Chalcopyrite is the main copper mineral.']]
              },
              {
                id: 'c-gold-record',
                title: ['Золото: Витватерсранд и Мурунтау', 'Gold: Witwatersrand and Muruntau'],
                summary: ['Витватерсранд дал около 40% всего золота; 1 г золота — около 3 км проволоки.', 'Witwatersrand yielded about 40% of all gold; 1 g makes about 3 km of wire.'],
                body: ['Витватерсранд в ЮАР — древний конгломератовый бассейн, исторически давший около 40% добытого человечеством золота. Мурунтау в Узбекистане — один из крупнейших карьеров мира. Золото очень ковко: 1 г можно вытянуть в ~3 км тончайшей проволоки.', 'Witwatersrand in South Africa is an ancient conglomerate basin that historically yielded about 40% of all gold ever mined. Muruntau in Uzbekistan is one of the world’s largest open pits. Gold is very malleable: 1 g can be drawn into ~3 km of fine wire.'],
                facts: [['Витватерсранд — около 40% исторической добычи.', 'Witwatersrand — about 40% of historical output.'], ['Золото не окисляется на воздухе.', 'Gold does not oxidise in air.']]
              },
              {
                id: 'c-iron-kma',
                title: ['Железо: КМА и железистые кварциты', 'Iron: KMA and banded iron formations'],
                summary: ['КМА — крупнейший железорудный бассейн; руды — древние железистые кварциты.', 'The KMA is a giant iron basin; ores are ancient banded iron formations.'],
                body: ['Курская магнитная аномалия — крупнейший железорудный бассейн мира. Железистые кварциты образовались 2,5–1,8 млрд лет назад, когда кислород океана связывал растворённое железо. Магнетит Fe₃O₄ магнитный, гематит Fe₂O₃ даёт вишнёво-красную черту.', 'The Kursk Magnetic Anomaly is the world’s largest iron-ore basin. Banded iron formations formed 2.5–1.8 billion years ago as oceanic oxygen precipitated dissolved iron. Magnetite Fe₃O₄ is magnetic; hematite Fe₂O₃ gives a cherry-red streak.'],
                facts: [['КМА — крупнейший железорудный бассейн.', 'The KMA is the largest iron-ore basin.'], ['Магнетит сильно магнитен.', 'Magnetite is strongly magnetic.']]
              },
              {
                id: 'c-norilsk-palladium',
                title: ['Норильск и палладий', 'Norilsk and palladium'],
                summary: ['Норильские Cu–Ni руды — крупный источник палладия и платины.', 'Norilsk Cu–Ni ores are a major source of palladium and platinum.'],
                body: ['Норильские месторождения связаны с сибирскими траппами и интрузиями габбро-долеритов. Рудные минералы — халькопирит, пентландит, пирротин; спутники — палладий, платина, родий, золото, кобальт. Россия — мировой лидер по палладию.', 'Norilsk deposits are linked to the Siberian Traps and gabbro-dolerite intrusions. Ore minerals include chalcopyrite, pentlandite and pyrrhotite; by-products include palladium, platinum, rhodium, gold and cobalt. Russia leads world palladium output.'],
                facts: [['Палладий — металл платиновой группы.', 'Palladium is a platinum-group metal.'], ['Пентландит — важный никелевый минерал.', 'Pentlandite is a key nickel mineral.']]
              },
              {
                id: 'c-malachite-urals',
                title: ['Малахит Урала', 'Ural malachite'],
                summary: ['Зелёный карбонат меди; уральский малахит украшает Эрмитаж.', 'Green copper carbonate; Ural malachite decorates the Hermitage.'],
                body: ['Малахит Cu₂(CO₃)(OH)₂ образуется в зоне окисления медных руд, часто имеет почковидную или волокнистую форму и зелёные концентрические полосы. На Урале добывали огромные глыбы поделочного малахита для колонн и ваз Эрмитажа.', 'Malachite Cu₂(CO₃)(OH)₂ forms in the oxidation zone of copper ores, often botryoidal or fibrous with concentric green bands. Huge ornamental blocks from the Urals were used for Hermitage columns and vases.'],
                facts: [['Малахит — зелёный карбонат меди.', 'Malachite is a green copper carbonate.'], ['Малахит — поисковый признак медных руд.', 'Malachite is an exploration indicator for copper.']]
              }
            ]
          },
          {
            id: 'facts-nonmetal',
            title: ['Алмазы, соли и минералы', 'Diamonds, salts and minerals'],
            cards: [
              {
                id: 'c-diamonds-mirny',
                title: ['Алмазы: Мирный и кимберлиты', 'Diamonds: Mirny and kimberlites'],
                summary: ['Алмазы поднимаются из мантии в кимберлитовых трубках; трубка «Мир» — 1955 год.', 'Diamonds rise in kimberlite pipes; the Mir pipe was found in 1955.'],
                body: ['Алмазы образуются глубже 150 км и выносятся магмой кимберлитовых и лампроитовых трубок. Трубка «Мир» в Якутии открыта в 1955 году; карьер глубиной более 500 м. Алмаз — самый твёрдый природный минерал (10 по Моосу), графит — его аллотроп.', 'Diamonds form below 150 km and are carried up by kimberlite and lamproite magmas. The Mir pipe in Yakutia was discovered in 1955; its pit is over 500 m deep. Diamond is the hardest natural mineral (Mohs 10); graphite is its allotrope.'],
                facts: [['Только алмаз царапает алмаз.', 'Only diamond scratches diamond.'], ['Графит и алмаз — аллотропы углерода.', 'Graphite and diamond are carbon allotropes.']]
              },
              {
                id: 'c-khibiny-apatite',
                title: ['Хибины и апатит', 'Khibiny and apatite'],
                summary: ['Хибины — гигантские апатит-нефелиновые руды; апатит — эталон твёрдости 5.', 'Khibiny hosts giant apatite–nepheline ores; apatite is Mohs 5.'],
                body: ['Апатит Ca₅(PO₄)₃(F,Cl,OH) — главный минерал фосфорных руд и сырьё для удобрений. Твёрдость апатита 5 — эталонная ступень шкалы Мооса. В Хибинах на Кольском полуострове сосредоточены крупные запасы апатита и нефелина.', 'Apatite Ca₅(PO₄)₃(F,Cl,OH) is the main phosphate ore mineral and fertiliser raw material. Apatite hardness 5 is the Mohs reference. The Khibiny massif on the Kola Peninsula holds large apatite and nepheline reserves.'],
                facts: [['Апатит — эталон твёрдости 5.', 'Apatite is the hardness 5 reference.'], ['Апатит — сырьё для удобрений.', 'Apatite is a fertiliser raw material.']]
              },
              {
                id: 'c-salts-evaporites',
                title: ['Соли и эвапориты', 'Salts and evaporites'],
                summary: ['При испарении морей образуются гипс, галит и калийные соли.', 'Evaporating seas deposit gypsum, halite and potash salts.'],
                body: ['Соли Соликамска и Верхнекамья — древние пермские эвапориты: галит NaCl, сильвин KCl, карналлит. При испарении воды сначала осаждаются карбонаты, затем гипс, галит и калийные соли. Галит — кубический и солёный, гипс — эталон твёрдости 2.', 'Salts of Solikamsk and Verkhnekamye are Permian evaporites: halite NaCl, sylvite KCl, carnallite. Evaporation deposits carbonates first, then gypsum, halite and potash salts. Halite is cubic and salty; gypsum is Mohs 2.'],
                facts: [['Галит — кубический NaCl.', 'Halite is cubic NaCl.'], ['Калийные соли — сырьё для удобрений.', 'Potash salts are fertiliser raw materials.']]
              },
              {
                id: 'c-talc-graphite',
                title: ['Тальк и графит: самые мягкие', 'Talc and graphite: the softest'],
                summary: ['Тальк — эталон твёрдости 1; графит пишет по бумаге.', 'Talc is Mohs 1; graphite writes on paper.'],
                body: ['Тальк — самый мягкий минерал шкалы Мооса (1), используется в пудре, бумаге и керамике. Графит — слоистый углерод, оставляет серо-чёрную черту, идёт на карандаши и электроды. Графит и алмаз — аллотропы углерода.', 'Talc is the softest mineral on the Mohs scale (1), used in powder, paper and ceramics. Graphite is layered carbon that leaves a grey-black streak and is used in pencils and electrodes. Graphite and diamond are allotropes of carbon.'],
                facts: [['Тальк — эталон твёрдости 1.', 'Talc is the hardness 1 reference.'], ['Графит и алмаз — углерод.', 'Graphite and diamond are carbon.']]
              },
              {
                id: 'c-quartz-power',
                title: ['Кварц: пьезоэффект и время', 'Quartz: piezoelectricity and time'],
                summary: ['Кварц SiO₂ — пьезоэлектрик, основа кварцевых часов; аметист — его разновидность.', 'Quartz SiO₂ is piezoelectric and powers quartz clocks; amethyst is a variety.'],
                body: ['Кварц имеет твёрдость 7, стеклянный блеск и раковистый излом. Пьезоэффект кварца держит точную частоту в часах и электронике. Аметист, цитрин, агат и яшма — разновидности кварца; кварц слагает песок и песчаники.', 'Quartz has hardness 7, vitreous lustre and conchoidal fracture. Its piezoelectric effect keeps precise frequency in watches and electronics. Amethyst, citrine, agate and jasper are quartz varieties; quartz makes up sand and sandstone.'],
                facts: [['Кварц — эталон твёрдости 7.', 'Quartz is the hardness 7 reference.'], ['Аметист — фиолетовый кварц.', 'Amethyst is purple quartz.']]
              }
            ]
          },
          {
            id: 'facts-energy',
            title: ['Нефть, газ и литий', 'Oil, gas and lithium'],
            cards: [
              {
                id: 'c-oil-gas-basins',
                title: ['Нефть и газ: Западная Сибирь и Персидский залив', 'Oil and gas: West Siberia and the Persian Gulf'],
                summary: ['Гигантские осадочные бассейны; «нефтяное окно» — около 60–120 °C.', 'Giant sedimentary basins; the “oil window” is about 60–120 °C.'],
                body: ['Нефть и газ образуются из органики в осадочных бассейнах при температурах «нефтяного окна» (примерно 60–120 °C на глубинах 2–4 км). Западная Сибирь — главная нефтегазовая провинция России, Персидский залив — крупнейший нефтяной регион мира (Гавар в Саудовской Аравии).', 'Oil and gas form from organic matter in sedimentary basins within the oil window (about 60–120 °C at 2–4 km depth). West Siberia is Russia’s main oil and gas province; the Persian Gulf is the world’s biggest oil region (Ghawar in Saudi Arabia).'],
                facts: [['«Нефтяное окно» — 60–120 °C.', 'The “oil window” is 60–120 °C.'], ['Гавар — супергигантское месторождение.', 'Ghawar is a supergiant oil field.']]
              },
              {
                id: 'c-lithium-triangle',
                title: ['Литий: треугольник Чили–Аргентина–Боливия', 'Lithium: the Chile–Argentina–Bolivia triangle'],
                summary: ['Рассолы Атакамы, Олароса и Уюни — крупные запасы лития для батарей.', 'Brines of Atacama, Olaroz and Uyuni hold major lithium for batteries.'],
                body: ['«Литиевый треугольник» — солончаки Атакама (Чили), Уюни (Боливия) и Оларос (Аргентина). Литий извлекают из рассолов испарительными бассейнами и из сподумена в пегматитах (крупный производитель — Австралия). Литий — самый лёгкий металл и основа литий-ионных батарей.', 'The “lithium triangle” includes Salar de Atacama (Chile), Salar de Uyuni (Bolivia) and Salar de Olaroz (Argentina). Lithium comes from brines by evaporation and from spodumene in pegmatites (Australia is a major producer). Lithium is the lightest metal and underpins lithium-ion batteries.'],
                facts: [['Литий — самый лёгкий металл.', 'Lithium is the lightest metal.'], ['Уюни — крупнейший солончак мира.', 'Uyuni is the world’s largest salt flat.']]
              }
            ]
          },
          {
            id: 'facts-planet',
            title: ['Рекорды планеты', 'Planet records'],
            cards: [
              {
                id: 'c-baikal-record',
                title: ['Байкал — самое глубокое озеро', 'Lake Baikal: the deepest lake'],
                summary: ['Глубина 1642 м; около 20% мировых запасов незамёрзшей пресной воды.', '1,642 m deep; about 20% of unfrozen fresh surface water.'],
                body: ['Байкал — самое глубокое озеро Земли (1642 м) и одно из древнейших (25–30 млн лет). Оно лежит в континентальной рифтовой впадине, содержит около 20% мировых запасов незамёрзшей поверхностной пресной воды; здесь живёт байкальская нерпа.', 'Lake Baikal is Earth’s deepest lake (1,642 m) and one of the oldest (25–30 million years). It lies in a continental rift basin, holds about 20% of the world’s unfrozen surface fresh water and hosts the Baikal seal.'],
                facts: [['Глубина Байкала — 1642 м.', 'Baikal depth is 1,642 m.'], ['Байкал — рифтовое озеро.', 'Baikal is a rift lake.']]
              },
              {
                id: 'c-mariana-trench',
                title: ['Марианская впадина', 'Mariana Trench'],
                summary: ['Самая глубокая точка океана — около 10 994 м.', 'The deepest ocean point — about 10,994 m.'],
                body: ['Марианская впадина к востоку от Марианских островов образована субдукцией Тихоокеанской плиты. Глубина «Бездны Челленджера» — около 10 994 м. В 1960 году батискаф «Триест» достиг дна; несмотря на давление, там обитают микроорганизмы и рыбы.', 'The Mariana Trench east of the Mariana Islands formed by Pacific Plate subduction. Challenger Deep reaches about 10,994 m. The bathyscaphe Trieste reached the bottom in 1960; microorganisms and fish live there despite the pressure.'],
                facts: [['Глубина — около 10 994 м.', 'Depth — about 10,994 m.'], ['Желоб связан с субдукцией.', 'The trench is linked to subduction.']]
              },
              {
                id: 'c-everest-record',
                title: ['Эверест (Джомолунгма)', 'Mount Everest'],
                summary: ['Высочайшая вершина — 8848,86 м; на вершине есть морские известняки.', 'Highest peak — 8,848.86 m; marine limestones occur on top.'],
                body: ['Эверест в Гималаях поднят столкновением Индо-Австралийской и Евразийской плит. На вершине встречаются морские известняки с окаменелостями — породы образовались на дне древнего океана Тетис. Гора продолжает расти на несколько миллиметров в год.', 'Everest in the Himalayas was uplifted by the collision of the Indo-Australian and Eurasian plates. Marine limestones with fossils occur near the summit — rocks formed on the floor of the ancient Tethys Ocean. The mountain still rises a few millimetres per year.'],
                facts: [['Высота — 8848,86 м.', 'Height — 8,848.86 m.'], ['На Эвересте есть морские известняки.', 'Marine limestones occur on Everest.']]
              },
              {
                id: 'c-antarctica-record',
                title: ['Антарктида — рекорды льда', 'Antarctica: ice records'],
                summary: ['Самый холодный материк: −89,2 °C; около 70% пресной воды Земли.', 'Coldest continent: −89.2 °C; about 70% of Earth’s fresh water.'],
                body: ['На станции «Восток» в 1983 году зафиксировано −89,2 °C — рекорд самой низкой температуры воздуха на Земле. Ледниковый щит Антарктиды содержит около 70% мировых запасов пресной воды. Под льдом скрыты горы, озеро Восток и вулканы.', 'At Vostok station in 1983, −89.2 °C was recorded — Earth’s lowest air temperature. The Antarctic ice sheet holds about 70% of the world’s fresh water. Hidden beneath the ice are mountains, Lake Vostok and volcanoes.'],
                facts: [['Рекорд холода: −89,2 °C.', 'Cold record: −89.2 °C.'], ['В ледниках — около 70% пресной воды.', 'Ice holds about 70% of fresh water.']]
              }
            ]
          }
        ]
      }
    ]
  };
})();
