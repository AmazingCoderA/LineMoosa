/* ============================================================
   LineMoosa · расширенный банк вопросов режима «Тест»
   Подключается перед testbank.js и расширяет BANK.
   Темы и уровни те же: theory, geology, geography, olympiad,
   minerals, rocks, formula, hardness.
   ============================================================ */
(function () {
  'use strict';

  window.TestBankExtra = [
    /* ---------- теория ---------- */
    {
      id: 'xth1', topic: 'theory', level: 2,
      q: ['Что такое спайность минерала?', 'What is mineral cleavage?'],
      o: [
        ['Способность раскалываться по определённым плоскостям', 'The tendency to split along definite planes'],
        ['Способность притягиваться магнитом', 'The ability to be attracted by a magnet'],
        ['Цвет порошка на фарфоре', 'The colour of powder on porcelain'],
        ['Свечение под ультрафиолетом', 'Glowing under ultraviolet light']
      ],
      c: 0,
      e: ['Спайность связана со слабыми связями в решётке и даёт ровные плоскости раскола.', 'Cleavage is controlled by weak bonds in the lattice and produces flat breakage planes.']
    },
    {
      id: 'xth2', topic: 'theory', level: 2,
      q: ['Какая сингония имеет три равные взаимно перпендикулярные оси?', 'Which crystal system has three equal mutually perpendicular axes?'],
      o: [['Тетрагональная', 'Tetragonal'], ['Ромбическая', 'Orthorhombic'], ['Кубическая', 'Cubic'], ['Моноклинная', 'Monoclinic']],
      c: 2,
      e: ['В кубической сингонии все три оси равны и расположены под прямыми углами.', 'In the cubic system all three axes are equal and at right angles.']
    },
    {
      id: 'xth3', topic: 'theory', level: 2,
      q: ['Какое природное вещество является минералоидом?', 'Which natural substance is a mineraloid?'],
      o: [['Кварц', 'Quartz'], ['Опал', 'Opal'], ['Кальцит', 'Calcite'], ['Галит', 'Halite']],
      c: 1,
      e: ['Опал не имеет дальнего порядка в структуре, поэтому его относят к минералоидам.', 'Opal lacks long-range order, so it is classed as a mineraloid.']
    },
    {
      id: 'xth4', topic: 'theory', level: 2,
      q: ['Что общего у полиморфов?', 'What do polymorphs have in common?'],
      o: [
        ['Одинаковая структура, разный состав', 'The same structure but different composition'],
        ['Одинаковый цвет и блеск', 'The same colour and lustre'],
        ['Одинаковый состав, разная структура', 'The same composition but different structure'],
        ['Одинаковая твёрдость', 'The same hardness']
      ],
      c: 2,
      e: ['Полиморфы — это вещества одного состава с разными кристаллическими структурами, например алмаз и графит.', 'Polymorphs share a composition but differ in crystal structure, such as diamond and graphite.']
    },
    {
      id: 'xth5', topic: 'theory', level: 3,
      q: ['Что иллюстрирует ряд форстерит — фаялит?', 'What does the forsterite–fayalite series illustrate?'],
      o: [['Полиморфизм', 'Polymorphism'], ['Изоморфизм', 'Isomorphism'], ['Псевдоморфозу', 'Pseudomorphism'], ['Парагенезис', 'Paragenesis']],
      c: 1,
      e: ['Mg и Fe замещают друг друга в решётке оливина — это изоморфизм.', 'Mg and Fe replace each other in the olivine lattice — this is isomorphism.']
    },
    {
      id: 'xth6', topic: 'theory', level: 2,
      q: ['Какой тип кремнекислородных тетраэдров характерен для слюд?', 'Which silicate structure is typical of micas?'],
      o: [['Островной', 'Island'], ['Цепочечный', 'Chain'], ['Слоистый', 'Layered'], ['Каркасный', 'Framework']],
      c: 2,
      e: ['Слюды имеют слоистую структуру, поэтому легко расщепляются на пластинки.', 'Micas have a layered structure, so they split into thin sheets.']
    },
    {
      id: 'xth7', topic: 'theory', level: 3,
      q: ['К какому классу относится апатит?', 'Which class does apatite belong to?'],
      o: [['Сульфаты', 'Sulfates'], ['Карбонаты', 'Carbonates'], ['Галогениды', 'Halides'], ['Фосфаты', 'Phosphates']],
      c: 3,
      e: ['Апатит Ca₅(PO₄)₃(F,Cl,OH) — главный минерал класса фосфатов.', 'Apatite Ca₅(PO₄)₃(F,Cl,OH) is the main phosphate mineral.']
    },
    {
      id: 'xth8', topic: 'theory', level: 2,
      q: ['Чем горная порода отличается от минерала?', 'How does a rock differ from a mineral?'],
      o: [
        ['Порода — агрегат минералов или обломков', 'A rock is an aggregate of minerals or fragments'],
        ['Порода всегда мягче минерала', 'A rock is always softer than a mineral'],
        ['Порода не встречается в природе', 'A rock does not occur in nature'],
        ['Порода имеет строго одну формулу', 'A rock always has a single formula']
      ],
      c: 0,
      e: ['Порода может состоять из нескольких минералов, а минерал — индивидуальное вещество.', 'A rock may consist of several minerals, while a mineral is an individual substance.']
    },
    {
      id: 'xth9', topic: 'theory', level: 3,
      q: ['Что из перечисленного НЕ является минералом?', 'Which of these is NOT a mineral?'],
      o: [['Кварц', 'Quartz'], ['Кальцит', 'Calcite'], ['Вулканическое стекло', 'Volcanic glass'], ['Галит', 'Halite']],
      c: 2,
      e: ['Вулканическое стекло аморфно и не имеет кристаллической решётки.', 'Volcanic glass is amorphous and lacks a crystal lattice.']
    },
    {
      id: 'xth10', topic: 'theory', level: 2,
      q: ['На чём проводят испытание цвета черты?', 'What is used for a streak test?'],
      o: [['На стекле', 'On glass'], ['На неглазурованном фарфоре', 'On unglazed porcelain'], ['На бумаге', 'On paper'], ['На металле', 'On metal']],
      c: 1,
      e: ['Минерал царапают по бисквиту — неглазурованному фарфору — и смотрят цвет порошка.', 'The mineral is scratched across a porcelain streak plate to see the powder colour.']
    },
    {
      id: 'xth11', topic: 'theory', level: 3,
      q: ['Какая сингония у гипса?', 'What is the crystal system of gypsum?'],
      o: [['Кубическая', 'Cubic'], ['Гексагональная', 'Hexagonal'], ['Моноклинная', 'Monoclinic'], ['Триклинная', 'Triclinic']],
      c: 2,
      e: ['Гипс кристаллизуется в моноклинной сингонии.', 'Gypsum crystallises in the monoclinic system.']
    },
    {
      id: 'xth12', topic: 'theory', level: 2,
      q: ['Что называют раковистым изломом?', 'What is a conchoidal fracture?'],
      o: [
        ['Излом с гладкими изогнутыми поверхностями, как у раковины', 'A break with smooth curved surfaces like a shell'],
        ['Раскол по ровным плоскостям', 'Splitting along flat planes'],
        ['Разлом по зернистым агрегатам', 'Breaking into granular aggregates'],
        ['Полное отсутствие излома', 'No breakage at all']
      ],
      c: 0,
      e: ['Раковистый излом типичен для кварца и стекла.', 'Conchoidal fracture is typical of quartz and glass.']
    },
    {
      id: 'xth13', topic: 'theory', level: 3,
      q: ['Что показывает шкала Мооса?', 'What does the Mohs scale show?'],
      o: [
        ['Абсолютную твёрдость по вдавливанию', 'Absolute hardness by indentation'],
        ['Относительную твёрдость по царапанию', 'Relative hardness by scratching'],
        ['Плотность минералов', 'Mineral density'],
        ['Температуру плавления', 'Melting temperature']
      ],
      c: 1,
      e: ['Шкала Мооса относительна: минерал с большим номером царапает минерал с меньшим.', 'The Mohs scale is relative: a higher-numbered mineral scratches a lower-numbered one.']
    },
    {
      id: 'xth14', topic: 'theory', level: 2,
      q: ['У какого минерала металлический блеск?', 'Which mineral has a metallic lustre?'],
      o: [['Кварц', 'Quartz'], ['Кальцит', 'Calcite'], ['Мусковит', 'Muscovite'], ['Галенит', 'Galena']],
      c: 3,
      e: ['Галенит, как и многие сульфиды, имеет металлический блеск.', 'Galena, like many sulfides, has a metallic lustre.']
    },
    {
      id: 'xth15', topic: 'theory', level: 3,
      q: ['Чем в первую очередь определяется цвет минерала?', 'What primarily determines a mineral’s colour?'],
      o: [
        ['Формой кристалла', 'Crystal shape'],
        ['Размером зёрен', 'Grain size'],
        ['Химическим составом, примесями и дефектами структуры', 'Chemical composition, impurities and structural defects'],
        ['Твёрдостью', 'Hardness']
      ],
      c: 2,
      e: ['Цвет зависит от состава и примесей, поэтому у одного минерала он бывает разным.', 'Colour depends on composition and impurities, so one mineral may show several colours.']
    },

    /* ---------- геология ---------- */
    {
      id: 'xge1', topic: 'geology', level: 1,
      q: ['Как называют магматические породы, застывшие на поверхности?', 'What are igneous rocks that solidify at the surface called?'],
      o: [['Интрузивные', 'Intrusive'], ['Эффузивные', 'Extrusive'], ['Осадочные', 'Sedimentary'], ['Метаморфические', 'Metamorphic']],
      c: 1,
      e: ['Эффузивные породы образуются при быстром остывании лавы на поверхности.', 'Extrusive rocks form when lava cools quickly at the surface.']
    },
    {
      id: 'xge2', topic: 'geology', level: 1,
      q: ['Что образуется при метаморфизме известняка?', 'What forms from metamorphosed limestone?'],
      o: [['Кварцит', 'Quartzite'], ['Сланец', 'Slate'], ['Мрамор', 'Marble'], ['Гнейс', 'Gneiss']],
      c: 2,
      e: ['Известняк при метаморфизме перекристаллизуется в мрамор.', 'Limestone recrystallises into marble during metamorphism.']
    },
    {
      id: 'xge3', topic: 'geology', level: 2,
      q: ['Какая порода имеет сланцеватую (полосчатую) текстуру?', 'Which rock has a foliated texture?'],
      o: [['Гнейс', 'Gneiss'], ['Базальт', 'Basalt'], ['Известняк', 'Limestone'], ['Обсидиан', 'Obsidian']],
      c: 0,
      e: ['Гнейс — метаморфическая порода с полосчатой текстурой.', 'Gneiss is a metamorphic rock with banded foliation.']
    },
    {
      id: 'xge4', topic: 'geology', level: 1,
      q: ['Какое выветривание разрушает породу без изменения состава?', 'Which weathering breaks rock down without changing its composition?'],
      o: [['Химическое', 'Chemical'], ['Биологическое', 'Biological'], ['Магматическое', 'Magmatic'], ['Физическое', 'Physical']],
      c: 3,
      e: ['Физическое выветривание дробит породу, не меняя её химический состав.', 'Physical weathering breaks rock apart without changing its chemistry.']
    },
    {
      id: 'xge5', topic: 'geology', level: 2,
      q: ['О чём говорит косая слоистость?', 'What does cross-bedding indicate?'],
      o: [
        ['О метаморфизме', 'Metamorphism'],
        ['О течениях воды или ветра', 'Water or wind currents'],
        ['О вулканическом взрыве', 'A volcanic explosion'],
        ['О деятельности ледника', 'Glacier activity']
      ],
      c: 1,
      e: ['Косая слоистость образуется при переносе осадка течениями или ветром.', 'Cross-bedding forms where sediment is moved by currents or wind.']
    },
    {
      id: 'xge6', topic: 'geology', level: 2,
      q: ['В каком порядке осаждаются соли при испарении морской воды?', 'In what order do salts precipitate during seawater evaporation?'],
      o: [
        ['Галит → гипс → карбонаты', 'Halite → gypsum → carbonates'],
        ['Гипс → галит → карбонаты', 'Gypsum → halite → carbonates'],
        ['Карбонаты → гипс → галит', 'Carbonates → gypsum → halite'],
        ['Карбонаты → галит → гипс', 'Carbonates → halite → gypsum']
      ],
      c: 2,
      e: ['Сначала осаждаются менее растворимые карбонаты, затем гипс, потом галит и калийные соли.', 'Less soluble carbonates precipitate first, then gypsum, then halite and potassium salts.']
    },
    {
      id: 'xge7', topic: 'geology', level: 1,
      q: ['Что такое литификация?', 'What is lithification?'],
      o: [
        ['Превращение осадка в горную породу', 'Turning sediment into rock'],
        ['Плавление породы', 'Melting of rock'],
        ['Растворение минералов', 'Dissolving of minerals'],
        ['Перенос обломков', 'Transport of fragments']
      ],
      c: 0,
      e: ['Литификация включает уплотнение и цементацию осадка.', 'Lithification involves compaction and cementation of sediment.']
    },
    {
      id: 'xge8', topic: 'geology', level: 3,
      q: ['Какая порода образуется при очень высоком давлении?', 'Which rock forms under very high pressure?'],
      o: [['Роговик', 'Hornfels'], ['Сланец', 'Slate'], ['Пемза', 'Pumice'], ['Эклогит', 'Eclogite']],
      c: 3,
      e: ['Эклогит — показатель высокобарического метаморфизма.', 'Eclogite indicates high-pressure metamorphism.']
    },
    {
      id: 'xge9', topic: 'geology', level: 2,
      q: ['Что образуется при контактовом метаморфизме?', 'What forms during contact metamorphism?'],
      o: [['Роговик', 'Hornfels'], ['Гнейс', 'Gneiss'], ['Сланец', 'Slate'], ['Кварцит', 'Quartzite']],
      c: 0,
      e: ['Вблизи интрузий породы перекристаллизуются в роговики.', 'Near intrusions, rocks recrystallise into hornfels.']
    },
    {
      id: 'xge10', topic: 'geology', level: 3,
      q: ['Какой принцип стратиграфии утверждает, что нижние слои древнее верхних?', 'Which stratigraphic principle states that lower layers are older?'],
      o: [['Принцип пересечения', 'Cross-cutting principle'], ['Принцип фаунистической последовательности', 'Faunal succession principle'], ['Принцип суперпозиции', 'Principle of superposition'], ['Принцип актуализма', 'Principle of actualism']],
      c: 2,
      e: ['Принцип суперпозиции: в ненарушенном разрезе нижние слои отложились раньше.', 'Superposition: in an undisturbed sequence, lower layers were deposited first.']
    },
    {
      id: 'xge11', topic: 'geology', level: 2,
      q: ['Что означает угловое несогласие?', 'What does an angular unconformity mean?'],
      o: [
        ['Слои были наклонены и размыты до отложения новых', 'Layers were tilted and eroded before new deposition'],
        ['Слои залегают горизонтально', 'Layers lie horizontally'],
        ['Порода испытала метаморфизм', 'The rock was metamorphosed'],
        ['Осадок накопился в озере', 'Sediment accumulated in a lake']
      ],
      c: 0,
      e: ['Угловое несогласие фиксирует перерыв и размыв наклонённых слоёв.', 'An angular unconformity records erosion of tilted layers after a gap.']
    },
    {
      id: 'xge12', topic: 'geology', level: 1,
      q: ['Какой процесс перемещает обломки рекой?', 'Which process moves fragments by a river?'],
      o: [['Литфикация', 'Lithification'], ['Метаморфизм', 'Metamorphism'], ['Перенос', 'Transport'], ['Кристаллизация', 'Crystallisation']],
      c: 2,
      e: ['Эрозия отрывает материал, а перенос перемещает его водой, ветром или льдом.', 'Erosion detaches material and transport carries it by water, wind or ice.']
    },
    {
      id: 'xge13', topic: 'geology', level: 3,
      q: ['Каким условиям соответствует фация зелёных сланцев?', 'What conditions does the greenschist facies reflect?'],
      o: [
        ['Высокая температура и низкое давление', 'High temperature and low pressure'],
        ['Низкая температура и умеренное давление', 'Low temperature and moderate pressure'],
        ['Очень высокое давление', 'Very high pressure'],
        ['Поверхностное выветривание', 'Surface weathering']
      ],
      c: 1,
      e: ['Зелёные сланцы образуются при относительно низких температурах и умеренном давлении.', 'Greenschists form at relatively low temperatures and moderate pressure.']
    },
    {
      id: 'xge14', topic: 'geology', level: 1,
      q: ['Как образуется почвообразующий слой над породой?', 'How does the soil layer above bedrock form?'],
      o: [['При магматизме', 'Through magmatism'], ['При выветривании', 'Through weathering'], ['При литификации', 'Through lithification'], ['При метаморфизме', 'Through metamorphism']],
      c: 1,
      e: ['Выветривание разрушает породу и создаёт рыхлый материал, на котором формируется почва.', 'Weathering breaks rock down into loose material on which soil develops.']
    },

    /* ---------- география ---------- */
    {
      id: 'xgg1', topic: 'geography', level: 1,
      q: ['Из какого минерала в основном получают свинец?', 'Which mineral is the main source of lead?'],
      o: [['Сфалерит', 'Sphalerite'], ['Галенит', 'Galena'], ['Халькопирит', 'Chalcopyrite'], ['Магнетит', 'Magnetite']],
      c: 1,
      e: ['Галенит PbS — главная руда свинца.', 'Galena PbS is the main lead ore.']
    },
    {
      id: 'xgg2', topic: 'geography', level: 1,
      q: ['Главная руда цинка — это…', 'The main zinc ore is…'],
      o: [['Сфалерит', 'Sphalerite'], ['Галенит', 'Galena'], ['Пирит', 'Pyrite'], ['Киноварь', 'Cinnabar']],
      c: 0,
      e: ['Сфалерит ZnS — главный минерал цинковых руд.', 'Sphalerite ZnS is the main zinc ore mineral.']
    },
    {
      id: 'xgg3', topic: 'geography', level: 1,
      q: ['Какая страна — крупнейший производитель меди?', 'Which country is the largest copper producer?'],
      o: [['Россия', 'Russia'], ['Чили', 'Chile'], ['Канада', 'Canada'], ['Индия', 'India']],
      c: 1,
      e: ['Чили лидирует по добыче меди благодаря месторождениям Анд.', 'Chile leads copper production thanks to Andean deposits.']
    },
    {
      id: 'xgg4', topic: 'geography', level: 1,
      q: ['Из какой породы получают алюминий?', 'Which rock is the source of aluminium?'],
      o: [['Известняк', 'Limestone'], ['Боксит', 'Bauxite'], ['Гранит', 'Granite'], ['Песчаник', 'Sandstone']],
      c: 1,
      e: ['Боксит — латеритная порода, богатая гидроксидами алюминия.', 'Bauxite is a lateritic rock rich in aluminium hydroxides.']
    },
    {
      id: 'xgg5', topic: 'geography', level: 2,
      q: ['С какими породами связаны коренные месторождения алмазов?', 'Which rocks host primary diamond deposits?'],
      o: [['С базальтами', 'Basalts'], ['С гранитами', 'Granites'], ['С кимберлитами', 'Kimberlites'], ['С известняками', 'Limestones']],
      c: 2,
      e: ['Алмазы выносятся кимберлитовыми и лампроитовыми магмами.', 'Diamonds are brought up by kimberlite and lamproite magmas.']
    },
    {
      id: 'xgg6', topic: 'geography', level: 1,
      q: ['Какое полезное ископаемое даёт поваренную соль?', 'Which mineral gives table salt?'],
      o: [['Гипс', 'Gypsum'], ['Сильвин', 'Sylvite'], ['Галит', 'Halite'], ['Карналлит', 'Carnallite']],
      c: 2,
      e: ['Галит NaCl — основный источник поваренной соли.', 'Halite NaCl is the main source of table salt.']
    },
    {
      id: 'xgg7', topic: 'geography', level: 2,
      q: ['Что добывают из фосфоритов?', 'What is extracted from phosphorites?'],
      o: [['Фосфорные удобрения', 'Phosphate fertilisers'], ['Железо', 'Iron'], ['Медь', 'Copper'], ['Золото', 'Gold']],
      c: 0,
      e: ['Фосфориты используют для удобрений и фосфорной кислоты.', 'Phosphorites are used for fertilisers and phosphoric acid.']
    },
    {
      id: 'xgg8', topic: 'geography', level: 2,
      q: ['Где накапливается золото в россыпях?', 'Where does gold accumulate in placers?'],
      o: [['В вулканических жерлах', 'In volcanic vents'], ['В речных песках и галечниках', 'In river sands and gravels'], ['В солёных озёрах', 'In salt lakes'], ['В угольных пластах', 'In coal seams']],
      c: 1,
      e: ['Устойчивое золото сохраняется при выветривании и накапливается в речных отложениях.', 'Stable gold survives weathering and accumulates in river deposits.']
    },
    {
      id: 'xgg9', topic: 'geography', level: 1,
      q: ['Курская магнитная аномалия связана с месторождениями…', 'The Kursk Magnetic Anomaly is associated with deposits of…'],
      o: [['Железа', 'Iron'], ['Меди', 'Copper'], ['Нефти', 'Oil'], ['Алмазов', 'Diamonds']],
      c: 0,
      e: ['Это крупный железорудный район с железистыми кварцитами.', 'It is a major iron ore region with banded iron formations.']
    },
    {
      id: 'xgg10', topic: 'geography', level: 2,
      q: ['Что такое эвапориты?', 'What are evaporites?'],
      o: [
        ['Породы, образованные при испарении растворов', 'Rocks formed by evaporation of solutions'],
        ['Вулканические стёкла', 'Volcanic glasses'],
        ['Метаморфические сланцы', 'Metamorphic schists'],
        ['Обломочные брекчии', 'Clastic breccias']
      ],
      c: 0,
      e: ['К эвапоритам относят каменную соль, гипс и калийные соли.', 'Evaporites include rock salt, gypsum and potassium salts.']
    },
    {
      id: 'xgg11', topic: 'geography', level: 3,
      q: ['Какое месторождение связано с зоной окисления медных сульфидных руд?', 'Which deposit forms in the oxidation zone of copper sulfide ores?'],
      o: [['Малахит и азурит', 'Malachite and azurite'], ['Магнетит', 'Magnetite'], ['Галит', 'Halite'], ['Графит', 'Graphite']],
      c: 0,
      e: ['В зоне окисления образуются вторичные медные карбонаты — малахит и азурит.', 'Secondary copper carbonates, malachite and azurite, form in the oxidation zone.']
    },
    {
      id: 'xgg12', topic: 'geography', level: 3,
      q: ['Какая руда служит главным источником ртути?', 'Which ore is the main source of mercury?'],
      o: [['Киноварь', 'Cinnabar'], ['Галенит', 'Galena'], ['Пирит', 'Pyrite'], ['Сфалерит', 'Sphalerite']],
      c: 0,
      e: ['Киноварь HgS — главный минерал ртутных руд.', 'Cinnabar HgS is the main mercury ore mineral.']
    },

    /* ---------- олимпиада ---------- */
    {
      id: 'xol1', topic: 'olympiad', level: 3,
      q: ['Минерал имеет твёрдость 6,5, спайность отсутствует, раковистый излом. Что это вероятнее всего?', 'A mineral has hardness 6.5, no cleavage and conchoidal fracture. What is it most likely?'],
      o: [['Кальцит', 'Calcite'], ['Кварц', 'Quartz'], ['Галит', 'Halite'], ['Галенит', 'Galena']],
      c: 1,
      e: ['Кварц (7) не имеет спайности и даёт раковистый излом; кальцит и галит имеют совершенную спайность.', 'Quartz (7) has no cleavage and shows conchoidal fracture; calcite and halite have perfect cleavage.']
    },
    {
      id: 'xol2', topic: 'olympiad', level: 3,
      q: ['Какая пара минералов — полиморфы?', 'Which pair of minerals are polymorphs?'],
      o: [['Кальцит и доломит', 'Calcite and dolomite'], ['Алмаз и графит', 'Diamond and graphite'], ['Пирит и марказит', 'Pyrite and marcasite'], ['Галит и сильвин', 'Halite and sylvite']],
      c: 1,
      e: ['Алмаз и графит — обе модификации углерода, но с разной структурой.', 'Diamond and graphite are both carbon but have different structures.']
    },
    {
      id: 'xol3', topic: 'olympiad', level: 3,
      q: ['Что получится, если капнуть HCl на доломит?', 'What happens when HCl is dropped on dolomite?'],
      o: [
        ['Бурное вскипание', 'Vigorous fizzing'],
        ['Слабое вскипание', 'Weak fizzing'],
        ['Никакой реакции', 'No reaction'],
        ['Выпадение осадка', 'A precipitate forms']
      ],
      c: 1,
      e: ['Доломит CaMg(CO₃)₂ реагирует с холодной HCl слабее кальцита.', 'Dolomite CaMg(CO₃)₂ reacts more weakly than calcite with cold HCl.']
    },
    {
      id: 'xol4', topic: 'olympiad', level: 3,
      q: ['Прозрачная разновидность какого минерала даёт двойное лучепреломление?', 'A transparent variety of which mineral shows double refraction?'],
      o: [['Кварц', 'Quartz'], ['Флюорит', 'Fluorite'], ['Кальцит', 'Calcite'], ['Топаз', 'Topaz']],
      c: 2,
      e: ['Исландский шпат — прозрачный кальцит, классический пример двойного лучепреломления.', 'Iceland spar is transparent calcite, the classic example of double refraction.']
    },
    {
      id: 'xol5', topic: 'olympiad', level: 3,
      q: ['Минерал тёмный, тяжёлый, с металлическим блеском, даёт вишнёво-красную черту. Что это?', 'A dark heavy metallic mineral gives a cherry-red streak. What is it?'],
      o: [['Магнетит', 'Magnetite'], ['Гематит', 'Hematite'], ['Пирит', 'Pyrite'], ['Галенит', 'Galena']],
      c: 1,
      e: ['Вишнёво-красная черта — характерный признак гематита Fe₂O₃.', 'A cherry-red streak is diagnostic of hematite Fe₂O₃.']
    },
    {
      id: 'xol6', topic: 'olympiad', level: 3,
      q: ['Какая ассоциация типична для гранита?', 'Which assemblage is typical of granite?'],
      o: [
        ['Кварц + полевой шпат + слюда', 'Quartz + feldspar + mica'],
        ['Оливин + пироксен', 'Olivine + pyroxene'],
        ['Кальцит + галит', 'Calcite + halite'],
        ['Галенит + сфалерит', 'Galena + sphalerite']
      ],
      c: 0,
      e: ['Гранит состоит из кварца, полевых шпатов и слюды.', 'Granite consists of quartz, feldspars and mica.']
    },
    {
      id: 'xol7', topic: 'olympiad', level: 3,
      q: ['Минерал сохраняет внешнюю форму пирита, но состоит из лимонита. Как это называется?', 'A mineral keeps the shape of pyrite but consists of limonite. What is this?'],
      o: [['Полиморфизм', 'Polymorphism'], ['Изоморфизм', 'Isomorphism'], ['Псевдоморфоза', 'Pseudomorph'], ['Парагенезис', 'Paragenesis']],
      c: 2,
      e: ['Это псевдоморфоза лимонита по пириту.', 'This is a pseudomorph of limonite after pyrite.']
    },
    {
      id: 'xol8', topic: 'olympiad', level: 3,
      q: ['Почему галит и сильвин легко отличить по вкусу, но опасно пробовать?', 'Why is tasting halite and sylvite dangerous even though they differ in taste?'],
      o: [
        ['Сильвин ядовит', 'Sylvite is poisonous'],
        ['Они радиоактивны', 'They are radioactive'],
        ['Вкус не отличается', 'They taste the same'],
        ['Они всегда загрязнены', 'They are always contaminated']
      ],
      c: 0,
      e: ['Сильвин KCl горько-солёный и токсичен; минералы нельзя пробовать на вкус.', 'Sylvite KCl is bitter-salty and toxic; minerals must not be tasted.']
    },
    {
      id: 'xol9', topic: 'olympiad', level: 3,
      q: ['Какой минерал будет царапать апатит, но не будет царапать корунд?', 'Which mineral scratches apatite but not corundum?'],
      o: [['Тальк', 'Talc'], ['Кварц', 'Quartz'], ['Флюорит', 'Fluorite'], ['Гипс', 'Gypsum']],
      c: 1,
      e: ['Кварц (7) твёрже апатита (5), но мягче корунда (9).', 'Quartz (7) is harder than apatite (5) but softer than corundum (9).']
    },
    {
      id: 'xol10', topic: 'olympiad', level: 3,
      q: ['У какого минерала совершенная спайность в одном направлении и упругость пластинок?', 'Which mineral has perfect cleavage in one direction and elastic sheets?'],
      o: [['Кальцит', 'Calcite'], ['Мусковит', 'Muscovite'], ['Кварц', 'Quartz'], ['Пирит', 'Pyrite']],
      c: 1,
      e: ['Мусковит расщепляется на тонкие упругие пластинки.', 'Muscovite splits into thin elastic sheets.']
    },
    {
      id: 'xol11', topic: 'olympiad', level: 3,
      q: ['Что общего у кальцита и арагонита?', 'What do calcite and aragonite share?'],
      o: [['Одинаковая структура', 'The same structure'], ['Одинаковая формула CaCO₃', 'The same formula CaCO₃'], ['Одинаковая твёрдость', 'The same hardness'], ['Одинаковый цвет', 'The same colour']],
      c: 1,
      e: ['Это полиморфы CaCO₃ с разной структурой.', 'They are CaCO₃ polymorphs with different structures.']
    },
    {
      id: 'xol12', topic: 'olympiad', level: 3,
      q: ['Почему пирит называют «золотом дураков»?', 'Why is pyrite called fool’s gold?'],
      o: [
        ['Он содержит настоящее золото', 'It contains real gold'],
        ['Он блестит и похож на золото, но это сульфид железа', 'It is shiny like gold but is iron sulfide'],
        ['Он мягче золота', 'It is softer than gold'],
        ['Он растворяется в воде', 'It dissolves in water']
      ],
      c: 1,
      e: ['Пирит FeS₂ имеет латунно-жёлтый цвет и металлический блеск, но это не золото.', 'Pyrite FeS₂ is brass-yellow and metallic but is not gold.']
    },
    {
      id: 'xol13', topic: 'olympiad', level: 3,
      q: ['Какой минерал образует ромбоэдры и вскипает с кислотой?', 'Which mineral forms rhombohedra and fizzes with acid?'],
      o: [['Кальцит', 'Calcite'], ['Кварц', 'Quartz'], ['Галит', 'Halite'], ['Флюорит', 'Fluorite']],
      c: 0,
      e: ['Кальцит имеет ромбоэдрическую спайность и реагирует с HCl.', 'Calcite has rhombohedral cleavage and reacts with HCl.']
    },
    {
      id: 'xol14', topic: 'olympiad', level: 3,
      q: ['Какой признак лучше всего отличает магнетит от гематита?', 'Which property best separates magnetite from hematite?'],
      o: [['Твёрдость', 'Hardness'], ['Магнитность', 'Magnetism'], ['Цвет черты', 'Streak'], ['Спайность', 'Cleavage']],
      c: 1,
      e: ['Магнетит Fe₃O₄ сильно магнитен, гематит обычно нет.', 'Magnetite Fe₃O₄ is strongly magnetic; hematite usually is not.']
    },
    {
      id: 'xol15', topic: 'olympiad', level: 3,
      q: ['Что показывает парагенезис минералов?', 'What does mineral paragenesis show?'],
      o: [
        ['Совместное образование в одних условиях', 'Formation together under the same conditions'],
        ['Полное замещение одного минерала другим', 'Complete replacement of one mineral by another'],
        ['Одинаковую твёрдость', 'Equal hardness'],
        ['Одинаковый цвет', 'Equal colour']
      ],
      c: 0,
      e: ['Парагенетические ассоциации помогают восстановить условия образования.', 'Paragenetic assemblages help reconstruct formation conditions.']
    },
    {
      id: 'xol16', topic: 'olympiad', level: 3,
      q: ['Какой минерал используют как эталон твёрдости 9?', 'Which mineral is the hardness 9 reference?'],
      o: [['Топаз', 'Topaz'], ['Корунд', 'Corundum'], ['Алмаз', 'Diamond'], ['Кварц', 'Quartz']],
      c: 1,
      e: ['Корунд Al₂O₃ занимает 9-ю ступень шкалы Мооса.', 'Corundum Al₂O₃ occupies step 9 of the Mohs scale.']
    },
    {
      id: 'xol17', topic: 'olympiad', level: 3,
      q: ['Почему алмаз и графит так сильно различаются по свойствам?', 'Why do diamond and graphite differ so much in properties?'],
      o: [
        ['У них разный химический состав', 'They have different chemical compositions'],
        ['У них разная кристаллическая структура', 'They have different crystal structures'],
        ['Они имеют разный цвет', 'They have different colours'],
        ['Они образовались в разное время', 'They formed at different times']
      ],
      c: 1,
      e: ['Оба состоят из углерода, но связи в решётке устроены по-разному.', 'Both are carbon, but their lattice bonding differs.']
    },
    {
      id: 'xol18', topic: 'olympiad', level: 3,
      q: ['Какой минерал имеет формулу CaF₂ и часто флюоресцирует?', 'Which mineral has the formula CaF₂ and often fluoresces?'],
      o: [['Флюорит', 'Fluorite'], ['Кальцит', 'Calcite'], ['Апатит', 'Apatite'], ['Гипс', 'Gypsum']],
      c: 0,
      e: ['Флюорит CaF₂ дал название явлению флюоресценции.', 'Fluorite CaF₂ gave fluorescence its name.']
    },

    /* ---------- минералы ---------- */
    {
      id: 'xmi1', topic: 'minerals', level: 1,
      q: ['Какой минерал самый мягкий по шкале Мооса?', 'Which mineral is the softest on the Mohs scale?'],
      o: [['Гипс', 'Gypsum'], ['Тальк', 'Talc'], ['Кальцит', 'Calcite'], ['Флюорит', 'Fluorite']],
      c: 1,
      e: ['Тальк занимает 1-ю ступень шкалы Мооса.', 'Talc occupies step 1 of the Mohs scale.']
    },
    {
      id: 'xmi2', topic: 'minerals', level: 1,
      q: ['Какой минерал имеет солёный вкус и кубическую спайность?', 'Which mineral is salty and has cubic cleavage?'],
      o: [['Сильвин', 'Sylvite'], ['Галит', 'Halite'], ['Гипс', 'Gypsum'], ['Кальцит', 'Calcite']],
      c: 1,
      e: ['Галит NaCl — солёный, с кубической спайностью.', 'Halite NaCl is salty with cubic cleavage.']
    },
    {
      id: 'xmi3', topic: 'minerals', level: 1,
      q: ['Какой минерал имеет характерный зелёный цвет и часто образует натёчные формы?', 'Which mineral is characteristically green and often forms crusts?'],
      o: [['Азурит', 'Azurite'], ['Малахит', 'Malachite'], ['Бирит', 'Beryl'], ['Турмалин', 'Tourmaline']],
      c: 1,
      e: ['Малахит — зелёный вторичный карбонат меди.', 'Malachite is a green secondary copper carbonate.']
    },
    {
      id: 'xmi4', topic: 'minerals', level: 2,
      q: ['Какой минерал даёт синий цвет и содержит медь?', 'Which mineral is blue and contains copper?'],
      o: [['Азурит', 'Azurite'], ['Малахит', 'Malachite'], ['Гётит', 'Goethite'], ['Сфалерит', 'Sphalerite']],
      c: 0,
      e: ['Азурит Cu₃(CO₃)₂(OH)₂ — синий карбонат меди.', 'Azurite Cu₃(CO₃)₂(OH)₂ is a blue copper carbonate.']
    },
    {
      id: 'xmi5', topic: 'minerals', level: 1,
      q: ['Какой минерал используют для получения гипса при нагревании?', 'Which mineral is heated to make plaster?'],
      o: [['Ангидрит', 'Anhydrite'], ['Гипс', 'Gypsum'], ['Кальцит', 'Calcite'], ['Барит', 'Barite']],
      c: 1,
      e: ['При нагревании гипса получают строительный гипс.', 'Heating gypsum produces plaster of Paris.']
    },
    {
      id: 'xmi6', topic: 'minerals', level: 1,
      q: ['Какой минерал имеет ярко-жёлтый цвет и формулу FeS₂?', 'Which mineral is brassy yellow with formula FeS₂?'],
      o: [['Халькопирит', 'Chalcopyrite'], ['Пирит', 'Pyrite'], ['Галенит', 'Galena'], ['Золото', 'Gold']],
      c: 1,
      e: ['Пирит FeS₂ часто называют «золотом дураков».', 'Pyrite FeS₂ is often called fool’s gold.']
    },
    {
      id: 'xmi7', topic: 'minerals', level: 2,
      q: ['Какой минерал имеет пластинчатую структуру и относится к слюдам?', 'Which mineral is platy and belongs to the micas?'],
      o: [['Мусковит', 'Muscovite'], ['Кварц', 'Quartz'], ['Оливин', 'Olivine'], ['Пирит', 'Pyrite']],
      c: 0,
      e: ['Мусковит — светлая слюда с совершенной спайностью.', 'Muscovite is a light mica with perfect cleavage.']
    },
    {
      id: 'xmi8', topic: 'minerals', level: 2,
      q: ['Какой минерал является главным источником титана?', 'Which mineral is the main source of titanium?'],
      o: [['Рутил', 'Rutile'], ['Магнетит', 'Magnetite'], ['Гематит', 'Hematite'], ['Корунд', 'Corundum']],
      c: 0,
      e: ['Рутил TiO₂ — важный титановый минерал.', 'Rutile TiO₂ is an important titanium mineral.']
    },
    {
      id: 'xmi9', topic: 'minerals', level: 2,
      q: ['Какой минерал имеет формулу BaSO₄ и необычно высокую плотность?', 'Which mineral has formula BaSO₄ and unusually high density?'],
      o: [['Целестин', 'Celestine'], ['Барит', 'Barite'], ['Ангидрит', 'Anhydrite'], ['Гипс', 'Gypsum']],
      c: 1,
      e: ['Барит BaSO₄ тяжёлый для светлого минерала и используется как утяжелитель.', 'Barite BaSO₄ is heavy for a pale mineral and used as a weighting agent.']
    },
    {
      id: 'xmi10', topic: 'minerals', level: 3,
      q: ['Какой минерал имеет состав Cu₂CO₃(OH)₂?', 'Which mineral has the composition Cu₂CO₃(OH)₂?'],
      o: [['Азурит', 'Azurite'], ['Малахит', 'Malachite'], ['Халькопирит', 'Chalcopyrite'], ['Куприт', 'Cuprite']],
      c: 1,
      e: ['Малахит — водный карбонат меди Cu₂CO₃(OH)₂.', 'Malachite is hydrated copper carbonate Cu₂CO₃(OH)₂.']
    },
    {
      id: 'xmi11', topic: 'minerals', level: 3,
      q: ['Какой минерал образует кристаллы в форме ромбоэдров и имеет твёрдость 3?', 'Which mineral forms rhombohedra with hardness 3?'],
      o: [['Доломит', 'Dolomite'], ['Кальцит', 'Calcite'], ['Галит', 'Halite'], ['Флюорит', 'Fluorite']],
      c: 1,
      e: ['Кальцит CaCO₃ имеет твёрдость 3 и ромбоэдрическую спайность.', 'Calcite CaCO₃ has hardness 3 and rhombohedral cleavage.']
    },
    {
      id: 'xmi12', topic: 'minerals', level: 2,
      q: ['Какой минерал относится к самородным элементам?', 'Which mineral is a native element?'],
      o: [['Пирит', 'Pyrite'], ['Золото', 'Gold'], ['Галенит', 'Galena'], ['Магнетит', 'Magnetite']],
      c: 1,
      e: ['Золото встречается в самородном виде.', 'Gold occurs natively.']
    },

    /* ---------- породы ---------- */
    {
      id: 'xro1', topic: 'rocks', level: 1,
      q: ['Какая порода образуется при быстром остывании лавы?', 'Which rock forms when lava cools quickly?'],
      o: [['Гранит', 'Granite'], ['Базальт', 'Basalt'], ['Гнейс', 'Gneiss'], ['Мрамор', 'Marble']],
      c: 1,
      e: ['Базальт — мелкозернистая эффузивная порода.', 'Basalt is a fine-grained extrusive rock.']
    },
    {
      id: 'xro2', topic: 'rocks', level: 1,
      q: ['Какая порода сложена галькой, сцементированной минеральным веществом?', 'Which rock consists of pebbles cemented by mineral matter?'],
      o: [['Песчаник', 'Sandstone'], ['Конгломерат', 'Conglomerate'], ['Алевролит', 'Siltstone'], ['Аргиллит', 'Mudstone']],
      c: 1,
      e: ['Конгломерат состоит из окатанной гальки.', 'Conglomerate consists of rounded pebbles.']
    },
    {
      id: 'xro3', topic: 'rocks', level: 2,
      q: ['Чем брекчия отличается от конгломерата?', 'How does breccia differ from conglomerate?'],
      o: [
        ['Брекчия состоит из угловатых обломков', 'Breccia consists of angular fragments'],
        ['Брекчия состоит из глины', 'Breccia consists of clay'],
        ['Брекчия образована лавой', 'Breccia is formed by lava'],
        ['Брекчия всегда карбонатная', 'Breccia is always carbonate']
      ],
      c: 0,
      e: ['В конгломерате галька окатана, в брекчии обломки угловатые.', 'Conglomerate has rounded pebbles; breccia has angular fragments.']
    },
    {
      id: 'xro4', topic: 'rocks', level: 2,
      q: ['Какая порода является метаморфической с тонкой сланцеватостью?', 'Which metamorphic rock has fine slaty cleavage?'],
      o: [['Мрамор', 'Marble'], ['Кварцит', 'Quartzite'], ['Сланец', 'Slate'], ['Гранит', 'Granite']],
      c: 2,
      e: ['Сланец образуется из глинистых пород и раскалывается на тонкие плитки.', 'Slate forms from clayey rocks and splits into thin plates.']
    },
    {
      id: 'xro5', topic: 'rocks', level: 1,
      q: ['Из какой породы образуется мрамор?', 'Which rock turns into marble?'],
      o: [['Известняк', 'Limestone'], ['Песчаник', 'Sandstone'], ['Гранит', 'Granite'], ['Базальт', 'Basalt']],
      c: 0,
      e: ['Мрамор — метаморфизованный известняк.', 'Marble is metamorphosed limestone.']
    },
    {
      id: 'xro6', topic: 'rocks', level: 2,
      q: ['Какая порода богата оливином и бедна кремнезёмом?', 'Which rock is rich in olivine and poor in silica?'],
      o: [['Гранит', 'Granite'], ['Перидотит', 'Peridotite'], ['Риолит', 'Rhyolite'], ['Известняк', 'Limestone']],
      c: 1,
      e: ['Перидотит — ультраосновная порода, богатая оливином.', 'Peridotite is an ultramafic rock rich in olivine.']
    },
    {
      id: 'xro7', topic: 'rocks', level: 2,
      q: ['Какая порода состоит из вулканического пепла?', 'Which rock consists of volcanic ash?'],
      o: [['Туф', 'Tuff'], ['Пемза', 'Pumice'], ['Обсидиан', 'Obsidian'], ['Базальт', 'Basalt']],
      c: 0,
      e: ['Вулканический туф — сцементированный пепел.', 'Volcanic tuff is cemented ash.']
    },
    {
      id: 'xro8', topic: 'rocks', level: 1,
      q: ['Какая порода используется для производства цемента и извести?', 'Which rock is used to make cement and lime?'],
      o: [['Гранит', 'Granite'], ['Известняк', 'Limestone'], ['Кварцит', 'Quartzite'], ['Обсидиан', 'Obsidian']],
      c: 1,
      e: ['Известняк — сырьё для извести и цемента.', 'Limestone is raw material for lime and cement.']
    },
    {
      id: 'xro9', topic: 'rocks', level: 3,
      q: ['Какая порода образуется при метаморфизме ультраосновных пород?', 'Which rock forms by metamorphism of ultramafic rocks?'],
      o: [['Серпентинит', 'Serpentinite'], ['Мрамор', 'Marble'], ['Роговик', 'Hornfels'], ['Сланец', 'Slate']],
      c: 0,
      e: ['Серпентинит возникает при изменении перидотитов.', 'Serpentinite forms from altered peridotites.']
    },
    {
      id: 'xro10', topic: 'rocks', level: 3,
      q: ['Что такое лёсс?', 'What is loess?'],
      o: [
        ['Слежавшаяся ветровая пыль', 'Compacted wind-blown dust'],
        ['Вулканическое стекло', 'Volcanic glass'],
        ['Метаморфический сланец', 'Metamorphic schist'],
        ['Хемогенный известняк', 'Chemical limestone']
      ],
      c: 0,
      e: ['Лёсс — осадочная порода из пыли, перенесённой ветром.', 'Loess is a sedimentary rock made of wind-transported dust.']
    },

    /* ---------- формулы ---------- */
    {
      id: 'xfo1', topic: 'formula', level: 2,
      q: ['Какой минерал имеет формулу CaSO₄·2H₂O?', 'Which mineral has formula CaSO₄·2H₂O?'],
      o: [['Ангидрит', 'Anhydrite'], ['Гипс', 'Gypsum'], ['Кальцит', 'Calcite'], ['Барит', 'Barite']],
      c: 1,
      e: ['Гипс — водный сульфат кальция CaSO₄·2H₂O.', 'Gypsum is hydrated calcium sulfate CaSO₄·2H₂O.']
    },
    {
      id: 'xfo2', topic: 'formula', level: 2,
      q: ['Какой минерал имеет формулу CaF₂?', 'Which mineral has formula CaF₂?'],
      o: [['Флюорит', 'Fluorite'], ['Апатит', 'Apatite'], ['Галит', 'Halite'], ['Кальцит', 'Calcite']],
      c: 0,
      e: ['Флюорит — фторид кальция CaF₂.', 'Fluorite is calcium fluoride CaF₂.']
    },
    {
      id: 'xfo3', topic: 'formula', level: 2,
      q: ['Какой минерал имеет формулу Fe₃O₄?', 'Which mineral has formula Fe₃O₄?'],
      o: [['Гематит', 'Hematite'], ['Магнетит', 'Magnetite'], ['Пирит', 'Pyrite'], ['Гётит', 'Goethite']],
      c: 1,
      e: ['Магнетит Fe₃O₄ — магнитный оксид железа.', 'Magnetite Fe₃O₄ is a magnetic iron oxide.']
    },
    {
      id: 'xfo4', topic: 'formula', level: 2,
      q: ['Какой минерал имеет формулу ZnS?', 'Which mineral has formula ZnS?'],
      o: [['Галенит', 'Galena'], ['Сфалерит', 'Sphalerite'], ['Пирит', 'Pyrite'], ['Киноварь', 'Cinnabar']],
      c: 1,
      e: ['Сфалерит ZnS — сульфид цинка.', 'Sphalerite ZnS is zinc sulfide.']
    },
    {
      id: 'xfo5', topic: 'formula', level: 2,
      q: ['Какой минерал имеет формулу CuFeS₂?', 'Which mineral has formula CuFeS₂?'],
      o: [['Халькопирит', 'Chalcopyrite'], ['Борнит', 'Bornite'], ['Пирит', 'Pyrite'], ['Малахит', 'Malachite']],
      c: 0,
      e: ['Халькопирит CuFeS₂ — главная медная руда.', 'Chalcopyrite CuFeS₂ is the main copper ore.']
    },
    {
      id: 'xfo6', topic: 'formula', level: 3,
      q: ['Какой минерал имеет формулу KAlSi₃O₈?', 'Which mineral has formula KAlSi₃O₈?'],
      o: [['Ортоклаз', 'Orthoclase'], ['Кварц', 'Quartz'], ['Мусковит', 'Muscovite'], ['Тальк', 'Talc']],
      c: 0,
      e: ['Ортоклаз — калиевый полевой шпат KAlSi₃O₈.', 'Orthoclase is potassium feldspar KAlSi₃O₈.']
    },
    {
      id: 'xfo7', topic: 'formula', level: 3,
      q: ['Какой минерал имеет формулу CaCO₃?', 'Which mineral has formula CaCO₃?'],
      o: [['Доломит', 'Dolomite'], ['Кальцит', 'Calcite'], ['Гипс', 'Gypsum'], ['Магнезит', 'Magnesite']],
      c: 1,
      e: ['Кальцит CaCO₃ — карбонат кальция.', 'Calcite CaCO₃ is calcium carbonate.']
    },
    {
      id: 'xfo8', topic: 'formula', level: 2,
      q: ['Какой минерал имеет формулу NaCl?', 'Which mineral has formula NaCl?'],
      o: [['Сильвин', 'Sylvite'], ['Галит', 'Halite'], ['Флюорит', 'Fluorite'], ['Кальцит', 'Calcite']],
      c: 1,
      e: ['Галит NaCl — хлорид натрия.', 'Halite NaCl is sodium chloride.']
    },
    {
      id: 'xfo9', topic: 'formula', level: 3,
      q: ['Какой минерал имеет формулу TiO₂?', 'Which mineral has formula TiO₂?'],
      o: [['Рутил', 'Rutile'], ['Корунд', 'Corundum'], ['Магнетит', 'Magnetite'], ['Касситерит', 'Cassiterite']],
      c: 0,
      e: ['Рутил TiO₂ — диоксид титана.', 'Rutile TiO₂ is titanium dioxide.']
    },
    {
      id: 'xfo10', topic: 'formula', level: 3,
      q: ['Какой минерал имеет формулу HgS?', 'Which mineral has formula HgS?'],
      o: [['Киноварь', 'Cinnabar'], ['Галенит', 'Galena'], ['Сфалерит', 'Sphalerite'], ['Пирит', 'Pyrite']],
      c: 0,
      e: ['Киноварь HgS — сульфид ртути.', 'Cinnabar HgS is mercury sulfide.']
    },

    /* ---------- твёрдость ---------- */
    {
      id: 'xha1', topic: 'hardness', level: 1,
      q: ['Какой минерал занимает 6-ю ступень шкалы Мооса?', 'Which mineral occupies step 6 of the Mohs scale?'],
      o: [['Ортоклаз', 'Orthoclase'], ['Кварц', 'Quartz'], ['Апатит', 'Apatite'], ['Топаз', 'Topaz']],
      c: 0,
      e: ['Ортоклаз имеет твёрдость 6.', 'Orthoclase has hardness 6.']
    },
    {
      id: 'xha2', topic: 'hardness', level: 1,
      q: ['Какой минерал занимает 8-ю ступень шкалы Мооса?', 'Which mineral occupies step 8 of the Mohs scale?'],
      o: [['Корунд', 'Corundum'], ['Топаз', 'Topaz'], ['Кварц', 'Quartz'], ['Алмаз', 'Diamond']],
      c: 1,
      e: ['Топаз имеет твёрдость 8.', 'Topaz has hardness 8.']
    },
    {
      id: 'xha3', topic: 'hardness', level: 2,
      q: ['Что мягче: флюорит или апатит?', 'Which is softer: fluorite or apatite?'],
      o: [['Флюорит', 'Fluorite'], ['Апатит', 'Apatite'], ['Одинаково', 'They are equal'], ['Зависит от цвета', 'It depends on colour']],
      c: 0,
      e: ['Флюорит имеет твёрдость 4, апатит — 5.', 'Fluorite has hardness 4; apatite 5.']
    },
    {
      id: 'xha4', topic: 'hardness', level: 2,
      q: ['Какой минерал царапает кальцит, но не царапает кварц?', 'Which mineral scratches calcite but not quartz?'],
      o: [['Тальк', 'Talc'], ['Флюорит', 'Fluorite'], ['Корунд', 'Corundum'], ['Алмаз', 'Diamond']],
      c: 1,
      e: ['Флюорит (4) твёрже кальцита (3), но мягче кварца (7).', 'Fluorite (4) is harder than calcite (3) but softer than quartz (7).']
    },
    {
      id: 'xha5', topic: 'hardness', level: 1,
      q: ['Какова твёрдость гипса по шкале Мооса?', 'What is the Mohs hardness of gypsum?'],
      o: [['1', '1'], ['2', '2'], ['3', '3'], ['4', '4']],
      c: 1,
      e: ['Гипс занимает 2-ю ступень шкалы Мооса.', 'Gypsum occupies step 2 of the Mohs scale.']
    },
    {
      id: 'xha6', topic: 'hardness', level: 3,
      q: ['Стальной нож (около 5,5) оставит царапину на…', 'A steel knife (about 5.5) will scratch…'],
      o: [['Кварце', 'Quartz'], ['Топазе', 'Topaz'], ['Апатите', 'Apatite'], ['Корунде', 'Corundum']],
      c: 2,
      e: ['Апатит (5) мягче стали, а кварц, топаз и корунд твёрже.', 'Apatite (5) is softer than steel; quartz, topaz and corundum are harder.']
    },
    {
      id: 'xha7', topic: 'hardness', level: 3,
      q: ['Почему алмаз не всегда лучший абразив для мягких материалов?', 'Why is diamond not always the best abrasive for soft materials?'],
      o: [
        ['Он слишком мягкий', 'It is too soft'],
        ['Он может врезаться и пачкать поверхность', 'It may gouge and contaminate the surface'],
        ['Он растворяется в воде', 'It dissolves in water'],
        ['Он плавится при 100 °C', 'It melts at 100 °C']
      ],
      c: 1,
      e: ['Излишне твёрдый абразив может повреждать мягкий материал; абразив подбирают по задаче.', 'An overly hard abrasive can damage soft material; abrasives are chosen for the task.']
    },
    {
      id: 'xha8', topic: 'hardness', level: 2,
      q: ['Какой бытовой предмет имеет твёрдость около 3,5?', 'Which household object has hardness about 3.5?'],
      o: [['Ноготь', 'Fingernail'], ['Медная монета', 'Copper coin'], ['Стекло', 'Glass'], ['Стальной нож', 'Steel knife']],
      c: 1,
      e: ['Медная монета имеет твёрдость около 3,5.', 'A copper coin has hardness around 3.5.']
    }
  ];
})();
