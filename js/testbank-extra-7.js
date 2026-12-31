/* ============================================================
   LineMoosa · тесты: формы кристаллов, рекорды и факты
   ============================================================ */
(function () {
  'use strict';

  window.TestBankExtra7 = [
    {
      id: 'x7f1', topic: 'minerals', level: 1,
      q: ['Какую форму имеют классические кристаллы и спайные выколки кальцита?', 'What shape do classic calcite crystals and cleavage fragments have?'],
      o: [['Куб', 'Cube'], ['Ромбоэдр', 'Rhombohedron'], ['Октаэдр', 'Octahedron'], ['Тетраэдр', 'Tetrahedron']],
      c: 1,
      e: ['Кальцит раскалывается по ромбоэдру; ромбоэдр — параллелепипед из шести равных ромбов.', 'Calcite cleaves into rhombohedra; a rhombohedron is a parallelepiped of six equal rhombi.']
    },
    {
      id: 'x7f2', topic: 'minerals', level: 1,
      q: ['Для каких минералов характерна кубическая форма кристаллов?', 'Which minerals typically form cubic crystals?'],
      o: [['Галит и пирит', 'Halite and pyrite'], ['Кварц и берилл', 'Quartz and beryl'], ['Малахит и гипс', 'Malachite and gypsum'], ['Тальк и графит', 'Talc and graphite']],
      c: 0,
      e: ['Галит, пирит, галенит и флюорит часто образуют кубы; у пирита грани покрыты штриховкой.', 'Halite, pyrite, galena and fluorite often form cubes; pyrite faces show striations.']
    },
    {
      id: 'x7f3', topic: 'minerals', level: 1,
      q: ['Какой минерал часто кристаллизуется в октаэдрах?', 'Which mineral often crystallises as octahedra?'],
      o: [['Кальцит', 'Calcite'], ['Магнетит', 'Magnetite'], ['Гипс', 'Gypsum'], ['Галит', 'Halite']],
      c: 1,
      e: ['Магнетит, хромит, шпинель и алмаз часто образуют октаэдры — восемь треугольных граней.', 'Magnetite, chromite, spinel and diamond often form octahedra — eight triangular faces.']
    },
    {
      id: 'x7f4', topic: 'minerals', level: 2,
      q: ['Что такое пиритоэдр?', 'What is a pyritohedron?'],
      o: [['Пентагон-додекаэдр пирита', 'A pentagonal dodecahedron of pyrite'], ['Разновидность кварца', 'A quartz variety'], ['Спайность кальцита', 'Calcite cleavage'], ['Двойник гипса', 'A gypsum twin']],
      c: 0,
      e: ['Пирит часто образует пентагон-додекаэдры с двенадцатью пятиугольными гранями.', 'Pyrite often forms pentagonal dodecahedra with twelve pentagonal faces.']
    },
    {
      id: 'x7f5', topic: 'minerals', level: 2,
      q: ['Кристаллы кальцита в форме «собачьего клыка» — это…', 'Calcite crystals shaped like “dog-tooth spar” are…'],
      o: [['Кубы', 'Cubes'], ['Скаленоэдры', 'Scalenohedra'], ['Пластины', 'Plates'], ['Дендриты', 'Dendrites']],
      c: 1,
      e: ['«Собачий клык» — острый скаленоэдр кальцита с двенадцатью треугольными гранями.', '“Dog-tooth spar” is a sharp scalenohedron of calcite with twelve triangular faces.']
    },
    {
      id: 'x7f6', topic: 'minerals', level: 2,
      q: ['Лиммонит по кубическим кристаллам пирита — пример…', 'Limonite after cubic pyrite crystals is an example of…'],
      o: [['Двойника', 'A twin'], ['Псевдоморфозы', 'A pseudomorph'], ['Друзы', 'A druse'], ['Сферолита', 'A spherulite']],
      c: 1,
      e: ['Псевдоморфоза сохраняет внешнюю форму прежнего минерала, хотя вещество уже другое.', 'A pseudomorph preserves the outward shape of an earlier mineral although the substance has changed.']
    },
    {
      id: 'x7f7', topic: 'geography', level: 1,
      q: ['Какая страна — мировой лидер по добыче меди?', 'Which country leads the world in copper mining?'],
      o: [['Чили', 'Chile'], ['Канада', 'Canada'], ['Казахстан', 'Kazakhstan'], ['Норвегия', 'Norway']],
      c: 0,
      e: ['Чили даёт около четверти мировой меди; Эскондида — крупнейший медный рудник мира.', 'Chile produces about a quarter of world copper; Escondida is the largest copper mine.']
    },
    {
      id: 'x7f8', topic: 'geography', level: 2,
      q: ['Где находится крупнейший палладиевый район России?', 'Where is Russia’s major palladium district?'],
      o: [['КМА', 'KMA'], ['Норильск', 'Norilsk'], ['Хибины', 'Khibiny'], ['Урал', 'Urals']],
      c: 1,
      e: ['Норильские медно-никелевые руды содержат палладий, платину и другие металлы платиновой группы.', 'Norilsk Cu–Ni ores contain palladium, platinum and other platinum-group metals.']
    },
    {
      id: 'x7f9', topic: 'geography', level: 1,
      q: ['Какое месторождение алмазов находится в Якутии?', 'Which diamond deposit is located in Yakutia?'],
      o: [['Кимберли', 'Kimberley'], ['Мирный', 'Mirny'], ['Гавар', 'Ghawar'], ['Мурунтау', 'Muruntau']],
      c: 1,
      e: ['Трубка «Мир» в Якутии открыта в 1955 году; карьер глубиной более 500 м.', 'The Mir pipe in Yakutia was discovered in 1955; its pit is over 500 m deep.']
    },
    {
      id: 'x7f10', topic: 'geography', level: 2,
      q: ['Что такое «литиевый треугольник» Южной Америки?', 'What is South America’s “lithium triangle”?'],
      o: [['Район солончаков Чили, Аргентины и Боливии', 'A salt-flat region of Chile, Argentina and Bolivia'], ['Три медных рудника Чили', 'Three Chilean copper mines'], ['Месторождения золота Бразилии', 'Gold deposits of Brazil'], ['Нефтяные поля Венесуэлы', 'Oil fields of Venezuela']],
      c: 0,
      e: ['Солончаки Атакама, Оларос и Уюни содержат крупные запасы лития в рассолах.', 'The Atacama, Olaroz and Uyuni salt flats hold large lithium resources in brines.']
    },
    {
      id: 'x7f11', topic: 'geography', level: 1,
      q: ['Какое озеро — самое глубокое на Земле?', 'Which lake is the deepest on Earth?'],
      o: [['Байкал', 'Baikal'], ['Виктория', 'Victoria'], ['Верхнее', 'Superior'], ['Каспийское море', 'Caspian Sea']],
      c: 0,
      e: ['Максимальная глубина Байкала — 1642 м; это рифтовое озеро в Сибири.', 'Lake Baikal reaches 1,642 m; it is a rift lake in Siberia.']
    },
    {
      id: 'x7f12', topic: 'geography', level: 1,
      q: ['Какая точка Мирового океана самая глубокая?', 'What is the deepest point of the ocean?'],
      o: [['Марианская впадина', 'Mariana Trench'], ['Пуэрто-Рико', 'Puerto Rico Trench'], ['Яванский желоб', 'Java Trench'], ['Байкальский рифт', 'Baikal rift']],
      c: 0,
      e: ['«Бездна Челленджера» в Марианской впадине достигает около 10 994 м.', 'The Challenger Deep in the Mariana Trench reaches about 10,994 m.']
    },
    {
      id: 'x7f13', topic: 'geography', level: 1,
      q: ['Какая гора — высочайшая вершина Земли?', 'Which mountain is Earth’s highest peak?'],
      o: [['Эльбрус', 'Elbrus'], ['Эверест (Джомолунгма)', 'Everest'], ['Килиманджаро', 'Kilimanjaro'], ['Монблан', 'Mont Blanc']],
      c: 1,
      e: ['Высота Эвереста — 8848,86 м; в его породах находят морские известняки.', 'Everest is 8,848.86 m high; marine limestones occur in its rocks.']
    },
    {
      id: 'x7f14', topic: 'geography', level: 2,
      q: ['Где зафиксирован рекорд самой низкой температуры воздуха на Земле (−89,2 °C)?', 'Where was Earth’s lowest air temperature (−89.2 °C) recorded?'],
      o: [['Антарктида, станция «Восток»', 'Antarctica, Vostok station'], ['Якутия, Оймякон', 'Oymyakon, Yakutia'], ['Гренландия', 'Greenland'], ['Тибет', 'Tibet']],
      c: 0,
      e: ['На станции «Восток» в Антарктиде в 1983 году зафиксировано −89,2 °C.', 'At Vostok station in Antarctica, −89.2 °C was recorded in 1983.']
    },
    {
      id: 'x7f15', topic: 'minerals', level: 1,
      q: ['Какой минерал является эталоном твёрдости 1 по шкале Мооса?', 'Which mineral is the Mohs hardness 1 reference?'],
      o: [['Гипс', 'Gypsum'], ['Тальк', 'Talc'], ['Кальцит', 'Calcite'], ['Графит', 'Graphite']],
      c: 1,
      e: ['Тальк — самый мягкий минерал шкалы Мооса (1); графит близок к нему по мягкости.', 'Talc is the softest mineral on the Mohs scale (1); graphite is similarly soft.']
    }
  ];
})();
