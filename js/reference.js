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
            short: ['Металлический, стеклянный, перламутровый, жирный.', 'Metallic, vitreous, pearly, greasy.'],
            body: ['Блеск описывает отражение света. Металлический блеск типичен для сульфидов и самородных металлов; стеклянный — для кварца и кальцита; перламутровый — для слюды; жирный — для талька.', 'Lustre describes light reflection. Metallic lustre is typical of sulfides and native metals; vitreous of quartz and calcite; pearly of mica; greasy of talc.'],
            facts: [
              ['Пирит и галенит — металлический блеск.', 'Pyrite and galena have metallic lustre.'],
              ['Кварц — стеклянный блеск.', 'Quartz has vitreous lustre.'],
              ['Тальк — жирный блеск.', 'Talc has greasy lustre.']
            ],
            minerals: ['pyrite', 'galena', 'quartz', 'calcite', 'muscovite', 'talc', 'diamond'],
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
      }
    ]
  };
})();
