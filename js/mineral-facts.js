/* ============================================================
   LineMoosa · диагностические свойства минералов
   Для карточек и поиска: блеск, прозрачность, спайность,
   черта, плотность, сингония, парагенезис, выветривание.
   Значения хранятся парами [русский, english].
   ============================================================ */
(function () {
  'use strict';

  const FIELDS = [
    ['luster', 'Блеск', 'Lustre'],
    ['transparency', 'Прозрачность', 'Transparency'],
    ['cleavage', 'Спайность', 'Cleavage'],
    ['streak', 'Цвет черты', 'Streak'],
    ['density', 'Плотность', 'Density'],
    ['crystal', 'Сингония', 'Crystal system'],
    ['tenacity', 'Хрупкость / ковкость', 'Tenacity'],
    ['acid', 'Реакция с HCl', 'HCl reaction'],
    ['magnetism', 'Магнитность', 'Magnetism'],
    ['paragenesis', 'Типичные ассоциации', 'Typical associations'],
    ['weathering', 'Выветривание', 'Weathering']
  ];

  const DEFAULTS = {
    luster: ['стеклянный или смешанный', 'vitreous or mixed'],
    transparency: ['просвечивает в тонких сколах', 'translucent in thin chips'],
    cleavage: ['обычно отсутствует или несовершенная', 'usually absent or poor'],
    streak: ['светлая или бесцветная', 'pale or colourless'],
    density: ['около 2,5–3,5 г/см³', 'about 2.5–3.5 g/cm³'],
    crystal: ['разные сингонии', 'various systems'],
    tenacity: ['хрупкий', 'brittle'],
    acid: ['не реагирует с HCl', 'no reaction with HCl'],
    magnetism: ['немагнитный', 'non-magnetic'],
    paragenesis: ['разные минеральные ассоциации', 'various mineral associations'],
    weathering: ['устойчивость зависит от состава', 'stability depends on composition']
  };

  const OVERRIDES = {
    talc: {
      luster: ['жирный, перламутровый', 'greasy, pearly'],
      transparency: ['просвечивает', 'translucent'],
      cleavage: ['совершенная в одном направлении', 'perfect in one direction'],
      streak: ['белая', 'white'],
      density: ['2,7–2,8 г/см³', '2.7–2.8 g/cm³'],
      crystal: ['моноклинная', 'monoclinic'],
      tenacity: ['мягкий, жирный на ощупь', 'soft and greasy'],
      paragenesis: ['серпентиниты, тальковые сланцы', 'serpentinites, talc schists'],
      weathering: ['устойчив, но легко истирается', 'stable but easily abraded']
    },
    gypsum: {
      luster: ['стеклянный, шелковистый', 'vitreous, silky'],
      transparency: ['прозрачный или просвечивающий', 'transparent or translucent'],
      cleavage: ['весьма совершенная в одном направлении', 'very perfect in one direction'],
      streak: ['белая', 'white'],
      density: ['2,3 г/см³', '2.3 g/cm³'],
      crystal: ['моноклинная', 'monoclinic'],
      tenacity: ['хрупкий, иногда гибкий', 'brittle, sometimes flexible'],
      acid: ['не реагирует', 'no reaction'],
      paragenesis: ['эвапориты, гипсовые толщи', 'evaporites, gypsum beds'],
      weathering: ['растворяется в воде, легко дегидратируется', 'dissolves in water, dehydrates easily']
    },
    calcite: {
      luster: ['стеклянный, перламутровый', 'vitreous, pearly'],
      transparency: ['прозрачный в исландском шпате', 'transparent as Iceland spar'],
      cleavage: ['совершенная по ромбоэдру', 'perfect rhombohedral'],
      streak: ['белая', 'white'],
      density: ['2,71 г/см³', '2.71 g/cm³'],
      crystal: ['тригональная', 'trigonal'],
      acid: ['бурно вскипает с HCl', 'vigorous fizz with HCl'],
      paragenesis: ['известняки, жилы, карстовые полости', 'limestones, veins, karst cavities'],
      weathering: ['легко растворяется в кислых водах', 'dissolves easily in acidic waters']
    },
    fluorite: {
      luster: ['стеклянный', 'vitreous'],
      transparency: ['прозрачный или полупрозрачный', 'transparent or semi-transparent'],
      cleavage: ['совершенная по октаэдру', 'perfect octahedral'],
      streak: ['белая', 'white'],
      density: ['3,18 г/см³', '3.18 g/cm³'],
      crystal: ['кубическая', 'cubic'],
      acid: ['слабо реагирует', 'weak reaction'],
      paragenesis: ['гидротермальные жилы, граниты', 'hydrothermal veins, granites'],
      weathering: ['относительно устойчив', 'relatively stable']
    },
    apatite: {
      luster: ['стеклянный, жирный', 'vitreous, greasy'],
      transparency: ['прозрачный или просвечивающий', 'transparent or translucent'],
      cleavage: ['несовершенная', 'poor'],
      streak: ['белая', 'white'],
      density: ['3,1–3,2 г/см³', '3.1–3.2 g/cm³'],
      crystal: ['гексагональная', 'hexagonal'],
      acid: ['растворяется в кислотах', 'dissolves in acids'],
      paragenesis: ['фосфориты, магматические породы, кости', 'phosphorites, igneous rocks, bones'],
      weathering: ['умеренно устойчив', 'moderately stable']
    },
    orthoclase: {
      luster: ['стеклянный, перламутровый', 'vitreous, pearly'],
      transparency: ['просвечивает', 'translucent'],
      cleavage: ['совершенная в двух направлениях', 'perfect in two directions'],
      streak: ['белая', 'white'],
      density: ['2,55–2,63 г/см³', '2.55–2.63 g/cm³'],
      crystal: ['моноклинная', 'monoclinic'],
      paragenesis: ['граниты, пегматиты, гнейсы', 'granites, pegmatites, gneisses'],
      weathering: ['превращается в глинистые минералы', 'turns into clay minerals']
    },
    quartz: {
      luster: ['стеклянный', 'vitreous'],
      transparency: ['прозрачный или просвечивающий', 'transparent or translucent'],
      cleavage: ['отсутствует, раковистый излом', 'none, conchoidal fracture'],
      streak: ['белая', 'white'],
      density: ['2,65 г/см³', '2.65 g/cm³'],
      crystal: ['тригональная', 'trigonal'],
      tenacity: ['хрупкий', 'brittle'],
      acid: ['не реагирует', 'no reaction'],
      paragenesis: ['граниты, пегматиты, кварцевые жилы', 'granites, pegmatites, quartz veins'],
      weathering: ['очень устойчив', 'very resistant']
    },
    topaz: {
      luster: ['стеклянный', 'vitreous'],
      transparency: ['прозрачный', 'transparent'],
      cleavage: ['совершенная в одном направлении', 'perfect in one direction'],
      streak: ['белая', 'white'],
      density: ['3,5–3,6 г/см³', '3.5–3.6 g/cm³'],
      crystal: ['ромбическая', 'orthorhombic'],
      paragenesis: ['пегматиты, граниты, грейзены', 'pegmatites, granites, greisens'],
      weathering: ['устойчив', 'stable']
    },
    corundum: {
      luster: ['стеклянный, иногда шелковистый', 'vitreous, sometimes silky'],
      transparency: ['прозрачный или просвечивающий', 'transparent or translucent'],
      cleavage: ['отсутствует', 'none'],
      streak: ['белая', 'white'],
      density: ['4,0 г/см³', '4.0 g/cm³'],
      crystal: ['тригональная', 'trigonal'],
      tenacity: ['очень твёрдый, хрупкий', 'very hard, brittle'],
      paragenesis: ['сиениты, гнейсы, россыпи', 'syenites, gneisses, placers'],
      weathering: ['очень устойчив', 'very resistant']
    },
    diamond: {
      luster: ['алмазный', 'adamantine'],
      transparency: ['прозрачный', 'transparent'],
      cleavage: ['совершенная по октаэдру', 'perfect octahedral'],
      streak: ['бесцветная', 'colourless'],
      density: ['3,52 г/см³', '3.52 g/cm³'],
      crystal: ['кубическая', 'cubic'],
      tenacity: ['хрупкий, но очень твёрдый', 'brittle but extremely hard'],
      paragenesis: ['кимберлиты, лампроиты, россыпи', 'kimberlites, lamproites, placers'],
      weathering: ['химически устойчив', 'chemically stable']
    },
    gold: {
      luster: ['металлический', 'metallic'],
      transparency: ['непрозрачный', 'opaque'],
      cleavage: ['отсутствует', 'none'],
      streak: ['жёлтая', 'golden yellow'],
      density: ['19,3 г/см³', '19.3 g/cm³'],
      crystal: ['кубическая', 'cubic'],
      tenacity: ['ковкий, пластичный', 'malleable, ductile'],
      acid: ['не реагирует с HCl', 'no reaction with HCl'],
      paragenesis: ['кварцевые жилы, россыпи', 'quartz veins, placers'],
      weathering: ['химически очень устойчив', 'chemically very stable']
    },
    copper: {
      luster: ['металлический', 'metallic'],
      transparency: ['непрозрачный', 'opaque'],
      cleavage: ['отсутствует', 'none'],
      streak: ['медно-красная', 'copper-red'],
      density: ['8,9 г/см³', '8.9 g/cm³'],
      crystal: ['кубическая', 'cubic'],
      tenacity: ['ковкий', 'malleable'],
      acid: ['растворяется в кислотах', 'dissolves in acids'],
      paragenesis: ['зона окисления медных руд', 'oxidation zone of copper ores'],
      weathering: ['покрывается патиной', 'forms a patina']
    },
    platinum: {
      luster: ['металлический', 'metallic'],
      transparency: ['непрозрачный', 'opaque'],
      cleavage: ['отсутствует', 'none'],
      streak: ['светло-серая', 'pale grey'],
      density: ['21,5 г/см³', '21.5 g/cm³'],
      crystal: ['кубическая', 'cubic'],
      tenacity: ['ковкий, тягучий', 'malleable, ductile'],
      acid: ['не реагирует с HCl', 'no reaction with HCl'],
      paragenesis: ['россыпи, ультраосновные породы', 'placers, ultramafic rocks'],
      weathering: ['химически очень устойчив', 'chemically very stable']
    },
    silver: {
      luster: ['металлический', 'metallic'],
      transparency: ['непрозрачный', 'opaque'],
      cleavage: ['отсутствует', 'none'],
      streak: ['серебристо-белая', 'silver-white'],
      density: ['10,5 г/см³', '10.5 g/cm³'],
      crystal: ['кубическая', 'cubic'],
      tenacity: ['ковкий', 'malleable'],
      acid: ['растворяется в HNO₃', 'dissolves in HNO₃'],
      paragenesis: ['гидротермальные жилы, зона окисления', 'hydrothermal veins, oxidation zone'],
      weathering: ['темнеет на воздухе', 'tarnishes in air']
    },
    sulfur: {
      luster: ['смолистый, алмазный', 'resinous, adamantine'],
      transparency: ['просвечивающий', 'translucent'],
      cleavage: ['несовершенная', 'poor'],
      streak: ['светло-жёлтая', 'pale yellow'],
      density: ['2,07 г/см³', '2.07 g/cm³'],
      crystal: ['ромбическая', 'orthorhombic'],
      tenacity: ['хрупкий', 'brittle'],
      paragenesis: ['вулканические фумаролы, эвапориты', 'volcanic fumaroles, evaporites'],
      weathering: ['окисляется на воздухе', 'oxidises in air']
    },
    graphite: {
      luster: ['металлический, матовый', 'metallic, dull'],
      transparency: ['непрозрачный', 'opaque'],
      cleavage: ['совершенная в одном направлении', 'perfect in one direction'],
      streak: ['чёрная', 'black'],
      density: ['2,2 г/см³', '2.2 g/cm³'],
      crystal: ['гексагональная', 'hexagonal'],
      tenacity: ['мягкий, пачкает', 'soft, marks paper'],
      paragenesis: ['метаморфические породы, жилы', 'metamorphic rocks, veins'],
      weathering: ['устойчив', 'stable']
    },
    halite: {
      luster: ['стеклянный', 'vitreous'],
      transparency: ['прозрачный или просвечивающий', 'transparent or translucent'],
      cleavage: ['совершенная кубическая', 'perfect cubic'],
      streak: ['белая', 'white'],
      density: ['2,17 г/см³', '2.17 g/cm³'],
      crystal: ['кубическая', 'cubic'],
      tenacity: ['хрупкий', 'brittle'],
      acid: ['не реагирует', 'no reaction'],
      paragenesis: ['эвапориты, соляные купола', 'evaporites, salt domes'],
      weathering: ['растворяется в воде', 'dissolves in water']
    },
    sylvite: {
      luster: ['стеклянный', 'vitreous'],
      transparency: ['прозрачный', 'transparent'],
      cleavage: ['совершенная кубическая', 'perfect cubic'],
      streak: ['белая', 'white'],
      density: ['1,99 г/см³', '1.99 g/cm³'],
      crystal: ['кубическая', 'cubic'],
      acid: ['не реагирует', 'no reaction'],
      paragenesis: ['калийные эвапориты', 'potassium evaporites'],
      weathering: ['очень растворим', 'very soluble']
    },
    biotite: {
      luster: ['стеклянный, перламутровый', 'vitreous, pearly'],
      transparency: ['просвечивает в тонких листах', 'translucent in thin sheets'],
      cleavage: ['весьма совершенная в одном направлении', 'very perfect in one direction'],
      streak: ['белая', 'white'],
      density: ['2,7–3,3 г/см³', '2.7–3.3 g/cm³'],
      crystal: ['моноклинная', 'monoclinic'],
      tenacity: ['упругие листы', 'elastic sheets'],
      paragenesis: ['граниты, гнейсы, сланцы', 'granites, gneisses, schists'],
      weathering: ['легко изменяется', 'alters easily']
    },
    muscovite: {
      luster: ['стеклянный, перламутровый', 'vitreous, pearly'],
      transparency: ['прозрачный в тонких листах', 'transparent in thin sheets'],
      cleavage: ['весьма совершенная в одном направлении', 'very perfect in one direction'],
      streak: ['белая', 'white'],
      density: ['2,8 г/см³', '2.8 g/cm³'],
      crystal: ['моноклинная', 'monoclinic'],
      tenacity: ['упругие листы', 'elastic sheets'],
      paragenesis: ['граниты, пегматиты, сланцы', 'granites, pegmatites, schists'],
      weathering: ['устойчивее биотита', 'more stable than biotite']
    },
    kaolinite: {
      luster: ['землистый, матовый', 'earthy, dull'],
      transparency: ['непрозрачный', 'opaque'],
      cleavage: ['совершенная в одном направлении', 'perfect in one direction'],
      streak: ['белая', 'white'],
      density: ['2,6 г/см³', '2.6 g/cm³'],
      crystal: ['триклинная', 'triclinic'],
      tenacity: ['мягкий, землистый', 'soft, earthy'],
      paragenesis: ['кора выветривания, каолин', 'weathering crust, kaolin'],
      weathering: ['продукт выветривания', 'a weathering product']
    },
    dolomite: {
      luster: ['стеклянный, перламутровый', 'vitreous, pearly'],
      transparency: ['просвечивающий', 'translucent'],
      cleavage: ['совершенная по ромбоэдру', 'perfect rhombohedral'],
      streak: ['белая', 'white'],
      density: ['2,85 г/см³', '2.85 g/cm³'],
      crystal: ['тригональная', 'trigonal'],
      acid: ['слабо вскипает с HCl', 'weak fizz with HCl'],
      paragenesis: ['доломиты, карбонатные толщи', 'dolostones, carbonate beds'],
      weathering: ['умеренно растворим', 'moderately soluble']
    },
    siderite: {
      luster: ['стеклянный, перламутровый', 'vitreous, pearly'],
      transparency: ['просвечивающий', 'translucent'],
      cleavage: ['совершенная по ромбоэдру', 'perfect rhombohedral'],
      streak: ['белая', 'white'],
      density: ['3,96 г/см³', '3.96 g/cm³'],
      crystal: ['тригональная', 'trigonal'],
      acid: ['вскипает с HCl', 'fizzes with HCl'],
      paragenesis: ['железные руды, конкреции', 'iron ores, concretions'],
      weathering: ['окисляется в лимонит', 'oxidises to limonite']
    },
    malachite: {
      luster: ['стеклянный, шелковистый', 'vitreous, silky'],
      transparency: ['просвечивающий', 'translucent'],
      cleavage: ['совершенная', 'perfect'],
      streak: ['зелёная', 'green'],
      density: ['4,0 г/см³', '4.0 g/cm³'],
      crystal: ['моноклинная', 'monoclinic'],
      acid: ['вскипает, раствор зеленеет', 'fizzes, solution turns green'],
      paragenesis: ['зона окисления медных руд', 'oxidation zone of copper ores'],
      weathering: ['вторичный минерал', 'a secondary mineral']
    },
    azurite: {
      luster: ['стеклянный', 'vitreous'],
      transparency: ['просвечивающий', 'translucent'],
      cleavage: ['совершенная', 'perfect'],
      streak: ['голубая', 'blue'],
      density: ['3,8 г/см³', '3.8 g/cm³'],
      crystal: ['моноклинная', 'monoclinic'],
      acid: ['вскипает', 'fizzes'],
      paragenesis: ['зона окисления медных руд', 'oxidation zone of copper ores'],
      weathering: ['замещается малахитом', 'replaced by malachite']
    },
    pyrite: {
      luster: ['металлический', 'metallic'],
      transparency: ['непрозрачный', 'opaque'],
      cleavage: ['отсутствует', 'none'],
      streak: ['зеленовато-чёрная', 'greenish black'],
      density: ['5,0 г/см³', '5.0 g/cm³'],
      crystal: ['кубическая', 'cubic'],
      acid: ['слабо реагирует', 'weak reaction'],
      paragenesis: ['гидротермальные жилы, угли', 'hydrothermal veins, coals'],
      weathering: ['окисляется с образованием ярозита', 'oxidises to jarosite']
    },
    galena: {
      luster: ['металлический', 'metallic'],
      transparency: ['непрозрачный', 'opaque'],
      cleavage: ['совершенная кубическая', 'perfect cubic'],
      streak: ['серая', 'grey'],
      density: ['7,5 г/см³', '7.5 g/cm³'],
      crystal: ['кубическая', 'cubic'],
      acid: ['слабо реагирует', 'weak reaction'],
      paragenesis: ['свинцово-цинковые жилы, скарны', 'lead-zinc veins, skarns'],
      weathering: ['окисляется в церуссит и англезит', 'oxidises to cerussite and anglesite']
    },
    sphalerite: {
      luster: ['алмазный, смолистый', 'adamantine, resinous'],
      transparency: ['просвечивающий', 'translucent'],
      cleavage: ['совершенная в шести направлениях', 'perfect in six directions'],
      streak: ['светло-коричневая', 'pale brown'],
      density: ['4,0 г/см³', '4.0 g/cm³'],
      crystal: ['кубическая', 'cubic'],
      acid: ['слабо реагирует', 'weak reaction'],
      paragenesis: ['свинцово-цинковые жилы', 'lead-zinc veins'],
      weathering: ['окисляется в смитсонит', 'oxidises to smithsonite']
    },
    chalcopyrite: {
      luster: ['металлический', 'metallic'],
      transparency: ['непрозрачный', 'opaque'],
      cleavage: ['несовершенная', 'poor'],
      streak: ['зеленовато-чёрная', 'greenish black'],
      density: ['4,2 г/см³', '4.2 g/cm³'],
      crystal: ['тетрагональная', 'tetragonal'],
      acid: ['слабо реагирует', 'weak reaction'],
      paragenesis: ['медные жилы, скарны, порфировые руды', 'copper veins, skarns, porphyry ores'],
      weathering: ['окисляется в малахит и азурит', 'oxidises to malachite and azurite']
    },
    cinnabar: {
      luster: ['алмазный, металлический', 'adamantine, metallic'],
      transparency: ['просвечивающий', 'translucent'],
      cleavage: ['совершенная', 'perfect'],
      streak: ['красная', 'red'],
      density: ['8,1 г/см³', '8.1 g/cm³'],
      crystal: ['тригональная', 'trigonal'],
      acid: ['не реагирует', 'no reaction'],
      paragenesis: ['гидротермальные жилы', 'hydrothermal veins'],
      weathering: ['устойчив, но токсичен', 'stable but toxic']
    },
    hematite: {
      luster: ['металлический, матовый', 'metallic, dull'],
      transparency: ['непрозрачный', 'opaque'],
      cleavage: ['отсутствует', 'none'],
      streak: ['вишнёво-красная', 'cherry red'],
      density: ['5,3 г/см³', '5.3 g/cm³'],
      crystal: ['тригональная', 'trigonal'],
      magnetism: ['слабомагнитный', 'weakly magnetic'],
      paragenesis: ['железистые кварциты, зоны окисления', 'banded iron formations, oxidation zones'],
      weathering: ['устойчив', 'stable']
    },
    magnetite: {
      luster: ['металлический', 'metallic'],
      transparency: ['непрозрачный', 'opaque'],
      cleavage: ['отсутствует', 'none'],
      streak: ['чёрная', 'black'],
      density: ['5,2 г/см³', '5.2 g/cm³'],
      crystal: ['кубическая', 'cubic'],
      magnetism: ['сильно магнитный', 'strongly magnetic'],
      paragenesis: ['магматические и метаморфические породы', 'igneous and metamorphic rocks'],
      weathering: ['умеренно устойчив', 'moderately stable']
    },
    goethite: {
      luster: ['алмазный, матовый', 'adamantine, dull'],
      transparency: ['просвечивающий', 'translucent'],
      cleavage: ['совершенная', 'perfect'],
      streak: ['жёлто-бурая', 'yellow-brown'],
      density: ['4,3 г/см³', '4.3 g/cm³'],
      crystal: ['ромбическая', 'orthorhombic'],
      acid: ['растворяется в HCl', 'dissolves in HCl'],
      paragenesis: ['зона окисления, болотные руды', 'oxidation zone, bog ores'],
      weathering: ['продукт выветривания', 'a weathering product']
    },
    rutile: {
      luster: ['алмазный, металлический', 'adamantine, metallic'],
      transparency: ['просвечивающий', 'translucent'],
      cleavage: ['совершенная в двух направлениях', 'perfect in two directions'],
      streak: ['светло-коричневая', 'pale brown'],
      density: ['4,2 г/см³', '4.2 g/cm³'],
      crystal: ['тетрагональная', 'tetragonal'],
      paragenesis: ['гнейсы, кварцевые жилы, россыпи', 'gneisses, quartz veins, placers'],
      weathering: ['очень устойчив', 'very resistant']
    },
    cassiterite: {
      luster: ['алмазный, металлический', 'adamantine, metallic'],
      transparency: ['просвечивающий', 'translucent'],
      cleavage: ['несовершенная', 'poor'],
      streak: ['белая', 'white'],
      density: ['7,0 г/см³', '7.0 g/cm³'],
      crystal: ['тетрагональная', 'tetragonal'],
      paragenesis: ['оловянные жилы, грейзены, россыпи', 'tin veins, greisens, placers'],
      weathering: ['очень устойчив', 'very resistant']
    },
    uraninite: {
      luster: ['смолистый, металлический', 'resinous, metallic'],
      transparency: ['непрозрачный', 'opaque'],
      cleavage: ['несовершенная', 'poor'],
      streak: ['чёрная', 'black'],
      density: ['10 г/см³', '10 g/cm³'],
      crystal: ['кубическая', 'cubic'],
      magnetism: ['слабомагнитный', 'weakly magnetic'],
      paragenesis: ['урановые жилы, пегматиты', 'uranium veins, pegmatites'],
      weathering: ['окисляется в ярко-жёлтые вторичные минералы', 'oxidises to bright yellow secondary minerals']
    },
    beryl: {
      luster: ['стеклянный', 'vitreous'],
      transparency: ['прозрачный или просвечивающий', 'transparent or translucent'],
      cleavage: ['несовершенная', 'poor'],
      streak: ['белая', 'white'],
      density: ['2,7 г/см³', '2.7 g/cm³'],
      crystal: ['гексагональная', 'hexagonal'],
      paragenesis: ['пегматиты, граниты, грейзены', 'pegmatites, granites, greisens'],
      weathering: ['устойчив', 'stable']
    },
    tourmaline: {
      luster: ['стеклянный', 'vitreous'],
      transparency: ['прозрачный или просвечивающий', 'transparent or translucent'],
      cleavage: ['несовершенная', 'poor'],
      streak: ['белая', 'white'],
      density: ['3,0–3,2 г/см³', '3.0–3.2 g/cm³'],
      crystal: ['тригональная', 'trigonal'],
      paragenesis: ['пегматиты, граниты, метаморфические породы', 'pegmatites, granites, metamorphic rocks'],
      weathering: ['устойчив', 'stable']
    },
    olivine: {
      luster: ['стеклянный, жирный', 'vitreous, greasy'],
      transparency: ['прозрачный или просвечивающий', 'transparent or translucent'],
      cleavage: ['несовершенная', 'poor'],
      streak: ['белая', 'white'],
      density: ['3,3–4,4 г/см³', '3.3–4.4 g/cm³'],
      crystal: ['ромбическая', 'orthorhombic'],
      paragenesis: ['перидотиты, базальты, метеориты', 'peridotites, basalts, meteorites'],
      weathering: ['легко замещается серпентином', 'easily replaced by serpentine']
    },
    augite: {
      luster: ['стеклянный', 'vitreous'],
      transparency: ['просвечивающий', 'translucent'],
      cleavage: ['совершенная под углом около 90°', 'perfect at about 90°'],
      streak: ['серо-зелёная', 'grey-green'],
      density: ['3,2–3,5 г/см³', '3.2–3.5 g/cm³'],
      crystal: ['моноклинная', 'monoclinic'],
      paragenesis: ['базальты, габбро', 'basalts, gabbros'],
      weathering: ['изменяется до хлорита и эпидота', 'alters to chlorite and epidote']
    },
    hornblende: {
      luster: ['стеклянный', 'vitreous'],
      transparency: ['просвечивающий', 'translucent'],
      cleavage: ['совершенная под углами 60° и 120°', 'perfect at 60° and 120°'],
      streak: ['серо-зелёная', 'grey-green'],
      density: ['3,0–3,4 г/см³', '3.0–3.4 g/cm³'],
      crystal: ['моноклинная', 'monoclinic'],
      paragenesis: ['граниты, диориты, амфиболиты', 'granites, diorites, amphibolites'],
      weathering: ['замещается хлоритом и эпидотом', 'replaced by chlorite and epidote']
    },
    plagioclase: {
      luster: ['стеклянный, перламутровый', 'vitreous, pearly'],
      transparency: ['просвечивающий', 'translucent'],
      cleavage: ['совершенная в двух направлениях', 'perfect in two directions'],
      streak: ['белая', 'white'],
      density: ['2,6–2,8 г/см³', '2.6–2.8 g/cm³'],
      crystal: ['триклинная', 'triclinic'],
      paragenesis: ['граниты, габбро, базальты', 'granites, gabbros, basalts'],
      weathering: ['превращается в глинистые минералы', 'turns into clay minerals']
    },
    almandine: {
      luster: ['стеклянный, смолистый', 'vitreous, resinous'],
      transparency: ['прозрачный или просвечивающий', 'transparent or translucent'],
      cleavage: ['отсутствует', 'none'],
      streak: ['белая', 'white'],
      density: ['4,3 г/см³', '4.3 g/cm³'],
      crystal: ['кубическая', 'cubic'],
      paragenesis: ['сланцы, гнейсы, пегматиты', 'schists, gneisses, pegmatites'],
      weathering: ['устойчив', 'stable']
    },
    zircon: {
      luster: ['алмазный, стеклянный', 'adamantine, vitreous'],
      transparency: ['прозрачный или просвечивающий', 'transparent or translucent'],
      cleavage: ['несовершенная', 'poor'],
      streak: ['белая', 'white'],
      density: ['4,6–4,7 г/см³', '4.6–4.7 g/cm³'],
      crystal: ['тетрагональная', 'tetragonal'],
      paragenesis: ['граниты, пегматиты, россыпи', 'granites, pegmatites, placers'],
      weathering: ['чрезвычайно устойчив', 'extremely resistant']
    },
    kyanite: {
      luster: ['стеклянный, перламутровый', 'vitreous, pearly'],
      transparency: ['просвечивающий', 'translucent'],
      cleavage: ['совершенная в одном направлении', 'perfect in one direction'],
      streak: ['белая', 'white'],
      density: ['3,6 г/см³', '3.6 g/cm³'],
      crystal: ['триклинная', 'triclinic'],
      tenacity: ['хрупкий, твёрдость зависит от направления', 'brittle, hardness depends on direction'],
      paragenesis: ['гнейсы и сланцы высокого давления', 'high-pressure gneisses and schists'],
      weathering: ['устойчив', 'stable']
    },
    andalusite: {
      luster: ['стеклянный', 'vitreous'],
      transparency: ['просвечивающий', 'translucent'],
      cleavage: ['несовершенная', 'poor'],
      streak: ['белая', 'white'],
      density: ['3,1–3,2 г/см³', '3.1–3.2 g/cm³'],
      crystal: ['ромбическая', 'orthorhombic'],
      paragenesis: ['контактовые роговики, сланцы', 'contact hornfels, schists'],
      weathering: ['устойчив', 'stable']
    },
    sillimanite: {
      luster: ['стеклянный, шелковистый', 'vitreous, silky'],
      transparency: ['просвечивающий', 'translucent'],
      cleavage: ['совершенная в одном направлении', 'perfect in one direction'],
      streak: ['белая', 'white'],
      density: ['3,2 г/см³', '3.2 g/cm³'],
      crystal: ['ромбическая', 'orthorhombic'],
      paragenesis: ['гнейсы, гранулиты', 'gneisses, granulites'],
      weathering: ['устойчив', 'stable']
    },
    staurolite: {
      luster: ['смолистый, стеклянный', 'resinous, vitreous'],
      transparency: ['просвечивающий', 'translucent'],
      cleavage: ['несовершенная', 'poor'],
      streak: ['белая', 'white'],
      density: ['3,7 г/см³', '3.7 g/cm³'],
      crystal: ['моноклинная', 'monoclinic'],
      paragenesis: ['сланцы, гнейсы', 'schists, gneisses'],
      weathering: ['устойчив', 'stable']
    },
    cordierite: {
      luster: ['стеклянный, жирный', 'vitreous, greasy'],
      transparency: ['прозрачный или просвечивающий', 'transparent or translucent'],
      cleavage: ['несовершенная', 'poor'],
      streak: ['белая', 'white'],
      density: ['2,6 г/см³', '2.6 g/cm³'],
      crystal: ['ромбическая', 'orthorhombic'],
      paragenesis: ['гнейсы, роговики', 'gneisses, hornfels'],
      weathering: ['легко изменяется', 'alters easily']
    },
    glaucophane: {
      luster: ['стеклянный', 'vitreous'],
      transparency: ['просвечивающий', 'translucent'],
      cleavage: ['совершенная в двух направлениях', 'perfect in two directions'],
      streak: ['голубовато-серая', 'bluish grey'],
      density: ['3,0–3,1 г/см³', '3.0–3.1 g/cm³'],
      crystal: ['моноклинная', 'monoclinic'],
      paragenesis: ['глаукофановые сланцы', 'blueschists'],
      weathering: ['устойчив в сухих условиях', 'stable in dry conditions']
    },
    opal: {
      luster: ['стеклянный, восковой', 'vitreous, waxy'],
      transparency: ['просвечивающий', 'translucent'],
      cleavage: ['отсутствует', 'none'],
      streak: ['белая', 'white'],
      density: ['1,9–2,3 г/см³', '1.9–2.3 g/cm³'],
      crystal: ['аморфный, без сингонии', 'amorphous, no crystal system'],
      tenacity: ['хрупкий', 'brittle'],
      paragenesis: ['вулканические породы, осадочные толщи', 'volcanic rocks, sedimentary beds'],
      weathering: ['теряет воду и растрескивается', 'loses water and cracks']
    },
    rhodonite: {
      luster: ['стеклянный, перламутровый', 'vitreous, pearly'],
      transparency: ['просвечивающий', 'translucent'],
      cleavage: ['совершенная в двух направлениях', 'perfect in two directions'],
      streak: ['белая', 'white'],
      density: ['3,5 г/см³', '3.5 g/cm³'],
      crystal: ['триклинная', 'triclinic'],
      paragenesis: ['марганцевые месторождения, скарны', 'manganese deposits, skarns'],
      weathering: ['покрывается чёрными оксидами марганца', 'coated by black manganese oxides']
    },
    barite: {
      luster: ['стеклянный, перламутровый', 'vitreous, pearly'],
      transparency: ['прозрачный или просвечивающий', 'transparent or translucent'],
      cleavage: ['совершенная в двух направлениях', 'perfect in two directions'],
      streak: ['белая', 'white'],
      density: ['4,5 г/см³', '4.5 g/cm³'],
      crystal: ['ромбическая', 'orthorhombic'],
      paragenesis: ['гидротермальные жилы, эвапориты', 'hydrothermal veins, evaporites'],
      weathering: ['очень устойчив', 'very stable']
    },
    monazite: {
      luster: ['смолистый, стеклянный', 'resinous, vitreous'],
      transparency: ['просвечивающий', 'translucent'],
      cleavage: ['совершенная', 'perfect'],
      streak: ['белая', 'white'],
      density: ['5,0 г/см³', '5.0 g/cm³'],
      crystal: ['моноклинная', 'monoclinic'],
      magnetism: ['слабомагнитный', 'weakly magnetic'],
      paragenesis: ['пегматиты, россыпи', 'pegmatites, placers'],
      weathering: ['устойчив', 'stable']
    },
    cerussite: {
      luster: ['алмазный, стеклянный', 'adamantine, vitreous'],
      transparency: ['прозрачный или просвечивающий', 'transparent or translucent'],
      cleavage: ['совершенная', 'perfect'],
      streak: ['белая', 'white'],
      density: ['6,5 г/см³', '6.5 g/cm³'],
      crystal: ['ромбическая', 'orthorhombic'],
      acid: ['вскипает с HCl', 'fizzes with HCl'],
      paragenesis: ['зона окисления свинцовых руд', 'oxidation zone of lead ores'],
      weathering: ['вторичный минерал', 'a secondary mineral']
    },
    anglesite: {
      luster: ['алмазный, стеклянный', 'adamantine, vitreous'],
      transparency: ['прозрачный или просвечивающий', 'transparent or translucent'],
      cleavage: ['совершенная', 'perfect'],
      streak: ['белая', 'white'],
      density: ['6,3 г/см³', '6.3 g/cm³'],
      crystal: ['ромбическая', 'orthorhombic'],
      paragenesis: ['зона окисления галенита', 'oxidation zone of galena'],
      weathering: ['вторичный минерал', 'a secondary mineral']
    },
    wulfenite: {
      luster: ['алмазный, смолистый', 'adamantine, resinous'],
      transparency: ['прозрачный или просвечивающий', 'transparent or translucent'],
      cleavage: ['несовершенная', 'poor'],
      streak: ['белая', 'white'],
      density: ['6,8 г/см³', '6.8 g/cm³'],
      crystal: ['тетрагональная', 'tetragonal'],
      paragenesis: ['зона окисления свинцовых руд', 'oxidation zone of lead ores'],
      weathering: ['вторичный минерал', 'a secondary mineral']
    },
    crocoite: {
      luster: ['алмазный, стеклянный', 'adamantine, vitreous'],
      transparency: ['просвечивающий', 'translucent'],
      cleavage: ['несовершенная', 'poor'],
      streak: ['оранжево-жёлтая', 'orange-yellow'],
      density: ['6,0 г/см³', '6.0 g/cm³'],
      crystal: ['моноклинная', 'monoclinic'],
      paragenesis: ['зона окисления хромитовых руд', 'oxidation zone of chromium ores'],
      weathering: ['вторичный минерал', 'a secondary mineral']
    },
    limonite: {
      luster: ['матовый, землистый', 'dull, earthy'],
      transparency: ['непрозрачный', 'opaque'],
      cleavage: ['отсутствует', 'none'],
      streak: ['жёлто-бурая', 'yellow-brown'],
      density: ['3,0–4,0 г/см³', '3.0–4.0 g/cm³'],
      crystal: ['аморфный или скрытокристаллический', 'amorphous or cryptocrystalline'],
      tenacity: ['мягкий, землистый', 'soft, earthy'],
      paragenesis: ['зона окисления, болотные руды', 'oxidation zone, bog ores'],
      weathering: ['продукт выветривания', 'a weathering product']
    },
    antigorite: {
      luster: ['восковой, жирный', 'waxy, greasy'],
      transparency: ['просвечивающий', 'translucent'],
      cleavage: ['совершенная', 'perfect'],
      streak: ['белая', 'white'],
      density: ['2,6 г/см³', '2.6 g/cm³'],
      crystal: ['моноклинная', 'monoclinic'],
      tenacity: ['хрупкий, иногда волокнистый', 'brittle, sometimes fibrous'],
      paragenesis: ['серпентиниты, альпийские жилы', 'serpentinites, alpine veins'],
      weathering: ['устойчив в сухих условиях', 'stable in dry conditions']
    }
  };

  function get(id) {
    const result = {};
    FIELDS.forEach(function (field) {
      const key = field[0];
      const override = OVERRIDES[id] && OVERRIDES[id][key];
      result[key] = override || DEFAULTS[key];
    });
    return result;
  }

  window.MineralFacts = {
    fields: FIELDS,
    defaults: DEFAULTS,
    overrides: OVERRIDES,
    get: get
  };
})();
