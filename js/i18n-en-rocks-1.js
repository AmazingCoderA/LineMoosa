/* English translations · rocks, part 1 */
(function () {
  'use strict';
  var EN = window.LineMoosaEN || (window.LineMoosaEN = {});
  EN.rocks = EN.rocks || {};
  Object.assign(EN.rocks, {
    granite: {
      name: 'Granite',
      composition: 'quartz, potassium feldspar, sodic plagioclase, mica',
      texture: 'coarse-grained',
      description: 'A light-coloured granular rock of quartz, feldspar and mica, with visible sparkling flakes.',
      origin: 'slowly cooling felsic magma deep in the crust',
      use: 'facing stone, monuments, crushed stone, countertops',
      fact: 'Granite cooled underground for millions of years, so its crystals had time to grow large.'
    },
    basalt: {
      name: 'Basalt',
      composition: 'plagioclase, pyroxene, olivine, volcanic glass',
      texture: 'fine-grained',
      description: 'A dark, dense rock with tiny crystals, often with vesicles and columnar jointing.',
      origin: 'rapidly cooling mafic lava',
      use: 'crushed stone, paving tiles, mineral wool',
      fact: 'Basalt forms the floor of the oceans and vast lava plateaus.'
    },
    andesite: {
      name: 'Andesite',
      composition: 'plagioclase, amphibole, pyroxene',
      texture: 'porphyritic',
      description: 'A grey rock with feldspar phenocrysts set in a fine-grained groundmass.',
      origin: 'volcanic eruptions above subduction zones',
      use: 'building stone, crushed stone',
      fact: 'Andesite is named after the Andes, where such volcanic rocks are typical.'
    },
    rhyolite: {
      name: 'Rhyolite',
      composition: 'quartz, potassium feldspar, volcanic glass',
      texture: 'porphyritic, often banded',
      description: 'A light-coloured volcanic rock with small phenocrysts of quartz and feldspar.',
      origin: 'rapid cooling of felsic lava at the surface',
      use: 'crushed stone, decorative stone',
      fact: 'Rhyolite is the volcanic equivalent of granite, but without large crystals.'
    },
    gabbro: {
      name: 'Gabbro',
      composition: 'calcic plagioclase, pyroxene, olivine, ore inclusions',
      texture: 'coarse-grained',
      description: 'A dark, heavy granular rock with green and black crystals.',
      origin: 'slow cooling of mafic magma at depth',
      use: 'facing stone, crushed stone, monuments',
      fact: 'Gabbro is the deep-seated equivalent of basalt, so it is darker and coarser-grained.'
    },
    diorite: {
      name: 'Diorite',
      composition: 'plagioclase, amphibole, biotite',
      texture: 'medium-grained',
      description: 'Grey and white "salt and pepper": light plagioclase mixed with dark minerals.',
      origin: 'cooling of intermediate-composition magma at depth',
      use: 'crushed stone, facing stone, building stone',
      fact: 'Diorite is often mistaken for granite, but it has little quartz and plenty of amphibole.'
    },
    syenite: {
      name: 'Syenite',
      composition: 'potassium feldspar, amphibole, pyroxene',
      texture: 'coarse-grained',
      description: 'A pinkish-grey granular rock resembling granite but almost free of quartz.',
      origin: 'cooling of alkaline magma at depth',
      use: 'facing stone, monuments, glass-making raw material',
      fact: 'Syenite is named after the ancient city of Syene, where a similar stone was quarried.'
    },
    peridotite: {
      name: 'Peridotite',
      composition: 'olivine, pyroxene, chromite',
      texture: 'coarse-grained',
      description: 'A dark green, heavy rock rich in olivine and pyroxene.',
      origin: 'mantle rocks brought to the surface',
      use: 'source of chromium and nickel, collections',
      fact: 'Peridotite is a fragment of the Earth\'s upper mantle.'
    },
    pegmatite: {
      name: 'Pegmatite',
      composition: 'quartz, feldspar, mica, rare minerals',
      texture: 'very coarse-grained',
      description: 'An extremely coarse-grained rock with crystals the size of a fist and larger.',
      origin: 'the last portions of a melt rich in volatiles',
      use: 'ceramic raw material, rare-metal ores, collections',
      fact: 'Pegmatites yield giant crystals of beryl, tourmaline and spodumene.'
    },
    obsidian: {
      name: 'Obsidian',
      composition: 'volcanic glass, water',
      texture: 'glassy',
      description: 'A black, shiny volcanic glass with conchoidal fracture and sharp edges.',
      origin: 'very rapid cooling of felsic lava',
      use: 'ornamental stone, knives, jewellery',
      fact: 'Obsidian is not a mineral but a glass: its atoms never had time to arrange into crystals.'
    },
    pumice: {
      name: 'Pumice',
      composition: 'volcanic glass, gas bubbles',
      texture: 'highly porous',
      description: 'A light, porous rock so buoyant that some pieces float.',
      origin: 'foaming of gas-rich lava during eruption',
      use: 'abrasive, lightweight concrete, cosmetics',
      fact: 'Pumice is solidified lava foam riddled with cavities.'
    },
    tuff: {
      name: 'Tuff',
      composition: 'volcanic ash, glass, rock fragments',
      texture: 'clastic, porous',
      description: 'Compacted volcanic ash and debris, soft and porous.',
      origin: 'settling and compaction of ash after eruptions',
      use: 'building stone, facing stone',
      fact: 'Volcanic tuff is easy to saw, so whole towns were built from it.'
    },
    porphyry: {
      name: 'Porphyry',
      composition: 'feldspar phenocrysts in a fine-grained matrix',
      texture: 'porphyritic',
      description: 'A rock with large phenocrysts set in a fine-grained or glassy groundmass.',
      origin: 'two-stage cooling of magma',
      use: 'facing stone, decorative stone',
      fact: 'The name "porphyry" comes from the purple colour of the famous Egyptian stone.'
    },
    sandstone: {
      name: 'Sandstone',
      composition: 'quartz sand, cement',
      texture: 'clastic, granular',
      description: 'Compacted sand, often with bands and visible grains.',
      origin: 'compaction of sand in seas, rivers and deserts',
      use: 'building stone, facing stone, whetstones',
      fact: 'Sandstone preserves a layered record of ancient rivers and dunes.'
    },
    limestone: {
      name: 'Limestone',
      composition: 'calcite, shells, clay',
      texture: 'fine-grained, often bedded',
      description: 'A light-coloured carbonate rock, often with fossils and shells.',
      origin: 'accumulation of shells and chemical precipitation in seas',
      use: 'cement, lime, building stone',
      fact: 'Limestone fizzes in acid and may consist entirely of the remains of marine organisms.'
    },
    shale: {
      name: 'Shale',
      composition: 'clay minerals, quartz, organic matter',
      texture: 'thinly bedded',
      description: 'A dark, thinly bedded rock that splits easily into plates.',
      origin: 'compaction of clayey mud',
      use: 'raw material for bricks and cement',
      fact: 'Shale is the most common sedimentary rock, but it is soft and weathers easily.'
    },
    conglomerate: {
      name: 'Conglomerate',
      composition: 'rounded pebbles, sand, cement',
      texture: 'coarse-clastic',
      description: 'Cemented rounded pebbles, resembling "stone concrete".',
      origin: 'compaction of river and marine gravels',
      use: 'building stone, facing stone',
      fact: 'The rounded grains of conglomerate record a long journey of debris through water.'
    },
    breccia: {
      name: 'Breccia',
      composition: 'angular fragments, sand, cement',
      texture: 'coarse-clastic',
      description: 'Cemented angular fragments, resembling a stone mosaic.',
      origin: 'rockfalls, landslides and tectonic faults',
      use: 'facing stone, decorative stone',
      fact: 'Unlike conglomerate, the fragments of breccia never had time to round off in water.'
    },
    mudstone: {
      name: 'Mudstone',
      composition: 'clay minerals, quartz',
      texture: 'fine-grained, dense',
      description: 'A dense, dark rock of hardened clay that does not soften in water.',
      origin: 'deep compaction of clayey sediments',
      use: 'raw material for ceramics, construction',
      fact: 'Mudstone is clay that pressure has turned to stone.'
    },
    dolostone: {
      name: 'Dolostone',
      composition: 'dolomite, calcite',
      texture: 'fine-grained',
      description: 'A light-coloured carbonate rock similar to limestone but harder and less reactive to acid.',
      origin: 'replacement of calcite by magnesium in marine sediments',
      use: 'refractories, building stone, fertilisers',
      fact: 'Dolostone reacts more weakly with acid than limestone.'
    },
    chert: {
      name: 'Chert',
      composition: 'microcrystalline quartz, chalcedony',
      texture: 'dense, cryptocrystalline',
      description: 'A hard, dense siliceous rock with conchoidal fracture and sharp edges.',
      origin: 'precipitation of silica in seas and replacement of carbonates',
      use: 'fire flints, abrasives, raw material',
      fact: 'Chert gave the Stone Age its name: knives and spearheads were made from it.'
    },
    coal: {
      name: 'Coal',
      composition: 'carbon, volatile matter, mineral impurities',
      texture: 'bedded, shiny',
      description: 'A black combustible rock with bright and dull bands.',
      origin: 'burial and transformation of ancient plants',
      use: 'fuel, coke, chemical raw material',
      fact: 'Coal is the compressed remains of ancient forests.'
    },
    chalk: {
      name: 'Chalk',
      composition: 'calcite, coccolithophore remains',
      texture: 'fine-grained, soft',
      description: 'A white, soft carbonate that soils the hands and consists of microscopic shells.',
      origin: 'accumulation of plankton remains on the sea floor',
      use: 'chalk, cement, fillers, cosmetics',
      fact: 'Every piece of chalk is billions of microscopic marine algae.'
    },
    'rock-salt': {
      name: 'Rock Salt',
      composition: 'halite, clay impurities',
      texture: 'crystalline, granular',
      description: 'White or pinkish crystalline masses with a salty taste.',
      origin: 'evaporation of ancient seas and salt lakes',
      use: 'table salt, chemical industry',
      fact: 'Beds of rock salt can reach hundreds of metres in thickness.'
    }
  });
})();
