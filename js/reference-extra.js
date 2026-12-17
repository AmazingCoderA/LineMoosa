/* ============================================================
   LineMoosa · дополнительные темы: опасные процессы, ледники,
   берега, подземные воды, карты и границы плит.
   ============================================================ */
(function () {
  'use strict';
  if (!window.ReferenceData || !Array.isArray(window.ReferenceData.sections)) return;

  window.ReferenceData.sections.push({
    id: 'earth-surface',
    title: ['Опасные процессы и поверхность Земли', 'Hazards and Earth’s surface'],
    lead: ['Землетрясения, вулканы, ледники, берега, подземные воды и карты.', 'Earthquakes, volcanoes, glaciers, coasts, groundwater and maps.'],
    items: [
      {
        id: 'earthquake',
        title: ['Землетрясение', 'Earthquake'],
        short: ['Колебания от разрыва и смещения в недрах.', 'Shaking from rupture and displacement underground.'],
        definition: ['Землетрясение — колебания земной коры при быстром разрыве и смещении пород.', 'An earthquake is shaking of the crust caused by rapid rupture and displacement.'],
        body: ['Очаг находится в недрах, эпицентр — его проекция на поверхность. Магнитуда показывает энергию, интенсивность — силу сотрясения в конкретном месте.', 'The focus is underground; the epicentre is its surface projection. Magnitude measures energy; intensity measures shaking at a place.'],
        facts: [['Большинство землетрясений — на границах плит.', 'Most earthquakes occur at plate boundaries.'], ['Магнитуда растёт логарифмически.', 'Magnitude is logarithmic.']],
        testTopic: 'geology'
      },
      {
        id: 'volcano',
        title: ['Вулканизм', 'Volcanism'],
        short: ['Извержение лавы, пепла и газов.', 'Eruption of lava, ash and gases.'],
        definition: ['Вулканизм — подъём магмы и её излияние на поверхность.', 'Volcanism is the rise of magma and its eruption at the surface.'],
        body: ['Щитовые вулканы сложены жидкой базальтовой лавой, стратовулканы — чередованием лавы и пепла. При взрывах образуются туфы, пемза и пирокластические потоки.', 'Shield volcanoes are built of fluid basaltic lava; stratovolcanoes alternate lava and ash. Explosions produce tuff, pumice and pyroclastic flows.'],
        facts: [['Пемза — вспененная лава.', 'Pumice is foamed lava.'], ['Пирокластический поток очень опасен.', 'Pyroclastic flows are extremely dangerous.']],
        rocks: ['basalt', 'pumice', 'tuff', 'obsidian'],
        testTopic: 'geology'
      },
      {
        id: 'tsunami',
        title: ['Цунами', 'Tsunami'],
        short: ['Волна от резкого смещения дна океана.', 'A wave from sudden sea-floor displacement.'],
        definition: ['Цунами — длинная волна, чаще всего вызванная подводным землетрясением.', 'A tsunami is a long wave most often caused by a submarine earthquake.'],
        body: ['В открытом океане волна низкая и длинная, у берега она резко растёт. Опасность усиливают мелководье и заливы.', 'In the open ocean the wave is low and long; it grows sharply near shore. Shallow water and bays amplify it.'],
        facts: [['Не всякое землетрясение даёт цунами.', 'Not every earthquake produces a tsunami.'], ['При угрозе уходят на возвышенность.', 'Move to high ground when warned.']],
        testTopic: 'geology'
      },
      {
        id: 'landslide',
        title: ['Оползень', 'Landslide'],
        short: ['Смещение массы породы по склону.', 'Downslope movement of rock and soil.'],
        definition: ['Оползень — смещение массы горных пород вниз по склону под действием силы тяжести.', 'A landslide is downslope movement of rock mass under gravity.'],
        body: ['Оползни вызывают увлажнение, подрезка склона, землетрясения и выветривание. Вода увеличивает вес и снижает трение.', 'Landslides are triggered by saturation, undercutting, earthquakes and weathering. Water adds weight and reduces friction.'],
        facts: [['Оползень — это не селевой поток.', 'A landslide is not a debris flow.'], ['Леса и дренаж снижают риск.', 'Forests and drainage reduce risk.']],
        rocks: ['loess', 'clay', 'marl'],
        testTopic: 'geology'
      },
      {
        id: 'glacier',
        title: ['Ледник', 'Glacier'],
        short: ['Движущийся лёд, меняющий рельеф.', 'Moving ice that shapes the land.'],
        definition: ['Ледник — многолетняя масса льда, движущаяся под действием силы тяжести.', 'A glacier is a long-lived mass of ice moving under gravity.'],
        body: ['Ледники выпахивают U-образные долины, переносят морену и оставляют бараньи лбы. При таянии образуются флювиогляциальные отложения.', 'Glaciers carve U-shaped valleys, carry moraine and leave roches moutonnées. Melting produces glaciofluvial deposits.'],
        facts: [['Морена — несортированный материал.', 'Moraine is unsorted material.'], ['Тиллит — ископаемая морена.', 'Tillite is fossil moraine.']],
        rocks: ['tillite', 'loess', 'conglomerate'],
        testTopic: 'geology'
      },
      {
        id: 'coast',
        title: ['Береговые процессы', 'Coastal processes'],
        short: ['Волны, приливы и вдольбереговое перемещение.', 'Waves, tides and longshore drift.'],
        definition: ['Береговые процессы — разрушение, перенос и отложение материала волнами и течениями.', 'Coastal processes are erosion, transport and deposition by waves and currents.'],
        body: ['Волны подрезают клиф, образуют ниши и платформы. Вдольбереговое перемещение двигает песок вдоль берега и формирует косы.', 'Waves cut cliffs, notches and platforms. Longshore drift moves sand along the shore and builds spits.'],
        facts: [['Клиф — результат волновой эрозии.', 'A cliff results from wave erosion.'], ['Коса — аккумулятивная форма.', 'A spit is a depositional form.']],
        rocks: ['sandstone', 'conglomerate'],
        testTopic: 'geology'
      },
      {
        id: 'groundwater',
        title: ['Подземные воды', 'Groundwater'],
        short: ['Вода в порах и трещинах пород.', 'Water in pores and fractures.'],
        definition: ['Подземные воды — воды, находящиеся в порах и трещинах горных пород.', 'Groundwater is water held in rock pores and fractures.'],
        body: ['Водоносный горизонт способен отдавать воду. Уровень грунтовых вод определяет глубину колодцев и питание рек и карста.', 'An aquifer can yield water. The water table controls well depth and feeds rivers and karst.'],
        facts: [['Водоупор — слой, плохо пропускающий воду.', 'An aquiclude poorly transmits water.'], ['Грунтовые воды могут быть загрязнены.', 'Groundwater can become polluted.']],
        rocks: ['sandstone', 'limestone'],
        testTopic: 'geology'
      },
      {
        id: 'soil',
        title: ['Почва', 'Soil'],
        short: ['Верхний плодородный слой.', 'The upper fertile layer.'],
        definition: ['Почва — поверхностный слой, состоящий из минеральных частиц, органики, воды и воздуха.', 'Soil is a surface layer of mineral particles, organic matter, water and air.'],
        body: ['Гумусовый горизонт A богат органикой, горизонт C связан с материнской породой. Почва образуется при выветривании и деятельности организмов.', 'The A horizon is rich in organic matter; the C horizon is linked to parent rock. Soil forms by weathering and organism activity.'],
        facts: [['Почва растёт очень медленно.', 'Soil forms very slowly.'], ['Лёсс даёт плодородные почвы.', 'Loess produces fertile soils.']],
        rocks: ['loess', 'kaolin'],
        testTopic: 'geology'
      },
      {
        id: 'topo-map',
        title: ['Топографическая карта', 'Topographic map'],
        short: ['Горизонтали, высоты, масштаб.', 'Contours, elevations, scale.'],
        definition: ['Топографическая карта — карта с рельефом, показанным горизонталями и высотами.', 'A topographic map shows relief with contours and elevations.'],
        body: ['Горизонтали соединяют точки одинаковой высоты. Чем ближе они друг к другу, тем круче склон; масштаб показывает уменьшение расстояний.', 'Contours connect points of equal elevation. Closer contours mean steeper slopes; scale shows distance reduction.'],
        facts: [['Масштаб 1:50 000 — в 1 см 500 м.', 'At 1:50,000, 1 cm is 500 m.'], ['Бергштрихи показывают понижение.', 'Hachures show depressions.']],
        testTopic: 'geography'
      },
      {
        id: 'plate-boundary',
        title: ['Границы плит', 'Plate boundaries'],
        short: ['Дивергентные, конвергентные, трансформные.', 'Divergent, convergent, transform.'],
        definition: ['Границы плит — зоны, где литосферные плиты расходятся, сталкиваются или скользят.', 'Plate boundaries are zones where plates diverge, converge or slide.'],
        body: ['На дивергентных границах образуется новая кора, на конвергентных — субдукция или столкновение, на трансформных — горизонтальное скольжение.', 'New crust forms at divergent boundaries; subduction or collision occurs at convergent ones; plates slide at transform boundaries.'],
        facts: [['Срединно-океанические хребты — дивергентные границы.', 'Mid-ocean ridges are divergent boundaries.'], ['Сан-Андреас — трансформная граница.', 'The San Andreas Fault is a transform boundary.']],
        rocks: ['basalt', 'andesite', 'eclogite'],
        testTopic: 'geology'
      }
    ]
  });
})();
