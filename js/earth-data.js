/* ============================================================
   LineMoosa · строение Земли, границы и месторождения
   ============================================================ */
(function () {
  'use strict';

  window.EarthData = {
    layers: [
      {
        id: 'crust',
        title: ['Земная кора', 'Earth’s crust'],
        depth: ['0–5/10 км под океанами · 0–30–70 км под континентами', '0–5/10 km beneath oceans · 0–30–70 km beneath continents'],
        short: ['0–70 км', '0–70 km'],
        color: '#fbbf24',
        text: [
          'Верхняя твёрдая оболочка Земли. Океаническая кора тонкая (5–10 км) и базальтовая, континентальная — толстая (30–70 км) и гранитно-метаморфическая. В среднем мощность коры около 35 км.',
          'The outermost solid shell. Oceanic crust is thin (5–10 km) and basaltic; continental crust is thick (30–70 km) and granitic-metamorphic. Average thickness is about 35 km.'
        ],
        composition: [
          'Силикаты и оксиды: в океанической коре больше Fe, Mg, Si; в континентальной — Si, Al, K, Na, Ca.',
          'Silicates and oxides: oceanic crust is richer in Fe, Mg, Si; continental crust in Si, Al, K, Na, Ca.'
        ],
        facts: [
          ['Самая тонкая часть коры — под океанами (5–10 км).', 'The thinnest crust lies beneath the oceans (5–10 km).'],
          ['Под горными системами кора утолщается до 50–70 км.', 'Under mountain belts the crust thickens to 50–70 km.'],
          ['Нижняя граница коры — граница Мохоровичича (Мохо).', 'The base of the crust is the Mohorovičić discontinuity (Moho).']
        ],
        memory: ['Кора — «кожура» планеты: под океаном тонкая, под горами толстая.', 'The crust is the planet’s “skin”: thin under oceans, thick under mountains.']
      },
      {
        id: 'lithosphere',
        title: ['Литосфера', 'Lithosphere'],
        depth: ['0–100–200 км', '0–100–200 km'],
        short: ['0–200 км', '0–200 km'],
        color: '#fb923c',
        text: [
          'Жёсткая твёрдая оболочка Земли: земная кора вместе с верхней частью мантии до астеносферы. Разбита на литосферные плиты, которые медленно движутся по пластичной астеносфере.',
          'The rigid outer shell: the crust together with the uppermost mantle above the asthenosphere. It is broken into lithospheric plates that move slowly over the plastic asthenosphere.'
        ],
        composition: [
          'Кора (граниты, базальты, осадочные породы) + твёрдая перидотитовая мантия сверху.',
          'Crust (granites, basalts, sediments) plus rigid peridotitic mantle below.'
        ],
        facts: [
          ['Литосфера — не только кора: в неё входит и самый верх мантии.', 'The lithosphere is not just the crust: it includes the uppermost mantle.'],
          ['Плиты взаимодействуют на дивергентных, конвергентных и трансформных границах.', 'Plates interact at divergent, convergent and transform boundaries.'],
          ['Под океанами литосфера тоньше, чем под древними континентами.', 'Oceanic lithosphere is thinner than beneath old continents.']
        ],
        memory: ['Литосфера = кора + «приваренный» верх мантии; астеносфера под ней — «смазка» для плит.', 'Lithosphere = crust + welded upper mantle; the asthenosphere below is the plates’ “lubricant”.']
      },
      {
        id: 'asthenosphere',
        title: ['Астеносфера', 'Asthenosphere'],
        depth: ['≈100–200 — 350–400 км', '≈100–200 to 350–400 km'],
        short: ['100–400 км', '100–400 km'],
        color: '#f97316',
        text: [
          'Пластичный слой верхней мантии, вещество которого частично подплавлено и способно медленно течь. Сейсмические волны здесь замедляются (низкоскоростная зона). Астеносфера — источник магмы и «смазка» для движения литосферных плит.',
          'A plastic layer of the upper mantle whose material is partially molten and can flow slowly. Seismic waves slow down here (low-velocity zone). The asthenosphere supplies magma and lubricates plate motion.'
        ],
        composition: [
          'Перидотит: оливин, пироксены, гранат; локальные очаги частичного плавления.',
          'Peridotite: olivine, pyroxenes, garnet; local pockets of partial melting.'
        ],
        facts: [
          ['Не жидкость, а очень вязкое пластичное вещество.', 'It is not a liquid but a very viscous plastic material.'],
          ['Здесь зарождаются базальтовые магмы срединно-океанических хребтов.', 'Basaltic magmas of mid-ocean ridges originate here.'],
          ['Кровля астеносферы часто принимается за подошву литосферы.', 'The top of the asthenosphere is commonly taken as the base of the lithosphere.']
        ],
        memory: ['Астеносфера — «пластилин» под жёсткой литосферой.', 'The asthenosphere is the “plasticine” beneath the rigid lithosphere.']
      },
      {
        id: 'upper-mantle',
        title: ['Верхняя мантия', 'Upper mantle'],
        depth: ['до 660–670 км', 'to 660–670 km'],
        short: ['до 660 км', 'to 660 km'],
        color: '#c2410c',
        text: [
          'Включает верхний твёрдый слой, астеносферу и переходную зону 410–660 км. В переходной зоне оливин перестраивается в вадслеит, а затем в рингвудит — это фиксируется скачками скорости сейсмических волн.',
          'Includes the uppermost rigid layer, the asthenosphere and the 410–660 km transition zone. There olivine transforms into wadsleyite and then ringwoodite, producing jumps in seismic-wave velocity.'
        ],
        composition: [
          'Оливин, пироксены, гранат; в переходной зоне — вадслеит и рингвудит.',
          'Olivine, pyroxenes, garnet; wadsleyite and ringwoodite in the transition zone.'
        ],
        facts: [
          ['Границы 410 и 660 км связаны с фазовыми переходами минералов.', 'The 410 and 660 km discontinuities are caused by mineral phase transitions.'],
          ['Верхняя мантия — главный источник магм основных и ультраосновных пород.', 'The upper mantle is the main source of basic and ultrabasic magmas.'],
          ['Вместе с корой её вещество участвует в тектонике плит.', 'Together with the crust it participates in plate tectonics.']
        ],
        memory: ['Верхняя мантия = литосферная мантия + астеносфера + переходная зона до 660 км.', 'Upper mantle = lithospheric mantle + asthenosphere + transition zone down to 660 km.']
      },
      {
        id: 'lower-mantle',
        title: ['Нижняя мантия', 'Lower mantle'],
        depth: ['660–2900 км', '660–2900 km'],
        short: ['660–2900 км', '660–2900 km'],
        color: '#991b1b',
        text: [
          'Самая мощная оболочка Земли — около 2200 км. Вещество твёрдое, но под огромным давлением и температурой медленно конвектирует; именно здесь происходят глубинные мантийные течения и подъём плюмов.',
          'The thickest shell of the Earth, about 2200 km. The material is solid but slowly convects under enormous pressure and temperature; deep mantle flow and plumes originate here.'
        ],
        composition: [
          'Бриджманит (MgSiO₃-перовскит), ферропериклаз (Mg,Fe)O, небольшая доля Ca-перовскита.',
          'Bridgmanite (MgSiO₃ perovskite), ferropericlase (Mg,Fe)O and minor Ca-perovskite.'
        ],
        facts: [
          ['Нижняя мантия отделена от верхней границей 660 км.', 'The lower mantle is separated from the upper mantle by the 660 km discontinuity.'],
          ['Её подошва — граница Гутенберга на глубине около 2900 км.', 'Its base is the Gutenberg discontinuity at about 2900 km.'],
          ['Конвекция в мантии — двигатель плитной тектоники.', 'Mantle convection drives plate tectonics.']
        ],
        memory: ['Нижняя мантия — «толстая твёрдая кастрюля» от 660 до 2900 км.', 'The lower mantle is the thick solid “pot” from 660 to 2900 km.']
      },
      {
        id: 'outer-core',
        title: ['Внешнее ядро', 'Outer core'],
        depth: ['2900–5150 км', '2900–5150 km'],
        short: ['2900–5150 км', '2900–5150 km'],
        color: '#fbbf24',
        text: [
          'Жидкий слой железа и никеля с примесью серы, кислорода и кремния. Поперечные S-волны через него не проходят, а продольные P-волны резко замедляются. Конвекция проводящего жидкого металла создаёт магнитное поле Земли (геодинамо).',
          'A liquid layer of iron and nickel with sulfur, oxygen and silicon. Shear S-waves cannot pass through it, and compressional P-waves slow sharply. Convection of conducting liquid metal generates Earth’s magnetic field (the geodynamo).'
        ],
        composition: [
          'Железо-никелевый расплав (Fe–Ni) с лёгкими элементами S, O, Si; температура порядка 4000–5000 °C.',
          'Molten Fe–Ni alloy with light elements S, O, Si; temperature around 4000–5000 °C.'
        ],
        facts: [
          ['Жидкое состояние доказывается отсутствием S-волн после границы Гутенберга.', 'Its liquid state is proven by the absence of S-waves beyond the Gutenberg discontinuity.'],
          ['Граница Гутенберга (~2900 км) — кровля внешнего ядра.', 'The Gutenberg discontinuity (~2900 km) is the top of the outer core.'],
          ['Граница Леманн (~5150 км) отделяет его от внутреннего ядра.', 'The Lehmann discontinuity (~5150 km) separates it from the inner core.']
        ],
        memory: ['Внешнее ядро — жидкий металл, который «работает динамо» и не пропускает S-волны.', 'The outer core is liquid metal that runs the dynamo and blocks S-waves.']
      },
      {
        id: 'inner-core',
        title: ['Внутреннее ядро', 'Inner core'],
        depth: ['5150–6371 км', '5150–6371 km'],
        short: ['5150–6371 км', '5150–6371 km'],
        color: '#fde047',
        text: [
          'Твёрдый железо-никелевый шар радиусом около 1220 км. Несмотря на температуру около 5000–6000 °C, вещество остаётся твёрдым из-за колоссального давления (~330–360 ГПа). Внутреннее ядро постепенно растёт за счёт кристаллизации внешнего.',
          'A solid iron–nickel sphere about 1220 km in radius. Despite temperatures of about 5000–6000 °C, it stays solid under immense pressure (~330–360 GPa). The inner core slowly grows as the outer core crystallises.'
        ],
        composition: [
          'Твёрдый сплав Fe–Ni с небольшими примесями лёгких элементов.',
          'Solid Fe–Ni alloy with minor light-element impurities.'
        ],
        facts: [
          ['Открыто Инге Леманн в 1936 году по отражённым P-волнам.', 'Discovered by Inge Lehmann in 1936 from reflected P-waves.'],
          ['Верхняя граница — граница Леманн (~5150 км).', 'Its upper boundary is the Lehmann discontinuity (~5150 km).'],
          ['Радиус внутреннего ядра ≈ 1220 км, диаметр ≈ 2440 км.', 'Inner-core radius ≈ 1220 km, diameter ≈ 2440 km.']
        ],
        memory: ['Внутреннее ядро — твёрдый «орех» в центре жидкого ядра.', 'The inner core is the solid “nut” at the centre of the liquid core.']
      }
    ],
    boundaries: [
      {
        id: 'moho',
        title: ['Граница Мохоровичича (Мохо)', 'Mohorovičić discontinuity (Moho)'],
        depth: ['5–10 км под океанами · 30–70 км под континентами · в среднем ≈35 км', '5–10 km beneath oceans · 30–70 km beneath continents · ≈35 km on average'],
        short: ['5–70 км', '5–70 km'],
        color: '#fbbf24',
        text: [
          'Резкая сейсмическая граница между земной корой и мантией. При переходе через неё скорость продольных P-волн скачком возрастает примерно с 6–7 до 8 км/с. Открыта в 1909 году хорватским сейсмологом Андрией (Андреем) Мохоровичичем по записям землетрясения в долине реки Купы (Покупско, Хорватия).',
          'A sharp seismic boundary between the crust and the mantle. P-wave velocity jumps from about 6–7 to 8 km/s across it. Discovered in 1909 by Croatian seismologist Andrija Mohorovičić from records of the Kupa valley earthquake (Pokupsko, Croatia).'
        ],
        composition: [
          'Сверху — кора (граниты, базальты, метаморфические породы), снизу — перидотит мантии (оливин, пироксены).',
          'Above: crust (granites, basalts, metamorphic rocks); below: mantle peridotite (olivine, pyroxenes).'
        ],
        facts: [
          ['Мохо — нижняя граница земной коры.', 'The Moho is the base of Earth’s crust.'],
          ['Под океанами она залегает всего на 5–10 км, под горами — на 50–70 км.', 'It lies only 5–10 km deep beneath oceans and 50–70 km beneath mountains.'],
          ['Названа в честь Андрии Мохоровичича, открывшего её в 1909 году.', 'Named after Andrija Mohorovičić, who discovered it in 1909.']
        ],
        memory: ['Мохо = «дно коры»: тонкое под океаном, толстое под горами.', 'Moho = the “floor of the crust”: shallow under oceans, deep under mountains.']
      },
      {
        id: 'conrad',
        title: ['Граница Конрада', 'Conrad discontinuity'],
        depth: ['≈10–20 км (местами 20–40 км)', '≈10–20 km (locally 20–40 km)'],
        short: ['10–40 км', '10–40 km'],
        color: '#fdba74',
        text: [
          'Предполагаемая внутренняя граница континентальной коры между верхним «гранитным» и нижним «базальтовым» слоями. Выделяется по скачку скорости сейсмических волн, но выражена не везде и в океанической коре отсутствует.',
          'A proposed internal boundary of continental crust between the upper “granitic” and lower “basaltic” layers. It is marked by a jump in seismic velocity but is not universal and is absent in oceanic crust.'
        ],
        composition: [
          'Выше — породы гранитного (сиалического) состава, ниже — более основные метаморфические и магматические породы.',
          'Above: granitic (sialic) rocks; below: more basic metamorphic and igneous rocks.'
        ],
        facts: [
          ['Не является обязательной границей для всей коры.', 'It is not a universal boundary everywhere in the crust.'],
          ['Лучше всего выделяется в древних континентальных щитах.', 'It is best recognised in ancient continental shields.']
        ],
        memory: ['Конрад — «гранит над базальтом» внутри континентальной коры, и то не везде.', 'Conrad is “granite over basalt” inside continental crust — and not everywhere.']
      },
      {
        id: 'lithosphere-base',
        title: ['Подошва литосферы (кровля астеносферы)', 'Base of the lithosphere (top of asthenosphere)'],
        depth: ['≈100–200 км', '≈100–200 km'],
        short: ['100–200 км', '100–200 km'],
        color: '#fb923c',
        text: [
          'Не резкая сейсмическая граница, а переход от жёсткой литосферы к пластичной астеносфере. Глубина меняется: под океанами литосфера тоньше (~50–100 км), под древними континентами толще (до 150–250 км).',
          'Not a sharp seismic discontinuity but a transition from rigid lithosphere to plastic asthenosphere. Its depth varies: thinner under oceans (~50–100 km), thicker under ancient continents (up to 150–250 km).'
        ],
        composition: [
          'Выше — жёсткая кора и верхняя мантия, ниже — частично подплавленный перидотит астеносферы.',
          'Above: rigid crust and uppermost mantle; below: partially molten peridotite of the asthenosphere.'
        ],
        facts: [
          ['Литосферные плиты скользят по астеносфере.', 'Lithospheric plates slide over the asthenosphere.'],
          ['Граница термическая и реологическая, а не просто смена пород.', 'It is a thermal and rheological boundary, not just a change of rock.']
        ],
        memory: ['Литосфера заканчивается там, где мантия становится «пластилином».', 'The lithosphere ends where the mantle turns into “plasticine”.']
      },
      {
        id: 'transition',
        title: ['Границы 410 и 660 км (переходная зона)', '410 and 660 km discontinuities (transition zone)'],
        depth: ['410 км и 660 км', '410 km and 660 km'],
        short: ['410 / 660 км', '410 / 660 km'],
        color: '#ea580c',
        text: [
          'Две глобальные границы в верхней мантии, связанные с перестройкой кристаллической решётки оливина. На 410 км оливин переходит в вадслеит, на 660 км рингвудит распадается на бриджманит и ферропериклаз. Между ними — переходная зона мантии.',
          'Two global upper-mantle discontinuities caused by restructuring of the olivine lattice. At 410 km olivine transforms into wadsleyite; at 660 km ringwoodite breaks down to bridgmanite and ferropericlase. The mantle transition zone lies between them.'
        ],
        composition: [
          'Оливин → вадслеит (410 км) → рингвудит → бриджманит + ферропериклаз (660 км).',
          'Olivine → wadsleyite (410 km) → ringwoodite → bridgmanite + ferropericlase (660 km).'
        ],
        facts: [
          ['Это фазовые переходы минералов, а не смена химического состава.', 'These are mineral phase transitions, not changes in bulk chemistry.'],
          ['Сейсмические волны на них ускоряются скачками.', 'Seismic waves accelerate in steps across them.']
        ],
        memory: ['410 — оливин «перестраивается», 660 — рингвудит «распадается».', '410 — olivine “rebuilds”; 660 — ringwoodite “breaks down”.']
      },
      {
        id: 'gutenberg',
        title: ['Граница Гутенберга', 'Gutenberg discontinuity'],
        depth: ['≈2900 км (2890–2900 км)', '≈2900 km (2890–2900 km)'],
        short: ['≈2900 км', '≈2900 km'],
        color: '#f59e0b',
        text: [
          'Граница между нижней мантией и внешним жидким ядром. Поперечные S-волны не проходят через жидкое ядро и исчезают за этой границей, а продольные P-волны резко замедляются с ~13,7 до ~8 км/с. Установлена Бено Гутенбергом в 1913 году.',
          'The boundary between the lower mantle and the liquid outer core. Shear S-waves cannot pass through the liquid core and disappear beyond it, while P-waves drop sharply from ~13.7 to ~8 km/s. Established by Beno Gutenberg in 1913.'
        ],
        composition: [
          'Сверху — твёрдый нижнемантийный бриджманит, снизу — жидкий железо-никелевый расплав.',
          'Above: solid lower-mantle bridgmanite; below: liquid iron–nickel alloy.'
        ],
        facts: [
          ['Глубина ~2900 км — примерно посередине пути к центру Земли.', 'The ~2900 km depth is roughly halfway to Earth’s centre.'],
          ['Исчезновение S-волн доказало жидкое состояние внешнего ядра.', 'The disappearance of S-waves proved the liquid state of the outer core.'],
          ['На границе расположен слой D″ — тепловой пограничный слой мантии.', 'The D″ layer, a thermal boundary layer of the mantle, sits just above it.']
        ],
        memory: ['Гутенберг — «дно мантии» на 2900 км: S-волны здесь «тонут».', 'Gutenberg is the “floor of the mantle” at 2900 km: S-waves “drown” here.']
      },
      {
        id: 'lehmann',
        title: ['Граница Леманн', 'Lehmann discontinuity'],
        depth: ['≈5150 км (5120–5150 км)', '≈5150 km (5120–5150 km)'],
        short: ['≈5150 км', '≈5150 km'],
        color: '#fde047',
        text: [
          'Граница между жидким внешним и твёрдым внутренним ядром. Открыта датским сейсмологом Инге Леманн в 1936 году: отражённые от внутренней границы P-волны показали, что внутри жидкого ядра есть твёрдое ядро.',
          'The boundary between the liquid outer core and the solid inner core. Discovered by Danish seismologist Inge Lehmann in 1936: P-waves reflected from an inner boundary revealed a solid core inside the liquid core.'
        ],
        composition: [
          'Сверху — жидкий Fe–Ni расплав, снизу — твёрдый Fe–Ni сплав.',
          'Above: liquid Fe–Ni melt; below: solid Fe–Ni alloy.'
        ],
        facts: [
          ['Внутреннее ядро твёрдое из-за огромного давления.', 'The inner core is solid because of enormous pressure.'],
          ['Радиус внутреннего ядра около 1220 км.', 'The inner core radius is about 1220 km.'],
          ['Открытие Леманн уточнило модель строения Земли.', 'Lehmann’s discovery refined the model of Earth’s interior.']
        ],
        memory: ['Леманн — «скорлупа» твёрдого ядра внутри жидкого, 5150 км.', 'Lehmann is the “shell” of the solid inner core inside the liquid one, 5150 km.']
      }
    ],
    geoid: {
      id: 'geoid',
      title: ['Геоид и форма Земли', 'Geoid and Earth’s shape'],
      depth: ['Экваториальный радиус 6378,1 км · полярный 6356,8 км · разница ≈21,4 км', 'Equatorial radius 6378.1 km · polar radius 6356.8 km · difference ≈21.4 km'],
      short: ['6378 / 6357 км', '6378 / 6357 km'],
      color: '#38bdf8',
      text: [
        'Земля — не идеальный шар, а геоид: воображаемая поверхность равного гравитационного потенциала, совпадающая со средним уровнем Мирового океана и мысленно продолженная под материки. Из-за вращения планеты возникает центробежная сила: экватор «вздувается», а полюса сплющиваются. Поэтому Земля ближе к эллипсоиду вращения: экваториальный радиус 6378,1 км, полярный 6356,8 км, разница около 21,4 км, сжатие ≈1/298,257.',
        'Earth is not a perfect sphere but a geoid: an imaginary equipotential surface of gravity that coincides with mean sea level and is extended beneath the continents. Rotation produces centrifugal force: the equator bulges and the poles flatten. Earth is therefore closer to an ellipsoid of revolution: equatorial radius 6378.1 km, polar radius 6356.8 km, a difference of about 21.4 km, flattening ≈1/298.257.'
      ],
      composition: [
        'Геоид неровный из-за неоднородного распределения масс в коре и мантии: его высота отклоняется от референц-эллипсоида WGS 84 примерно на ±100 м. Для карт и GPS используют эллипсоид, для высот — геоид (ортометрические высоты) или квазигеоид над сушей. Термин «геоид» ввёл Иоганн Бенедикт Листинг в 1873 году; современные модели — EGM2008 и EGM2020.',
        'The geoid is irregular because mass is unevenly distributed in the crust and mantle: its height deviates from the WGS 84 reference ellipsoid by about ±100 m. Maps and GPS use the ellipsoid, while heights use the geoid (orthometric heights) or the quasigeoid over land. The term “geoid” was introduced by Johann Benedict Listing in 1873; modern models include EGM2008 and EGM2020.'
      ],
      facts: [
        ['Экваториальный радиус 6378,1 км, полярный 6356,8 км — разница ≈21,4 км.', 'Equatorial radius 6378.1 km, polar radius 6356.8 km — a difference of ≈21.4 km.'],
        ['Сжатие Земли ≈1/298,257; причиной служат вращение и центробежная сила.', 'Earth’s flattening is ≈1/298.257, caused by rotation and centrifugal force.'],
        ['Геоид отклоняется от эллипсоида примерно на ±100 м из-за неоднородностей недр.', 'The geoid deviates from the ellipsoid by about ±100 m due to interior density variations.'],
        ['На полюсах сила тяжести чуть больше, чем на экваторе: ≈9,83 и ≈9,78 м/с².', 'Gravity is slightly stronger at the poles than at the equator: ≈9.83 and ≈9.78 m/s².']
      ],
      memory: ['Земля крутится → экватор шире полюсов на 21,4 км; неровности масс делают поверхность геоидом.', 'Earth spins → the equator is 21.4 km wider than pole-to-pole; uneven mass makes that surface a geoid.']
    },
    gridItems: [
      {
        id: 'meridians',
        title: ['Меридианы и параллели', 'Meridians and parallels'],
        depth: ['Меридианы: 0–180° в.д. и з.д. · параллели: 0–90° с.ш. и ю.ш.', 'Meridians: 0–180° E and W · parallels: 0–90° N and S'],
        short: ['Сетка координат', 'Coordinate grid'],
        color: '#a78bfa',
        text: [
          'Меридианы — линии долготы, соединяющие Северный и Южный полюса; все они сходятся на полюсах. Параллели — линии широты, параллельные экватору. Экватор (0° широты) — самая длинная параллель, его длина около 40 075 км. Тропики лежат на 23,5° с.ш. и ю.ш., полярные круги — на 66,5° с.ш. и ю.ш. Один градус широты — около 111 км, а длина градуса долготы уменьшается от ~111 км на экваторе до нуля на полюсах.',
          'Meridians are lines of longitude joining the North and South Poles; all converge at the poles. Parallels are lines of latitude parallel to the equator. The equator (0° latitude) is the longest parallel, about 40,075 km long. The tropics lie at 23.5° N/S and the polar circles at 66.5° N/S. One degree of latitude is about 111 km, while a degree of longitude shrinks from ~111 km at the equator to zero at the poles.'
        ],
        composition: [
          'Географические координаты записывают парой «широта, долгота»: например, Москва — 55,8° с.ш., 37,6° в.д.',
          'Geographic coordinates are written as “latitude, longitude”: for example Moscow is 55.8° N, 37.6° E.'
        ],
        facts: [
          ['Все меридианы сходятся в полюсах.', 'All meridians converge at the poles.'],
          ['Экватор — самая длинная параллель (~40 075 км).', 'The equator is the longest parallel (~40,075 km).'],
          ['Тропики — 23,5°, полярные круги — 66,5°.', 'Tropics are at 23.5°, polar circles at 66.5°.']
        ],
        memory: ['Широта — «параллельно экватору», долгота — «вдоль меридиана к полюсам».', 'Latitude runs parallel to the equator; longitude runs along meridians to the poles.']
      },
      {
        id: 'greenwich',
        title: ['Гринвичский меридиан (0°)', 'Greenwich meridian (0°)'],
        depth: ['0° долготы · проходит через Гринвичскую обсерваторию в Лондоне', '0° longitude · passes through the Royal Observatory in Greenwich, London'],
        short: ['0° · Гринвич', '0° · Greenwich'],
        color: '#34d399',
        text: [
          'Нулевой, или Гринвичский, меридиан — линия долготы 0°, от которой отсчитывают долготу на восток и запад до 180°. Его положение утвердила Международная меридианная конференция в Вашингтоне в 1884 году. От Гринвича ведёт отсчёт всемирное координированное время UTC (среднее солнечное время на этом меридиане называют временем по Гринвичу, GMT).',
          'The prime or Greenwich meridian is the 0° longitude line from which longitude is measured east and west to 180°. Its position was adopted by the International Meridian Conference in Washington in 1884. Coordinated Universal Time (UTC) is referenced to Greenwich; mean solar time on this meridian is Greenwich Mean Time (GMT).'
        ],
        composition: [
          'Проходит через Великобританию, Францию, Испанию, Алжир, Мали, Буркина-Фасо, Того, Ганну и Антарктиду; в России нулевой меридиан не проходит.',
          'It crosses the UK, France, Spain, Algeria, Mali, Burkina Faso, Togo, Ghana and Antarctica; it does not pass through Russia.'
        ],
        facts: [
          ['Долгота Гринвича — 0°, отсчёт идёт на восток (в.д.) и запад (з.д.) до 180°.', 'Greenwich longitude is 0°; longitude runs east (E) and west (W) to 180°.'],
          ['UTC и GMT отсчитываются от Гринвичского меридиана.', 'UTC and GMT are referenced to the Greenwich meridian.'],
          ['Положение меридиана закрепили в 1884 году.', 'Its position was established in 1884.']
        ],
        memory: ['0° — Гринвич: от него «растут» часовые пояса и долгота в две стороны до 180°.', '0° is Greenwich: time zones and longitude grow from it in both directions to 180°.']
      },
      {
        id: 'dateline',
        title: ['Линия перемены дат (≈180°)', 'International Date Line (≈180°)'],
        depth: ['Примерно по 180-му меридиану, в основном через Тихий океан', 'Roughly along the 180th meridian, mostly through the Pacific Ocean'],
        short: ['180° · дата', '180° · date'],
        color: '#fb7185',
        text: [
          'Линия перемены дат — условная граница между «сегодня» и «вчера» в Тихом океане, почти совпадающая со 180-м меридианом. При пересечении линии с запада на восток (из Азии в Америку) календарная дата уменьшается на сутки, а с востока на запад (из Америки в Азию) — увеличивается на сутки. Чтобы не разрезать государства и острова, линия делает отклонения у Чукотки, Аляски, Кирибати, Самоа и других территорий.',
          'The International Date Line is the conventional boundary between “today” and “yesterday” in the Pacific, roughly following the 180th meridian. Crossing from west to east (Asia to America) subtracts one calendar day; crossing from east to west (America to Asia) adds one day. To avoid splitting countries and islands, the line bends around Chukotka, Alaska, Kiribati, Samoa and other territories.'
        ],
        composition: [
          'Не совпадает строго со 180-м меридианом: отклонения нужны, чтобы одна страна или архипелаг жили в одной дате.',
          'It does not strictly follow the 180th meridian: deviations keep a country or archipelago on the same date.'
        ],
        facts: [
          ['Запад → восток: минус один день.', 'West → east: subtract one day.'],
          ['Восток → запад: плюс один день.', 'East → west: add one day.'],
          ['Линия изгибается вокруг Чукотки, Аляски, Кирибати и Самоа.', 'The line bends around Chukotka, Alaska, Kiribati and Samoa.']
        ],
        memory: ['Через 180° «сегодня» встречается со «вчера»: на восток — минус день, на запад — плюс день.', 'At 180° “today” meets “yesterday”: going east loses a day, going west gains a day.']
      },
      {
        id: 'timezones',
        title: ['Часовые пояса и UTC', 'Time zones and UTC'],
        depth: ['15° долготы = 1 час · 360° / 24 ч = 15°/ч · 24 пояса', '15° longitude = 1 hour · 360° / 24 h = 15°/h · 24 zones'],
        short: ['15° = 1 час', '15° = 1 hour'],
        color: '#38bdf8',
        text: [
          'Земля поворачивается на 360° за 24 часа, то есть на 15° за час. Поэтому поверхность разделили на 24 часовых пояса примерно по 15° долготы. Нулевой пояс связан с Гринвичским меридианом и временем UTC; к востоку время обычно больше (UTC+), к западу — меньше (UTC−). На практике границы поясов следуют границам стран и регионов; в России 11 часовых поясов, а в Китае официально один пояс.',
          'Earth rotates 360° in 24 hours, or 15° per hour. The surface is therefore divided into 24 time zones roughly 15° of longitude wide. The zero zone is linked to the Greenwich meridian and UTC; time is usually later to the east (UTC+) and earlier to the west (UTC−). In practice zone borders follow countries and regions; Russia has 11 time zones, while China officially uses one.'
        ],
        composition: [
          'UTC — всемирное координированное время, эталон атомных часов; местное время пояса = UTC + смещение в часах.',
          'UTC is Coordinated Universal Time, based on atomic clocks; zone local time = UTC + offset in hours.'
        ],
        facts: [
          ['15° долготы соответствуют разнице в 1 час.', '15° of longitude corresponds to a 1-hour difference.'],
          ['UTC+3 — московское время зимой.', 'UTC+3 is Moscow time in winter.'],
          ['Пояса — условность: границы часто идут по странам, а не строго по меридианам.', 'Time zones are conventional: borders often follow countries rather than exact meridians.']
        ],
        memory: ['360° за 24 часа = 15° в час; Гринвич — нулевой пояс UTC.', '360° in 24 hours = 15° per hour; Greenwich is the zero UTC zone.']
      }
    ],
    deposits: {
      definition: [
        'Месторождение полезного ископаемого — природное скопление минерального вещества, которое по качеству, запасам и условиям залегания пригодно для промышленной разработки. Наука о закономерностях образования и размещения месторождений называется учением о полезных ископаемых (геологией месторождений).',
        'A mineral deposit is a natural accumulation of mineral material that is economically viable to mine in terms of grade, reserves and occurrence. The study of their origin and distribution is economic geology.'
      ],
      terms: [
        { title: ['Руда', 'Ore'], text: ['Горная порода или минеральный агрегат, из которого выгодно извлекать металлы или другие ценные компоненты.', 'A rock or mineral aggregate from which metals or other valuable components can be extracted profitably.'] },
        { title: ['Бассейн', 'Basin'], text: ['Крупная площадь с месторождениями одного полезного ископаемого (угольный, нефтегазовый, железорудный).', 'A large area containing deposits of one commodity (coal, oil and gas, iron ore).'] },
        { title: ['Провинция', 'Province'], text: ['Обширная область с месторождениями близкого генезиса и состава.', 'A broad region with deposits of similar origin and composition.'] },
        { title: ['Россыпь', 'Placer'], text: ['Скопление устойчивых тяжёлых минералов в рыхлых отложениях рек, берегов или склонов.', 'An accumulation of durable heavy minerals in loose river, coastal or slope sediments.'] }
      ],
      types: [
        {
          id: 'magmatic',
          title: ['Магматические', 'Magmatic'],
          color: '#f97316',
          short: ['Возникают при кристаллизации и ликвации магмы.', 'Form during crystallisation and liquation of magma.'],
          formation: ['Ранняя кристаллизация тяжёлых минералов, ликвация сульфидного расплава, алмазы в кимберлитах и лампроитах.', 'Early crystallisation of heavy minerals, sulfide melt immiscibility, diamonds in kimberlites and lamproites.'],
          examples: ['алмазы (кимберлиты Якутии и Африки), хромиты, титаномагнетиты, медно-никелевые руды Норильска, апатит Хибин', 'diamonds (Yakutia and African kimberlites), chromite, titanomagnetite, Norilsk Cu–Ni ores, Khibiny apatite']
        },
        {
          id: 'pegmatite',
          title: ['Пегматитовые', 'Pegmatitic'],
          color: '#a855f7',
          short: ['Крупнокристаллические жилы остаточных гранитных расплавов.', 'Coarse-grained veins from residual granitic melts.'],
          formation: ['Кристаллизация богатых летучими остаточных расплавов в трещинах гранитов.', 'Crystallisation of volatile-rich residual melts in granite fractures.'],
          examples: ['полевой шпат, кварц, слюда (мусковит), турмалин, берилл, топаз, сподумен (литий), тантал и ниобий', 'feldspar, quartz, mica (muscovite), tourmaline, beryl, topaz, spodumene (lithium), tantalum and niobium']
        },
        {
          id: 'skarn',
          title: ['Скарновые', 'Skarn'],
          color: '#ef4444',
          short: ['Контактово-метасоматические залежи на границе интрузий и карбонатов.', 'Contact-metasomatic bodies at igneous–carbonate contacts.'],
          formation: ['Горячие растворы интрузии реагируют с известняками и доломитами, образуя скарны.', 'Hot fluids from an intrusion react with limestone or dolomite to form skarns.'],
          examples: ['магнетит (железо), вольфрам, медь, полиметаллы, иногда олово и бор', 'magnetite (iron), tungsten, copper, polymetals, sometimes tin and boron']
        },
        {
          id: 'hydrothermal',
          title: ['Гидротермальные', 'Hydrothermal'],
          color: '#eab308',
          short: ['Отложения горячих минерализованных растворов в трещинах и порах.', 'Precipitates from hot mineral-bearing fluids in fractures and pores.'],
          formation: ['Циркуляция горячих вод, кипение, охлаждение и реакции с вмещающими породами; жилы, штокверки, порфировые руды.', 'Circulation of hot fluids, boiling, cooling and wall-rock reactions; veins, stockworks and porphyry ores.'],
          examples: ['золото (Колыма, Урал, Витватерсранд), серебро, медно-порфировые руды Чили, олово и вольфрам, свинец и цинк, уран, ртуть, сурьма', 'gold (Kolyma, Urals, Witwatersrand), silver, Chilean porphyry copper, tin and tungsten, lead–zinc, uranium, mercury, antimony']
        },
        {
          id: 'sedimentary',
          title: ['Осадочные и стратиформные', 'Sedimentary and stratiform'],
          color: '#38bdf8',
          short: ['Накопление в морских и континентальных бассейнах.', 'Accumulation in marine and continental basins.'],
          formation: ['Осаждение и диагенетическое преобразование вещества на дне водоёмов; пласты выдержаны по площади.', 'Sedimentation and diagenetic transformation on basin floors; layers are laterally extensive.'],
          examples: ['нефть и газ Западной Сибири и Персидского залива, уголь Кузбасса и Донбасса, железные руды КМА, марганец, бокситы, фосфориты, соли Соликамска и Прикаспия', 'oil and gas of West Siberia and the Persian Gulf, Kuzbass and Donbas coal, KMA iron ores, manganese, bauxite, phosphorites, salts of Solikamsk and the Caspian region']
        },
        {
          id: 'placer',
          title: ['Россыпные', 'Placer'],
          color: '#22c55e',
          short: ['Механическое накопление тяжёлых устойчивых минералов.', 'Mechanical concentration of heavy durable minerals.'],
          formation: ['Выветривание рудных тел, перенос обломков реками и волнами, отложение тяжёлой фракции.', 'Weathering of ore bodies, river and wave transport, deposition of the heavy fraction.'],
          examples: ['россыпное золото и платина, алмазы, ильменит, рутил, циркон, касситерит (олово)', 'placer gold and platinum, diamonds, ilmenite, rutile, zircon, cassiterite (tin)']
        },
        {
          id: 'weathering',
          title: ['Коры выветривания', 'Weathering deposits'],
          color: '#84cc16',
          short: ['Остаточные и инфильтрационные скопления в зоне выветривания.', 'Residual and infiltration concentrations in the weathering zone.'],
          formation: ['Химическое разложение пород с выносом растворимых компонентов и накоплением устойчивых оксидов; инфильтрация растворов.', 'Chemical breakdown of rocks, leaching of soluble components and accumulation of resistant oxides; infiltration of solutions.'],
          examples: ['бокситы (латериты), железные руды, никелевые силикатные руды, каолин, урановые и медные инфильтрационные руды', 'bauxite (laterite), iron ores, nickel silicate ores, kaolin, uranium and copper infiltration ores']
        },
        {
          id: 'metamorphic',
          title: ['Метаморфические', 'Metamorphic'],
          color: '#94a3b8',
          short: ['Древние осадочные или магматические концентрации, изменённые метаморфизмом.', 'Ancient sedimentary or igneous concentrations transformed by metamorphism.'],
          formation: ['Перекристаллизация и переотложение вещества при высоких давлении и температуре.', 'Recrystallisation and remobilisation under high pressure and temperature.'],
          examples: ['железистые кварциты (КМА, Кривой Рог), графит, слюда, гранат, корунд и наждак, тальк, мраморы', 'banded iron formations (KMA, Kryvyi Rih), graphite, mica, garnet, corundum and emery, talc, marbles']
        }
      ],
      resources: [
        { name: ['Нефть и газ', 'Oil and gas'], types: ['Осадочные (антиклинали, рифы, ловушки)', 'Sedimentary (anticlines, reefs, traps)'], examples: ['Западная Сибирь, Волго-Урал, Персидский залив', 'West Siberia, Volga–Urals, Persian Gulf'] },
        { name: ['Каменный и бурый уголь', 'Coal and lignite'], types: ['Осадочные (болотные толщи)', 'Sedimentary (swamp sequences)'], examples: ['Кузбасс, Донбасс, Аппалачи', 'Kuzbass, Donbas, Appalachians'] },
        { name: ['Железо', 'Iron'], types: ['Железистые кварциты, скарны, осадочные', 'Banded iron formations, skarns, sedimentary'], examples: ['КМА, Кривой Рог, Урал', 'KMA, Kryvyi Rih, Urals'] },
        { name: ['Медь', 'Copper'], types: ['Магматические, порфировые, гидротермальные, осадочные', 'Magmatic, porphyry, hydrothermal, sedimentary'], examples: ['Чили, Норильск, Удокан, Джезказган', 'Chile, Norilsk, Udokan, Dzhezkazgan'] },
        { name: ['Золото', 'Gold'], types: ['Гидротермальные жилы, россыпи', 'Hydrothermal veins, placers'], examples: ['Колыма, Урал, Витватерсранд, Австралия', 'Kolyma, Urals, Witwatersrand, Australia'] },
        { name: ['Алмазы', 'Diamonds'], types: ['Магматические (кимберлиты, лампроиты), россыпи', 'Magmatic (kimberlites, lamproites), placers'], examples: ['Якутия, Архангельская область, Южная Африка', 'Yakutia, Arkhangelsk region, southern Africa'] },
        { name: ['Бокситы (алюминий)', 'Bauxite (aluminium)'], types: ['Коры выветривания (латериты), осадочные', 'Weathering crusts (laterites), sedimentary'], examples: ['Урал, Гвинея, Австралия, Бразилия', 'Urals, Guinea, Australia, Brazil'] },
        { name: ['Соли, гипс', 'Salts, gypsum'], types: ['Осадочные эвапориты', 'Sedimentary evaporites'], examples: ['Соликамск, Прикаспий, Урал', 'Solikamsk, Caspian region, Urals'] },
        { name: ['Апатит, фосфориты', 'Apatite, phosphorites'], types: ['Магматические, осадочные', 'Magmatic, sedimentary'], examples: ['Хибины, Казахстан, Марокко', 'Khibiny, Kazakhstan, Morocco'] },
        { name: ['Полиметаллы (Pb, Zn)', 'Polymetals (Pb, Zn)'], types: ['Гидротермальные, стратиформные', 'Hydrothermal, stratiform'], examples: ['Рудный Алтай, Урал, Австралия', 'Rudny Altai, Urals, Australia'] },
        { name: ['Олово и вольфрам', 'Tin and tungsten'], types: ['Гидротермальные, пегматитовые, скарновые', 'Hydrothermal, pegmatitic, skarn'], examples: ['Забайкалье, Якутия, Корнуолл', 'Transbaikalia, Yakutia, Cornwall'] },
        { name: ['Уран', 'Uranium'], types: ['Гидротермальные, осадочные, коры выветривания', 'Hydrothermal, sedimentary, weathering'], examples: ['Казахстан, Австралия, Канада', 'Kazakhstan, Australia, Canada'] }
      ]
    }
  };
})();
