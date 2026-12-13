/* English translations · extra minerals, part 4 */
(function () {
  'use strict';
  var EN = window.LineMoosaEN || (window.LineMoosaEN = {});
  EN.minerals = EN.minerals || {};
  Object.assign(EN.minerals, {
    wustite: {
      name: 'Wüstite',
      description: 'Small black crystals; a rare oxide of divalent iron.',
      where: 'meteorites, reduction zones',
      use: 'scientific research, collections',
      fact: 'Wüstite is unstable in air and oxidizes quickly.'
    },
    pyrochlore: {
      name: 'Pyrochlore',
      description: 'Brown or yellow octahedral crystals containing niobium.',
      where: 'carbonatites, alkaline rocks',
      use: 'ore of niobium and tantalum',
      fact: 'Pyrochlore is an important source of niobium for alloys.'
    },
    columbite: {
      name: 'Columbite',
      description: 'Black tabular crystals, heavy and containing niobium.',
      where: 'pegmatites, granites',
      use: 'niobium ore',
      fact: 'Columbite and tantalite form a continuous compositional series.'
    },
    tantalite: {
      name: 'Tantalite',
      description: 'Black dense crystals, very heavy and rich in tantalum.',
      where: 'pegmatites, placers',
      use: 'tantalum ore for electronics',
      fact: 'Tantalite is valued for the tantalum needed for capacitors.'
    },
    wolframite: {
      name: 'Wolframite',
      description: 'Black tabular crystals with metallic luster, very heavy.',
      where: 'tungsten veins, granites',
      use: 'the main tungsten ore',
      fact: 'Wolframite is the key tungsten ore for hard alloys.'
    },
    scheelite: {
      name: 'Scheelite',
      description: 'Colorless or yellow tetragonal crystals that glow under UV light.',
      where: 'skarns, hydrothermal veins',
      use: 'tungsten ore, collections',
      fact: 'Scheelite fluoresces bright blue under ultraviolet light.'
    },
    stolzite: {
      name: 'Stolzite',
      description: 'Yellow-brown or red crystals; a rare lead tungstate.',
      where: 'lead-tungsten oxidation zones',
      use: 'collector mineral',
      fact: 'Stolzite is named after the mineralogist Stolz.'
    },
    wulfenite: {
      name: 'Wulfenite',
      description: 'Bright orange or yellow tabular crystals with adamantine luster.',
      where: 'lead oxidation zones, deserts',
      use: 'molybdenum and lead ore, collections',
      fact: 'Wulfenite is prized for its bright square plates.'
    },
    powellite: {
      name: 'Powellite',
      description: 'White or yellow tetragonal crystals; the molybdate analogue of scheelite.',
      where: 'molybdenum skarns, veins',
      use: 'molybdenum ore, collections',
      fact: 'Powellite is named after the researcher Powell.'
    },
    crocoite: {
      name: 'Crocoite',
      description: 'Bright orange acicular crystals; a rare lead chromate.',
      where: 'lead oxidation zones',
      use: 'chromium ore, collections, pigment',
      fact: 'Crocoite led to the discovery of the chemical element chromium.'
    },
    descloizite: {
      name: 'Descloizite',
      description: 'Brown or black botryoidal crusts; a secondary lead-zinc vanadate.',
      where: 'lead-zinc oxidation zones',
      use: 'collector mineral',
      fact: 'Descloizite is named after a French mineralogist.'
    },
    mottramite: {
      name: 'Mottramite',
      description: 'Green or black crusts; the copper analogue of descloizite.',
      where: 'copper-lead oxidation zones',
      use: 'collector mineral',
      fact: 'Mottramite is named after the locality of Mottram in England.'
    },
    beryl: {
      name: 'Beryl',
      description: 'Hexagonal prismatic crystals, from colorless to emerald-green and blue.',
      where: 'granitic pegmatites, placers',
      use: 'beryllium ore, emerald, aquamarine',
      fact: 'Beryl is the parent mineral of emerald and aquamarine.'
    },
    tourmaline: {
      name: 'Tourmaline',
      description: 'Columnar crystals with lengthwise striping and vivid multicolored hues.',
      where: 'pegmatites, granites, metamorphic rocks',
      use: 'gemstones, piezoelectric materials',
      fact: 'Tourmaline can be multicolored: a single crystal may be pink and green.'
    },
    almandine: {
      name: 'Almandine',
      description: 'Dark red rhombic dodecahedral crystals; an iron garnet.',
      where: 'schists, gneisses, pegmatites',
      use: 'abrasive, gemstone',
      fact: 'Almandine is the most common garnet of metamorphic rocks.'
    },
    grossular: {
      name: 'Grossular',
      description: 'Green, pink, or colorless crystals; a calcium garnet.',
      where: 'skarns, serpentinites',
      use: 'gemstone, abrasive',
      fact: 'Grossular is named for its resemblance to gooseberries.'
    },
    pyrope: {
      name: 'Pyrope',
      description: 'Dark red transparent crystals; a magnesium garnet.',
      where: 'kimberlites, placers',
      use: 'gemstone',
      fact: 'Pyrope is the "fiery" garnet, a common companion of diamond.'
    },
    spessartine: {
      name: 'Spessartine',
      description: 'Orange-red crystals; a manganese garnet.',
      where: 'pegmatites, granites',
      use: 'gemstone',
      fact: 'Spessartine is named after a deposit in Bavaria.'
    },
    andradite: {
      name: 'Andradite',
      description: 'Yellow-brown or green crystals; an iron-bearing calcium garnet.',
      where: 'skarns, volcanic rocks',
      use: 'gemstone, abrasive',
      fact: 'Andradite is named after the Brazilian mineralogist Andrada.'
    },
    uvarovite: {
      name: 'Uvarovite',
      description: 'Small emerald-green crystals; a chromium garnet.',
      where: 'serpentinites, chromite deposits',
      use: 'collector stone',
      fact: 'Uvarovite owes its color to chromium and rarely forms large crystals.'
    },
    zircon: {
      name: 'Zircon',
      description: 'Tetragonal prismatic crystals, from colorless to brown, very heavy.',
      where: 'placers, granites, pegmatites',
      use: 'zirconium ore, gemstone',
      fact: 'Zircon contains uranium and is used to date rocks.'
    },
    titanite: {
      name: 'Titanite',
      description: 'Envelope-shaped yellow-green crystals with strong luster.',
      where: 'granites, pegmatites, skarns',
      use: 'titanium ore, collections',
      fact: 'Titanite is also called sphene for its characteristic wedge-shaped crystals.'
    },
    epidote: {
      name: 'Epidote',
      description: 'Yellow-green prismatic crystals, often in fractures of altered rocks.',
      where: 'greenschists, skarns, veins',
      use: 'ornamental stone, collections',
      fact: 'Epidote is a typical mineral of hydrothermally altered rocks.'
    },
    zoisite: {
      name: 'Zoisite',
      description: 'Gray-green columnar crystals; a polymorph of epidote.',
      where: 'schists, amphibolites, veins',
      use: 'ornamental stone, collections',
      fact: 'Zoisite is named after the mineralogist Zois.'
    },
    clinozoisite: {
      name: 'Clinozoisite',
      description: 'Light green crystals; the monoclinic variety of zoisite.',
      where: 'schists, skarns, veins',
      use: 'collector mineral',
      fact: 'Clinozoisite differs from zoisite in its monoclinic symmetry.'
    },
    vesuvianite: {
      name: 'Vesuvianite',
      description: 'Green or brown prismatic crystals, often found in skarns.',
      where: 'skarns, serpentinites',
      use: 'ornamental stone, collections',
      fact: 'Vesuvianite is named after Mount Vesuvius, where it was first described.'
    },
    axinite: {
      name: 'Axinite',
      description: 'Violet-brown wedge-shaped crystals with sharp edges.',
      where: 'granites, skarns, Alpine veins',
      use: 'gemstone, collections',
      fact: 'Axinite is named for the wedge shape of its crystals.'
    },
    danburite: {
      name: 'Danburite',
      description: 'Colorless or yellow prismatic crystals resembling topaz.',
      where: 'pegmatites, skarns, hydrothermal veins',
      use: 'gemstone, collections',
      fact: 'Danburite is named after the town of Danbury in the United States.'
    },
    datolite: {
      name: 'Datolite',
      description: 'Light green or white glassy crystals, often in basalt amygdales.',
      where: 'basalts, skarns, veins',
      use: 'collector stone',
      fact: 'Datolite forms characteristic glassy crusts in cavities in basalt.'
    },
    prehnite: {
      name: 'Prehnite',
      description: 'Pale green botryoidal masses with a pearly luster.',
      where: 'basalts, hydrothermal veins',
      use: 'ornamental stone, collections',
      fact: 'Prehnite is named after Colonel von Prehn.'
    },
    laumontite: {
      name: 'Laumontite',
      description: 'White prismatic zeolite crystals that lose water and crumble.',
      where: 'basalts, hydrothermal veins',
      use: 'collections, ion exchangers',
      fact: 'Laumontite weathers quickly after being removed from the rock.'
    },
    heulandite: {
      name: 'Heulandite',
      description: 'Pinkish or white tabular zeolite crystals with a pearly luster.',
      where: 'basalts, tuffs',
      use: 'molecular sieves, collections',
      fact: 'Heulandite is named after the collector Heuland.'
    },
    stilbite: {
      name: 'Stilbite',
      description: 'Cream or pink "sheaves" of tabular zeolite crystals.',
      where: 'basalts, tuffs, veins',
      use: 'molecular sieves, collections',
      fact: 'Stilbite forms characteristic bundles that resemble sheaves of wheat.'
    },
    natrolite: {
      name: 'Natrolite',
      description: 'Fine white zeolite needles, often gathered into radial clusters.',
      where: 'alkaline basalts, veins',
      use: 'ion exchangers, collections',
      fact: 'Natrolite is a sodium zeolite with very fine needle-like crystals.'
    },
    chabazite: {
      name: 'Chabazite',
      description: 'Cubic or rhombohedral zeolite crystals, often in cavities in basalt.',
      where: 'basalts, tuffs, sedimentary rocks',
      use: 'molecular sieves, gas purification',
      fact: 'Chabazite is one of the best-known zeolites with wide pores.'
    }
  });
})();
