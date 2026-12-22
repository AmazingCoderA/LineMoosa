/* ============================================================
   LineMoosa · справочник: строение Земли, границы, месторождения
   ============================================================ */
(function () {
  'use strict';
  if (!window.ReferenceData || !Array.isArray(window.ReferenceData.sections)) return;

  window.ReferenceData.sections.push({
    id: 'earth-interior',
    title: ['Строение Земли и месторождения', 'Earth’s interior and mineral deposits'],
    lead: ['Оболочки и границы внутри Земли — от коры до внутреннего ядра, а также типы месторождений полезных ископаемых.', 'Shells and boundaries inside the Earth — from crust to inner core — plus the main types of mineral deposits.'],
    items: [
      {
        id: 'earth-crust-mantle-core',
        title: ['Оболочки Земли', 'Earth’s shells'],
        short: ['Кора, мантия, внешнее и внутреннее ядро.', 'Crust, mantle, outer and inner core.'],
        definition: ['Земля состоит из земной коры, мантии, жидкого внешнего и твёрдого внутреннего ядра.', 'Earth consists of the crust, mantle, liquid outer core and solid inner core.'],
        body: ['Средний радиус Земли — 6371 км. Кора занимает 0–70 км, мантия — до 2900 км, внешнее ядро — 2900–5150 км, внутреннее ядро — 5150–6371 км. Верхняя мантия включает литосферную мантию, астеносферу и переходную зону 410–660 км; нижняя мантия сложена бриджманитом и ферропериклазом.', 'Earth’s mean radius is 6371 km. The crust occupies 0–70 km, the mantle extends to 2900 km, the outer core to 5150 km and the inner core to 6371 km. The upper mantle includes the lithospheric mantle, asthenosphere and the 410–660 km transition zone; the lower mantle is made of bridgmanite and ferropericlase.'],
        facts: [
          ['Литосфера — жёсткая оболочка из коры и верхов мантии, разбитая на плиты.', 'The lithosphere is the rigid shell of crust and uppermost mantle, broken into plates.'],
          ['Астеносфера — пластичный частично подплавленный слой верхней мантии.', 'The asthenosphere is a plastic, partially molten layer of the upper mantle.'],
          ['Внешнее ядро жидкое, внутреннее — твёрдое.', 'The outer core is liquid; the inner core is solid.']
        ],
        testTopic: 'geology'
      },
      {
        id: 'moho',
        title: ['Граница Мохоровичича (Мохо)', 'Mohorovičić discontinuity (Moho)'],
        short: ['Нижняя граница коры: 5–10 км под океанами, 30–70 км под континентами.', 'Base of the crust: 5–10 km under oceans, 30–70 km under continents.'],
        definition: ['Граница Мохоровичича — сейсмическая граница между земной корой и мантией, названная в честь Андрии Мохоровичича.', 'The Mohorovičić discontinuity is the seismic boundary between the crust and mantle, named after Andrija Mohorovičić.'],
        body: ['Открыта в 1909 году по записям землетрясения в долине Купы (Хорватия). При переходе через Мохо скорость P-волн скачком растёт с ~6–7 до ~8 км/с. Под океанами граница лежит на 5–10 км, под континентами — на 30–70 км, в среднем около 35 км. Встречается также написание «граница Мохоровича».', 'Discovered in 1909 from records of an earthquake in the Kupa valley (Croatia). P-wave velocity jumps from ~6–7 to ~8 km/s across the Moho. It lies 5–10 km deep beneath oceans and 30–70 km beneath continents, about 35 km on average.'],
        facts: [
          ['Мохо — нижняя граница земной коры.', 'The Moho is the base of the crust.'],
          ['Самая тонкая кора — океаническая (5–10 км).', 'Oceanic crust is the thinnest (5–10 km).'],
          ['Сверху кора, снизу перидотит мантии.', 'Crust above, mantle peridotite below.']
        ],
        rocks: ['basalt', 'granite', 'peridotite'],
        testTopic: 'geology'
      },
      {
        id: 'gutenberg',
        title: ['Граница Гутенберга', 'Gutenberg discontinuity'],
        short: ['Мантия / внешнее ядро, около 2900 км.', 'Mantle / outer core at about 2900 km.'],
        definition: ['Граница Гутенберга — сейсмическая граница между мантией и внешним ядром на глубине около 2900 км.', 'The Gutenberg discontinuity is the seismic boundary between the mantle and outer core at about 2900 km depth.'],
        body: ['Установлена Бено Гутенбергом в 1913 году. Поперечные S-волны не проходят через жидкое внешнее ядро, а скорость P-волн падает с ~13,7 до ~8 км/с.', 'Established by Beno Gutenberg in 1913. Shear S-waves cannot pass through the liquid outer core, and P-wave velocity drops from ~13.7 to ~8 km/s.'],
        facts: [
          ['Глубина около 2900 км.', 'Depth about 2900 km.'],
          ['Исчезновение S-волн доказывает жидкое состояние внешнего ядра.', 'The disappearance of S-waves proves the outer core is liquid.']
        ],
        testTopic: 'geology'
      },
      {
        id: 'lehmann',
        title: ['Граница Леманн', 'Lehmann discontinuity'],
        short: ['Внешнее / внутреннее ядро, около 5150 км.', 'Outer / inner core at about 5150 km.'],
        definition: ['Граница Леманн — граница между жидким внешним и твёрдым внутренним ядром Земли на глубине около 5150 км.', 'The Lehmann discontinuity separates the liquid outer core from the solid inner core at about 5150 km depth.'],
        body: ['Открыта Инге Леманн в 1936 году по отражённым P-волнам. Радиус внутреннего ядра около 1220 км, оно твёрдое из-за высокого давления.', 'Discovered by Inge Lehmann in 1936 from reflected P-waves. The inner core has a radius of about 1220 km and is solid because of high pressure.'],
        facts: [
          ['Глубина около 5150 км.', 'Depth about 5150 km.'],
          ['Внутреннее ядро твёрдое, железо-никелевое.', 'The inner core is solid Fe–Ni.']
        ],
        testTopic: 'geology'
      },
      {
        id: 'meridian-grid',
        title: ['Меридианы и параллели', 'Meridians and parallels'],
        short: ['Линии долготы и широты на глобусе.', 'Lines of longitude and latitude on the globe.'],
        definition: ['Меридианы — линии долготы, сходящиеся в полюсах; параллели — линии широты, параллельные экватору.', 'Meridians are lines of longitude converging at the poles; parallels are lines of latitude parallel to the equator.'],
        body: ['Экватор (0° широты) — самая длинная параллель, около 40 075 км. Тропики расположены на 23,5° с.ш. и ю.ш., полярные круги — на 66,5° с.ш. и ю.ш. Один градус широты — примерно 111 км, а длина градуса долготы уменьшается от ~111 км на экваторе до нуля на полюсах. Координаты записывают парой «широта, долгота».', 'The equator (0° latitude) is the longest parallel, about 40,075 km. The tropics lie at 23.5° N/S and the polar circles at 66.5° N/S. One degree of latitude is about 111 km, while a degree of longitude shrinks from ~111 km at the equator to zero at the poles. Coordinates are written as “latitude, longitude”.'],
        facts: [
          ['Все меридианы сходятся на полюсах.', 'All meridians converge at the poles.'],
          ['Экватор — самая длинная параллель (~40 075 км).', 'The equator is the longest parallel (~40,075 km).'],
          ['Тропики — 23,5°, полярные круги — 66,5°.', 'Tropics are at 23.5°, polar circles at 66.5°.']
        ],
        testTopic: 'geography'
      },
      {
        id: 'greenwich-meridian',
        title: ['Гринвичский меридиан (0°)', 'Greenwich meridian (0°)'],
        short: ['Нулевой меридиан, от которого считают долготу и UTC.', 'The prime meridian for longitude and UTC.'],
        definition: ['Гринвичский меридиан — нулевой меридиан (0° долготы), проходящий через Гринвичскую обсерваторию в Лондоне.', 'The Greenwich meridian is the prime meridian (0° longitude) passing through the Royal Observatory in Greenwich, London.'],
        body: ['Положение нулевого меридиана утвердила Международная меридианная конференция в Вашингтоне в 1884 году. Долготу отсчитывают от него на восток и запад до 180°. От Гринвича ведёт начало всемирное координированное время UTC; среднее солнечное время на этом меридиане называют GMT.', 'Its position was adopted by the International Meridian Conference in Washington in 1884. Longitude is measured east and west from it to 180°. Coordinated Universal Time (UTC) is referenced to Greenwich; mean solar time on this meridian is GMT.'],
        facts: [
          ['Долгота Гринвича — 0°.', 'Greenwich longitude is 0°.'],
          ['UTC и GMT отсчитываются от Гринвичского меридиана.', 'UTC and GMT are referenced to Greenwich.'],
          ['Положение меридиана закрепили в 1884 году.', 'The meridian was established in 1884.']
        ],
        testTopic: 'geography'
      },
      {
        id: 'date-line',
        title: ['Линия перемены дат', 'International Date Line'],
        short: ['Граница «сегодня/вчера» около 180-го меридиана.', 'The “today/yesterday” boundary near the 180th meridian.'],
        definition: ['Линия перемены дат — условная граница в Тихом океане, примерно совпадающая со 180-м меридианом, где меняется календарная дата.', 'The International Date Line is a conventional boundary in the Pacific roughly following the 180th meridian where the calendar date changes.'],
        body: ['При пересечении линии с запада на восток (из Азии в Америку) дата уменьшается на сутки, а с востока на запад (из Америки в Азию) — увеличивается на сутки. Линия отклоняется от 180-го меридиана у Чукотки, Аляски, Кирибати, Самоа и других территорий, чтобы не разделять государства и острова.', 'Crossing west to east (Asia to America) subtracts one day; crossing east to west (America to Asia) adds one day. The line bends away from 180° around Chukotka, Alaska, Kiribati, Samoa and other territories to avoid splitting countries and islands.'],
        facts: [
          ['Запад → восток: минус один день.', 'West → east: subtract one day.'],
          ['Восток → запад: плюс один день.', 'East → west: add one day.'],
          ['Линия в основном проходит по Тихому океану.', 'The line runs mostly through the Pacific Ocean.']
        ],
        testTopic: 'geography'
      },
      {
        id: 'time-zones-utc',
        title: ['Часовые пояса и UTC', 'Time zones and UTC'],
        short: ['15° долготы = 1 час, 24 часовых пояса.', '15° longitude = 1 hour, 24 time zones.'],
        definition: ['Часовой пояс — полоса поверхности Земли примерно в 15° долготы с одинаковым местным временем; UTC — всемирное координированное время.', 'A time zone is a belt of Earth about 15° of longitude wide sharing local time; UTC is Coordinated Universal Time.'],
        body: ['Земля поворачивается на 360° за 24 часа, то есть на 15° в час; поэтому выделяют 24 пояса. Нулевой пояс связан с Гринвичским меридианом. К востоку время обычно больше (UTC+), к западу — меньше (UTC−). На практике границы поясов идут по странам и регионам; в России 11 часовых поясов.', 'Earth rotates 360° in 24 hours, or 15° per hour, giving 24 zones. The zero zone is tied to Greenwich. Time is usually later to the east (UTC+) and earlier to the west (UTC−). In practice zone borders follow countries and regions; Russia has 11 time zones.'],
        facts: [
          ['15° долготы = 1 час.', '15° of longitude = 1 hour.'],
          ['Москва зимой живёт по UTC+3.', 'Moscow uses UTC+3 in winter.'],
          ['UTC — эталон атомных часов, GMT — солнечное время Гринвича.', 'UTC is the atomic-clock standard; GMT is Greenwich mean solar time.']
        ],
        testTopic: 'geography'
      },
      {
        id: 'geoid',
        title: ['Геоид и форма Земли', 'Geoid and Earth’s shape'],
        short: ['Земля — не идеальный шар, а геоид: поверхность равного потенциала силы тяжести.', 'Earth is not a perfect sphere but a geoid: an equipotential surface of gravity.'],
        definition: ['Геоид — воображаемая поверхность равного гравитационного потенциала, совпадающая со средним уровнем Мирового океана и продолженная под материки.', 'The geoid is an imaginary equipotential surface of Earth’s gravity that coincides with mean sea level and extends beneath the continents.'],
        body: ['Почему Земля не шар: из-за вращения возникает центробежная сила, поэтому экватор вздувается, а полюса сплющиваются. Экваториальный радиус — 6378,1 км, полярный — 6356,8 км, разница около 21,4 км, сжатие ≈1/298,257. Из-за неоднородного распределения масс в коре и мантии геоид отклоняется от референц-эллипсоида WGS 84 примерно на ±100 м. Термин «геоид» ввёл Иоганн Бенедикт Листинг в 1873 году. Для карт и GPS используют эллипсоид, для высот — геоид (ортометрические высоты) или квазигеоид над сушей; современные модели геоида — EGM2008 и EGM2020.', 'Why Earth is not a sphere: rotation produces centrifugal force, so the equator bulges and the poles flatten. The equatorial radius is 6378.1 km and the polar radius 6356.8 km, a difference of about 21.4 km; flattening is ≈1/298.257. Because mass is unevenly distributed in the crust and mantle, the geoid deviates from the WGS 84 reference ellipsoid by about ±100 m. The term “geoid” was introduced by Johann Benedict Listing in 1873. Maps and GPS use the ellipsoid; heights use the geoid (orthometric heights) or the quasigeoid over land. Modern geoid models include EGM2008 and EGM2020.'],
        facts: [
          ['Экваториальный радиус 6378,1 км, полярный 6356,8 км — разница ≈21,4 км.', 'Equatorial radius 6378.1 km, polar radius 6356.8 km — a difference of ≈21.4 km.'],
          ['Сжатие Земли ≈1/298,257 из-за вращения.', 'Earth’s flattening is ≈1/298.257 due to rotation.'],
          ['Геоид отклоняется от эллипсоида примерно на ±100 м.', 'The geoid deviates from the ellipsoid by about ±100 m.'],
          ['Геоид — эквипотенциальная поверхность, а не физическая поверхность суши.', 'The geoid is an equipotential surface, not the physical land surface.']
        ],
        testTopic: 'geology'
      },
      {
        id: 'deposit',
        title: ['Месторождение полезного ископаемого', 'Mineral deposit'],
        short: ['Скопление минерального вещества, пригодное для промышленной разработки.', 'An accumulation of mineral material viable for industrial mining.'],
        definition: ['Месторождение полезного ископаемого — природное скопление минерального вещества, которое по качеству, запасам и условиям залегания пригодно для промышленной разработки.', 'A mineral deposit is a natural accumulation of mineral material that is economically viable to mine in terms of grade, reserves and occurrence.'],
        body: ['По происхождению выделяют магматические, пегматитовые, скарновые, гидротермальные, осадочные и стратиформные, россыпные, коры выветривания и метаморфические месторождения. Крупные скопления образуют бассейны и провинции; руда — порода или агрегат, из которого выгодно извлекать ценный компонент.', 'By origin there are magmatic, pegmatitic, skarn, hydrothermal, sedimentary and stratiform, placer, weathering and metamorphic deposits. Large concentrations form basins and provinces; ore is a rock or aggregate from which a valuable component can be extracted profitably.'],
        facts: [
          ['Месторождение оценивают по запасам, качеству руды и условиям залегания.', 'A deposit is evaluated by reserves, ore grade and mining conditions.'],
          ['Россыпь — скопление тяжёлых устойчивых минералов в рыхлых отложениях.', 'A placer is a concentration of heavy durable minerals in loose sediments.']
        ],
        testTopic: 'geology'
      },
      {
        id: 'magmatic-deposits',
        title: ['Магматические и пегматитовые месторождения', 'Magmatic and pegmatitic deposits'],
        short: ['Кристаллизация магмы: алмазы, хромиты, Cu–Ni, пегматиты.', 'Magma crystallisation: diamonds, chromite, Cu–Ni, pegmatites.'],
        definition: ['Магматические месторождения образуются при кристаллизации и ликвации магмы; пегматитовые — из остаточных богатых летучими расплавов.', 'Magmatic deposits form during magma crystallisation and liquation; pegmatitic deposits from volatile-rich residual melts.'],
        body: ['Примеры магматических: алмазы в кимберлитах Якутии, хромиты и титаномагнетиты, медно-никелевые руды Норильска, апатит Хибин. Пегматиты дают полевой шпат, кварц, слюду, турмалин, берилл, топаз, сподумен и редкие металлы.', 'Magmatic examples: Yakutian kimberlite diamonds, chromite and titanomagnetite, Norilsk Cu–Ni ores, Khibiny apatite. Pegmatites yield feldspar, quartz, mica, tourmaline, beryl, topaz, spodumene and rare metals.'],
        facts: [
          ['Алмазы связаны с кимберлитами и лампроитами.', 'Diamonds are associated with kimberlites and lamproites.'],
          ['Пегматиты — источник слюды, драгоценных камней и редких металлов.', 'Pegmatites supply mica, gemstones and rare metals.']
        ],
        testTopic: 'geology'
      },
      {
        id: 'hydrothermal-deposits',
        title: ['Гидротермальные и скарновые месторождения', 'Hydrothermal and skarn deposits'],
        short: ['Горячие растворы: золото, медь, полиметаллы, вольфрам.', 'Hot fluids: gold, copper, polymetals, tungsten.'],
        definition: ['Гидротермальные месторождения отлагаются из горячих минерализованных растворов; скарновые возникают на контакте интрузий с карбонатными породами.', 'Hydrothermal deposits precipitate from hot mineral-bearing fluids; skarn deposits form where intrusions contact carbonate rocks.'],
        body: ['Гидротермальные: золото Колымы и Урала, медно-порфировые руды Чили, олово и вольфрам, свинец и цинк, ртуть, сурьма, уран. Скарновые: магнетит, вольфрам, медь, полиметаллы.', 'Hydrothermal: gold of Kolyma and the Urals, Chilean porphyry copper, tin and tungsten, lead–zinc, mercury, antimony, uranium. Skarn: magnetite, tungsten, copper, polymetals.'],
        facts: [
          ['Формы рудных тел — жилы, штокверки, линзы.', 'Ore bodies occur as veins, stockworks and lenses.'],
          ['Порфировые месторождения дают основную часть меди.', 'Porphyry deposits supply most of the world’s copper.']
        ],
        testTopic: 'geology'
      },
      {
        id: 'sedimentary-deposits',
        title: ['Осадочные и стратиформные месторождения', 'Sedimentary and stratiform deposits'],
        short: ['Нефть, газ, уголь, железо, соли, фосфориты.', 'Oil, gas, coal, iron, salts, phosphorites.'],
        definition: ['Осадочные месторождения образуются при накоплении и преобразовании вещества в водоёмах и на суше; стратиформные приурочены к пластам.', 'Sedimentary deposits form by accumulation and alteration of material in basins and on land; stratiform deposits are confined to layered strata.'],
        body: ['Примеры: нефть и газ Западной Сибири и Персидского залива, уголь Кузбасса и Донбасса, железистые кварциты КМА, марганцевые руды, бокситы, фосфориты, соли Соликамска и Прикаспия.', 'Examples: oil and gas of West Siberia and the Persian Gulf, coal of Kuzbass and Donbas, KMA banded iron formations, manganese ores, bauxite, phosphorites, salts of Solikamsk and the Caspian region.'],
        facts: [
          ['Пласты полезного ископаемого выдержаны по площади.', 'Mineral layers are laterally extensive.'],
          ['Нефть и газ связаны с ловушками-антиклиналями, рифами и тектоническими экранами.', 'Oil and gas are trapped in anticlines, reefs and tectonic traps.']
        ],
        testTopic: 'geology'
      },
      {
        id: 'placer-weathering-deposits',
        title: ['Россыпные месторождения и коры выветривания', 'Placer and weathering deposits'],
        short: ['Золото, алмазы, ильменит, циркон; бокситы, каолин, никель.', 'Gold, diamonds, ilmenite, zircon; bauxite, kaolin, nickel.'],
        definition: ['Россыпи — механические скопления тяжёлых устойчивых минералов в рыхлых отложениях; месторождения кор выветривания — остаточные или инфильтрационные скопления в зоне выветривания.', 'Placers are mechanical concentrations of heavy durable minerals in loose sediments; weathering deposits are residual or infiltration concentrations in the weathering zone.'],
        body: ['Россыпи дают золото, платину, алмазы, ильменит, рутил, циркон, касситерит. Коры выветривания — бокситы-латериты, железные и никелевые силикатные руды, каолин, урановые и медные инфильтрационные руды.', 'Placers yield gold, platinum, diamonds, ilmenite, rutile, zircon, cassiterite. Weathering crusts host lateritic bauxite, iron and nickel silicate ores, kaolin, uranium and copper infiltration ores.'],
        facts: [
          ['Россыпи образуются при разрушении коренных руд и переносе обломков водой.', 'Placers form by breakdown of primary ores and water transport of fragments.'],
          ['Бокситы часто связаны с латеритным выветриванием во влажных тропиках.', 'Bauxite is often linked to lateritic weathering in humid tropics.']
        ],
        testTopic: 'geology'
      }
    ]
  });
})();
