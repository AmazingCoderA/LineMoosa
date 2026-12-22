/* ============================================================
   LineMoosa · тесты: строение Земли, границы и месторождения
   ============================================================ */
(function () {
  'use strict';

  window.TestBankExtra6 = [
    {
      id: 'x6e1', topic: 'geology', level: 1,
      q: ['Что разделяет граница Мохоровичича?', 'What does the Mohorovičić discontinuity separate?'],
      o: [
        ['Мантию и внешнее ядро', 'Mantle and outer core'],
        ['Земную кору и мантию', 'Crust and mantle'],
        ['Внешнее и внутреннее ядро', 'Outer and inner core'],
        ['Литосферу и астеносферу', 'Lithosphere and asthenosphere']
      ],
      c: 1,
      e: ['Граница Мохоровичича (Мохо) — нижняя граница земной коры, ниже неё начинается мантия.', 'The Mohorovičić (Moho) discontinuity is the base of the crust; the mantle begins below it.']
    },
    {
      id: 'x6e2', topic: 'geology', level: 1,
      q: ['На какой глубине залегает граница Мохоровичича под океанами?', 'At what depth does the Moho lie beneath the oceans?'],
      o: [
        ['5–10 км', '5–10 km'],
        ['30–70 км', '30–70 km'],
        ['2900 км', '2900 km'],
        ['5150 км', '5150 km']
      ],
      c: 0,
      e: ['Океаническая кора тонкая: под океанами Мохо залегает на 5–10 км, под континентами — на 30–70 км.', 'Oceanic crust is thin: the Moho lies at 5–10 km beneath oceans and 30–70 km beneath continents.']
    },
    {
      id: 'x6e3', topic: 'geology', level: 1,
      q: ['Кто открыл границу Мохоровичича в 1909 году?', 'Who discovered the Mohorovičić discontinuity in 1909?'],
      o: [
        ['Бено Гутенберг', 'Beno Gutenberg'],
        ['Инге Леманн', 'Inge Lehmann'],
        ['Андрия Мохоровичич', 'Andrija Mohorovičić'],
        ['Альфред Вегенер', 'Alfred Wegener']
      ],
      c: 2,
      e: ['Андрия Мохоровичич установил границу по записям землетрясения в долине Купы (Хорватия).', 'Andrija Mohorovičić identified it from records of the Kupa valley earthquake (Croatia).']
    },
    {
      id: 'x6e4', topic: 'geology', level: 1,
      q: ['На какой глубине находится граница Гутенберга?', 'At what depth is the Gutenberg discontinuity?'],
      o: [
        ['Около 660 км', 'About 660 km'],
        ['Около 2900 км', 'About 2900 km'],
        ['Около 410 км', 'About 410 km'],
        ['Около 5150 км', 'About 5150 km']
      ],
      c: 1,
      e: ['Граница Гутенберга на глубине около 2900 км разделяет мантию и внешнее ядро.', 'The Gutenberg discontinuity at about 2900 km separates the mantle and outer core.']
    },
    {
      id: 'x6e5', topic: 'geology', level: 2,
      q: ['Через какую оболочку Земли не проходят поперечные S-волны?', 'Which layer of the Earth do shear S-waves fail to pass through?'],
      o: [
        ['Внутреннее ядро', 'Inner core'],
        ['Нижнюю мантию', 'Lower mantle'],
        ['Внешнее ядро', 'Outer core'],
        ['Земную кору', 'Crust']
      ],
      c: 2,
      e: ['S-волны не распространяются в жидкой среде, поэтому они исчезают за границей Гутенберга — внешнее ядро жидкое.', 'S-waves cannot propagate through liquids, so they disappear beyond the Gutenberg discontinuity — the outer core is liquid.']
    },
    {
      id: 'x6e6', topic: 'geology', level: 2,
      q: ['Что разделяет граница Леманн на глубине около 5150 км?', 'What does the Lehmann discontinuity at about 5150 km separate?'],
      o: [
        ['Внешнее и внутреннее ядро', 'Outer and inner core'],
        ['Кору и мантию', 'Crust and mantle'],
        ['Верхнюю и нижнюю мантию', 'Upper and lower mantle'],
        ['Мантию и внешнее ядро', 'Mantle and outer core']
      ],
      c: 0,
      e: ['Граница Леманн, открытая Инге Леманн в 1936 году, разделяет жидкое внешнее и твёрдое внутреннее ядро.', 'The Lehmann discontinuity, discovered by Inge Lehmann in 1936, separates the liquid outer core from the solid inner core.']
    },
    {
      id: 'x6e7', topic: 'geology', level: 1,
      q: ['Что такое астеносфера?', 'What is the asthenosphere?'],
      o: [
        ['Твёрдый слой земной коры', 'A rigid layer of the crust'],
        ['Пластичный частично подплавленный слой верхней мантии', 'A plastic, partially molten layer of the upper mantle'],
        ['Жидкое железо-никелевое ядро', 'Liquid iron–nickel core'],
        ['Слой осадочных пород на дне океана', 'A layer of ocean-floor sediments']
      ],
      c: 1,
      e: ['Астеносфера — пластичный слой верхней мантии под литосферой; по ней скользят литосферные плиты.', 'The asthenosphere is the plastic upper-mantle layer beneath the lithosphere over which plates slide.']
    },
    {
      id: 'x6e8', topic: 'geology', level: 1,
      q: ['Что называют месторождением полезного ископаемого?', 'What is a mineral deposit?'],
      o: [
        ['Природное скопление, пригодное для промышленной разработки', 'A natural accumulation viable for industrial mining'],
        ['Любую горную породу на поверхности', 'Any rock on the surface'],
        ['Музейную коллекцию минералов', 'A museum mineral collection'],
        ['Пустую горную выработку', 'An empty mine working']
      ],
      c: 0,
      e: ['Месторождение — природное скопление минерального вещества, которое по качеству, запасам и залеганию пригодно для промышленной разработки.', 'A deposit is a natural accumulation of mineral material that is economically viable to mine in terms of grade, reserves and occurrence.']
    },
    {
      id: 'x6e9', topic: 'geology', level: 2,
      q: ['К какому генетическому типу относятся алмазы в кимберлитах?', 'To which genetic type do diamonds in kimberlites belong?'],
      o: [
        ['Осадочные', 'Sedimentary'],
        ['Гидротермальные', 'Hydrothermal'],
        ['Магматические', 'Magmatic'],
        ['Россыпные', 'Placer']
      ],
      c: 2,
      e: ['Кимберлиты — магматические породы, поэтому алмазы в них образуют магматические месторождения.', 'Kimberlites are igneous rocks, so diamonds hosted in them form magmatic deposits.']
    },
    {
      id: 'x6e10', topic: 'geology', level: 2,
      q: ['Россыпное золото в речных отложениях — это какой тип месторождения?', 'Placer gold in river sediments is which type of deposit?'],
      o: [
        ['Скарновый', 'Skarn'],
        ['Россыпной', 'Placer'],
        ['Пегматитовый', 'Pegmatitic'],
        ['Метаморфический', 'Metamorphic']
      ],
      c: 1,
      e: ['Россыпи — механические скопления тяжёлых устойчивых минералов (золота, платины, алмазов) в рыхлых отложениях.', 'Placers are mechanical concentrations of heavy durable minerals (gold, platinum, diamonds) in loose sediments.']
    },
    {
      id: 'x6e11', topic: 'geology', level: 1,
      q: ['Нефть, газ, уголь и каменная соль — месторождения какого типа?', 'Oil, gas, coal and rock salt are deposits of which type?'],
      o: [
        ['Осадочные', 'Sedimentary'],
        ['Магматические', 'Magmatic'],
        ['Скарновые', 'Skarn'],
        ['Пегматитовые', 'Pegmatitic']
      ],
      c: 0,
      e: ['Нефть, газ, уголь и соли образуют осадочные и стратиформные месторождения в осадочных бассейнах.', 'Oil, gas, coal and salts form sedimentary and stratiform deposits in sedimentary basins.']
    },
    {
      id: 'x6e12', topic: 'geology', level: 2,
      q: ['Латеритные бокситы образуются в месторождениях какого типа?', 'Lateritic bauxites form in which type of deposit?'],
      o: [
        ['Гидротермальных', 'Hydrothermal'],
        ['Россыпных', 'Placer'],
        ['Пегматитовых', 'Pegmatitic'],
        ['Кор выветривания', 'Weathering deposits']
      ],
      c: 3,
      e: ['Бокситы латеритного типа — остаточные месторождения коры выветривания влажных тропиков.', 'Lateritic bauxites are residual weathering-crust deposits of humid tropics.']
    },
    {
      id: 'x6e13', topic: 'geology', level: 2,
      q: ['С чем связаны сейсмические границы 410 и 660 км в мантии?', 'What causes the 410 and 660 km seismic discontinuities in the mantle?'],
      o: [
        ['С исчезновением S-волн', 'With the disappearance of S-waves'],
        ['С фазовыми переходами оливина и рингвудита', 'With phase transitions of olivine and ringwoodite'],
        ['С границей кора–мантия', 'With the crust–mantle boundary'],
        ['С переходом во внешнее ядро', 'With the transition to the outer core']
      ],
      c: 1,
      e: ['На 410 км оливин переходит в вадслеит, на 660 км рингвудит распадается на бриджманит и ферропериклаз.', 'At 410 km olivine transforms into wadsleyite; at 660 km ringwoodite breaks down into bridgmanite and ferropericlase.']
    },
    {
      id: 'x6e14', topic: 'geology', level: 1,
      q: ['Что называют геоидом?', 'What is the geoid?'],
      o: [
        ['Идеальный шар радиусом 6371 км', 'A perfect sphere of radius 6371 km'],
        ['Поверхность равного гравитационного потенциала, близкую к среднему уровню океана', 'An equipotential surface of gravity close to mean sea level'],
        ['Поверхность суши без океанов', 'The land surface without oceans'],
        ['Слой атмосферы над Землёй', 'An atmospheric layer above Earth']
      ],
      c: 1,
      e: ['Геоид — воображаемая эквипотенциальная поверхность, совпадающая со средним уровнем Мирового океана и продолженная под материки.', 'The geoid is an imaginary equipotential surface matching mean sea level and extended beneath the continents.']
    },
    {
      id: 'x6e15', topic: 'geology', level: 2,
      q: ['Почему Земля сплюснута у полюсов?', 'Why is Earth flattened at the poles?'],
      o: [
        ['Из-за вращения и центробежной силы', 'Because of rotation and centrifugal force'],
        ['Из-за притяжения Луны', 'Because of the Moon’s attraction'],
        ['Из-за давления атмосферы', 'Because of atmospheric pressure'],
        ['Из-за движения литосферных плит', 'Because of plate tectonics']
      ],
      c: 0,
      e: ['Вращение создаёт центробежную силу: экватор вздувается, полярный радиус становится меньше экваториального примерно на 21,4 км.', 'Rotation creates centrifugal force: the equator bulges and the polar radius becomes about 21.4 km smaller than the equatorial one.']
    },
    {
      id: 'x6e16', topic: 'geology', level: 2,
      q: ['На сколько экваториальный радиус Земли больше полярного?', 'How much larger is Earth’s equatorial radius than its polar radius?'],
      o: [
        ['Примерно на 21,4 км', 'By about 21.4 km'],
        ['Примерно на 100 м', 'By about 100 m'],
        ['Примерно на 637 км', 'By about 637 km'],
        ['Они равны', 'They are equal']
      ],
      c: 0,
      e: ['Экваториальный радиус 6378,1 км, полярный 6356,8 км; разница около 21,4 км, сжатие ≈1/298,257.', 'Equatorial radius 6378.1 km, polar radius 6356.8 km; the difference is about 21.4 km and flattening is ≈1/298.257.']
    },
    {
      id: 'x6e17', topic: 'geography', level: 1,
      q: ['Что такое Гринвичский меридиан?', 'What is the Greenwich meridian?'],
      o: [
        ['Нулевой меридиан (0° долготы), от которого считают долготу и UTC', 'The prime meridian (0° longitude) used for longitude and UTC'],
        ['Самая длинная параллель', 'The longest parallel'],
        ['Линия перемены дат', 'The International Date Line'],
        ['Полярный круг', 'The polar circle']
      ],
      c: 0,
      e: ['Гринвичский меридиан проходит через Гринвичскую обсерваторию в Лондоне; его положение закрепили в 1884 году, от него отсчитывают долготу и всемирное время UTC.', 'The Greenwich meridian passes through the Royal Observatory in Greenwich, London; its position was adopted in 1884, and longitude and UTC are referenced to it.']
    },
    {
      id: 'x6e18', topic: 'geography', level: 2,
      q: ['Вы пересекаете линию перемены дат с запада на восток. Что происходит с датой?', 'You cross the International Date Line from west to east. What happens to the date?'],
      o: [
        ['Уменьшается на сутки', 'It decreases by one day'],
        ['Увеличивается на сутки', 'It increases by one day'],
        ['Не меняется', 'It does not change'],
        ['Увеличивается на час', 'It increases by one hour']
      ],
      c: 0,
      e: ['При движении с запада на восток (из Азии в Америку) календарная дата уменьшается на сутки, а с востока на запад — увеличивается на сутки.', 'Going west to east (Asia to America) subtracts one calendar day; going east to west adds one day.']
    },
    {
      id: 'x6e19', topic: 'geography', level: 1,
      q: ['Сколько градусов долготы соответствует разнице во времени в 1 час?', 'How many degrees of longitude correspond to a 1-hour time difference?'],
      o: [
        ['1°', '1°'],
        ['15°', '15°'],
        ['23,5°', '23.5°'],
        ['66,5°', '66.5°']
      ],
      c: 1,
      e: ['Земля поворачивается на 360° за 24 часа, то есть на 15° за час; поэтому часовые пояса примерно по 15° долготы.', 'Earth rotates 360° in 24 hours, or 15° per hour; time zones are therefore about 15° of longitude wide.']
    },
    {
      id: 'x6e20', topic: 'geography', level: 1,
      q: ['На какой широте расположены тропики?', 'At what latitude are the tropics located?'],
      o: [
        ['0°', '0°'],
        ['23,5°', '23.5°'],
        ['45°', '45°'],
        ['66,5°', '66.5°']
      ],
      c: 1,
      e: ['Тропики лежат на 23,5° с.ш. и ю.ш., полярные круги — на 66,5°, экватор — на 0°.', 'The tropics lie at 23.5° N/S, the polar circles at 66.5°, and the equator at 0°.']
    }
  ];
})();
