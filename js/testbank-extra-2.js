/* ============================================================
   LineMoosa · второй расширенный банк вопросов
   Темы из олимпиадных заданий прошлых лет: диагностика,
   выветривание, тектоника, метаморфизм, рудные зоны.
   ============================================================ */
(function () {
  'use strict';

  window.TestBankExtra2 = [
    /* ---------- теория ---------- */
    {
      id: 'yth1', topic: 'theory', level: 1,
      q: ['Что описывает блеск минерала?', 'What does a mineral’s lustre describe?'],
      o: [
        ['Характер отражения света поверхностью', 'How the surface reflects light'],
        ['Твёрдость по шкале Мооса', 'Hardness on the Mohs scale'],
        ['Цвет порошка', 'The colour of the powder'],
        ['Магнитные свойства', 'Magnetic properties']
      ],
      c: 0,
      e: ['Блеск бывает металлическим, стеклянным, перламутровым, жирным, шелковистым и алмазным.', 'Lustre may be metallic, vitreous, pearly, greasy, silky or adamantine.']
    },
    {
      id: 'yth2', topic: 'theory', level: 2,
      q: ['Какой минерал имеет металлический блеск?', 'Which mineral has a metallic lustre?'],
      o: [['Кварц', 'Quartz'], ['Галенит', 'Galena'], ['Гипс', 'Gypsum'], ['Тальк', 'Talc']],
      c: 1,
      e: ['Галенит PbS непрозрачен и отражает свет как металл.', 'Galena PbS is opaque and reflects light like a metal.']
    },
    {
      id: 'yth3', topic: 'theory', level: 2,
      q: ['Что такое прозрачность минерала?', 'What is mineral transparency?'],
      o: [
        ['Способность пропускать свет', 'The ability to transmit light'],
        ['Способность царапать стекло', 'The ability to scratch glass'],
        ['Способность притягиваться магнитом', 'The ability to be attracted by a magnet'],
        ['Способность растворяться в воде', 'The ability to dissolve in water']
      ],
      c: 0,
      e: ['Прозрачные минералы пропускают свет, просвечивающие рассеивают его, непрозрачные не пропускают.', 'Transparent minerals transmit light, translucent ones scatter it, opaque ones block it.']
    },
    {
      id: 'yth4', topic: 'theory', level: 2,
      q: ['Какой металл обладает ковкостью?', 'Which metal is malleable?'],
      o: [['Пирит', 'Pyrite'], ['Золото', 'Gold'], ['Кварц', 'Quartz'], ['Кальцит', 'Calcite']],
      c: 1,
      e: ['Золото и медь деформируются без раскола, а пирит хрупок.', 'Gold and copper deform without breaking, while pyrite is brittle.']
    },
    {
      id: 'yth5', topic: 'theory', level: 3,
      q: ['Чем отличается спайность пироксена от спайности амфибола?', 'How does pyroxene cleavage differ from amphibole cleavage?'],
      o: [
        ['У пироксена угол около 90°, у амфибола — около 60° и 120°', 'Pyroxene about 90°, amphibole about 60° and 120°'],
        ['У пироксена спайности нет', 'Pyroxene has no cleavage'],
        ['У амфибола только одна плоскость', 'Amphibole has only one plane'],
        ['Они одинаковы', 'They are identical']
      ],
      c: 0,
      e: ['Угол спайности — ключевой признак при различении пироксенов и амфиболов.', 'Cleavage angle is a key feature distinguishing pyroxenes from amphiboles.']
    },
    {
      id: 'yth6', topic: 'theory', level: 3,
      q: ['Что общего у кианита, андалузита и силлиманита?', 'What do kyanite, andalusite and sillimanite share?'],
      o: [
        ['Формула Al₂SiO₅', 'The formula Al₂SiO₅'],
        ['Они все карбонаты', 'They are all carbonates'],
        ['Они все магнитны', 'They are all magnetic'],
        ['Они все имеют твёрдость 3', 'They all have hardness 3']
      ],
      c: 0,
      e: ['Это полиморфы Al₂SiO₅, устойчивые при разных давлениях и температурах.', 'They are Al₂SiO₅ polymorphs stable at different pressures and temperatures.']
    },
    {
      id: 'yth7', topic: 'theory', level: 2,
      q: ['Почему кварц используют в часах?', 'Why is quartz used in watches?'],
      o: [
        ['Он пьезоэлектрик и даёт стабильные колебания', 'It is piezoelectric and gives stable oscillations'],
        ['Он магнитен', 'It is magnetic'],
        ['Он растворяется в воде', 'It dissolves in water'],
        ['Он имеет металлический блеск', 'It has a metallic lustre']
      ],
      c: 0,
      e: ['Пьезоэлектрический эффект кварца позволяет получать точные колебания.', 'The piezoelectric effect of quartz provides precise oscillations.']
    },
    {
      id: 'yth8', topic: 'theory', level: 3,
      q: ['Какой минерал радиоактивен?', 'Which mineral is radioactive?'],
      o: [['Уранинит', 'Uraninite'], ['Кварц', 'Quartz'], ['Галит', 'Halite'], ['Гипс', 'Gypsum']],
      c: 0,
      e: ['Уранинит содержит уран и требует осторожного обращения.', 'Uraninite contains uranium and must be handled carefully.']
    },

    /* ---------- геология ---------- */
    {
      id: 'yge1', topic: 'geology', level: 1,
      q: ['Что такое спрединг?', 'What is seafloor spreading?'],
      o: [
        ['Раздвижение плит в срединно-океанических хребтах', 'Plates moving apart at mid-ocean ridges'],
        ['Погружение плиты в мантию', 'A plate sinking into the mantle'],
        ['Сжатие слоёв в складки', 'Compression of layers into folds'],
        ['Растворение известняка', 'Dissolution of limestone']
      ],
      c: 0,
      e: ['При спрединге образуется новая океаническая кора, а океан расширяется.', 'Spreading creates new oceanic crust and widens the ocean.']
    },
    {
      id: 'yge2', topic: 'geology', level: 2,
      q: ['Что характерно для зоны субдукции?', 'What is typical of a subduction zone?'],
      o: [
        ['Глубоководный жёлоб, вулканы и землетрясения', 'A deep trench, volcanoes and earthquakes'],
        ['Только горизонтальные слои', 'Only horizontal layers'],
        ['Только ледниковые отложения', 'Only glacial deposits'],
        ['Полное отсутствие магматизма', 'Complete absence of magmatism']
      ],
      c: 0,
      e: ['Океаническая плита погружается, вызывая вулканизм, сейсмичность и высокобарический метаморфизм.', 'The oceanic plate sinks, causing volcanism, seismicity and high-pressure metamorphism.']
    },
    {
      id: 'yge3', topic: 'geology', level: 1,
      q: ['Какой объект является примером континентального рифта?', 'Which feature is an example of a continental rift?'],
      o: [['Байкал', 'Lake Baikal'], ['Эверест', 'Everest'], ['Сахара', 'The Sahara'], ['Амазонка', 'The Amazon']],
      c: 0,
      e: ['Байкальская впадина — крупный континентальный рифт.', 'The Baikal basin is a major continental rift.']
    },
    {
      id: 'yge4', topic: 'geology', level: 2,
      q: ['Разлом Сан-Андреас — это…', 'The San Andreas Fault is…'],
      o: [
        ['трансформный разлом', 'a transform fault'],
        ['срединно-океанический хребет', 'a mid-ocean ridge'],
        ['вулкан', 'a volcano'],
        ['ледник', 'a glacier']
      ],
      c: 0,
      e: ['Плиты скользят друг относительно друга, вызывая землетрясения.', 'Plates slide past each other, causing earthquakes.']
    },
    {
      id: 'yge5', topic: 'geology', level: 2,
      q: ['Что такое антиклиналь?', 'What is an anticline?'],
      o: [
        ['Складка, выпуклая вверх', 'An upward-arching fold'],
        ['Складка, вогнутая вниз', 'A downward-bending fold'],
        ['Разлом со смещением', 'A fault with displacement'],
        ['Вулканический конус', 'A volcanic cone']
      ],
      c: 0,
      e: ['Антиклиналь выпукла вверх, синклиналь — вниз.', 'An anticline arches up; a syncline bends down.']
    },
    {
      id: 'yge6', topic: 'geology', level: 2,
      q: ['При каком напряжении образуется сброс?', 'Under what stress does a normal fault form?'],
      o: [['При растяжении', 'Extension'], ['При сжатии', 'Compression'], ['При сдвиге', 'Shear'], ['При нагреве', 'Heating']],
      c: 0,
      e: ['Сбросы образуются при растяжении, взбросы — при сжатии.', 'Normal faults form under extension; reverse faults under compression.']
    },
    {
      id: 'yge7', topic: 'geology', level: 1,
      q: ['Что происходит при морозном выветривании?', 'What happens during frost weathering?'],
      o: [
        ['Вода в трещинах замерзает и расширяется', 'Water in cracks freezes and expands'],
        ['Порода плавится', 'Rock melts'],
        ['Минералы растворяются в кислоте', 'Minerals dissolve in acid'],
        ['Образуется магма', 'Magma forms']
      ],
      c: 0,
      e: ['Лёд увеличивается в объёме примерно на 9% и расклинивает породу.', 'Ice expands by about 9% and wedges the rock apart.']
    },
    {
      id: 'yge8', topic: 'geology', level: 2,
      q: ['Во что превращается полевой шпат при гидролизе?', 'What does feldspar become during hydrolysis?'],
      o: [['В каолинит', 'Kaolinite'], ['В кварц', 'Quartz'], ['В кальцит', 'Calcite'], ['В пирит', 'Pyrite']],
      c: 0,
      e: ['Гидролиз полевых шпатов даёт глинистые минералы, прежде всего каолинит.', 'Hydrolysis of feldspars produces clay minerals, mainly kaolinite.']
    },
    {
      id: 'yge9', topic: 'geology', level: 2,
      q: ['Во что окисляется пирит в зоне выветривания?', 'What does pyrite oxidise to in the weathering zone?'],
      o: [['В ярозит', 'Jarosite'], ['В галит', 'Halite'], ['В кварц', 'Quartz'], ['В доломит', 'Dolomite']],
      c: 0,
      e: ['Окисление пирита даёт сульфаты железа, в том числе ярозит.', 'Pyrite oxidation produces iron sulfates, including jarosite.']
    },
    {
      id: 'yge10', topic: 'geology', level: 1,
      q: ['Что такое карст?', 'What is karst?'],
      o: [
        ['Растворение карбонатных пород водой', 'Dissolution of carbonate rocks by water'],
        ['Ледниковая эрозия', 'Glacial erosion'],
        ['Вулканическое извержение', 'A volcanic eruption'],
        ['Метаморфизм глин', 'Metamorphism of clays']
      ],
      c: 0,
      e: ['Карст образует пещеры, воронки и подземные реки.', 'Karst forms caves, sinkholes and underground rivers.']
    },
    {
      id: 'yge11', topic: 'geology', level: 2,
      q: ['Какая порода образуется при латеритном выветривании и служит рудой алюминия?', 'Which rock forms by lateritic weathering and serves as aluminium ore?'],
      o: [['Боксит', 'Bauxite'], ['Известняк', 'Limestone'], ['Гранит', 'Granite'], ['Кварцит', 'Quartzite']],
      c: 0,
      e: ['В тропиках выносятся кремний и щёлочи, а алюминий накапливается в боксите.', 'In the tropics silica and alkalis leach out while aluminium concentrates in bauxite.']
    },
    {
      id: 'yge12', topic: 'geology', level: 2,
      q: ['Что такое тиллит?', 'What is tillite?'],
      o: [
        ['Ископаемая морена', 'Fossil moraine'],
        ['Хемогенный известняк', 'Chemical limestone'],
        ['Вулканическое стекло', 'Volcanic glass'],
        ['Метаморфический сланец', 'Metamorphic schist']
      ],
      c: 0,
      e: ['Тиллит — уплотнённая ледниковая морена с несортированными обломками.', 'Tillite is compacted glacial moraine with unsorted fragments.']
    },
    {
      id: 'yge13', topic: 'geology', level: 3,
      q: ['По какому минералу определяют высокое давление метаморфизма?', 'Which mineral indicates high-pressure metamorphism?'],
      o: [['Кианит', 'Kyanite'], ['Андалузит', 'Andalusite'], ['Ортоклаз', 'Orthoclase'], ['Галит', 'Halite']],
      c: 0,
      e: ['Кианит устойчив при высоком давлении, андалузит — при низком.', 'Kyanite is stable at high pressure; andalusite at low pressure.']
    },
    {
      id: 'yge14', topic: 'geology', level: 3,
      q: ['Что кристаллизуется из магмы первым по ряду Боуэна?', 'What crystallises first from magma in Bowen’s series?'],
      o: [['Оливин', 'Olivine'], ['Кварц', 'Quartz'], ['Ортоклаз', 'Orthoclase'], ['Мускавит', 'Muscovite']],
      c: 0,
      e: ['Оливин и пироксен кристаллизуются раньше полевых шпатов и кварца.', 'Olivine and pyroxene crystallise before feldspars and quartz.']
    },

    /* ---------- география ---------- */
    {
      id: 'ygg1', topic: 'geography', level: 2,
      q: ['Где образуются малахит и азурит?', 'Where do malachite and azurite form?'],
      o: [
        ['В зоне окисления медных руд', 'In the oxidation zone of copper ores'],
        ['В ядре Земли', 'In the Earth’s core'],
        ['В ледниках', 'In glaciers'],
        ['В магматической камере', 'In a magma chamber']
      ],
      c: 0,
      e: ['Это вторичные медные карбонаты, образующиеся при окислении сульфидов.', 'They are secondary copper carbonates formed by sulfide oxidation.']
    },
    {
      id: 'ygg2', topic: 'geography', level: 2,
      q: ['Что такое госсан (железная шляпа)?', 'What is a gossan?'],
      o: [
        ['Окисленная верхушка сульфидной залежи', 'The oxidised top of a sulfide deposit'],
        ['Слой угля', 'A coal seam'],
        ['Вулканический пепел', 'Volcanic ash'],
        ['Ледниковая морена', 'Glacial moraine']
      ],
      c: 0,
      e: ['Госсан сложен оксидами железа и помогает искать руды под ним.', 'A gossan consists of iron oxides and helps exploration for ores beneath.']
    },
    {
      id: 'ygg3', topic: 'geography', level: 3,
      q: ['Какой минерал накапливается в зоне цементации медных месторождений?', 'Which mineral accumulates in the cementation zone of copper deposits?'],
      o: [['Халькозин', 'Chalcocite'], ['Кварц', 'Quartz'], ['Галит', 'Halite'], ['Гипс', 'Gypsum']],
      c: 0,
      e: ['Халькозин Cu₂S содержит до 80% меди и обогащает зону цементации.', 'Chalcocite Cu₂S contains up to 80% copper and enriches the cementation zone.']
    },
    {
      id: 'ygg4', topic: 'geography', level: 3,
      q: ['С какими породами связаны крупные месторождения редкоземельных элементов?', 'Which rocks host major rare-earth deposits?'],
      o: [['С карбонатитами', 'Carbonatites'], ['С кварцитами', 'Quartzites'], ['С каменной солью', 'Rock salt'], ['С известняками', 'Limestones']],
      c: 0,
      e: ['Карбонатиты и щелочные комплексы дают редкие земли, ниобий и апатит.', 'Carbonatites and alkaline complexes supply rare earths, niobium and apatite.']
    },
    {
      id: 'ygg5', topic: 'geography', level: 2,
      q: ['Из какого минерала получают вольфрам?', 'Which mineral is the source of tungsten?'],
      o: [['Вольфрамит', 'Wolframite'], ['Галенит', 'Galena'], ['Сфалерит', 'Sphalerite'], ['Пирит', 'Pyrite']],
      c: 0,
      e: ['Вольфрамит (Fe,Mn)WO₄ — главная руда вольфрама.', 'Wolframite (Fe,Mn)WO₄ is the main tungsten ore.']
    },
    {
      id: 'ygg6', topic: 'geography', level: 1,
      q: ['Из какого минерала получают олово?', 'Which mineral is the source of tin?'],
      o: [['Касситерит', 'Cassiterite'], ['Магнетит', 'Magnetite'], ['Кальцит', 'Calcite'], ['Галит', 'Halite']],
      c: 0,
      e: ['Касситерит SnO₂ — главная оловянная руда.', 'Cassiterite SnO₂ is the main tin ore.']
    },
    {
      id: 'ygg7', topic: 'geography', level: 3,
      q: ['Какой минерал служит главным источником никеля в сульфидных рудах?', 'Which mineral is the main nickel source in sulfide ores?'],
      o: [['Пентландит', 'Pentlandite'], ['Пирит', 'Pyrite'], ['Галенит', 'Galena'], ['Киноварь', 'Cinnabar']],
      c: 0,
      e: ['Пентландит (Fe,Ni)₉S₈ — важнейший сульфидный минерал никеля.', 'Pentlandite (Fe,Ni)₉S₈ is the key nickel sulfide mineral.']
    },
    {
      id: 'ygg8', topic: 'geography', level: 3,
      q: ['Какой минерал является рудой платиновых металлов?', 'Which mineral is a platinum-group ore?'],
      o: [['Сперрилит', 'Sperrylite'], ['Галит', 'Halite'], ['Кварц', 'Quartz'], ['Гипс', 'Gypsum']],
      c: 0,
      e: ['Сперрилит PtAs₂ — один из минералов платиновой группы.', 'Sperrylite PtAs₂ is a platinum-group mineral.']
    },

    /* ---------- олимпиада ---------- */
    {
      id: 'yol1', topic: 'olympiad', level: 3,
      q: ['Минерал прозрачен, имеет твёрдость 3, совершенную ромбоэдрическую спайность и бурно вскипает с HCl. Что это?', 'A transparent mineral has hardness 3, perfect rhombohedral cleavage and fizzes vigorously with HCl. What is it?'],
      o: [['Кальцит', 'Calcite'], ['Кварц', 'Quartz'], ['Галит', 'Halite'], ['Флюорит', 'Fluorite']],
      c: 0,
      e: ['Совокупность признаков однозначно указывает на кальцит.', 'The combination points clearly to calcite.']
    },
    {
      id: 'yol2', topic: 'olympiad', level: 3,
      q: ['В каком минерале массовая доля железа выше?', 'Which mineral has the higher mass fraction of iron?'],
      o: [['Магнетит', 'Magnetite'], ['Гематит', 'Hematite'], ['Пирит', 'Pyrite'], ['Сидерит', 'Siderite']],
      c: 0,
      e: ['В магнетите Fe₃O₄ около 72% железа, в гематите Fe₂O₃ — около 70%.', 'Magnetite Fe₃O₄ contains about 72% iron; hematite Fe₂O₃ about 70%.']
    },
    {
      id: 'yol3', topic: 'olympiad', level: 3,
      q: ['Почему алмаз очень твёрд, но хрупок?', 'Why is diamond very hard yet brittle?'],
      o: [
        ['Прочные связи, но лёгкое раскалывание по спайности', 'Strong bonds but easy splitting along cleavage'],
        ['Он мягкий и пластичный', 'It is soft and ductile'],
        ['Он состоит из железа', 'It consists of iron'],
        ['Он растворяется в воде', 'It dissolves in water']
      ],
      c: 0,
      e: ['Алмаз имеет совершенную спайность по октаэдру и раскалывается при ударе.', 'Diamond has perfect octahedral cleavage and splits on impact.']
    },
    {
      id: 'yol4', topic: 'olympiad', level: 3,
      q: ['Почему графит проводит электрический ток, а алмаз — нет?', 'Why does graphite conduct electricity while diamond does not?'],
      o: [
        ['В графите есть свободные электроны между слоями', 'Graphite has free electrons between layers'],
        ['Графит содержит металл', 'Graphite contains metal'],
        ['Алмаз растворяется в воде', 'Diamond dissolves in water'],
        ['Графит магнитен', 'Graphite is magnetic']
      ],
      c: 0,
      e: ['Слоистая структура графита обеспечивает подвижные электроны.', 'The layered structure of graphite provides mobile electrons.']
    },
    {
      id: 'yol5', topic: 'olympiad', level: 3,
      q: ['Какой минерал даёт двойное лучепреломление?', 'Which mineral shows double refraction?'],
      o: [['Кальцит', 'Calcite'], ['Пирит', 'Pyrite'], ['Галенит', 'Galena'], ['Магнетит', 'Magnetite']],
      c: 0,
      e: ['Прозрачный кальцит (исландский шпат) раздваивает изображение.', 'Transparent calcite (Iceland spar) doubles an image.']
    },
    {
      id: 'yol6', topic: 'olympiad', level: 3,
      q: ['Какой признак помогает отличить турмалин от кордиерита?', 'Which feature helps distinguish tourmaline from cordierite?'],
      o: [
        ['Плеохроизм и форма кристаллов', 'Pleochroism and crystal shape'],
        ['Реакция с HCl', 'Reaction with HCl'],
        ['Магнитность', 'Magnetism'],
        ['Вкус', 'Taste']
      ],
      c: 0,
      e: ['Оба плеохроируют, но турмалин даёт тригональные призмы, а кордиерит — ромбические.', 'Both are pleochroic, but tourmaline forms trigonal prisms while cordierite is orthorhombic.']
    },
    {
      id: 'yol7', topic: 'olympiad', level: 3,
      q: ['Что позволяет определить геотермобарометрия?', 'What does geothermobarometry determine?'],
      o: [
        ['Давление и температуру метаморфизма', 'Metamorphic pressure and temperature'],
        ['Возраст породы', 'Rock age'],
        ['Скорость ветра', 'Wind speed'],
        ['Солёность воды', 'Water salinity']
      ],
      c: 0,
      e: ['По равновесиям минералов оценивают P–T условия образования породы.', 'Mineral equilibria are used to estimate P–T conditions.']
    },
    {
      id: 'yol8', topic: 'olympiad', level: 3,
      q: ['Почему галенит кажется необычно тяжёлым?', 'Why does galena feel unusually heavy?'],
      o: [
        ['У него высокая плотность около 7,5 г/см³', 'It has a high density of about 7.5 g/cm³'],
        ['Он содержит золото', 'It contains gold'],
        ['Он магнитный', 'It is magnetic'],
        ['Он пористый', 'It is porous']
      ],
      c: 0,
      e: ['Свинец в составе PbS даёт высокую плотность.', 'Lead in PbS gives the mineral its high density.']
    },
    {
      id: 'yol9', topic: 'olympiad', level: 3,
      q: ['Что такое парагенезис?', 'What is paragenesis?'],
      o: [
        ['Совместное образование минералов в одних условиях', 'Minerals forming together under the same conditions'],
        ['Полное замещение минерала', 'Complete replacement of a mineral'],
        ['Изменение цвета при повороте', 'Colour change on rotation'],
        ['Растворение в кислоте', 'Dissolution in acid']
      ],
      c: 0,
      e: ['Парагенетические ассоциации помогают восстановить условия образования.', 'Paragenetic assemblages help reconstruct formation conditions.']
    },
    {
      id: 'yol10', topic: 'olympiad', level: 3,
      q: ['Что такое псевдоморфоза?', 'What is a pseudomorph?'],
      o: [
        ['Минерал в форме другого минерала', 'A mineral in the shape of another'],
        ['Двойник кристалла', 'A crystal twin'],
        ['Полиморф', 'A polymorph'],
        ['Включение в кварце', 'An inclusion in quartz']
      ],
      c: 0,
      e: ['Например, лимонит по пириту сохраняет форму исходного кристалла.', 'For example, limonite after pyrite keeps the original crystal shape.']
    },

    /* ---------- минералы ---------- */
    {
      id: 'ymi1', topic: 'minerals', level: 2,
      q: ['Какой минерал слагает значительную часть верхней мантии?', 'Which mineral makes up much of the upper mantle?'],
      o: [['Оливин', 'Olivine'], ['Кварц', 'Quartz'], ['Галит', 'Halite'], ['Гипс', 'Gypsum']],
      c: 0,
      e: ['Оливин — главный минерал перидотита и верхней мантии.', 'Olivine is the main mineral of peridotite and the upper mantle.']
    },
    {
      id: 'ymi2', topic: 'minerals', level: 3,
      q: ['Какой угол спайности характерен для авгита?', 'What cleavage angle is typical of augite?'],
      o: [['Около 90°', 'About 90°'], ['Около 60°', 'About 60°'], ['Около 120°', 'About 120°'], ['Спайности нет', 'No cleavage']],
      c: 0,
      e: ['Пироксены, включая авгит, имеют спайность под углом около 90°.', 'Pyroxenes, including augite, cleave at about 90°.']
    },
    {
      id: 'ymi3', topic: 'minerals', level: 3,
      q: ['Какой минерал образует непрерывный ряд от альбита к анортиту?', 'Which mineral forms a continuous series from albite to anorthite?'],
      o: [['Плагиоклаз', 'Plagioclase'], ['Ортоклаз', 'Orthoclase'], ['Мускавит', 'Muscovite'], ['Биотит', 'Biotite']],
      c: 0,
      e: ['Плагиоклазы — изоморфный ряд Na–Ca полевых шпатов.', 'Plagioclases are an isomorphic Na–Ca feldspar series.']
    },
    {
      id: 'ymi4', topic: 'minerals', level: 3,
      q: ['Почему твёрдость кианита зависит от направления?', 'Why does kyanite hardness depend on direction?'],
      o: [
        ['Из-за анизотропии кристаллической решётки', 'Because of lattice anisotropy'],
        ['Он содержит воду', 'It contains water'],
        ['Он магнитный', 'It is magnetic'],
        ['Он радиоактивен', 'It is radioactive']
      ],
      c: 0,
      e: ['Вдоль и поперёк кристалла связи различаются, поэтому и твёрдость разная.', 'Bonding differs along and across the crystal, so hardness differs.']
    },
    {
      id: 'ymi5', topic: 'minerals', level: 2,
      q: ['Какой минерал является минералоидом?', 'Which mineral is a mineraloid?'],
      o: [['Опал', 'Opal'], ['Кварц', 'Quartz'], ['Кальцит', 'Calcite'], ['Галит', 'Halite']],
      c: 0,
      e: ['Опал не имеет дальнего порядка в структуре.', 'Opal lacks long-range structural order.']
    },
    {
      id: 'ymi6', topic: 'minerals', level: 2,
      q: ['Какой минерал узнают по розовому цвету с чёрными прожилками?', 'Which mineral is recognised by its pink colour with black veins?'],
      o: [['Родонит', 'Rhodonite'], ['Малахит', 'Malachite'], ['Азурит', 'Azurite'], ['Кварц', 'Quartz']],
      c: 0,
      e: ['Родонит — марганцевый силикат с характерными чёрными оксидными прожилками.', 'Rhodonite is a manganese silicate with black oxide veins.']
    },
    {
      id: 'ymi7', topic: 'minerals', level: 3,
      q: ['Какой минерал образует крестообразные двойники?', 'Which mineral forms cross-shaped twins?'],
      o: [['Ставролит', 'Staurolite'], ['Кварц', 'Quartz'], ['Галит', 'Halite'], ['Пирит', 'Pyrite']],
      c: 0,
      e: ['Ставролит знаменит двойниками в форме креста.', 'Staurolite is famous for cross-shaped twins.']
    },
    {
      id: 'ymi8', topic: 'minerals', level: 3,
      q: ['Какой минерал указывает на условия субдукции?', 'Which mineral indicates subduction conditions?'],
      o: [['Глаукофан', 'Glaucophane'], ['Ортоклаз', 'Orthoclase'], ['Галит', 'Halite'], ['Гипс', 'Gypsum']],
      c: 0,
      e: ['Глаукофан — синий амфибол высокого давления и низкой температуры.', 'Glaucophane is a blue amphibole of high pressure and low temperature.']
    },

    /* ---------- породы ---------- */
    {
      id: 'yro1', topic: 'rocks', level: 2,
      q: ['Какая порода промежуточна между гранитом и диоритом?', 'Which rock is intermediate between granite and diorite?'],
      o: [['Гранодиорит', 'Granodiorite'], ['Базальт', 'Basalt'], ['Мрамор', 'Marble'], ['Кварцит', 'Quartzite']],
      c: 0,
      e: ['Гранодиорит содержит больше плагиоклаза, чем гранит.', 'Granodiorite contains more plagioclase than granite.']
    },
    {
      id: 'yro2', topic: 'rocks', level: 2,
      q: ['Какая вулканическая порода богата калиевым полевым шпатом?', 'Which volcanic rock is rich in alkali feldspar?'],
      o: [['Трахит', 'Trachyte'], ['Базальт', 'Basalt'], ['Перидотит', 'Peridotite'], ['Кимберлит', 'Kimberlite']],
      c: 0,
      e: ['Трахит — щелочная эффузивная порода.', 'Trachyte is an alkaline extrusive rock.']
    },
    {
      id: 'yro3', topic: 'rocks', level: 3,
      q: ['Какая ультраосновная вулканическая порода характерна для архея?', 'Which ultramafic volcanic rock is typical of the Archaean?'],
      o: [['Коматиит', 'Komatiite'], ['Гранит', 'Granite'], ['Известняк', 'Limestone'], ['Мрамор', 'Marble']],
      c: 0,
      e: ['Коматииты образовались из очень горячей магмы в архее.', 'Komatiites formed from very hot magma in the Archaean.']
    },
    {
      id: 'yro4', topic: 'rocks', level: 3,
      q: ['Какая порода является главным источником редкоземельных элементов?', 'Which rock is a major source of rare-earth elements?'],
      o: [['Карбонатит', 'Carbonatite'], ['Кварцит', 'Quartzite'], ['Каменная соль', 'Rock salt'], ['Мел', 'Chalk']],
      c: 0,
      e: ['Карбонатиты содержат редкие земли, ниобий и апатит.', 'Carbonatites contain rare earths, niobium and apatite.']
    },
    {
      id: 'yro5', topic: 'rocks', level: 1,
      q: ['С какой породой связаны коренные месторождения алмазов?', 'Which rock hosts primary diamond deposits?'],
      o: [['Кимберлит', 'Kimberlite'], ['Гранит', 'Granite'], ['Известняк', 'Limestone'], ['Песчаник', 'Sandstone']],
      c: 0,
      e: ['Кимберлитовые трубки выносят алмазы с больших глубин.', 'Kimberlite pipes carry diamonds from great depths.']
    },
    {
      id: 'yro6', topic: 'rocks', level: 2,
      q: ['Какая порода богата полевым шпатом и образовалась при размыве гранита?', 'Which rock is rich in feldspar and formed by erosion of granite?'],
      o: [['Аркоз', 'Arkose'], ['Мрамор', 'Marble'], ['Обсидиан', 'Obsidian'], ['Гнейс', 'Gneiss']],
      c: 0,
      e: ['Аркоз — полевошпатовый песчаник.', 'Arkose is a feldspar-rich sandstone.']
    },
    {
      id: 'yro7', topic: 'rocks', level: 3,
      q: ['Для каких отложений типична граувакка?', 'Which deposits are typical of greywacke?'],
      o: [
        ['Мутьевые потоки в морских бассейнах', 'Turbidity currents in marine basins'],
        ['Ледниковые морены', 'Glacial moraines'],
        ['Вулканические фумаролы', 'Volcanic fumaroles'],
        ['Карстовые пещеры', 'Karst caves']
      ],
      c: 0,
      e: ['Граувакка образуется при быстром накоплении плохо сортированного материала.', 'Greywacke forms by rapid deposition of poorly sorted material.']
    },
    {
      id: 'yro8', topic: 'rocks', level: 2,
      q: ['Какая порода образуется при уплотнении морены?', 'Which rock forms by compaction of moraine?'],
      o: [['Тиллит', 'Tillite'], ['Мрамор', 'Marble'], ['Кварцит', 'Quartzite'], ['Базальт', 'Basalt']],
      c: 0,
      e: ['Тиллит — ископаемая морена.', 'Tillite is fossil moraine.']
    },
    {
      id: 'yro9', topic: 'rocks', level: 3,
      q: ['Какая порода образуется при высокотемпературном метаморфизме глубоких частей коры?', 'Which rock forms by high-temperature metamorphism of the deep crust?'],
      o: [['Гранулит', 'Granulite'], ['Сланец', 'Slate'], ['Мел', 'Chalk'], ['Пемза', 'Pumice']],
      c: 0,
      e: ['Гранулиты — высокотемпературные метаморфические породы.', 'Granulites are high-temperature metamorphic rocks.']
    },
    {
      id: 'yro10', topic: 'rocks', level: 3,
      q: ['Какая порода образуется в зоне разлома при дроблении?', 'Which rock forms by crushing in a fault zone?'],
      o: [['Милонит', 'Mylonite'], ['Гранит', 'Granite'], ['Известняк', 'Limestone'], ['Обсидиан', 'Obsidian']],
      c: 0,
      e: ['Милонит — тонкополосчатая порода зон сдвига.', 'Mylonite is a fine-banded rock of shear zones.']
    },

    /* ---------- формулы ---------- */
    {
      id: 'yfo1', topic: 'formula', level: 2,
      q: ['Какая формула у оливина?', 'What is the formula of olivine?'],
      o: [['(Mg,Fe)₂SiO₄', '(Mg,Fe)₂SiO₄'], ['SiO₂', 'SiO₂'], ['CaCO₃', 'CaCO₃'], ['FeS₂', 'FeS₂']],
      c: 0,
      e: ['Оливин — ортосиликат магния и железа.', 'Olivine is a magnesium-iron orthosilicate.']
    },
    {
      id: 'yfo2', topic: 'formula', level: 3,
      q: ['Какая формула у кианита?', 'What is the formula of kyanite?'],
      o: [['Al₂SiO₅', 'Al₂SiO₅'], ['Al₂O₃', 'Al₂O₃'], ['SiO₂', 'SiO₂'], ['CaSO₄', 'CaSO₄']],
      c: 0,
      e: ['Кианит — полиморф Al₂SiO₅.', 'Kyanite is a polymorph of Al₂SiO₅.']
    },
    {
      id: 'yfo3', topic: 'formula', level: 2,
      q: ['Какая формула у родонита?', 'What is the formula of rhodonite?'],
      o: [['MnSiO₃', 'MnSiO₃'], ['FeS₂', 'FeS₂'], ['CaCO₃', 'CaCO₃'], ['NaCl', 'NaCl']],
      c: 0,
      e: ['Родонит — силикат марганца MnSiO₃.', 'Rhodonite is manganese silicate MnSiO₃.']
    },
    {
      id: 'yfo4', topic: 'formula', level: 2,
      q: ['Какая формула у опала?', 'What is the formula of opal?'],
      o: [['SiO₂·nH₂O', 'SiO₂·nH₂O'], ['Al₂O₃', 'Al₂O₃'], ['CaF₂', 'CaF₂'], ['PbS', 'PbS']],
      c: 0,
      e: ['Опал — гидратированный кремнезём.', 'Opal is hydrated silica.']
    },
    {
      id: 'yfo5', topic: 'formula', level: 3,
      q: ['Какая формула у циркона?', 'What is the formula of zircon?'],
      o: [['ZrSiO₄', 'ZrSiO₄'], ['TiO₂', 'TiO₂'], ['SnO₂', 'SnO₂'], ['Fe₂O₃', 'Fe₂O₃']],
      c: 0,
      e: ['Циркон ZrSiO₄ — циркониевый силикат, устойчивый к выветриванию.', 'Zircon ZrSiO₄ is a weathering-resistant zirconium silicate.']
    },
    {
      id: 'yfo6', topic: 'formula', level: 3,
      q: ['Какая формула у касситерита?', 'What is the formula of cassiterite?'],
      o: [['SnO₂', 'SnO₂'], ['TiO₂', 'TiO₂'], ['FeS₂', 'FeS₂'], ['PbS', 'PbS']],
      c: 0,
      e: ['Касситерит SnO₂ — диоксид олова.', 'Cassiterite SnO₂ is tin dioxide.']
    },

    /* ---------- твёрдость ---------- */
    {
      id: 'yha1', topic: 'hardness', level: 2,
      q: ['Какова твёрдость оливина по шкале Мооса?', 'What is the Mohs hardness of olivine?'],
      o: [['6,5–7', '6.5–7'], ['3–4', '3–4'], ['8–9', '8–9'], ['1–2', '1–2']],
      c: 0,
      e: ['Твёрдость оливина 6,5–7 — близка к кварцу.', 'Olivine is 6.5–7, close to quartz.']
    },
    {
      id: 'yha2', topic: 'hardness', level: 3,
      q: ['Почему твёрдость кианита нельзя измерить одним числом?', 'Why can’t kyanite hardness be given as a single number?'],
      o: [
        ['Она зависит от направления', 'It depends on direction'],
        ['Он всегда мягкий', 'It is always soft'],
        ['Он растворяется в воде', 'It dissolves in water'],
        ['Он радиоактивен', 'It is radioactive']
      ],
      c: 0,
      e: ['Вдоль удлинения кианит мягче, поперёк — твёрже.', 'Kyanite is softer along its length and harder across it.']
    },
    {
      id: 'yha3', topic: 'hardness', level: 2,
      q: ['Какова твёрдость опала?', 'What is the hardness of opal?'],
      o: [['5,5–6,5', '5.5–6.5'], ['1–2', '1–2'], ['8–9', '8–9'], ['10', '10']],
      c: 0,
      e: ['Опал мягче кварца и легко царапается.', 'Opal is softer than quartz and scratches easily.']
    },
    {
      id: 'yha4', topic: 'hardness', level: 3,
      q: ['Какой минерал твёрже: ставролит или кварц?', 'Which is harder: staurolite or quartz?'],
      o: [['Ставролит', 'Staurolite'], ['Кварц', 'Quartz'], ['Одинаково', 'Equal'], ['Зависит от цвета', 'Depends on colour']],
      c: 0,
      e: ['Ставролит имеет твёрдость 7–7,5, кварц — 7.', 'Staurolite is 7–7.5; quartz is 7.']
    }
  ];
})();
