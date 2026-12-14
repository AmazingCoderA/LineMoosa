/* English translations for the 2025 expansion: olivine, pyroxenes,
   feldspars, Al2SiO5 polymorphs and new rock types. */
(function () {
  'use strict';
  var EN = window.LineMoosaEN || (window.LineMoosaEN = {});
  EN.minerals = EN.minerals || {};
  EN.rocks = EN.rocks || {};

  Object.assign(EN.minerals, {
    olivine: {
      name: 'Olivine',
      description: 'Olive-green glassy grains, often embedded in dark basic rock.',
      where: 'peridotites, basalts, meteorites',
      use: 'refractories, gem peridot',
      fact: 'Olivine is the main mineral of the upper mantle; on weathering it turns into serpentine.'
    },
    augite: {
      name: 'Augite',
      description: 'Dark short-prismatic pyroxene crystals with a nearly rectangular cross-section.',
      where: 'basalts, gabbros, andesites',
      use: 'petrographic identification',
      fact: 'Augite is a typical pyroxene of basic rocks; its cleavage forms an angle near 90°.'
    },
    hornblende: {
      name: 'Hornblende',
      description: 'Dark green or black elongated amphibole crystals with vitreous lustre.',
      where: 'granites, diorites, amphibolites',
      use: 'petrography, collections',
      fact: 'Hornblende is an amphibole with two cleavage directions at about 60° and 120°.'
    },
    plagioclase: {
      name: 'Plagioclase',
      description: 'White or grey tabular feldspar crystals, often finely striated.',
      where: 'granites, gabbros, basalts',
      use: 'ceramics, glass, building materials',
      fact: 'Plagioclases form a continuous series from albite to anorthite and often show polysynthetic twinning.'
    },
    kyanite: {
      name: 'Kyanite',
      description: 'Blue elongated crystals whose hardness changes markedly with direction.',
      where: 'high-pressure gneisses and schists',
      use: 'refractories, collections',
      fact: 'Kyanite is an index mineral of high pressure; it is scratched differently along and across the crystal.'
    },
    andalusite: {
      name: 'Andalusite',
      description: 'Pinkish or brown prismatic crystals, sometimes with a dark cross inside.',
      where: 'contact hornfels, schists',
      use: 'refractories, gem chiastolite',
      fact: 'Andalusite is stable at low pressure; its chiastolite variety shows a cross-shaped pattern.'
    },
    sillimanite: {
      name: 'Sillimanite',
      description: 'White fibrous or needle-like aggregates, often associated with garnet.',
      where: 'gneisses, granulites',
      use: 'refractories, ceramics',
      fact: 'Sillimanite is the high-temperature polymorph of Al₂SiO₅, typical of deeply metamorphosed rocks.'
    },
    staurolite: {
      name: 'Staurolite',
      description: 'Brown prismatic crystals famous for cross-shaped twins.',
      where: 'schists, gneisses',
      use: 'collections, abrasives',
      fact: 'Staurolite often forms cross-shaped twins, hence the name “cross stone”.'
    },
    cordierite: {
      name: 'Cordierite',
      description: 'Grey-blue or violet short-prismatic crystals, sometimes pleochroic.',
      where: 'gneisses, hornfels, granites',
      use: 'ceramics, collections',
      fact: 'Cordierite is an index mineral of low pressure; in thin section it may change colour on rotation.'
    },
    glaucophane: {
      name: 'Glaucophane',
      description: 'Blue needle-like or prismatic amphibole crystals.',
      where: 'blueschists of subduction zones',
      use: 'petrography, collections',
      fact: 'Glaucophane indicates high pressure and low temperature — conditions of subduction zones.'
    },
    opal: {
      name: 'Opal',
      description: 'Translucent crusts with iridescent play of colour and no visible crystals.',
      where: 'volcanic rocks, sedimentary beds, veins',
      use: 'gemstone, sorbent, collections',
      fact: 'Opal is a mineraloid: it lacks long-range order but contains water in its structure.'
    },
    rhodonite: {
      name: 'Rhodonite',
      description: 'Pink massive aggregates with black veins of manganese oxides.',
      where: 'manganese deposits, skarns',
      use: 'ornamental stone, manganese ore',
      fact: 'Rhodonite is easily recognised by its pink colour with black veins; its name comes from the Greek word for rose.'
    }
  });

  Object.assign(EN.rocks, {
    granodiorite: {
      name: 'Granodiorite',
      composition: 'quartz, plagioclase, hornblende, biotite',
      texture: 'coarse-grained',
      description: 'A light grey coarse-grained rock intermediate between granite and diorite.',
      origin: 'crystallisation of acidic magma at depth',
      use: 'facing stone, crushed stone, building stone',
      fact: 'Granodiorite makes up much of the continental crust and often forms large batholiths.'
    },
    trachyte: {
      name: 'Trachyte',
      composition: 'alkali feldspar, plagioclase, biotite, augite',
      texture: 'fine-grained, porous',
      description: 'A pale volcanic rock with fine grains and a rough surface.',
      origin: 'rapid cooling of viscous alkaline lava at the surface',
      use: 'building stone, crushed stone',
      fact: 'Trachyte is named after the Greek word for rough — the rock really feels rough.'
    },
    komatiite: {
      name: 'Komatiite',
      composition: 'olivine, pyroxene, glass',
      texture: 'fine-grained, spinifex',
      description: 'A dark green ultramafic volcanic rock with a characteristic quench texture.',
      origin: 'eruption of very hot magma in the Archaean',
      use: 'research, nickel exploration',
      fact: 'Komatiites are rare: they formed mostly in the Archaean when the mantle was hotter.'
    },
    carbonatite: {
      name: 'Carbonatite',
      composition: 'calcite, dolomite, apatite, rare-earth minerals',
      texture: 'granular, often banded',
      description: 'A pale igneous rock composed mainly of carbonates rather than silicates.',
      origin: 'crystallisation of carbonatite magma in alkaline complexes',
      use: 'rare-earth, niobium and apatite ores',
      fact: 'Carbonatites are the main source of rare-earth elements and niobium for electronics.'
    },
    kimberlite: {
      name: 'Kimberlite',
      composition: 'olivine, serpentine, pyroxene, xenoliths',
      texture: 'brecciated, porphyritic',
      description: 'A greenish-grey pipe rock with olivine phenocrysts and fragments of deep-seated rocks.',
      origin: 'explosive ascent of deep magma through pipes',
      use: 'primary diamond source, collections',
      fact: 'Kimberlite is named after the Kimberley deposit in South Africa; it carries diamonds from depths of over 100 km.'
    },
    arkose: {
      name: 'Arkose',
      composition: 'quartz, feldspar, mica',
      texture: 'coarse-grained, poorly sorted',
      description: 'A pinkish-grey sandstone rich in feldspar.',
      origin: 'erosion and rapid burial of granitic debris',
      use: 'building stone, ceramic raw material',
      fact: 'Arkose forms when granite breaks down and its feldspar is buried before it can turn into clay.'
    },
    greywacke: {
      name: 'Greywacke',
      composition: 'quartz, feldspar, clay matrix, rock fragments',
      texture: 'fine-grained, poorly sorted',
      description: 'A dark hard sandstone with a clay matrix and poorly rounded grains.',
      origin: 'turbidity currents and rapid deposition in marine basins',
      use: 'building stone, crushed stone',
      fact: 'Greywacke is typical of ancient fold belts and often occurs in turbidite rhythms.'
    },
    tillite: {
      name: 'Tillite',
      composition: 'fragments of various rocks, clay, sand',
      texture: 'unsorted, coarse-clastic',
      description: 'A dense unsorted rock with angular and rounded fragments in a clayey matrix.',
      origin: 'compaction of ancient moraine under a glacier',
      use: 'indicator of ancient glaciations, building material',
      fact: 'Tillite is fossil moraine; it is used to reconstruct ancient ice ages.'
    },
    granulite: {
      name: 'Granulite',
      composition: 'feldspar, pyroxene, garnet, quartz',
      texture: 'granular, banded',
      description: 'A light or grey-brown rock with even grains and weak foliation.',
      origin: 'high-temperature metamorphism of the deep crust',
      use: 'building stone, research',
      fact: 'Granulites are among the highest-temperature metamorphic rocks of the crust.'
    },
    blueschist: {
      name: 'Blueschist',
      composition: 'glaucophane, lawsonite, quartz, garnet',
      texture: 'schistose, fine-grained',
      description: 'A blue-grey schist with glaucophane and a characteristic schistosity.',
      origin: 'high-pressure, low-temperature metamorphism in subduction zones',
      use: 'indicator of ancient subduction zones, collections',
      fact: 'Blueschists mark the subduction of oceanic crust into the mantle.'
    },
    mylonite: {
      name: 'Mylonite',
      composition: 'crushed quartz, feldspar and mica grains',
      texture: 'fine-grained, banded',
      description: 'A finely banded rock formed by crushing and grinding in a fault zone.',
      origin: 'dynamic metamorphism along a fault',
      use: 'fault indicator, building stone',
      fact: 'Mylonite forms during brittle-plastic flow of rock along a fault plane.'
    },
    impactite: {
      name: 'Impactite',
      composition: 'glass, rock fragments, shocked quartz',
      texture: 'brecciated, glassy',
      description: 'A breccia or glass formed when a meteorite strikes the Earth.',
      origin: 'shock metamorphism during an impact event',
      use: 'crater research, collections',
      fact: 'Impactites contain coesite and stishovite, high-pressure polymorphs of silica.'
    }
  });
})();
