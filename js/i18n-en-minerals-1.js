/* English translations · extra minerals, part 1 */
(function () {
  'use strict';
  var EN = window.LineMoosaEN || (window.LineMoosaEN = {});
  EN.minerals = EN.minerals || {};
  Object.assign(EN.minerals, {
    silver: {
      name: 'Silver',
      description: 'A shiny silver-white metal, soft and malleable, which tarnishes to a black coating.',
      where: 'ore veins, silver deposits',
      use: 'coins, jewellery, mirrors, electronics',
      fact: 'Silver is the best conductor of heat and electricity among metals.'
    },
    platinum: {
      name: 'Platinum',
      description: 'A heavy silver-grey metal with a strong lustre that does not oxidise in air.',
      where: 'placer deposits, ultrabasic rocks',
      use: 'catalysts, jewellery, laboratory ware',
      fact: 'Platinum is chemically inert: it is used in catalysts and as a standard of reference.'
    },
    sulfur: {
      name: 'Sulfur',
      description: 'Brittle yellow crystals or powder, it smells when burning and melts at a low temperature.',
      where: 'volcanic emissions, salt domes',
      use: 'sulfuric acid, gunpowder, rubber',
      fact: 'Sulfur burns with a blue flame and forms sulfur dioxide gas.'
    },
    graphite: {
      name: 'Graphite',
      description: 'Soft black flakes with a metallic lustre, they smudge the fingers and conduct electricity.',
      where: 'marbles, gneisses, metamorphic rocks',
      use: 'pencils, lubricants, electrodes, lithium-ion batteries',
      fact: 'Graphite and diamond are two forms of carbon with opposite properties.'
    },
    halite: {
      name: 'Halite',
      description: 'Colourless or white cubic crystals with a salty taste that dissolve easily in water.',
      where: 'salt lakes, sea lagoons, salt domes',
      use: 'table salt, chemical industry',
      fact: 'Halite is rock salt, familiar to everyone by its taste.'
    },
    sylvite: {
      name: 'Sylvite',
      description: 'Colourless cubes with a bitter-salty taste, softer than halite and readily soluble.',
      where: 'potash salt deposits',
      use: 'potash fertilisers, metallic potassium',
      fact: 'Sylvite has a bitter aftertaste and serves as a raw material for fertilisers.'
    },
    biotite: {
      name: 'Biotite',
      description: 'Dark flexible mica flakes that glitter and split easily into thin sheets.',
      where: 'granites, gneisses, schists',
      use: 'insulating materials, fillers',
      fact: 'Biotite is dark mica, rich in iron and magnesium.'
    },
    muscovite: {
      name: 'Muscovite',
      description: 'Transparent silvery sheets of mica, elastic and very thin.',
      where: 'granites, pegmatites, schists',
      use: 'electrical insulation, refractories, cosmetics',
      fact: 'Muscovite is translucent and withstands heating, so it is suitable for the viewing windows of furnaces.'
    },
    chlorite: {
      name: 'Chlorite',
      description: 'Green soft flakes and veinlets resembling mica, often coating cracks.',
      where: 'green schists, hydrothermal veins',
      use: 'rock-forming mineral, filler',
      fact: 'Chlorite owes its name to its green colour, not to chlorine.'
    },
    kaolinite: {
      name: 'Kaolinite',
      description: 'A white soft powder or dense clayey masses that readily absorb water.',
      where: 'weathering crust, clays',
      use: 'porcelain, paper, cosmetics',
      fact: 'Kaolinite is the main mineral of white porcelain clay.'
    },
    montmorillonite: {
      name: 'Montmorillonite',
      description: 'A pale swelling clay that noticeably increases in volume when moistened.',
      where: 'clayey soils, volcanic ash',
      use: 'drilling muds, fillers, purification',
      fact: 'Montmorillonite swells with water and can heave the ground.'
    },
    antigorite: {
      name: 'Antigorite',
      description: 'A dense green mass with a waxy lustre that makes up serpentinites.',
      where: 'serpentinites, Alpine veins',
      use: 'facing stone, crushed stone, ornamental stone',
      fact: 'Antigorite is a layered variety of serpentine that is resistant to compression.'
    },
    pyrophyllite: {
      name: 'Pyrophyllite',
      description: 'A soft pale mineral with a pearly lustre, resembling talc but rich in aluminium.',
      where: 'metamorphic schists, quartz veins',
      use: 'refractories, ceramics, carved articles',
      fact: 'When heated, pyrophyllite exfoliates and expands.'
    },
    anhydrite: {
      name: 'Anhydrite',
      description: 'A hard white or bluish calcium sulfate without water, heavier than gypsum.',
      where: 'salt domes, gypsum deposits',
      use: 'building mixtures, fertilisers',
      fact: 'Anhydrite turns into gypsum as it absorbs water and increases in volume.'
    },
    barite: {
      name: 'Barite',
      description: 'Heavy white or honey-coloured crystals with a strong lustre, unusually dense for a pale mineral.',
      where: 'hydrothermal veins, sedimentary rocks',
      use: 'drilling muds, X-ray shielding, paints',
      fact: 'Barite surprises with its weight: it is heavy although it looks pale and translucent.'
    },
    celestine: {
      name: 'Celestine',
      description: 'Delicate blue transparent crystals, brittle and rather heavy.',
      where: 'limestones, salt deposits',
      use: 'source of strontium, collector specimens',
      fact: 'Celestine is named for its sky-blue colour.'
    },
    anglesite: {
      name: 'Anglesite',
      description: 'Colourless or greyish crystals, often forming around oxidising galena.',
      where: 'oxidation zones of lead ores',
      use: 'lead ore, collections',
      fact: 'Anglesite is a secondary lead mineral, a product of galena weathering.'
    },
    alunite: {
      name: 'Alunite',
      description: 'White or pinkish masses that form in acid-altered volcanic rocks.',
      where: 'quartz deposits, argillisation zones',
      use: 'raw material for alum and potassium',
      fact: 'Alunite has long been used to obtain alum.'
    },
    jarosite: {
      name: 'Jarosite',
      description: 'Ochre-yellow or brown crusts and small crystals in sulfide oxidation zones.',
      where: 'acid mine waters, oxidation zones',
      use: 'acidity indicator, pigment',
      fact: 'Jarosite forms where sulfides oxidise in an acidic environment.'
    },
    dolomite: {
      name: 'Dolomite',
      description: 'A pale calcium-magnesium carbonate that looks like limestone but is harder and reacts weakly with acid.',
      where: 'dolomite strata, marine deposits',
      use: 'building stone, refractories, fertilisers',
      fact: 'Dolomite effervesces with acid only after heating or when powdered.'
    },
    magnesite: {
      name: 'Magnesite',
      description: 'White dense masses, sometimes porcelain-like, harder than calcite.',
      where: 'hydrothermal veins, sedimentary strata',
      use: 'refractories, magnesium, binders',
      fact: 'Magnesite is an important raw material for refractory bricks.'
    },
    siderite: {
      name: 'Siderite',
      description: 'A yellowish-brown or grey iron carbonate with a dense vitreous lustre.',
      where: 'iron ore veins, sedimentary rocks',
      use: 'iron ore, collections',
      fact: 'Siderite contains iron and rusts on weathering.'
    },
    rhodochrosite: {
      name: 'Rhodochrosite',
      description: 'Pink banded masses and crystals resembling a slice of watermelon.',
      where: 'silver ores, hydrothermal veins',
      use: 'manganese ore, ornamental stone',
      fact: 'Rhodochrosite is named for its pink colour and is prized as a collector stone.'
    },
    smithsonite: {
      name: 'Smithsonite',
      description: 'Kidney-shaped green, blue or pink crusts with a pearly lustre.',
      where: 'oxidation zones of zinc ores',
      use: 'zinc ore, collections',
      fact: 'Smithsonite is a secondary zinc mineral that often forms botryoidal shapes.'
    },
    malachite: {
      name: 'Malachite',
      description: 'Bright green banded botryoidal masses, easily recognised by their pattern.',
      where: 'copper deposits, oxidation zones',
      use: 'ornamental stone, pigment, copper ore',
      fact: 'Malachite forms during the weathering of copper ores and yields a green paint.'
    },
    azurite: {
      name: 'Azurite',
      description: 'Deep blue crystals and crusts, often found alongside green malachite.',
      where: 'copper oxidation zones',
      use: 'copper ore, blue pigment, collections',
      fact: 'Over time azurite can be replaced by malachite, losing its blue colour.'
    },
    cerussite: {
      name: 'Cerussite',
      description: 'Colourless or white crystals with an adamantine lustre, very heavy for their appearance.',
      where: 'oxidation zones of lead ores',
      use: 'lead ore, collections',
      fact: 'Cerussite is a secondary lead carbonate that often forms reticulated intergrowths.'
    },
    witherite: {
      name: 'Witherite',
      description: 'White or cream dense masses, heavy and brittle.',
      where: 'barite veins, limestones',
      use: 'source of barium, glass, ceramics',
      fact: 'Witherite is toxic, like most soluble barium salts.'
    },
    strontianite: {
      name: 'Strontianite',
      description: 'Pale green or white needle-like crystals, brittle and light.',
      where: 'limestones, hydrothermal veins',
      use: 'source of strontium, fireworks',
      fact: 'Strontianite gave its name to the element strontium.'
    },
    aragonite: {
      name: 'Aragonite',
      description: 'Needle-like or hexagonal crystals that often form "twigs" and ooliths.',
      where: 'shells, corals, caves',
      use: 'ornamental stone, collections',
      fact: 'Aragonite and calcite have the same composition but different crystal lattices.'
    },
    cryolite: {
      name: 'Cryolite',
      description: 'Colourless or white crystals resembling ice that dissolve easily.',
      where: 'Greenland, alkaline pegmatites',
      use: 'flux in aluminium smelting',
      fact: 'Cryolite was named "ice stone" for its resemblance to ice.'
    },
    villiaumite: {
      name: 'Villiaumite',
      description: 'Pink or red cubic crystals, a rare sodium fluoride.',
      where: 'alkaline massifs, nepheline rocks',
      use: 'collector mineral',
      fact: 'Villiaumite is soluble and toxic, so it requires care.'
    },
    carnallite: {
      name: 'Carnallite',
      description: 'Soft yellowish or reddish masses, strongly hygroscopic and salty.',
      where: 'potash salt deposits',
      use: 'potash fertilisers, magnesium',
      fact: 'Carnallite readily absorbs moisture and deliquesces in air.'
    }
  });
})();
