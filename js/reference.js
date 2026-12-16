/* ============================================================
   LineMoosa · справочные материалы
   Каждый пункт — карточка, которая открывается по нажатию.
   ============================================================ */
(function () {
  'use strict';

  window.ReferenceData = {
    sections: [
      {
        id: 'basics',
        title: ['Основы минералогии', 'Mineralogy basics'],
        lead: ['Ключевые определения, без которых не разобраться в вопросах олимпиады.', 'Key definitions needed for olympiad questions.'],
        items: [
          {
            id: 'mineral',
            title: ['Минерал', 'Mineral'],
            short: ['Природное кристаллическое вещество с определённым составом.', 'A natural crystalline substance with a definite composition.'],
            body: ['Минерал — природное неорганическое вещество, имеющее кристаллическую структуру и более или менее постоянный химический состав. Именно структура отличает минерал от стекла и других аморфных материалов.', 'A mineral is a natural inorganic substance with a crystalline structure and a fairly definite chemical composition. Structure is what separates a mineral from glass and other amorphous materials.'],
            facts: [
              ['Примеры: кварц SiO₂, кальцит CaCO₃, галит NaCl.', 'Examples: quartz SiO₂, calcite CaCO₃, halite NaCl.'],
              ['Лёд — минерал, но вода и стекло — нет.', 'Ice is a mineral, but water and glass are not.'],
              ['Минерал может быть твёрдым, но это не обязательное условие: есть жидкие минералы, например ртуть.', 'A mineral can be solid, but this is not required: mercury is a liquid mineral.']
            ],
            minerals: ['quartz', 'calcite', 'halite'],
            testTopic: 'minerals'
          },
          {
            id: 'mineraloid',
            title: ['Минералоид', 'Mineraloid'],
            short: ['Природное вещество без строгой кристаллической решётки.', 'A natural substance without a regular crystal lattice.'],
            body: ['Минералоиды похожи на минералы по происхождению, но не имеют дальнего порядка в структуре. Классический пример — опал. Обсидиан — уже горная порода, а не минералоид.', 'Mineraloids resemble minerals in origin but lack long-range structural order. Opal is the classic example. Obsidian is a rock, not a mineraloid.'],
            facts: [
              ['Опал состоит из кремнезёма с водой и не имеет кристаллической решётки.', 'Opal consists of silica with water and has no crystal lattice.'],
              ['Янтарь и жемчуг тоже относят к минералоидам или биогенным образованиям.', 'Amber and pearl are also treated as mineraloids or biogenic materials.']
            ],
            testTopic: 'theory'
          },
          {
            id: 'rock',
            title: ['Горная порода', 'Rock'],
            short: ['Природный агрегат минералов или обломков.', 'A natural aggregate of minerals or fragments.'],
            body: ['Горная порода состоит из одного или нескольких минералов. Например, гранит — агрегат кварца, полевого шпата и слюды, а известняк может почти целиком состоять из кальцита.', 'A rock consists of one or more minerals. Granite is an aggregate of quartz, feldspar and mica, while limestone may consist almost entirely of calcite.'],
            facts: [
              ['Порода — это агрегат, а минерал — индивидуальное вещество.', 'A rock is an aggregate; a mineral is an individual substance.'],
              ['Одна и та же порода может иметь разный минеральный состав.', 'The same rock type can have different mineral compositions.']
            ],
            rocks: ['granite', 'limestone', 'basalt'],
            testTopic: 'rocks'
          },
          {
            id: 'crystal',
            title: ['Кристалл и решётка', 'Crystal and lattice'],
            short: ['Упорядоченное расположение атомов в пространстве.', 'An ordered arrangement of atoms in space.'],
            body: ['Кристаллическая решётка — закономерное повторение атомов или ионов. Внешняя форма кристалла отражает внутреннюю симметрию, но может быть искажена условиями роста.', 'A crystal lattice is a regular repetition of atoms or ions. The external shape reflects internal symmetry but can be distorted by growth conditions.'],
            facts: [
              ['Сингония — одна из семи систем симметрии кристаллов.', 'A crystal system is one of seven symmetry classes.'],
              ['Спайность идёт по направлениям с наиболее слабыми связями в решётке.', 'Cleavage follows directions with the weakest bonds in the lattice.']
            ],
            minerals: ['halite', 'galena', 'quartz'],
            testTopic: 'theory'
          },
          {
            id: 'polymorph',
            title: ['Полиморфизм', 'Polymorphism'],
            short: ['Одно вещество — разные кристаллические структуры.', 'One substance with different crystal structures.'],
            body: ['Полиморфы имеют одинаковый химический состав, но разную структуру и свойства. Алмаз и графит — полиморфы углерода; кальцит и арагонит — полиморфы CaCO₃.', 'Polymorphs share a chemical composition but differ in structure and properties. Diamond and graphite are carbon polymorphs; calcite and aragonite are CaCO₃ polymorphs.'],
            facts: [
              ['Переход между полиморфами зависит от давления и температуры.', 'The transition between polymorphs depends on pressure and temperature.'],
              ['Кварц, тридимит и кристобалит — полиморфы SiO₂.', 'Quartz, tridymite and cristobalite are SiO₂ polymorphs.']
            ],
            minerals: ['diamond', 'graphite', 'calcite', 'aragonite', 'quartz'],
            testTopic: 'olympiad'
          },
          {
            id: 'isomorphism',
            title: ['Изоморфизм', 'Isomorphism'],
            short: ['Замещение атомов без изменения структуры.', 'Atom substitution without changing the structure.'],
            body: ['Изоморфизм — способность атомов или ионов замещать друг друга в кристаллической решётке. Поэтому состав минералов часто выражают формулой с переменными компонентами.', 'Isomorphism is the ability of atoms or ions to replace one another in a crystal lattice. That is why mineral formulas often contain variable components.'],
            facts: [
              ['Пример — твёрдые растворы в группе гранатов.', 'An example is solid solution in the garnet group.'],
              ['Изоморфизм объясняет переменный состав многих силикатов.', 'Isomorphism explains the variable composition of many silicates.']
            ],
            minerals: ['almandine', 'grossular', 'pyrope', 'calcite', 'dolomite'],
            testTopic: 'olympiad'
          }
        ]
      },
      {
        id: 'classes',
        title: ['Классы минералов', 'Mineral classes'],
        lead: ['Главные классы по химическому составу и строению.', 'Main classes by chemical composition and structure.'],
        items: [
          {
            id: 'silicates',
            title: ['Силикаты', 'Silicates'],
            short: ['Самый распространённый класс: кремнекислородные тетраэдры.', 'The most abundant class: silicon-oxygen tetrahedra.'],
            body: ['В основе силикатов — тетраэдры SiO₄, которые могут быть изолированными, цепочными, слоистыми или каркасными. Силикаты слагают большую часть земной коры и почти все породообразующие минералы.', 'Silicates are built from SiO₄ tetrahedra that may be isolated, chained, layered or framework. They make up most of the crust and almost all rock-forming minerals.'],
            facts: [
              ['Каркасные: кварц, полевые шпаты.', 'Framework: quartz and feldspars.'],
              ['Слоистые: слюды, тальк, каолинит.', 'Layered: micas, talc and kaolinite.'],
              ['Островные: гранаты, циркон, турмалин.', 'Island: garnets, zircon and tourmaline.']
            ],
            minerals: ['quartz', 'orthoclase', 'feldspar', 'muscovite', 'biotite', 'talc', 'kaolinite', 'almandine', 'zircon', 'tourmaline'],
            testTopic: 'minerals'
          },
          {
            id: 'carbonates',
            title: ['Карбонаты', 'Carbonates'],
            short: ['Содержат CO₃²⁻ и реагируют с кислотой.', 'Contain CO₃²⁻ and react with acid.'],
            body: ['Карбонаты — соли угольной кислоты. С разбавленной HCl они выделяют углекислый газ; это простейший диагностический признак. Многие карбонаты имеют совершенную спайность.', 'Carbonates are salts of carbonic acid. They release CO₂ with dilute HCl, the simplest diagnostic test. Many have perfect cleavage.'],
            facts: [
              ['Кальцит CaCO₃ вскипает бурно, доломит — слабее.', 'Calcite CaCO₃ fizzes vigorously, dolomite less so.'],
              ['Малахит и азурит — вторичные медные карбонаты.', 'Malachite and azurite are secondary copper carbonates.'],
              ['Карбонаты слагают известняки и мраморы.', 'Carbonates form limestones and marbles.']
            ],
            minerals: ['calcite', 'dolomite', 'magnesite', 'siderite', 'malachite', 'azurite', 'aragonite', 'cerussite'],
            rocks: ['limestone', 'marble', 'dolostone'],
            testTopic: 'minerals'
          },
          {
            id: 'sulfates',
            title: ['Сульфаты', 'Sulfates'],
            short: ['Соли серной кислоты, часто водные.', 'Salts of sulfuric acid, often hydrated.'],
            body: ['Сульфаты содержат SO₄²⁻. Многие из них образуются при испарении воды или при окислении сульфидов. Гипс и ангидрит — важнейшие сульфаты осадочных толщ.', 'Sulfates contain SO₄²⁻. Many form by evaporation or sulfide oxidation. Gypsum and anhydrite are key sulfates of sedimentary sequences.'],
            facts: [
              ['Гипс CaSO₄·2H₂O при нагревании превращается в ангидрит.', 'Gypsum CaSO₄·2H₂O becomes anhydrite on heating.'],
              ['Барит BaSO₄ очень тяжёлый и используется как утяжелитель.', 'Barite BaSO₄ is very dense and used as a weighting agent.'],
              ['Ярозит и алунит — типичные гипергенные сульфаты.', 'Jarosite and alunite are typical supergene sulfates.']
            ],
            minerals: ['gypsum', 'anhydrite', 'barite', 'celestine', 'anglesite', 'alunite', 'jarosite'],
            rocks: ['gypsum-rock'],
            testTopic: 'minerals'
          },
          {
            id: 'halides',
            title: ['Галогениды', 'Halides'],
            short: ['Соли галогенов: хлориды, фториды, бромиды.', 'Salts of halogens: chlorides, fluorides, bromides.'],
            body: ['Галогениды содержат Cl⁻, F⁻, Br⁻ или I⁻. Галит и сильвин — типичные эвапоритовые минералы; флюорит — важнейший фторид, часто флюоресцирующий.', 'Halides contain Cl⁻, F⁻, Br⁻ or I⁻. Halite and sylvite are typical evaporite minerals; fluorite is the main fluoride and often fluoresces.'],
            facts: [
              ['Галит NaCl имеет кубическую сингонию и солёный вкус.', 'Halite NaCl is cubic and has a salty taste.'],
              ['Флюорит CaF₂ дал название явлению флюоресценции.', 'Fluorite CaF₂ gave its name to fluorescence.'],
              ['Карналлит — важный калийный минерал.', 'Carnallite is an important potassium mineral.']
            ],
            minerals: ['halite', 'sylvite', 'fluorite', 'cryolite', 'carnallite'],
            rocks: ['rock-salt'],
            testTopic: 'minerals'
          },
          {
            id: 'phosphates',
            title: ['Фосфаты', 'Phosphates'],
            short: ['Содержат PO₄³⁻; апатит — главный из них.', 'Contain PO₄³⁻; apatite is the main one.'],
            body: ['Фосфаты — соли фосфорной кислоты. Апатит служит основой фосфоритов и входит в состав костей и зубов. Некоторые фосфаты ярко окрашены и служат рудами цветных металлов.', 'Phosphates are salts of phosphoric acid. Apatite is the basis of phosphorites and occurs in bones and teeth. Some phosphates are brightly coloured metal ores.'],
            facts: [
              ['Апатит Ca₅(PO₄)₃(F,Cl,OH) — главный фосфат.', 'Apatite Ca₅(PO₄)₃(F,Cl,OH) is the main phosphate.'],
              ['Бирюза — фосфат меди и алюминия.', 'Turquoise is a hydrated copper-aluminium phosphate.'],
              ['Монацит и ксенотим — источники редких земель.', 'Monazite and xenotime are rare-earth sources.']
            ],
            minerals: ['apatite', 'pyromorphite', 'vanadinite', 'turquoise', 'monazite', 'xenotime'],
            testTopic: 'minerals'
          },
          {
            id: 'oxides',
            title: ['Оксиды и гидроксиды', 'Oxides and hydroxides'],
            short: ['Соединения с кислородом или OH⁻.', 'Compounds with oxygen or OH⁻.'],
            body: ['Оксиды — соединения элементов с кислородом. Среди них руды железа, хрома, титана, алюминия и урана. Гидроксиды содержат OH⁻ и часто образуются при выветривании.', 'Oxides are compounds with oxygen. They include ores of iron, chromium, titanium, aluminium and uranium. Hydroxides contain OH⁻ and often form during weathering.'],
            facts: [
              ['Магнетит Fe₃O₄ магнитен, гематит Fe₂O₃ — нет.', 'Magnetite Fe₃O₄ is magnetic; hematite Fe₂O₃ is not.'],
              ['Корунд Al₂O₃ — эталон твёрдости 9.', 'Corundum Al₂O₃ is the reference for hardness 9.'],
              ['Лимонит и гётит — типичные гидроксиды железа.', 'Limonite and goethite are typical iron hydroxides.']
            ],
            minerals: ['hematite', 'magnetite', 'corundum', 'rutile', 'cassiterite', 'uraninite', 'goethite', 'limonite', 'spinel', 'chromite'],
            testTopic: 'minerals'
          },
          {
            id: 'sulfides',
            title: ['Сульфиды', 'Sulfides'],
            short: ['Соединения металлов с серой, руды металлов.', 'Metal-sulfur compounds, metal ores.'],
            body: ['Сульфиды — соединения с S²⁻ или более сложными серными анионами. Многие из них непрозрачны, имеют металлический блеск и служат главными рудами цветных металлов.', 'Sulfides contain S²⁻ or more complex sulfur anions. Many are opaque, metallic and serve as the main ores of non-ferrous metals.'],
            facts: [
              ['Пирит FeS₂ называют «золотом дураков».', 'Pyrite FeS₂ is called fool gold.'],
              ['Галенит PbS — главная руда свинца.', 'Galena PbS is the main lead ore.'],
              ['Киноварь HgS — руда ртути.', 'Cinnabar HgS is the mercury ore.']
            ],
            minerals: ['pyrite', 'galena', 'sphalerite', 'chalcopyrite', 'bornite', 'cinnabar', 'stibnite', 'molybdenite', 'arsenopyrite', 'pentlandite'],
            testTopic: 'minerals'
          },
          {
            id: 'native',
            title: ['Самородные элементы', 'Native elements'],
            short: ['Элементы в свободном виде: золото, сера, графит.', 'Elements in free form: gold, sulfur, graphite.'],
            body: ['К самородным элементам относят металлы (золото, серебро, платину, медь), полуметаллы и неметаллы (серу, графит, алмаз). Они встречаются в природе в чистом или почти чистом виде.', 'Native elements include metals (gold, silver, platinum, copper), semimetals and nonmetals (sulfur, graphite, diamond). They occur in nature in pure or nearly pure form.'],
            facts: [
              ['Золото и платина химически очень устойчивы.', 'Gold and platinum are chemically very stable.'],
              ['Графит и алмаз — самородный углерод.', 'Graphite and diamond are native carbon.'],
              ['Сера часто образуется при вулканической деятельности.', 'Sulfur often forms through volcanic activity.']
            ],
            minerals: ['gold', 'silver', 'platinum', 'copper', 'sulfur', 'graphite', 'diamond'],
            testTopic: 'minerals'
          }
        ]
      },
      {
        id: 'origins',
        title: ['Происхождение горных пород', 'Rock origins'],
        lead: ['Магматические, осадочные и метаморфические породы.', 'Igneous, sedimentary and metamorphic rocks.'],
        items: [
          {
            id: 'intrusive',
            title: ['Интрузивные магматические', 'Intrusive igneous'],
            short: ['Застывают на глубине, обычно крупнозернистые.', 'Solidify at depth, usually coarse-grained.'],
            body: ['Магма остывает медленно на глубине, поэтому кристаллы успевают вырасти. Типичные примеры — гранит, габбро, диорит, сиенит. С пегматитами связаны крупные кристаллы и редкие минералы.', 'Magma cools slowly at depth, so crystals grow large. Typical examples are granite, gabbro, diorite and syenite. Pegmatites host large crystals and rare minerals.'],
            facts: [
              ['Гранит — кислая порода, богатая SiO₂.', 'Granite is an acidic rock rich in SiO₂.'],
              ['Габбро — основная порода, бедная SiO₂.', 'Gabbro is a basic rock poor in SiO₂.'],
              ['Пегматит — очень крупнозернистая жильная порода.', 'Pegmatite is a very coarse-grained vein rock.']
            ],
            rocks: ['granite', 'gabbro', 'diorite', 'syenite', 'pegmatite'],
            testTopic: 'rocks'
          },
          {
            id: 'extrusive',
            title: ['Эффузивные магматические', 'Extrusive igneous'],
            short: ['Застывают на поверхности, часто мелкозернистые.', 'Solidify on the surface, often fine-grained.'],
            body: ['Лава на поверхности остывает быстро, поэтому кристаллы мелкие или порода вообще стекловатая. Примеры — базальт, андезит, риолит, обсидиан, пемза.', 'Lava cools quickly on the surface, so crystals are small or the rock is glassy. Examples include basalt, andesite, rhyolite, obsidian and pumice.'],
            facts: [
              ['Базальт — самая распространённая вулканическая порода.', 'Basalt is the most common volcanic rock.'],
              ['Обсидиан — вулканическое стекло.', 'Obsidian is volcanic glass.'],
              ['Пемза образуется при вспенивании лавы газами.', 'Pumice forms when lava foams with gases.']
            ],
            rocks: ['basalt', 'andesite', 'rhyolite', 'obsidian', 'pumice', 'tuff'],
            testTopic: 'rocks'
          },
          {
            id: 'clastic',
            title: ['Обломочные осадочные', 'Clastic sedimentary'],
            short: ['Из обломков других пород и минералов.', 'Made of fragments of other rocks and minerals.'],
            body: ['Обломочные породы классифицируют по размеру зёрен: конгломераты и брекчии, песчаники, алевролиты, аргиллиты. Цемент между зёрнами может быть кремнистым, карбонатным или глинистым.', 'Clastic rocks are classified by grain size: conglomerates and breccias, sandstones, siltstones and mudstones. The cement may be siliceous, carbonate or clayey.'],
            facts: [
              ['Песчаник сложен зёрнами песка размером 0,1–2 мм.', 'Sandstone consists of sand grains 0.1–2 mm in size.'],
              ['Конгломерат содержит окатанные гальки, брекчия — угловатые обломки.', 'Conglomerate has rounded pebbles; breccia has angular fragments.'],
              ['Лёсс — ветровая пыль, слежавшаяся в породу.', 'Loess is wind-blown dust compacted into rock.']
            ],
            rocks: ['sandstone', 'shale', 'conglomerate', 'breccia', 'siltstone', 'loess', 'mudstone'],
            testTopic: 'rocks'
          },
          {
            id: 'chemical',
            title: ['Хемогенные и биогенные', 'Chemical and biogenic'],
            short: ['Из растворённых веществ или остатков организмов.', 'From dissolved substances or organism remains.'],
            body: ['Хемогенные породы образуются при осаждении солей из растворов, биогенные — из остатков организмов. Примеры: каменная соль, гипс, известняк, мел, кремень, диатомит, уголь.', 'Chemical rocks form by precipitation from solutions; biogenic rocks form from organism remains. Examples include rock salt, gypsum, limestone, chalk, chert, diatomite and coal.'],
            facts: [
              ['Каменная соль и гипс — эвапориты.', 'Rock salt and gypsum are evaporites.'],
              ['Мел сложен остатками микроорганизмов.', 'Chalk consists of microscopic organism remains.'],
              ['Травертин осаждается из горячих источников.', 'Travertine precipitates from hot springs.']
            ],
            rocks: ['limestone', 'chalk', 'rock-salt', 'gypsum-rock', 'chert', 'coal', 'diatomite', 'travertine', 'phosphorite', 'bauxite'],
            testTopic: 'rocks'
          },
          {
            id: 'metamorphic',
            title: ['Метаморфические', 'Metamorphic'],
            short: ['Изменены давлением, температурой и растворами.', 'Changed by pressure, temperature and fluids.'],
            body: ['Метаморфизм происходит без плавления породы. При росте давления и температуры глинистые породы превращаются в сланцы и гнейсы, известняк — в мрамор, песчаник — в кварцит.', 'Metamorphism occurs without melting. With rising pressure and temperature, clayey rocks become slates and gneisses, limestone becomes marble, and sandstone becomes quartzite.'],
            facts: [
              ['Сланцеватость — признак направленного давления.', 'Foliation indicates directed pressure.'],
              ['Мрамор — метаморфизованный известняк.', 'Marble is metamorphosed limestone.'],
              ['Кварцит — метаморфизованный песчаник.', 'Quartzite is metamorphosed sandstone.']
            ],
            rocks: ['gneiss', 'schist', 'slate', 'phyllite', 'marble', 'quartzite', 'amphibolite', 'hornfels', 'serpentinite', 'eclogite', 'skarn'],
            testTopic: 'rocks'
          },
          {
            id: 'facies',
            title: ['Фации метаморфизма', 'Metamorphic facies'],
            short: ['Наборы минералов при определённых P–T условиях.', 'Mineral assemblages at specific P–T conditions.'],
            body: ['Метаморфические фации выделяют по устойчивым минеральным ассоциациям. Например, зелёные сланцы соответствуют низким температурам, а эклогиты — высоким давлениям.', 'Metamorphic facies are defined by stable mineral assemblages. Greenschists correspond to low temperatures, while eclogites indicate high pressures.'],
            facts: [
              ['Эклогит — порода высокого давления.', 'Eclogite is a high-pressure rock.'],
              ['Роговики образуются при контактовом метаморфизме.', 'Hornfels forms during contact metamorphism.'],
              ['Серпентиниты возникают при изменении ультраосновных пород.', 'Serpentinites form from altered ultramafic rocks.']
            ],
            rocks: ['amphibolite', 'eclogite', 'hornfels', 'serpentinite', 'skarn'],
            testTopic: 'geology'
          }
        ]
      },
      {
        id: 'diagnostics',
        title: ['Диагностика минералов', 'Mineral diagnostics'],
        lead: ['Признаки, по которым определяют минерал в поле и в лаборатории.', 'Properties used to identify minerals in the field and lab.'],
        items: [
          {
            id: 'hardness',
            title: ['Твёрдость и шкала Мооса', 'Hardness and Mohs scale'],
            short: ['Способность царапать другие минералы.', 'The ability to scratch other minerals.'],
            body: ['Шкала Мооса — относительная: тальк 1, гипс 2, кальцит 3, флюорит 4, апатит 5, ортоклаз 6, кварц 7, топаз 8, корунд 9, алмаз 10. Твёрдость определяют царапаньем эталонными минералами или предметами.', 'The Mohs scale is relative: talc 1, gypsum 2, calcite 3, fluorite 4, apatite 5, orthoclase 6, quartz 7, topaz 8, corundum 9, diamond 10. Hardness is tested by scratching with reference minerals or tools.'],
            facts: [
              ['Ноготь — около 2,5; медная монета — около 3,5; стекло — около 5,5; стальной нож — около 5,5.', 'A fingernail is about 2.5; a copper coin about 3.5; glass about 5.5; a steel knife about 5.5.'],
              ['Алмаз твёрже корунда, но корунд тоже царапает большинство минералов.', 'Diamond is harder than corundum, but corundum also scratches most minerals.']
            ],
            minerals: ['talc', 'gypsum', 'calcite', 'fluorite', 'apatite', 'orthoclase', 'quartz', 'topaz', 'corundum', 'diamond'],
            testTopic: 'hardness'
          },
          {
            id: 'cleavage',
            title: ['Спайность и излом', 'Cleavage and fracture'],
            short: ['Спайность — по плоскостям, излом — хаотичный.', 'Cleavage follows planes; fracture is irregular.'],
            body: ['Спайность — способность раскалываться по определённым плоскостям, связанным со структурой. Излом бывает раковистым, неровным, занозистым. Слюда имеет совершенную спайность, кварц — раковистый излом.', 'Cleavage is the tendency to split along structural planes. Fracture may be conchoidal, uneven or splintery. Mica has perfect cleavage; quartz shows conchoidal fracture.'],
            facts: [
              ['Кальцит раскалывается по ромбоэдру.', 'Calcite cleaves into rhombohedra.'],
              ['Галит даёт кубические выколки.', 'Halite gives cubic cleavage fragments.'],
              ['Кварц спайности не имеет.', 'Quartz has no cleavage.']
            ],
            minerals: ['muscovite', 'biotite', 'calcite', 'halite', 'galena', 'fluorite', 'quartz'],
            testTopic: 'minerals'
          },
          {
            id: 'lustre',
            title: ['Блеск', 'Lustre'],
            short: ['Металлический, алмазный, стеклянный, матовый и другие.', 'Metallic, adamantine, vitreous, dull and more.'],
            body: ['Блеск описывает отражение света. Различают металлический (пирит, галенит), алмазный (алмаз, церуссит, сфалерит), стеклянный (кварц, кальцит), перламутровый (слюда), жирный (тальк), восковой (опал, серпентин), шелковистый (гипс, малахит), смолистый (сера, сфалерит) и матовый/землистый (каолинит, лимонит).', 'Lustre describes light reflection. Types include metallic (pyrite, galena), adamantine (diamond, cerussite, sphalerite), vitreous (quartz, calcite), pearly (mica), greasy (talc), waxy (opal, serpentine), silky (gypsum, malachite), resinous (sulfur, sphalerite) and dull/earthy (kaolinite, limonite).'],
            facts: [
              ['Алмазный блеск дают алмаз, церуссит и сфалерит.', 'Diamond, cerussite and sphalerite show adamantine lustre.'],
              ['Матовый и землистый блеск типичен для каолинита и лимонита.', 'Dull and earthy lustre is typical of kaolinite and limonite.'],
              ['Шелковистый блеск бывает у гипса и малахита.', 'Gypsum and malachite may show silky lustre.'],
              ['Смолистый блеск характерен для серы и опала.', 'Sulfur and opal often show resinous lustre.']
            ],
            minerals: ['diamond', 'cerussite', 'sphalerite', 'pyrite', 'galena', 'quartz', 'calcite', 'muscovite', 'talc', 'gypsum', 'malachite', 'kaolinite', 'limonite', 'sulfur', 'opal'],
            testTopic: 'minerals'
          },
          {
            id: 'streak',
            title: ['Цвет черты', 'Streak'],
            short: ['Цвет порошка минерала на бисквите.', 'The colour of a mineral powder on unglazed porcelain.'],
            body: ['Цвет черты часто точнее цвета самого минерала. Гематит может быть серым, но даёт вишнёво-красную черту; пирит — зеленовато-чёрную; галенит — серую.', 'Streak is often more reliable than the colour of the mineral. Hematite may look grey but gives a cherry-red streak; pyrite gives a greenish-black streak; galena gives grey.'],
            facts: [
              ['Гематит: вишнёво-красная черта.', 'Hematite: cherry-red streak.'],
              ['Пирит: зеленовато-чёрная черта.', 'Pyrite: greenish-black streak.'],
              ['Графит: чёрная черта.', 'Graphite: black streak.']
            ],
            minerals: ['hematite', 'pyrite', 'galena', 'graphite'],
            testTopic: 'minerals'
          },
          {
            id: 'colour',
            title: ['Цвет и побежалость', 'Colour and tarnish'],
            short: ['Цвет — заметный, но ненадёжный признак.', 'Colour is conspicuous but unreliable.'],
            body: ['Цвет зависит от состава, примесей и освещения. Кварц бывает бесцветным, розовым, фиолетовым и чёрным. Поэтому цвет всегда проверяют вместе с блеском, чертой и твёрдостью.', 'Colour depends on composition, impurities and light. Quartz may be colourless, pink, violet or black. Colour is always checked together with lustre, streak and hardness.'],
            facts: [
              ['Малахит — зелёный, азурит — синий.', 'Malachite is green; azurite is blue.'],
              ['Побежалость — радужная плёнка на поверхности.', 'Tarnish is an iridescent surface film.'],
              ['Флюорит может быть разных цветов в одном кристалле.', 'Fluorite can show several colours in one crystal.']
            ],
            minerals: ['quartz', 'fluorite', 'malachite', 'azurite', 'hematite'],
            testTopic: 'minerals'
          },
          {
            id: 'density',
            title: ['Плотность', 'Density'],
            short: ['Масса единицы объёма; тяжёлые руды.', 'Mass per unit volume; heavy ores.'],
            body: ['Плотность зависит от атомной массы элементов и плотности упаковки. Галенит PbS очень тяжёлый, графит — лёгкий, барит — неожиданно тяжёлый для светлого минерала.', 'Density depends on atomic mass and packing. Galena PbS is very heavy, graphite is light, and barite is unexpectedly heavy for a pale mineral.'],
            facts: [
              ['Галенит: около 7,5 г/см³.', 'Galena: about 7.5 g/cm³.'],
              ['Барит: около 4,5 г/см³.', 'Barite: about 4.5 g/cm³.'],
              ['Кварц: около 2,65 г/см³.', 'Quartz: about 2.65 g/cm³.']
            ],
            minerals: ['galena', 'barite', 'magnetite', 'graphite', 'quartz'],
            testTopic: 'minerals'
          },
          {
            id: 'magnetism',
            title: ['Магнитность', 'Magnetism'],
            short: ['Магнетит притягивается магнитом.', 'Magnetite is attracted by a magnet.'],
            body: ['Магнитные свойства характерны для магнетита Fe₃O₄ и некоторых других оксидов. Гематит обычно немагнитен, но может слабо реагировать. Магнитность — быстрый полевой тест.', 'Magnetic properties are typical of magnetite Fe₃O₄ and some other oxides. Hematite is usually non-magnetic but may react weakly. Magnetism is a quick field test.'],
            facts: [
              ['Магнетит — сильный магнитный минерал.', 'Magnetite is strongly magnetic.'],
              ['Магнитность помогает отделить магнетит от гематита.', 'Magnetism helps separate magnetite from hematite.']
            ],
            minerals: ['magnetite', 'hematite'],
            testTopic: 'minerals'
          },
          {
            id: 'acid',
            title: ['Реакция с кислотой', 'Acid reaction'],
            short: ['Карбонаты вскипают с HCl.', 'Carbonates fizz with HCl.'],
            body: ['Капля разбавленной соляной кислоты — стандартный тест на карбонаты. Кальцит реагирует бурно, доломит — слабее, малахит — с образованием зелёного раствора.', 'A drop of dilute hydrochloric acid is the standard carbonate test. Calcite reacts vigorously, dolomite weakly, and malachite with a green solution.'],
            facts: [
              ['Кальцит: бурное выделение CO₂.', 'Calcite: vigorous CO₂ release.'],
              ['Доломит: слабое вскипание.', 'Dolomite: weak fizzing.'],
              ['Малахит: вскипает и окрашивает раствор.', 'Malachite: fizzes and colours the solution.']
            ],
            minerals: ['calcite', 'dolomite', 'malachite'],
            testTopic: 'minerals'
          },
          {
            id: 'fluorescence',
            title: ['Флюоресценция', 'Fluorescence'],
            short: ['Свечение под ультрафиолетом.', 'Glow under ultraviolet light.'],
            body: ['Некоторые минералы светятся под УФ-лампой благодаря примесям или дефектам структуры. Флюорит дал название явлению, но светятся и кальцит, и урановые минералы.', 'Some minerals glow under UV light because of impurities or structural defects. Fluorite gave the phenomenon its name, but calcite and uranium minerals also fluoresce.'],
            facts: [
              ['Флюорит часто светится синим или фиолетовым.', 'Fluorite often glows blue or violet.'],
              ['Флюоресценция не путать с фосфоресценцией.', 'Fluorescence is not the same as phosphorescence.']
            ],
            minerals: ['fluorite', 'calcite', 'autunite'],
            testTopic: 'minerals'
          },
          {
            id: 'double-refraction',
            title: ['Двойное лучепреломление', 'Double refraction'],
            short: ['Луч делится на два; виден двойной текст.', 'A ray splits in two; text appears doubled.'],
            body: ['В анизотропных кристаллах свет распространяется с разной скоростью в разных направлениях. Прозрачный кальцит (исландский шпат) даёт классический двойной образ.', 'In anisotropic crystals, light travels at different speeds in different directions. Transparent calcite (Iceland spar) gives the classic double image.'],
            facts: [
              ['Исландский шпат — прозрачная разновидность кальцита.', 'Iceland spar is transparent calcite.'],
              ['Двойное лучепреломление используют в оптике.', 'Double refraction is used in optics.']
            ],
            minerals: ['calcite', 'quartz'],
            testTopic: 'olympiad'
          }
        ]
      },
      {
        id: 'crystal',
        title: ['Сингонии и кристаллография', 'Crystal systems'],
        lead: ['Семь систем симметрии и примеры минералов.', 'Seven symmetry systems with mineral examples.'],
        items: [
          {
            id: 'cubic',
            title: ['Кубическая', 'Cubic'],
            short: ['Три равные оси под прямыми углами.', 'Three equal axes at right angles.'],
            body: ['Кубическая сингония имеет высокую симметрию. Кристаллы часто образуют кубы, октаэдры или додекаэдры. Примеры: галит, галенит, пирит, алмаз, магнетит, гранат.', 'The cubic system has high symmetry. Crystals often form cubes, octahedra or dodecahedra. Examples: halite, galena, pyrite, diamond, magnetite, garnet.'],
            facts: [
              ['Галит кристаллизуется в кубах.', 'Halite crystallises in cubes.'],
              ['Пирит часто образует кубы с штриховкой.', 'Pyrite often forms striated cubes.'],
              ['Алмаз — кубическая модификация углерода.', 'Diamond is the cubic modification of carbon.']
            ],
            minerals: ['halite', 'galena', 'pyrite', 'diamond', 'magnetite', 'almandine'],
            testTopic: 'theory'
          },
          {
            id: 'tetragonal',
            title: ['Тетрагональная', 'Tetragonal'],
            short: ['Две оси равны, третья отличается.', 'Two equal axes; the third differs.'],
            body: ['Тетрагональная сингония похожа на кубическую, но вертикальная ось длиннее или короче. Примеры: циркон, рутил, касситерит.', 'The tetragonal system resembles cubic, but the vertical axis is longer or shorter. Examples: zircon, rutile, cassiterite.'],
            facts: [
              ['Циркон часто образует призматические кристаллы.', 'Zircon often forms prismatic crystals.'],
              ['Рутил — важный титановый минерал.', 'Rutile is an important titanium mineral.']
            ],
            minerals: ['zircon', 'rutile', 'cassiterite'],
            testTopic: 'theory'
          },
          {
            id: 'hexagonal',
            title: ['Гексагональная', 'Hexagonal'],
            short: ['Три равные горизонтальные оси, угол 120°.', 'Three equal horizontal axes at 120 degrees.'],
            body: ['Гексагональная сингония даёт шестиугольные сечения и призмы. Примеры: берилл, апатит, графит.', 'The hexagonal system produces six-sided sections and prisms. Examples: beryl, apatite, graphite.'],
            facts: [
              ['Берилл образует шестигранные призмы.', 'Beryl forms six-sided prisms.'],
              ['Апатит — главный фосфат с гексагональной структурой.', 'Apatite is the main phosphate with hexagonal structure.']
            ],
            minerals: ['beryl', 'apatite', 'graphite'],
            testTopic: 'theory'
          },
          {
            id: 'trigonal',
            title: ['Тригональная', 'Trigonal'],
            short: ['Ось третьего порядка; часто ромбоэдры.', 'A threefold axis; often rhombohedra.'],
            body: ['Тригональная сингония тесно связана с гексагональной. Кальцит даёт ромбоэдры, кварц — призмы с тригональной симметрией, корунд — бочонковидные кристаллы.', 'The trigonal system is closely related to hexagonal. Calcite forms rhombohedra, quartz forms trigonal prisms, and corundum forms barrel-shaped crystals.'],
            facts: [
              ['Кальцит: ромбоэдрическая спайность.', 'Calcite: rhombohedral cleavage.'],
              ['Кварц: тригональные призмы.', 'Quartz: trigonal prisms.'],
              ['Корунд: твёрдость 9.', 'Corundum: hardness 9.']
            ],
            minerals: ['calcite', 'quartz', 'corundum', 'tourmaline', 'hematite'],
            testTopic: 'theory'
          },
          {
            id: 'orthorhombic',
            title: ['Ромбическая', 'Orthorhombic'],
            short: ['Три разные оси под прямыми углами.', 'Three unequal axes at right angles.'],
            body: ['Ромбическая сингония распространена среди сульфатов и сульфидов. Примеры: барит, целестин, топаз, сера, стибнит.', 'The orthorhombic system is common among sulfates and sulfides. Examples: barite, celestine, topaz, sulfur, stibnite.'],
            facts: [
              ['Барит часто образует таблитчатые кристаллы.', 'Barite often forms tabular crystals.'],
              ['Сера — ромбическая при обычных условиях.', 'Sulfur is orthorhombic under ordinary conditions.']
            ],
            minerals: ['barite', 'celestine', 'topaz', 'sulfur', 'stibnite'],
            testTopic: 'theory'
          },
          {
            id: 'monoclinic',
            title: ['Моноклинная', 'Monoclinic'],
            short: ['Одна ось наклонена к двум другим.', 'One axis is inclined to the other two.'],
            body: ['Моноклинная сингония характерна для гипса, слюд, ортоклаза и многих гидроксидов. Углы между осями не все прямые.', 'The monoclinic system is typical of gypsum, micas, orthoclase and many hydroxides. Not all axial angles are right angles.'],
            facts: [
              ['Гипс — моноклинный сульфат.', 'Gypsum is a monoclinic sulfate.'],
              ['Мусковит и биотит — моноклинные слюды.', 'Muscovite and biotite are monoclinic micas.']
            ],
            minerals: ['gypsum', 'muscovite', 'biotite', 'orthoclase', 'epidote'],
            testTopic: 'theory'
          },
          {
            id: 'triclinic',
            title: ['Триклинная', 'Triclinic'],
            short: ['Все оси и углы разные.', 'All axes and angles differ.'],
            body: ['Триклинная сингония — самая низкая по симметрии. Примеры: бирюза, каолинит, аксинит. Плагиоклазы также триклинные.', 'The triclinic system has the lowest symmetry. Examples: turquoise, kaolinite, axinite. Plagioclases are also triclinic.'],
            facts: [
              ['Бирюза — триклинный фосфат.', 'Turquoise is a triclinic phosphate.'],
              ['Каолинит — триклинный глинистый минерал.', 'Kaolinite is a triclinic clay mineral.']
            ],
            minerals: ['turquoise', 'kaolinite', 'axinite'],
            testTopic: 'theory'
          }
        ]
      },
      {
        id: 'processes',
        title: ['Геологические процессы', 'Geological processes'],
        lead: ['Как образуются, изменяются и разрушаются породы.', 'How rocks form, change and break down.'],
        items: [
          {
            id: 'magmatism',
            title: ['Магматизм', 'Magmatism'],
            short: ['Образование и движение магмы.', 'Formation and movement of magma.'],
            body: ['Магматизм включает плавление мантии и коры, подъём магмы и её кристаллизацию. На глубине образуются интрузивные породы, на поверхности — эффузивные.', 'Magmatism includes melting of mantle and crust, magma ascent and crystallisation. Intrusive rocks form at depth, extrusive rocks at the surface.'],
            facts: [
              ['Кислая магма более вязкая, чем основная.', 'Acidic magma is more viscous than basic magma.'],
              ['Дифференциация магмы меняет состав пород.', 'Magmatic differentiation changes rock composition.']
            ],
            rocks: ['granite', 'basalt', 'gabbro', 'rhyolite'],
            testTopic: 'geology'
          },
          {
            id: 'volcanism',
            title: ['Вулканизм', 'Volcanism'],
            short: ['Извержение лавы, пепла и газов.', 'Eruption of lava, ash and gases.'],
            body: ['Вулканизм проявляется на поверхности и в океане. Извержения бывают эффузивными и эксплозивными; с ними связаны обсидиан, пемза, туфы и многие рудные месторождения.', 'Volcanism occurs on land and under the ocean. Eruptions may be effusive or explosive, producing obsidian, pumice, tuffs and many ore deposits.'],
            facts: [
              ['Пемза — вспененная лава.', 'Pumice is foamed lava.'],
              ['Туф — сцементированный вулканический пепел.', 'Tuff is cemented volcanic ash.']
            ],
            rocks: ['basalt', 'obsidian', 'pumice', 'tuff', 'andesite'],
            testTopic: 'geology'
          },
          {
            id: 'weathering',
            title: ['Выветривание', 'Weathering'],
            short: ['Разрушение пород на месте.', 'Breakdown of rocks in place.'],
            body: ['Физическое выветривание дробит породу, химическое — растворяет и меняет минералы, биологическое — связано с организмами. При выветривании полевые шпаты превращаются в глинистые минералы.', 'Physical weathering breaks rock, chemical weathering dissolves and alters minerals, and biological weathering involves organisms. Feldspars turn into clay minerals during weathering.'],
            facts: [
              ['Морозное выветривание связано с расширением льда.', 'Frost weathering is driven by ice expansion.'],
              ['Каолинит — продукт выветривания полевых шпатов.', 'Kaolinite is a weathering product of feldspars.']
            ],
            rocks: ['kaolin', 'bauxite', 'loess'],
            testTopic: 'geology'
          },
          {
            id: 'erosion',
            title: ['Эрозия и перенос', 'Erosion and transport'],
            short: ['Перемещение обломков водой, ветром, льдом.', 'Movement of fragments by water, wind or ice.'],
            body: ['Эрозия отрывает материал, а перенос перемещает его. Реки, ветер и ледники сортируют обломки по размеру и окатанности; в итоге образуются осадки.', 'Erosion detaches material and transport moves it. Rivers, wind and glaciers sort fragments by size and roundness, eventually producing sediments.'],
            facts: [
              ['Речные пески обычно лучше окатаны, чем ледниковые.', 'River sands are usually better rounded than glacial sands.'],
              ['Дюны — результат ветрового переноса.', 'Dunes result from wind transport.']
            ],
            rocks: ['sandstone', 'conglomerate', 'loess'],
            testTopic: 'geology'
          },
          {
            id: 'sedimentation',
            title: ['Осадконакопление', 'Sedimentation'],
            short: ['Накопление осадков в бассейнах.', 'Accumulation of sediments in basins.'],
            body: ['Осадки накапливаются в морях, озёрах, реках и на суше. Слоистость отражает смену условий; сортировка и окатанность помогают восстановить способ переноса.', 'Sediments accumulate in seas, lakes, rivers and on land. Layering records changing conditions; sorting and roundness help reconstruct transport.'],
            facts: [
              ['Косая слоистость характерна для течений и ветра.', 'Cross-bedding is typical of currents and wind.'],
              ['Хемогенные осадки образуются при испарении.', 'Chemical sediments form by evaporation.']
            ],
            rocks: ['sandstone', 'shale', 'limestone', 'rock-salt'],
            testTopic: 'geology'
          },
          {
            id: 'lithification',
            title: ['Литфикация', 'Lithification'],
            short: ['Превращение осадка в породу.', 'Turning sediment into rock.'],
            body: ['Литфикация включает уплотнение, цементацию и перекристаллизацию. Рыхлый песок превращается в песчаник, ил — в алевролит или аргиллит.', 'Lithification includes compaction, cementation and recrystallisation. Loose sand becomes sandstone; mud becomes siltstone or mudstone.'],
            facts: [
              ['Цемент может быть кремнистым, карбонатным или глинистым.', 'Cement may be siliceous, carbonate or clayey.'],
              ['Уголь проходит стадии торф → бурый уголь → каменный уголь.', 'Coal passes through peat, lignite and bituminous stages.']
            ],
            rocks: ['sandstone', 'shale', 'coal', 'conglomerate'],
            testTopic: 'geology'
          },
          {
            id: 'metamorphism',
            title: ['Метаморфизм', 'Metamorphism'],
            short: ['Изменение пород без плавления.', 'Rock change without melting.'],
            body: ['Метаморфизм происходит при росте температуры и давления или под действием флюидов. Различают контактовый, региональный и динамометаморфизм.', 'Metamorphism occurs with rising temperature and pressure or with fluids. Contact, regional and dynamic metamorphism are distinguished.'],
            facts: [
              ['Региональный метаморфизм создаёт сланцы и гнейсы.', 'Regional metamorphism produces schists and gneisses.'],
              ['Контактовый метаморфизм создаёт роговики.', 'Contact metamorphism produces hornfels.']
            ],
            rocks: ['gneiss', 'schist', 'marble', 'quartzite', 'hornfels'],
            testTopic: 'geology'
          },
          {
            id: 'hydrothermal',
            title: ['Гидротермальные процессы', 'Hydrothermal processes'],
            short: ['Горячие растворы переносят и отлагают металлы.', 'Hot fluids transport and deposit metals.'],
            body: ['Гидротермальные растворы движутся по трещинам, отлагая сульфиды и другие минералы. С ними связаны жилы золота, кварца, галенита, сфалерита и многих медных руд.', 'Hydrothermal fluids move through fractures and deposit sulfides and other minerals. They form veins of gold, quartz, galena, sphalerite and many copper ores.'],
            facts: [
              ['Кварцевые жилы часто сопровождают золото.', 'Quartz veins often accompany gold.'],
              ['Гидротермальные месторождения бывают жильными и штокверковыми.', 'Hydrothermal deposits may be veins or stockworks.']
            ],
            minerals: ['quartz', 'gold', 'galena', 'sphalerite', 'pyrite'],
            testTopic: 'geology'
          }
        ]
      },
      {
        id: 'deposits',
        title: ['Полезные ископаемые', 'Mineral resources'],
        lead: ['Где и из чего получают металлы и сырьё.', 'Where and from what metals and raw materials come.'],
        items: [
          {
            id: 'iron',
            title: ['Железные руды', 'Iron ores'],
            short: ['Магнетит, гематит, гётит, сидерит.', 'Magnetite, hematite, goethite, siderite.'],
            body: ['Железо добывают из оксидов и карбонатов. Магнетит и гематит — главные рудные минералы; сидерит и лимонит тоже используются. Крупные месторождения связаны с докембрийскими железистыми кварцитами.', 'Iron is mined from oxides and carbonates. Magnetite and hematite are the main ore minerals; siderite and limonite are also used. Large deposits are associated with Precambrian banded iron formations.'],
            facts: [
              ['Магнетит Fe₃O₄ содержит около 72% железа.', 'Magnetite Fe₃O₄ contains about 72% iron.'],
              ['Курская магнитная аномалия — крупный железорудный район.', 'The Kursk Magnetic Anomaly is a major iron ore region.']
            ],
            minerals: ['magnetite', 'hematite', 'goethite', 'limonite', 'siderite'],
            testTopic: 'geography'
          },
          {
            id: 'copper',
            title: ['Медные руды', 'Copper ores'],
            short: ['Халькопирит, борнит, малахит, азурит.', 'Chalcopyrite, bornite, malachite, azurite.'],
            body: ['Медь получают из сульфидов и вторичных карбонатов. Халькопирит — главный рудный минерал; малахит и азурит образуются в зоне окисления медных месторождений.', 'Copper is obtained from sulfides and secondary carbonates. Chalcopyrite is the main ore mineral; malachite and azurite form in the oxidation zone of copper deposits.'],
            facts: [
              ['Чили — крупнейший производитель меди.', 'Chile is the largest copper producer.'],
              ['Малахит и азурит — вторичные минералы.', 'Malachite and azurite are secondary minerals.']
            ],
            minerals: ['chalcopyrite', 'bornite', 'malachite', 'azurite', 'cuprite'],
            testTopic: 'geography'
          },
          {
            id: 'lead-zinc',
            title: ['Свинец и цинк', 'Lead and zinc'],
            short: ['Галенит и сфалерит часто вместе.', 'Galena and sphalerite often occur together.'],
            body: ['Свинцово-цинковые месторождения обычно сложены галенитом PbS и сфалеритом ZnS. Они часто содержат серебро и образуют крупные стратиформные залежи.', 'Lead-zinc deposits usually consist of galena PbS and sphalerite ZnS. They often contain silver and form large stratiform bodies.'],
            facts: [
              ['Галенит — главная руда свинца.', 'Galena is the main lead ore.'],
              ['Сфалерит — главная руда цинка.', 'Sphalerite is the main zinc ore.']
            ],
            minerals: ['galena', 'sphalerite', 'cerussite', 'smithsonite'],
            testTopic: 'geography'
          },
          {
            id: 'aluminium',
            title: ['Алюминиевые руды', 'Aluminium ores'],
            short: ['Бокситы — главное сырьё.', 'Bauxite is the main raw material.'],
            body: ['Алюминий получают из бокситов — латеритных пород, богатых гидроксидами алюминия. Корунд Al₂O₃ тоже содержит алюминий, но как руда используется редко.', 'Aluminium is produced from bauxite, a lateritic rock rich in aluminium hydroxides. Corundum Al₂O₃ also contains aluminium but is rarely used as ore.'],
            facts: [
              ['Боксит — не минерал, а горная порода.', 'Bauxite is a rock, not a mineral.'],
              ['Корунд — сырьё для абразивов.', 'Corundum is used for abrasives.']
            ],
            rocks: ['bauxite'],
            minerals: ['corundum', 'goethite'],
            testTopic: 'geography'
          },
          {
            id: 'gold',
            title: ['Золото', 'Gold'],
            short: ['Самородное золото в кварцевых жилах и россыпях.', 'Native gold in quartz veins and placers.'],
            body: ['Золото встречается в самородном виде, часто в кварцевых жилах и россыпях. Оно химически устойчиво, поэтому сохраняется при выветривании и накапливается в песках.', 'Gold occurs natively, often in quartz veins and placers. It is chemically stable, so it survives weathering and accumulates in sands.'],
            facts: [
              ['Пробность показывает долю золота в сплаве.', 'Fineness shows the gold share in an alloy.'],
              ['Россыпные месторождения связаны с реками.', 'Placer deposits are associated with rivers.']
            ],
            minerals: ['gold', 'quartz', 'pyrite'],
            testTopic: 'geography'
          },
          {
            id: 'diamonds',
            title: ['Алмазы', 'Diamonds'],
            short: ['Кимберлиты и лампроиты — коренные источники.', 'Kimberlites and lamproites are primary sources.'],
            body: ['Алмазы выносятся с глубин кимберлитовыми и лампроитовыми магмами. При разрушении пород они попадают в россыпи. Графит — полиморф углерода, но не алмаз.', 'Diamonds are brought from depth by kimberlite and lamproite magmas. When rocks break down, diamonds enter placers. Graphite is a carbon polymorph, but not diamond.'],
            facts: [
              ['Кимберлит назван по месторождению Кимберли.', 'Kimberlite is named after the Kimberley deposit.'],
              ['Алмаз — самый твёрдый минерал.', 'Diamond is the hardest mineral.']
            ],
            minerals: ['diamond', 'graphite'],
            rocks: ['peridotite'],
            testTopic: 'geography'
          },
          {
            id: 'salts',
            title: ['Соли и эвапориты', 'Salts and evaporites'],
            short: ['Галит, сильвин, гипс, карналлит.', 'Halite, sylvite, gypsum, carnallite.'],
            body: ['Соляные месторождения образуются при испарении морской воды в лагунах. Последовательность осаждения зависит от растворимости: сначала карбонаты, затем гипс, потом галит и калийные соли.', 'Salt deposits form by evaporation of seawater in lagoons. The precipitation sequence depends on solubility: carbonates first, then gypsum, then halite and potassium salts.'],
            facts: [
              ['Галит — главный источник поваренной соли.', 'Halite is the main source of table salt.'],
              ['Сильвин и карналлит — калийные удобрения.', 'Sylvite and carnallite are potassium fertilisers.']
            ],
            minerals: ['halite', 'sylvite', 'carnallite', 'gypsum', 'anhydrite'],
            rocks: ['rock-salt', 'gypsum-rock'],
            testTopic: 'geography'
          },
          {
            id: 'phosphates-ore',
            title: ['Фосфориты', 'Phosphorites'],
            short: ['Осадочные породы, богатые апатитом.', 'Sedimentary rocks rich in apatite.'],
            body: ['Фосфориты — осадочные породы с высоким содержанием фосфатов кальция. Их используют для производства удобрений и фосфорной кислоты.', 'Phosphorites are sedimentary rocks with a high content of calcium phosphates. They are used for fertilisers and phosphoric acid.'],
            facts: [
              ['Апатит — главный минерал фосфоритов.', 'Apatite is the main mineral of phosphorites.'],
              ['Фосфор необходим растениям.', 'Phosphorus is essential for plants.']
            ],
            minerals: ['apatite'],
            rocks: ['phosphorite'],
            testTopic: 'geography'
          }
        ]
      },
      {
        id: 'olympiad',
        title: ['Олимпиадный словарь', 'Olympiad glossary'],
        lead: ['Термины, которые часто встречаются в заданиях.', 'Terms often found in olympiad tasks.'],
        items: [
          {
            id: 'paragenesis',
            title: ['Парагенезис', 'Paragenesis'],
            short: ['Совместное образование минералов.', 'Minerals formed together.'],
            body: ['Парагенезис — закономерное совместное нахождение минералов, возникших в одних условиях. Парагенетические ассоциации помогают восстановить условия образования пород и руд.', 'Paragenesis is the regular co-occurrence of minerals formed under the same conditions. Paragenetic assemblages help reconstruct the conditions of rock and ore formation.'],
            facts: [
              ['Кварц + полевой шпат + слюда — типичная ассоциация гранита.', 'Quartz + feldspar + mica is a typical granite assemblage.'],
              ['Парагенезис важен при поиске руд.', 'Paragenesis is important in ore exploration.']
            ],
            testTopic: 'olympiad'
          },
          {
            id: 'pseudomorph',
            title: ['Псевдоморфоза', 'Pseudomorph'],
            short: ['Минерал в форме другого минерала.', 'A mineral in the shape of another mineral.'],
            body: ['Псевдоморфоза возникает, когда один минерал замещается другим, сохраняя внешнюю форму исходного. Пример — лимонит по пириту или кварц по древесине.', 'A pseudomorph forms when one mineral is replaced by another while keeping the original shape. Examples include limonite after pyrite and quartz after wood.'],
            facts: [
              ['Псевдоморфозы помогают понять последовательность процессов.', 'Pseudomorphs reveal the sequence of processes.'],
              ['Замещение может быть химическим или заполнением пустот.', 'Replacement may be chemical or cavity filling.']
            ],
            minerals: ['pyrite', 'limonite', 'quartz'],
            testTopic: 'olympiad'
          },
          {
            id: 'hypogene',
            title: ['Гипогенный и гипергенный', 'Hypogene and supergene'],
            short: ['Глубинный и поверхностный генезис.', 'Deep and near-surface origin.'],
            body: ['Гипогенные процессы идут на глубине за счёт внутренних источников, гипергенные — вблизи поверхности под действием воды, кислорода и организмов. Зона окисления сульфидных руд — типичный гипергенный пример.', 'Hypogene processes operate at depth from internal sources; supergene processes operate near the surface with water, oxygen and organisms. The oxidation zone of sulfide ores is a typical supergene example.'],
            facts: [
              ['Гипергенные минералы часто ярко окрашены.', 'Supergene minerals are often brightly coloured.'],
              ['Малахит и азурит — гипергенные.', 'Malachite and azurite are supergene.']
            ],
            minerals: ['malachite', 'azurite', 'limonite'],
            testTopic: 'olympiad'
          },
          {
            id: 'ore',
            title: ['Руда', 'Ore'],
            short: ['Порода или минерал, выгодные для добычи.', 'A rock or mineral profitable to mine.'],
            body: ['Руда — природное образование, из которого экономически выгодно извлекать металл или другое полезное вещество. Понятие зависит от технологий и цен.', 'Ore is a natural material from which a metal or other useful substance can be extracted economically. The concept depends on technology and prices.'],
            facts: [
              ['Бедные руды могут стать выгодными при росте цен.', 'Low-grade ores may become profitable when prices rise.'],
              ['Руда может быть минералом или горной породой.', 'Ore may be a mineral or a rock.']
            ],
            testTopic: 'olympiad'
          },
          {
            id: 'facies-term',
            title: ['Фация', 'Facies'],
            short: ['Обстановка осадконакопления или метаморфизма.', 'A depositional or metamorphic setting.'],
            body: ['В литологии фация — обстановка накопления осадка с характерным набором признаков. В метаморфизме фация — набор минералов, устойчивых при определённых давлении и температуре.', 'In sedimentology, a facies is a depositional setting with a characteristic set of features. In metamorphism, a facies is a mineral assemblage stable at given pressure and temperature.'],
            facts: [
              ['Морская и континентальная фации различаются по составу и текстурам.', 'Marine and continental facies differ in composition and texture.'],
              ['Фации помогают читать геологическую историю.', 'Facies help reconstruct geological history.']
            ],
            rocks: ['sandstone', 'limestone', 'shale'],
            testTopic: 'olympiad'
          },
          {
            id: 'stratigraphy-term',
            title: ['Стратиграфия', 'Stratigraphy'],
            short: ['Наука о последовательности слоёв.', 'The study of layer sequences.'],
            body: ['Стратиграфия устанавливает относительный возраст слоёв и их корреляцию. Основные принципы: суперпозиция, первичная горизонтальность, пересечение и фаунистическая последовательность.', 'Stratigraphy establishes the relative age of layers and their correlation. Key principles include superposition, original horizontality, cross-cutting relationships and faunal succession.'],
            facts: [
              ['Нижние слои обычно древнее верхних.', 'Lower layers are usually older than upper ones.'],
              ['Руководящие ископаемые помогают коррелировать разрезы.', 'Index fossils help correlate sections.']
            ],
            testTopic: 'geology'
          },
          {
            id: 'isotope',
            title: ['Изотопное датирование', 'Isotopic dating'],
            short: ['Абсолютный возраст по распаду изотопов.', 'Absolute age from isotope decay.'],
            body: ['Радиоизотопные методы основаны на постоянной скорости распада. Для разных интервалов используют уран-свинец, калий-аргон, рубидий-стронций и углерод-14.', 'Radiometric methods rely on constant decay rates. Uranium-lead, potassium-argon, rubidium-strontium and carbon-14 are used for different time ranges.'],
            facts: [
              ['Углерод-14 подходит для органики возрастом до десятков тысяч лет.', 'Carbon-14 works for organic material up to tens of thousands of years.'],
              ['Уран-свинец датирует древние породы.', 'Uranium-lead dates ancient rocks.']
            ],
            testTopic: 'olympiad'
          },
          {
            id: 'unconformity',
            title: ['Несогласие', 'Unconformity'],
            short: ['Перерыв в осадконакоплении.', 'A gap in sedimentation.'],
            body: ['Несогласие — поверхность, отражающая перерыв в накоплении осадков или размыв. Угловое несогласие показывает, что слои были наклонены и размыты до отложения новых.', 'An unconformity is a surface recording a break in sedimentation or erosion. Angular unconformity shows that layers were tilted and eroded before new deposition.'],
            facts: [
              ['Несогласия помогают восстановить тектоническую историю.', 'Unconformities help reconstruct tectonic history.'],
              ['На поверхности несогласия часто есть конгломерат или кора выветривания.', 'A conglomerate or weathering crust often marks the unconformity.']
            ],
            rocks: ['conglomerate', 'sandstone'],
            testTopic: 'geology'
          }
        ]
      },
      {
        id: 'properties',
        title: ['Свойства и диагностика', 'Properties and diagnostics'],
        lead: ['Признаки, которые проверяют в поле и под микроскопом.', 'Properties checked in the field and under the microscope.'],
        items: [
          {
            id: 'transparency',
            title: ['Прозрачность', 'Transparency'],
            short: ['Способность пропускать свет.', 'The ability to transmit light.'],
            body: ['Прозрачные минералы пропускают свет без рассеяния, просвечивающие рассеивают его, непрозрачные не пропускают. Прозрачность зависит от толщины образца и дефектов.', 'Transparent minerals transmit light clearly, translucent ones scatter it, opaque ones block it. Transparency depends on sample thickness and defects.'],
            facts: [
              ['Кварц, гипс и галит бывают прозрачными.', 'Quartz, gypsum and halite may be transparent.'],
              ['Пирит и галенит непрозрачны даже в тонких сколах.', 'Pyrite and galena are opaque even in thin chips.']
            ],
            minerals: ['quartz', 'gypsum', 'halite', 'pyrite'],
            testTopic: 'minerals'
          },
          {
            id: 'tenacity',
            title: ['Хрупкость, ковкость, упругость', 'Tenacity'],
            short: ['Как минерал ведёт себя при ударе и изгибе.', 'How a mineral behaves when struck or bent.'],
            body: ['Хрупкие минералы раскалываются, ковкие деформируются без раскола, упругие восстанавливают форму после изгиба. Эти свойства важны для диагностики.', 'Brittle minerals break, malleable ones deform without breaking, elastic ones recover after bending. These properties aid identification.'],
            facts: [
              ['Золото и медь ковки.', 'Gold and copper are malleable.'],
              ['Мусковит даёт упругие листы.', 'Muscovite gives elastic sheets.'],
              ['Пирит хрупок, хотя и похож на золото.', 'Pyrite is brittle even though it resembles gold.']
            ],
            minerals: ['gold', 'copper', 'muscovite', 'pyrite'],
            testTopic: 'minerals'
          },
          {
            id: 'piezo',
            title: ['Пьезоэлектричество', 'Piezoelectricity'],
            short: ['Электрический заряд при сжатии кристалла.', 'An electric charge under crystal compression.'],
            body: ['У некоторых кристаллов без центра симметрии при сжатии возникает электрический заряд. Кварц используют в пьезодатчиках и кварцевых часах.', 'Some crystals without a centre of symmetry develop an electric charge when compressed. Quartz is used in sensors and watches.'],
            facts: [
              ['Кварц — главный пьезоэлектрический минерал.', 'Quartz is the main piezoelectric mineral.'],
              ['Турмалин тоже проявляет пьезоэффект.', 'Tourmaline also shows the piezoelectric effect.']
            ],
            minerals: ['quartz', 'tourmaline'],
            testTopic: 'olympiad'
          },
          {
            id: 'radioactivity',
            title: ['Радиоактивность', 'Radioactivity'],
            short: ['Самопроизвольный распад ядер.', 'Spontaneous decay of atomic nuclei.'],
            body: ['Радиоактивные минералы содержат уран, торий или продукты их распада. Их нельзя хранить рядом с продуктами и детьми; работают с ними в перчатках и с дозиметром.', 'Radioactive minerals contain uranium, thorium or decay products. They must be stored away from food and children and handled with gloves and a dosimeter.'],
            facts: [
              ['Уранинит и монацит радиоактивны.', 'Uraninite and monazite are radioactive.'],
              ['Циркон может накапливать радиогенный свинец.', 'Zircon can accumulate radiogenic lead.']
            ],
            minerals: ['uraninite', 'monazite', 'zircon'],
            testTopic: 'olympiad'
          },
          {
            id: 'pleochroism',
            title: ['Плеохроизм', 'Pleochroism'],
            short: ['Изменение цвета при повороте кристалла.', 'Colour change when a crystal is rotated.'],
            body: ['В анизотропных окрашенных кристаллах свет разных направлений поглощается по-разному, поэтому цвет меняется при повороте. Плеохроизм хорошо виден у турмалина и кордиерита.', 'In anisotropic coloured crystals, light in different directions is absorbed differently, so colour changes on rotation. It is visible in tourmaline and cordierite.'],
            facts: [
              ['Кордиерит меняет цвет от синего к фиолетовому.', 'Cordierite shifts from blue to violet.'],
              ['Плеохроизм изучают в поляризационном микроскопе.', 'Pleochroism is studied in a polarising microscope.']
            ],
            minerals: ['tourmaline', 'cordierite', 'glaucophane'],
            testTopic: 'olympiad'
          },
          {
            id: 'taste',
            title: ['Вкус и запах', 'Taste and odour'],
            short: ['Старые полевые признаки, требующие осторожности.', 'Old field tests that require caution.'],
            body: ['Галит солёный, сильвин горько-солёный, некоторые глины дают «землистый» запах. Пробовать минералы на вкус опасно: среди них есть токсичные соединения.', 'Halite is salty, sylvite bitter-salty, and some clays have an earthy smell. Tasting minerals is dangerous because some are toxic.'],
            facts: [
              ['Сильвин токсичен — не пробовать!', 'Sylvite is toxic — do not taste it!'],
              ['Запах «тухлых яиц» даёт сероводород.', 'Hydrogen sulfide gives a rotten-egg smell.']
            ],
            minerals: ['halite', 'sylvite', 'sulfur'],
            testTopic: 'minerals'
          },
          {
            id: 'solubility',
            title: ['Растворимость', 'Solubility'],
            short: ['Способность растворяться в воде или кислоте.', 'The ability to dissolve in water or acid.'],
            body: ['Галит и сильвин хорошо растворимы в воде, гипс — ограниченно, кальцит растворяется в кислотах. Растворимость определяет образование эвапоритов и карста.', 'Halite and sylvite dissolve readily in water, gypsum partly, calcite in acids. Solubility controls evaporite and karst formation.'],
            facts: [
              ['Галит растворяется быстрее гипса.', 'Halite dissolves faster than gypsum.'],
              ['Карбонаты растворяются в кислых водах.', 'Carbonates dissolve in acidic waters.']
            ],
            minerals: ['halite', 'gypsum', 'calcite'],
            testTopic: 'minerals'
          },
          {
            id: 'conductivity',
            title: ['Электропроводность', 'Electrical conductivity'],
            short: ['Металлы и графит проводят ток.', 'Metals and graphite conduct current.'],
            body: ['Металлические самородные элементы, сульфиды и графит проводят электричество, большинство силикатов — нет. Это используют в электронике и при поиске руд.', 'Native metals, sulfides and graphite conduct electricity; most silicates do not. This is used in electronics and exploration.'],
            facts: [
              ['Графит — проводник среди минералов.', 'Graphite is a mineral conductor.'],
              ['Медь и серебро — лучшие проводники.', 'Copper and silver are excellent conductors.']
            ],
            minerals: ['graphite', 'copper', 'pyrite'],
            testTopic: 'minerals'
          }
        ]
      },
      {
        id: 'rock-class',
        title: ['Классификация пород', 'Rock classification'],
        lead: ['Как породы делят по составу, происхождению и текстуре.', 'How rocks are divided by composition, origin and texture.'],
        items: [
          {
            id: 'rock-acidity',
            title: ['Кислые, средние, основные, ультраосновные', 'Acidic, intermediate, basic, ultrabasic'],
            short: ['Классификация магматических пород по SiO₂.', 'Igneous classification by SiO₂.'],
            body: ['Кислые породы содержат более 65% SiO₂, средние — 52–65%, основные — 45–52%, ультраосновные — менее 45%. С ростом основности растёт доля железа и магния.', 'Acidic rocks contain over 65% SiO₂, intermediate 52–65%, basic 45–52%, ultrabasic below 45%. Iron and magnesium increase with basicity.'],
            facts: [
              ['Гранит — кислая порода, базальт — основная.', 'Granite is acidic; basalt is basic.'],
              ['Перидотит — ультраосновная порода.', 'Peridotite is ultrabasic.']
            ],
            rocks: ['granite', 'rhyolite', 'basalt', 'peridotite'],
            testTopic: 'rocks'
          },
          {
            id: 'effusive-intrusive',
            title: ['Эффузивные и интрузивные', 'Extrusive and intrusive'],
            short: ['Глубинные и поверхностные магматические породы.', 'Deep-seated and surface igneous rocks.'],
            body: ['Интрузивные породы застывают на глубине и обычно крупнозернистые. Эффузивные изливаются на поверхность, остывают быстро и часто мелкозернистые или стекловатые.', 'Intrusive rocks solidify at depth and are usually coarse-grained. Extrusive rocks erupt at the surface, cool quickly and are often fine-grained or glassy.'],
            facts: [
              ['Гранит — интрузивный аналог риолита.', 'Granite is the intrusive equivalent of rhyolite.'],
              ['Базальт — эффузивная порода.', 'Basalt is extrusive.']
            ],
            rocks: ['granite', 'rhyolite', 'basalt', 'obsidian', 'gabbro'],
            testTopic: 'rocks'
          },
          {
            id: 'pyroclastic',
            title: ['Пирокластические породы', 'Pyroclastic rocks'],
            short: ['Из обломков и пепла вулканов.', 'From volcanic fragments and ash.'],
            body: ['При взрывных извержениях образуются пепел, лапилли и вулканические бомбы. После уплотнения они дают туфы, туфобрекчии и игнимбриты.', 'Explosive eruptions produce ash, lapilli and volcanic bombs. After compaction they form tuffs, tuff breccias and ignimbrites.'],
            facts: [
              ['Вулканический туф — сцементированный пепел.', 'Volcanic tuff is cemented ash.'],
              ['Пемза — вспененное вулканическое стекло.', 'Pumice is foamed volcanic glass.']
            ],
            rocks: ['tuff', 'pumice', 'obsidian', 'andesite'],
            testTopic: 'rocks'
          },
          {
            id: 'clastic-size',
            title: ['Обломочные породы по размеру зёрен', 'Clastic rocks by grain size'],
            short: ['Галька, песок, ил, глина.', 'Pebbles, sand, silt, clay.'],
            body: ['Конгломераты и брекчии сложены галькой и обломками, песчаники — зёрнами 0,1–2 мм, алевролиты — 0,01–0,1 мм, аргиллиты и mudstone — ещё более тонким материалом.', 'Conglomerates and breccias consist of pebbles and fragments, sandstones of 0.1–2 mm grains, siltstones of 0.01–0.1 mm, and mudstones of still finer material.'],
            facts: [
              ['Окатанная галька — конгломерат, угловатая — брекчия.', 'Rounded pebbles form conglomerate; angular ones form breccia.'],
              ['Песчаник можно узнать по видимым зёрнам.', 'Sandstone is recognised by visible grains.']
            ],
            rocks: ['conglomerate', 'breccia', 'sandstone', 'siltstone', 'mudstone'],
            testTopic: 'rocks'
          },
          {
            id: 'carbonate-rocks',
            title: ['Карбонатные породы', 'Carbonate rocks'],
            short: ['Известняк, доломит, мел, мрамор.', 'Limestone, dolostone, chalk, marble.'],
            body: ['Карбонатные породы сложены кальцитом и доломитом. Известняк вскипает с HCl, доломит — слабее; мрамор — метаморфизованный известняк.', 'Carbonate rocks consist of calcite and dolomite. Limestone fizzes with HCl, dolomite less so; marble is metamorphosed limestone.'],
            facts: [
              ['Мел — мягкий биогенный известняк.', 'Chalk is a soft biogenic limestone.'],
              ['Доломит менее растворим, чем кальцит.', 'Dolomite is less soluble than calcite.']
            ],
            rocks: ['limestone', 'dolostone', 'chalk', 'marble'],
            testTopic: 'rocks'
          },
          {
            id: 'siliceous-rocks',
            title: ['Кремнистые породы', 'Siliceous rocks'],
            short: ['Кремень, кварцит, диатомит.', 'Chert, quartzite, diatomite.'],
            body: ['Кремнистые породы богаты SiO₂. Кремень и диатомит образуются из кремнёвых скелетов и растворов, кварцит — при метаморфизме песчаника.', 'Siliceous rocks are rich in SiO₂. Chert and diatomite form from silica skeletons and solutions; quartzite forms by metamorphism of sandstone.'],
            facts: [
              ['Диатомит сложен панцирями диатомей.', 'Diatomite consists of diatom frustules.'],
              ['Кварцит твёрже стекла.', 'Quartzite is harder than glass.']
            ],
            rocks: ['chert', 'quartzite', 'diatomite'],
            testTopic: 'rocks'
          },
          {
            id: 'clay-rocks',
            title: ['Глинистые породы', 'Clay rocks'],
            short: ['Аргиллит, mudstone, каолин.', 'Mudstone, shale, kaolin.'],
            body: ['Глинистые породы сложены частицами меньше 0,01 мм. Они пластичны во влажном состоянии, а при уплотнении превращаются в аргиллиты и сланцы.', 'Clay rocks consist of particles finer than 0.01 mm. They are plastic when wet and become mudstones and shales when compacted.'],
            facts: [
              ['Каолин — продукт выветривания полевых шпатов.', 'Kaolin is a weathering product of feldspars.'],
              ['Сланец — метаморфизованная глинистая порода.', 'Slate is metamorphosed clay rock.']
            ],
            rocks: ['shale', 'mudstone', 'kaolin', 'slate'],
            testTopic: 'rocks'
          },
          {
            id: 'evaporite-rocks',
            title: ['Эвапориты', 'Evaporites'],
            short: ['Соли, выпавшие при испарении воды.', 'Salts precipitated by evaporation.'],
            body: ['При испарении морской воды сначала осаждаются карбонаты, затем гипс, потом галит и калийные соли. Так возникают каменная соль, гипс и сильвинит.', 'Evaporating seawater precipitates carbonates first, then gypsum, then halite and potassium salts. This forms rock salt, gypsum and sylvinite.'],
            facts: [
              ['Галит и гипс — типичные эвапориты.', 'Halite and gypsum are typical evaporites.'],
              ['Калийные соли используют как удобрения.', 'Potassium salts are used as fertilisers.']
            ],
            rocks: ['rock-salt', 'gypsum-rock'],
            minerals: ['halite', 'gypsum', 'sylvite'],
            testTopic: 'rocks'
          }
        ]
      },
      {
        id: 'weathering-2',
        title: ['Выветривание и осадки', 'Weathering and sediments'],
        lead: ['Как порода разрушается, переносится и превращается в осадок.', 'How rock breaks down, moves and becomes sediment.'],
        items: [
          {
            id: 'frost',
            title: ['Морозное выветривание', 'Frost weathering'],
            short: ['Вода в трещинах расширяется при замерзании.', 'Water expands in cracks when it freezes.'],
            body: ['Вода проникает в трещины, замерзает и увеличивается в объёме примерно на 9%. Повторяющиеся циклы расклинивают породу и дают обломки.', 'Water enters cracks, freezes and expands by about 9%. Repeated cycles wedge the rock apart.'],
            facts: [
              ['Особенно активно в горах и полярных районах.', 'Most active in mountains and polar regions.'],
              ['Продукт — угловатый щебень и глыбы.', 'The product is angular rubble and blocks.']
            ],
            testTopic: 'geology'
          },
          {
            id: 'insolation',
            title: ['Температурное выветривание', 'Thermal weathering'],
            short: ['Расширение и сжатие при нагреве и охлаждении.', 'Expansion and contraction during heating and cooling.'],
            body: ['Резкие суточные перепады температуры вызывают неравномерное расширение минералов. В пустынях так образуются шелушение и отдельность.', 'Sharp daily temperature changes cause uneven mineral expansion. In deserts this produces exfoliation and jointing.'],
            facts: [
              ['В пустынях велики суточные перепады.', 'Deserts have large daily temperature swings.'],
              ['Шелушение отслаивает корку породы.', 'Exfoliation peels off rock crusts.']
            ],
            testTopic: 'geology'
          },
          {
            id: 'salt-weathering',
            title: ['Солевое выветривание', 'Salt weathering'],
            short: ['Кристаллы соли разрывают поры.', 'Salt crystals burst pores.'],
            body: ['В прибрежных и аридных районах соли кристаллизуются в порах породы и разрывают её. Так разрушаются памятники и скалы.', 'In coastal and arid areas salts crystallise in pores and break rock. This damages monuments and cliffs.'],
            facts: [
              ['Соль особенно опасна для известняка.', 'Salt is especially damaging to limestone.'],
              ['Процесс усиливается при высыхании.', 'The process intensifies on drying.']
            ],
            testTopic: 'geology'
          },
          {
            id: 'hydrolysis',
            title: ['Гидролиз', 'Hydrolysis'],
            short: ['Вода разрушает силикаты.', 'Water breaks down silicates.'],
            body: ['При гидролизе полевые шпаты и слюды теряют щелочи и превращаются в глинистые минералы. Так образуются каолинит и глинистые коры выветривания.', 'During hydrolysis feldspars and micas lose alkalis and become clay minerals. This produces kaolinite and clayey weathering crusts.'],
            facts: [
              ['Полевой шпат → каолинит.', 'Feldspar → kaolinite.'],
              ['Гидролиз особенно активен во влажном климате.', 'Hydrolysis is most active in humid climates.']
            ],
            minerals: ['orthoclase', 'plagioclase', 'kaolinite', 'muscovite'],
            rocks: ['granite', 'kaolin'],
            testTopic: 'geology'
          },
          {
            id: 'oxidation',
            title: ['Окисление', 'Oxidation'],
            short: ['Кислород меняет сульфиды и железо.', 'Oxygen alters sulfides and iron.'],
            body: ['Пирит и другие сульфиды при доступе кислорода и воды окисляются, дают кислоты и вторичные минералы. Железо переходит в гётит и лимонит.', 'Pyrite and other sulfides oxidise with oxygen and water, producing acids and secondary minerals. Iron becomes goethite and limonite.'],
            facts: [
              ['Пирит окисляется до ярозита.', 'Pyrite oxidises to jarosite.'],
              ['Бурые оксиды железа — признак зоны окисления.', 'Brown iron oxides mark the oxidation zone.']
            ],
            minerals: ['pyrite', 'goethite', 'limonite', 'hematite', 'jarosite'],
            testTopic: 'geology'
          },
          {
            id: 'karst',
            title: ['Карст', 'Karst'],
            short: ['Растворение карбонатов водой.', 'Dissolution of carbonates by water.'],
            body: ['Углекислая вода растворяет известняк и гипс, образуя пещеры, воронки, полья и подземные реки. Карстовые формы типичны для Кавказа, Крыма и Урала.', 'Carbonated water dissolves limestone and gypsum, forming caves, sinkholes, poljes and underground rivers. Karst is typical of the Caucasus, Crimea and the Urals.'],
            facts: [
              ['Сталактиты и сталагмиты растут из растворов.', 'Stalactites and stalagmites grow from solutions.'],
              ['Карст опасен для строительства.', 'Karst is hazardous for construction.']
            ],
            minerals: ['calcite'],
            rocks: ['limestone', 'gypsum-rock'],
            testTopic: 'geology'
          },
          {
            id: 'laterite',
            title: ['Латерит и боксит', 'Laterite and bauxite'],
            short: ['Остаточное накопление оксидов в тропиках.', 'Residual oxide accumulation in the tropics.'],
            body: ['Во влажных тропиках дожди выносят кремний и щелочи, а железо и алюминий остаются. Так образуются латериты и бокситы — сырьё для алюминия.', 'In humid tropics, rain leaches silica and alkalis while iron and aluminium remain. This forms laterites and bauxite, the aluminium ore.'],
            facts: [
              ['Боксит — не минерал, а порода.', 'Bauxite is a rock, not a mineral.'],
              ['Латерит бывает железистым и алюминиевым.', 'Laterite may be iron-rich or aluminium-rich.']
            ],
            rocks: ['bauxite'],
            minerals: ['goethite', 'kaolinite'],
            testTopic: 'geography'
          },
          {
            id: 'weathering-crust',
            title: ['Кора выветривания', 'Weathering crust'],
            short: ['Зона изменённых пород у поверхности.', 'A zone of altered rock near the surface.'],
            body: ['Кора выветривания — рыхлый или изменённый слой, возникший на месте разрушенной породы. В ней накапливаются глины, оксиды железа, бокситы и россыпные минералы.', 'A weathering crust is a loose or altered layer formed in place from broken rock. It concentrates clays, iron oxides, bauxite and placer minerals.'],
            facts: [
              ['Мощность коры достигает десятков метров.', 'The crust can be tens of metres thick.'],
              ['По коре выветривания ищут бокситы и каолин.', 'Weathering crusts are explored for bauxite and kaolin.']
            ],
            rocks: ['kaolin', 'bauxite'],
            minerals: ['kaolinite', 'montmorillonite', 'goethite'],
            testTopic: 'geology'
          },
          {
            id: 'eluvium',
            title: ['Элювий, коллювий, делювий', 'Eluvium, colluvium, deluvium'],
            short: ['Осадки, оставшиеся на месте или смещённые.', 'Sediments left in place or moved downslope.'],
            body: ['Элювий остаётся на месте выветривания, коллювий смещается по склону под действием силы тяжести, делювий смывается дождевыми и талыми водами.', 'Eluvium stays where weathering occurred, colluvium moves downslope by gravity, and deluvium is washed down by rain and meltwater.'],
            facts: [
              ['Элювий связан с корой выветривания.', 'Eluvium is linked to the weathering crust.'],
              ['Делювий образует шлейфы у подножий.', 'Deluvium forms aprons at slope foots.']
            ],
            testTopic: 'geology'
          },
          {
            id: 'alluvium',
            title: ['Аллювий', 'Alluvium'],
            short: ['Речные отложения.', 'River deposits.'],
            body: ['Аллювий накапливается в руслах, поймах и дельтах. Он сортирован по размеру: галечники в русле, пески на пойме, глины в старицах.', 'Alluvium accumulates in channels, floodplains and deltas. It is sorted by size: gravel in channels, sand on floodplains, clay in oxbows.'],
            facts: [
              ['Россыпи золота и алмазов связаны с аллювием.', 'Gold and diamond placers are linked to alluvium.'],
              ['Аллювий — важный источник строительного песка.', 'Alluvium is a major source of construction sand.']
            ],
            rocks: ['sandstone', 'conglomerate'],
            minerals: ['gold', 'diamond', 'quartz'],
            testTopic: 'geology'
          },
          {
            id: 'moraine',
            title: ['Морена и тиллит', 'Moraine and tillite'],
            short: ['Несортированные ледниковые отложения.', 'Unsorted glacial deposits.'],
            body: ['Ледник переносит обломки разного размера и не сортирует их. После уплотнения морена превращается в тиллит — плотную породу с хаотичными обломками.', 'A glacier carries fragments of all sizes without sorting them. After compaction, moraine becomes tillite, a dense rock with chaotic fragments.'],
            facts: [
              ['Тиллит — ископаемая морена.', 'Tillite is fossil moraine.'],
              ['Ледниковые обломки часто имеют штриховку.', 'Glacial clasts are often striated.']
            ],
            rocks: ['tillite', 'conglomerate'],
            testTopic: 'geology'
          },
          {
            id: 'loess-term',
            title: ['Лёсс', 'Loess'],
            short: ['Слежавшаяся ветровая пыль.', 'Compacted wind-blown dust.'],
            body: ['Лёсс — светло-жёлтая пористая порода из пыли, принесённой ветром. Он образует мощные толщи в Китае, Европе и на юге России.', 'Loess is a pale yellow porous rock made of wind-blown dust. It forms thick deposits in China, Europe and southern Russia.'],
            facts: [
              ['Лёсс плодороден и даёт хорошие почвы.', 'Loess is fertile and forms good soils.'],
              ['В лёссе часто видны вертикальные пустоты.', 'Loess often shows vertical pores.']
            ],
            rocks: ['loess'],
            minerals: ['quartz', 'calcite', 'kaolinite'],
            testTopic: 'geology'
          }
        ]
      },
      {
        id: 'tectonics',
        title: ['Тектоника', 'Tectonics'],
        lead: ['Движения литосферных плит и структуры, которые они создают.', 'Plate motions and the structures they create.'],
        items: [
          {
            id: 'spreading',
            title: ['Спрединг', 'Seafloor spreading'],
            short: ['Раздвижение плит в срединно-океанических хребтах.', 'Plates move apart at mid-ocean ridges.'],
            body: ['В срединно-океанических хребтах мантия поднимается, плавится и образует новую океаническую кору. Плиты раздвигаются, а молодая кора наращивается по обе стороны хребта.', 'At mid-ocean ridges mantle rises, melts and forms new oceanic crust. Plates move apart and young crust grows on both sides of the ridge.'],
            facts: [
              ['Спрединг открывает океаны.', 'Spreading opens ocean basins.'],
              ['С базальтами хребтов связаны гидротермальные источники.', 'Basalts of the ridges host hydrothermal vents.']
            ],
            rocks: ['basalt', 'peridotite'],
            testTopic: 'geology'
          },
          {
            id: 'subduction',
            title: ['Субдукция', 'Subduction'],
            short: ['Погружение океанической плиты в мантию.', 'An oceanic plate sinks into the mantle.'],
            body: ['При субдукции более тяжёлая океаническая плита уходит под другую. Возникают глубоководные желоба, вулканы, землетрясения и высокобарические породы.', 'In subduction a denser oceanic plate sinks beneath another. This creates trenches, volcanoes, earthquakes and high-pressure rocks.'],
            facts: [
              ['Субдукция рождает островные дуги.', 'Subduction produces island arcs.'],
              ['С ней связаны глаукофановые сланцы и эклогиты.', 'Blueschists and eclogites form in subduction zones.']
            ],
            rocks: ['blueschist', 'eclogite', 'andesite'],
            minerals: ['glaucophane'],
            testTopic: 'geology'
          },
          {
            id: 'rifting',
            title: ['Рифтинг', 'Rifting'],
            short: ['Растяжение и раскалывание континента.', 'Extension and splitting of a continent.'],
            body: ['При рифтинге литосфера растягивается, образуются грабены и вулканы. Если рифт развивается дальше, на его месте может возникнуть океан.', 'During rifting the lithosphere stretches, forming grabens and volcanoes. If rifting continues, an ocean may open.'],
            facts: [
              ['Байкал — пример континентального рифта.', 'Lake Baikal is a continental rift.'],
              ['Рифты сопровождаются базальтовым вулканизмом.', 'Rifts are accompanied by basaltic volcanism.']
            ],
            rocks: ['basalt', 'rhyolite'],
            testTopic: 'geology'
          },
          {
            id: 'transform',
            title: ['Трансформные разломы', 'Transform faults'],
            short: ['Горизонтальное смещение плит.', 'Horizontal plate displacement.'],
            body: ['Трансформные разломы соединяют segments хребтов и желобов. Плиты скользят друг относительно друга, вызывая землетрясения.', 'Transform faults link ridge and trench segments. Plates slide past each other, causing earthquakes.'],
            facts: [
              ['Разлом Сан-Андреас — знаменитый трансформ.', 'The San Andreas Fault is a famous transform.'],
              ['В зонах трения образуются милониты.', 'Mylonites form in shear zones.']
            ],
            rocks: ['mylonite'],
            testTopic: 'geology'
          },
          {
            id: 'folding',
            title: ['Складки', 'Folds'],
            short: ['Изгибы слоёв при сжатии.', 'Bends in layers under compression.'],
            body: ['Складки образуются при сжатии слоистых толщ. Антиклинали выпуклы вверх, синклинали — вниз; их крылья и замки видны на геологических картах.', 'Folds form when layered rocks are compressed. Anticlines arch upward, synclines downward; their limbs and hinges appear on geological maps.'],
            facts: [
              ['Складки характерны для складчатых поясов.', 'Folds are typical of orogenic belts.'],
              ['По замкам складок ищут нефть и газ.', 'Oil and gas are sought in fold hinges.']
            ],
            rocks: ['sandstone', 'limestone', 'shale'],
            testTopic: 'geology'
          },
          {
            id: 'faults',
            title: ['Разломы', 'Faults'],
            short: ['Разрывы со смещением блоков.', 'Fractures with displaced blocks.'],
            body: ['Разломы бывают сбросовыми, взбросовыми и сдвиговыми. По ним поднимаются гидротермальные растворы, а в зонах дробления образуются брекчии и милониты.', 'Faults may be normal, reverse or strike-slip. Hydrothermal fluids rise along them, and breccias and mylonites form in damage zones.'],
            facts: [
              ['Сброс образуется при растяжении.', 'Normal faults form under extension.'],
              ['Взброс — при сжатии.', 'Reverse faults form under compression.']
            ],
            rocks: ['breccia', 'mylonite'],
            testTopic: 'geology'
          },
          {
            id: 'orogeny',
            title: ['Орогенез', 'Orogeny'],
            short: ['Горообразование при столкновении плит.', 'Mountain building during plate collision.'],
            body: ['Орогенез сопровождается складчатостью, надвигами, метаморфизмом и гранитизацией. Так возникают горные пояса, например Альпы, Гималаи и Урал.', 'Orogeny involves folding, thrusting, metamorphism and granitisation. It builds mountain belts such as the Alps, Himalayas and Urals.'],
            facts: [
              ['Гималаи растут при столкновении Индии и Евразии.', 'The Himalayas grow as India collides with Eurasia.'],
              ['С орогенезом связаны граниты и гнейсы.', 'Orogeny produces granites and gneisses.']
            ],
            rocks: ['granite', 'gneiss', 'migmatite'],
            testTopic: 'geology'
          },
          {
            id: 'platform',
            title: ['Платформа и щит', 'Platform and shield'],
            short: ['Устойчивые участки континентальной коры.', 'Stable parts of continental crust.'],
            body: ['Платформа — древний устойчивый блок с осадочным чехлом. Щит — часть платформы, где фундамент выходит на поверхность и нет мощного чехла.', 'A platform is an ancient stable block with a sedimentary cover. A shield is a platform area where the basement crops out.'],
            facts: [
              ['Балтийский щит — пример щита.', 'The Baltic Shield is an example.'],
              ['На платформах накапливаются осадочные толщи.', 'Sedimentary sequences accumulate on platforms.']
            ],
            rocks: ['gneiss', 'granite', 'sandstone'],
            testTopic: 'geography'
          }
        ]
      },
      {
        id: 'geochem',
        title: ['Геохимия и поиски', 'Geochemistry and exploration'],
        lead: ['Как элементы распределяются и как по ним ищут месторождения.', 'How elements distribute and how deposits are found.'],
        items: [
          {
            id: 'bowen',
            title: ['Ряд Боуэна', 'Bowen’s reaction series'],
            short: ['Порядок кристаллизации минералов из магмы.', 'The order minerals crystallise from magma.'],
            body: ['Сначала из магмы кристаллизуются оливин и пироксен, затем амфибол и биотит, позже полевые шпаты и кварц. Поэтому кислые породы богаты кварцем и полевыми шпатами.', 'Olivine and pyroxene crystallise first, then amphibole and biotite, later feldspars and quartz. That is why acidic rocks are rich in quartz and feldspar.'],
            facts: [
              ['Оливин — первый в ряду.', 'Olivine is first in the series.'],
              ['Кварц кристаллизуется последним.', 'Quartz crystallises last.']
            ],
            minerals: ['olivine', 'augite', 'hornblende', 'biotite', 'orthoclase', 'quartz'],
            testTopic: 'olympiad'
          },
          {
            id: 'clarke',
            title: ['Кларки элементов', 'Elemental abundances'],
            short: ['Средние содержания элементов в земной коре.', 'Average element contents in the crust.'],
            body: ['Кларк — среднее содержание химического элемента в земной коре. Кислород и кремний слагают большую часть коры, а многие металлы встречаются в тысячных долях процента.', 'A Clarke is the average abundance of an element in the crust. Oxygen and silicon dominate, while many metals occur in thousandths of a percent.'],
            facts: [
              ['Кислород — самый распространённый элемент коры.', 'Oxygen is the most abundant crustal element.'],
              ['Кремний и алюминий следуют за ним.', 'Silicon and aluminium follow.']
            ],
            testTopic: 'olympiad'
          },
          {
            id: 'ree',
            title: ['Редкоземельные элементы', 'Rare-earth elements'],
            short: ['Лантаноиды и иттрий в минералах.', 'Lanthanides and yttrium in minerals.'],
            body: ['Редкоземельные элементы концентрируются в монаците, ксенотиме, бастнезите и карбонатитах. Они нужны для магнитов, люминофоров и электроники.', 'Rare-earth elements concentrate in monazite, xenotime, bastnäsite and carbonatites. They are used in magnets, phosphors and electronics.'],
            facts: [
              ['Монацит — важный источник редких земель.', 'Monazite is a key rare-earth source.'],
              ['Карбонатиты дают ниобий и редкие земли.', 'Carbonatites supply niobium and rare earths.']
            ],
            minerals: ['monazite', 'xenotime'],
            rocks: ['carbonatite'],
            testTopic: 'geography'
          },
          {
            id: 'index-minerals',
            title: ['Индекс-минералы метаморфизма', 'Metamorphic index minerals'],
            short: ['Минералы-индикаторы давления и температуры.', 'Minerals indicating pressure and temperature.'],
            body: ['Кианит, андалузит и силлиманит — полиморфы Al₂SiO₅, устойчивые при разных P–T условиях. По ним определяют глубину и температуру метаморфизма.', 'Kyanite, andalusite and sillimanite are Al₂SiO₅ polymorphs stable at different P–T conditions. They reveal metamorphic depth and temperature.'],
            facts: [
              ['Кианит — высокое давление.', 'Kyanite indicates high pressure.'],
              ['Андалузит — низкое давление.', 'Andalusite indicates low pressure.'],
              ['Силлиманит — высокую температуру.', 'Sillimanite indicates high temperature.']
            ],
            minerals: ['kyanite', 'andalusite', 'sillimanite', 'staurolite', 'almandine'],
            rocks: ['gneiss', 'schist', 'hornfels'],
            testTopic: 'olympiad'
          },
          {
            id: 'gossan',
            title: ['Железная шляпа (госсан)', 'Gossan'],
            short: ['Окисленная верхушка сульфидной залежи.', 'The oxidised top of a sulfide deposit.'],
            body: ['Над сульфидными рудами образуется бурая «железная шляпа» из оксидов железа. По её составу геологи ищут медные, свинцовые и цинковые залежи.', 'A brown iron cap of oxides forms above sulfide ores. Its composition guides exploration for copper, lead and zinc deposits.'],
            facts: [
              ['Госсан сложен гётитом и лимонитом.', 'Gossan consists of goethite and limonite.'],
              ['Под госсаном часто скрыта сульфидная руда.', 'Sulfide ore often lies beneath the gossan.']
            ],
            minerals: ['goethite', 'limonite', 'hematite'],
            testTopic: 'geography'
          },
          {
            id: 'oxidation-zone',
            title: ['Зона окисления', 'Oxidation zone'],
            short: ['Верхняя часть рудной залежи.', 'The upper part of an ore body.'],
            body: ['В зоне окисления сульфиды разрушаются кислородом и водой. Здесь образуются яркие вторичные минералы: малахит, азурит, куприт, церуссит.', 'In the oxidation zone sulfides break down under oxygen and water. Bright secondary minerals form: malachite, azurite, cuprite and cerussite.'],
            facts: [
              ['Малахит и азурит — вторичные.', 'Malachite and azurite are secondary.'],
              ['Зона окисления лежит выше уровня грунтовых вод.', 'The oxidation zone lies above the water table.']
            ],
            minerals: ['malachite', 'azurite', 'cuprite', 'cerussite'],
            testTopic: 'geography'
          },
          {
            id: 'cementation-zone',
            title: ['Зона цементации', 'Cementation zone'],
            short: ['Обогащение руды ниже уровня вод.', 'Ore enrichment below the water table.'],
            body: ['Ниже зоны окисления растворы осаждают вторичные сульфиды, образуя богатую зону цементации. Здесь накапливаются халькозин, борнит и ковеллин.', 'Below the oxidation zone, solutions deposit secondary sulfides, forming a rich cementation zone. Chalcocite, bornite and covellite accumulate here.'],
            facts: [
              ['Халькозин содержит до 80% меди.', 'Chalcocite contains up to 80% copper.'],
              ['Зона цементации повышает ценность месторождения.', 'The cementation zone raises deposit value.']
            ],
            minerals: ['chalcocite', 'bornite', 'covellite'],
            testTopic: 'geography'
          },
          {
            id: 'geothermobarometry',
            title: ['Геотермобарометрия', 'Geothermobarometry'],
            short: ['Оценка P и T по составу минералов.', 'Estimating P and T from mineral compositions.'],
            body: ['Состав сосуществующих минералов зависит от давления и температуры. По гранат-пироксеновым или полевошпатовым равновесиям оценивают условия метаморфизма.', 'The composition of coexisting minerals depends on pressure and temperature. Garnet-pyroxene or feldspar equilibria are used to estimate metamorphic conditions.'],
            facts: [
              ['Гранат и пироксен — классическая пара.', 'Garnet and pyroxene are a classic pair.'],
              ['Метод требует равновесия минералов.', 'The method requires equilibrium.']
            ],
            minerals: ['almandine', 'augite', 'kyanite'],
            rocks: ['eclogite', 'gneiss'],
            testTopic: 'olympiad'
          }
        ]
      },
      {
        id: 'olympiad-extra',
        title: ['Реки, масштабы и разломы', 'Rivers, scales and faults'],
        lead: ['Темы школьных олимпиад: работа реки, выветривание, разломы, время и масштаб.', 'School olympiad topics: rivers, weathering, faults, time and scale.'],
        items: [
          {
            id: 'map-scale',
            title: ['Масштаб карты', 'Map scale'],
            short: ['Во сколько раз уменьшено изображение.', 'How much the map is reduced.'],
            definition: ['Масштаб — отношение длины на карте к длине на местности.', 'Scale is the ratio of map distance to ground distance.'],
            body: ['Численный масштаб 1:100 000 означает, что 1 см на карте равен 100 000 см = 1 км на местности. Чем меньше знаменатель, тем крупнее масштаб и подробнее карта.', 'A scale of 1:100,000 means 1 cm on the map equals 100,000 cm = 1 km on the ground. A smaller denominator means a larger scale and a more detailed map.'],
            facts: [
              ['1:25 000 крупнее, чем 1:100 000.', '1:25,000 is larger than 1:100,000.'],
              ['В 1 см 5 км — это численный масштаб 1:500 000.', '1 cm to 5 km is a scale of 1:500,000.']
            ],
            testTopic: 'geography'
          },
          {
            id: 'time-scale',
            title: ['Геохронологическая шкала', 'Geological time scale'],
            short: ['Эры и периоды истории Земли.', 'Eras and periods of Earth history.'],
            definition: ['Геохронологическая шкала — упорядоченная последовательность эр и периодов.', 'The geological time scale is the ordered sequence of eras and periods.'],
            body: ['Основные эры: архей, протерозой, палеозой, мезозой, кайнозой. Палеозой includes кембрий, ордовик, силур, девон, карбон и пермь; мезозой — триас, юра, мел; кайнозой — палеоген, неоген, четвертичный.', 'The main eras are Archaean, Proterozoic, Palaeozoic, Mesozoic and Cenozoic. The Palaeozoic includes Cambrian, Ordovician, Silurian, Devonian, Carboniferous and Permian; the Mesozoic includes Triassic, Jurassic and Cretaceous; the Cenozoic includes Palaeogene, Neogene and Quaternary.'],
            facts: [
              ['Динозавры вымерли на границе мела и палеогена около 66 млн лет назад.', 'Dinosaurs died out at the Cretaceous–Palaeogene boundary about 66 million years ago.'],
              ['Каменноугольный период называют карбоном.', 'The Carboniferous period is called Carbon.']
            ],
            testTopic: 'geology'
          },
          {
            id: 'river-work',
            title: ['Работа реки', 'River work'],
            short: ['Эрозия, перенос и аккумуляция.', 'Erosion, transport and deposition.'],
            definition: ['Работа реки — разрушение, перенос и отложение материала водным потоком.', 'River work is the erosion, transport and deposition of material by flowing water.'],
            body: ['Молодая река врезается вниз (глубинная эрозия), зрелая расширяет долину (боковая эрозия), старая накапливает аллювий. В русле откладываются галечники, на пойме — пески и глины.', 'A young river cuts down (vertical erosion), a mature river widens its valley (lateral erosion), and an old river deposits alluvium. Gravel collects in the channel; sand and clay on the floodplain.'],
            facts: [
              ['Глубинная эрозия преобладает на молодой стадии.', 'Vertical erosion dominates in the young stage.'],
              ['Аллювий — отложения постоянных водотоков.', 'Alluvium is deposited by permanent watercourses.']
            ],
            testTopic: 'geology'
          },
          {
            id: 'river-valley',
            title: ['Речная долина', 'River valley'],
            short: ['Русло, пойма, террасы.', 'Channel, floodplain, terraces.'],
            definition: ['Речная долина — вытянутое понижение, созданное рекой.', 'A river valley is an elongated depression carved by a river.'],
            body: ['Основные части долины: русло, пойма и террасы. Конус выноса — не часть долины, а форма у устья оврага или притока.', 'The main parts are the channel, floodplain and terraces. An alluvial fan is not a valley part; it forms at a gully or tributary mouth.'],
            facts: [
              ['Пойма заливается в половодье.', 'The floodplain is flooded during high water.'],
              ['Террасы — древние уровни поймы.', 'Terraces are former floodplain levels.']
            ],
            rocks: ['sandstone', 'conglomerate'],
            testTopic: 'geology'
          },
          {
            id: 'alluvium-precise',
            title: ['Аллювий', 'Alluvium'],
            short: ['Речные отложения в долине.', 'River deposits in a valley.'],
            definition: ['Аллювий — отложения постоянных водотоков: в русле, пойме, старицах и дельтах.', 'Alluvium is material deposited by permanent watercourses in channels, floodplains, oxbows and deltas.'],
            body: ['Аллювий сортирован и обычно окатан: в русле галечники и пески, на пойме пески и суглинки, в старицах глины. С аллювием связаны россыпи золота и алмазов.', 'Alluvium is sorted and usually rounded: gravel and sand in channels, sand and loam on floodplains, clay in oxbows. Gold and diamond placers occur in alluvium.'],
            facts: [
              ['Аллювий — движение, а не «остался на месте».', 'Alluvium is transported, not left in place.'],
              ['Речные пески лучше окатаны, чем ледниковые.', 'River sands are better rounded than glacial sands.']
            ],
            rocks: ['sandstone', 'conglomerate'],
            minerals: ['gold', 'diamond'],
            testTopic: 'geology'
          },
          {
            id: 'eluvium-precise',
            title: ['Элювий, делювий, пролювий', 'Eluvium, deluvium, proluvium'],
            short: ['Остался на месте / смыт / вынесен потоком.', 'Stayed / washed down / carried by a stream.'],
            definition: ['Элювий остаётся на месте выветривания; делювий смывается по склону; пролювий выносится временными горными потоками.', 'Eluvium stays in place; deluvium is washed downslope; proluvium is carried by temporary mountain streams.'],
            body: ['Элювий связан с корой выветривания и лежит на материнской породе. Делювий образует шлейфы у подножия склонов. Пролювий слагает конусы выноса у гор.', 'Eluvium lies on the parent rock and is linked to the weathering crust. Deluvium forms aprons at slope foots. Proluvium builds alluvial fans at mountain foots.'],
            facts: [
              ['Элювий — несмещённый материал.', 'Eluvium is material that has not moved.'],
              ['Пролювий — временные потоки, а не постоянная река.', 'Proluvium is deposited by temporary streams, not a permanent river.']
            ],
            testTopic: 'geology'
          },
          {
            id: 'aeolian',
            title: ['Эоловые процессы', 'Aeolian processes'],
            short: ['Работа ветра: дефляция, корразия, дюны.', 'Wind work: deflation, corrasion, dunes.'],
            definition: ['Эоловые процессы — разрушение, перенос и отложение материала ветром.', 'Aeolian processes are erosion, transport and deposition by wind.'],
            body: ['Дефляция выдувает рыхлые частицы, корразия обтачивает породы несущимся песком. Дюны — холмы на песчаных берегах, барханы — серповидные формы в пустынях.', 'Deflation blows away loose particles; corrasion abrades rock with wind-blown sand. Dunes are hills on sandy shores; barchans are crescent-shaped desert forms.'],
            facts: [
              ['Дюны и барханы — разные формы.', 'Dunes and barchans are different forms.'],
              ['Ветер сортирует песок по размеру.', 'Wind sorts sand by size.']
            ],
            rocks: ['sandstone', 'loess'],
            testTopic: 'geology'
          },
          {
            id: 'fault-types',
            title: ['Типы разломов', 'Fault types'],
            short: ['Сброс, взброс, надвиг, сдвиг.', 'Normal, reverse, thrust, strike-slip.'],
            definition: ['Разлом — разрыв со смещением блоков; тип зависит от направления движения.', 'A fault is a fracture with displaced blocks; its type depends on movement direction.'],
            body: ['Сброс образуется при растяжении, взброс — при сжатии. Надвиг — пологий взброс, по которому блок надвигается на другой. Сдвиг — горизонтальное смещение.', 'Normal faults form under extension; reverse faults under compression. A thrust is a low-angle reverse fault. A strike-slip fault moves horizontally.'],
            facts: [
              ['Сан-Андреас — сдвиг.', 'The San Andreas Fault is strike-slip.'],
              ['При сжатии кора может надвигаться на кору.', 'Under compression, crust may be thrust over crust.']
            ],
            testTopic: 'tectonics'
          },
          {
            id: 'nappe',
            title: ['Надвиг и шарьяж', 'Thrust and nappe'],
            short: ['Кора лезет на другую кору.', 'Crust pushed over crust.'],
            definition: ['Шарьяж — крупная пластина пород, надвинутая на другие толщи на десятки километров.', 'A nappe is a large sheet of rock thrust over other units for tens of kilometres.'],
            body: ['При сильном сжатии слои срываются с основания и перемещаются по пологому надвигу. Так возникают шарьяжи в Альпах, Гималаях и других складчатых поясах.', 'Under strong compression, layers detach and move along a low-angle thrust. This produces nappes in the Alps, Himalayas and other fold belts.'],
            facts: [
              ['Шарьяж — результат сжатия, а не растяжения.', 'A nappe results from compression, not extension.'],
              ['Надвиг положе взброса.', 'A thrust is shallower than a reverse fault.']
            ],
            rocks: ['limestone', 'sandstone', 'gneiss'],
            testTopic: 'tectonics'
          },
          {
            id: 'earth-layers',
            title: ['Оболочки Земли', 'Earth’s layers'],
            short: ['Кора, мантия, ядро.', 'Crust, mantle, core.'],
            definition: ['Земля делится на кору, мантию и ядро; мантия твёрдая, внешнее ядро жидкое.', 'The Earth is divided into crust, mantle and core; the mantle is solid and the outer core is liquid.'],
            body: ['Кора — тонкая внешняя оболочка. Мантия твёрдая и делится на верхнюю и нижнюю; в верхней мантии есть астеносфера. Ядро состоит из твёрдого внутреннего и жидкого внешнего.', 'The crust is the thin outer layer. The solid mantle is divided into upper and lower parts; the upper mantle contains the asthenosphere. The core has a solid inner and a liquid outer part.'],
            facts: [
              ['В центре Земли — ядро.', 'The Earth’s centre is the core.'],
              ['Астеносфера — пластичный слой верхней мантии.', 'The asthenosphere is a plastic layer of the upper mantle.']
            ],
            testTopic: 'geology'
          },
          {
            id: 'metamorphic-series',
            title: ['Метаморфизм глинистых пород', 'Metamorphism of clay rocks'],
            short: ['Сланец → филлит → сланец → гнейс.', 'Slate → phyllite → schist → gneiss.'],
            definition: ['При росте температуры и давления глинистые породы последовательно превращаются в сланец, филлит, кристаллический сланец и гнейс.', 'With rising temperature and pressure, clay rocks become slate, phyllite, schist and gneiss.'],
            body: ['Не путать: кварцит образуется из песчаника, мрамор — из известняка. Гнейс — высокометаморфизованная порода с полосчатой текстурой.', 'Do not confuse: quartzite forms from sandstone and marble from limestone. Gneiss is a high-grade banded metamorphic rock.'],
            facts: [
              ['Глинистый сланец при сильном метаморфизме даёт гнейс.', 'Clay shale becomes gneiss at high grade.'],
              ['Кварцит — из песчаника.', 'Quartzite forms from sandstone.']
            ],
            rocks: ['slate', 'phyllite', 'schist', 'gneiss', 'quartzite', 'marble'],
            testTopic: 'rocks'
          }
        ]
      }
    ]
  };
})();
