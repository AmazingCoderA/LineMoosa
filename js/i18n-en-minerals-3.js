/* English translations · extra minerals, part 3 */
(function () {
  'use strict';
  var EN = window.LineMoosaEN || (window.LineMoosaEN = {});
  EN.minerals = EN.minerals || {};
  Object.assign(EN.minerals, {
    proustite: {
      name: "Proustite",
      description: "Bright red transparent crystals, very rich in silver.",
      where: "silver deposits",
      use: "silver ore, collections",
      fact: "Proustite resembles pyrargyrite but contains arsenic instead of antimony."
    },
    acanthite: {
      name: "Acanthite",
      description: "Dark grey lead-grey lustrous masses; a secondary silver sulfide.",
      where: "silver oxidation zones",
      use: "silver ore",
      fact: "Acanthite is the low-temperature stable form of silver sulfide."
    },
    stromeyerite: {
      name: "Stromeyerite",
      description: "Grey metallic masses containing silver and copper.",
      where: "silver-copper veins",
      use: "ore of silver and copper",
      fact: "Stromeyerite is named after the chemist Stromeyer."
    },
    enargite: {
      name: "Enargite",
      description: "Dark grey to black crystals with metallic lustre, containing arsenic.",
      where: "copper veins, high-temperature deposits",
      use: "copper ore, collections",
      fact: "Enargite is an important copper mineral of volcanic deposits."
    },
    tennantite: {
      name: "Tennantite",
      description: "Dark tetrahedral crystals, the arsenic analogue of tetrahedrite.",
      where: "copper veins, skarns",
      use: "ore of copper and arsenic",
      fact: "Tennantite forms a solid-solution series with tetrahedrite."
    },
    cobaltite: {
      name: "Cobaltite",
      description: "Silvery white cubic crystals with a pinkish tint.",
      where: "cobalt veins, skarns",
      use: "cobalt ore",
      fact: "Cobaltite looks like pyrite but contains cobalt and arsenic."
    },
    gersdorffite: {
      name: "Gersdorffite",
      description: "Silvery grey cubic crystals, the nickel analogue of cobaltite.",
      where: "nickel veins, hydrothermal deposits",
      use: "ore of nickel and arsenic",
      fact: "Gersdorffite is named after an Austrian mineralogist."
    },
    nickeline: {
      name: "Nickeline",
      description: "Reddish pink metallic masses that resemble copper but contain nickel and arsenic.",
      where: "nickel veins",
      use: "nickel ore",
      fact: "Nickeline was once mistaken for copper ore because of its pink colour."
    },
    breithauptite: {
      name: "Breithauptite",
      description: "Pinkish copper-red metallic masses; a rare nickel antimonide.",
      where: "nickel veins, silver deposits",
      use: "collector mineral",
      fact: "Breithauptite is named after the mineralogist Breithaupt."
    },
    skutterudite: {
      name: "Skutterudite",
      description: "Silvery grey cubic crystals with metallic lustre.",
      where: "cobalt veins, skarns",
      use: "cobalt ore, thermoelectric research",
      fact: "Skutterudite is known as a promising thermoelectric material."
    },
    sperrylite: {
      name: "Sperrylite",
      description: "Silvery white cubic crystals; a rare platinum arsenide.",
      where: "nickel deposits, placers",
      use: "platinum ore, collections",
      fact: "Sperrylite is one of the few platinum minerals with its own composition."
    },
    uraninite: {
      name: "Uraninite",
      description: "Black pitch-like masses with strong lustre, very heavy and radioactive.",
      where: "uranium veins, pegmatites",
      use: "main uranium ore",
      fact: "Uraninite is the principal uranium ore and a source of radium."
    },
    thorianite: {
      name: "Thorianite",
      description: "Dark grey or black cubic crystals, radioactive and very heavy.",
      where: "alkaline rocks, placers",
      use: "source of thorium",
      fact: "Thorianite contains thorium and is always radioactive."
    },
    cassiterite: {
      name: "Cassiterite",
      description: "Brown or black crystals with adamantine lustre, very heavy.",
      where: "tin veins, placers",
      use: "main tin ore",
      fact: "Cassiterite is the most important tin ore, known since ancient times."
    },
    rutile: {
      name: "Rutile",
      description: "Red-brown needle-like crystals with adamantine lustre.",
      where: "quartz veins, sands, metamorphic rocks",
      use: "titanium ore, pigment, collections",
      fact: "Rutile provides the white pigment used in paints and plastics."
    },
    anatase: {
      name: "Anatase",
      description: "Dark brown or black dipyramidal crystals; a polymorph of rutile.",
      where: "Alpine veins, sandstones",
      use: "collections, photocatalysts",
      fact: "Anatase is one of the three natural forms of titanium dioxide."
    },
    brookite: {
      name: "Brookite",
      description: "Thin tabular crystals of brown colour; a rare titanium polymorph.",
      where: "Alpine veins, quartz deposits",
      use: "collector mineral",
      fact: "Brookite is named after the English mineralogist Brooke."
    },
    ilmenite: {
      name: "Ilmenite",
      description: "Black metallic masses, weakly magnetic and heavy.",
      where: "placers, gabbro, anorthosites",
      use: "ore of titanium and iron",
      fact: "Ilmenite is the main source of titanium for paint and metal production."
    },
    hematite: {
      name: "Hematite",
      description: "Silvery grey plates or a red earthy mass; leaves a red streak.",
      where: "iron-ore beds, hydrothermal veins",
      use: "main iron ore, pigment",
      fact: "Hematite gives a reddish streak and has long served as a red paint."
    },
    magnetite: {
      name: "Magnetite",
      description: "Black octahedral crystals, strongly attracted by a magnet.",
      where: "iron-ore deposits, igneous rocks",
      use: "iron ore, magnetic materials",
      fact: "Magnetite is a natural magnet, known already to the ancient Greeks."
    },
    maghemite: {
      name: "Maghemite",
      description: "Brown-black powdery masses, magnetic like magnetite.",
      where: "oxidation zones, soils",
      use: "magnetic media, pigments",
      fact: "Maghemite is a magnetic form of iron oxide, often found in soils."
    },
    goethite: {
      name: "Goethite",
      description: "Yellow-brown needle-like crystals and earthy masses; the main component of rust.",
      where: "oxidation zones, bog ores",
      use: "iron ore, pigment",
      fact: "Goethite is named after the poet and mineralogist Goethe."
    },
    limonite: {
      name: "Limonite",
      description: "Brown earthy or botryoidal masses; a mixture of iron oxides and hydroxides.",
      where: "oxidation zones, bogs",
      use: "iron ore, pigment",
      fact: "Limonite is not a separate mineral but a mixture of iron-bearing phases."
    },
    lepidocrocite: {
      name: "Lepidocrocite",
      description: "Orange-brown flakes; one of the forms of iron hydroxide.",
      where: "rust, oxidation zones",
      use: "pigment, corrosion research",
      fact: "Lepidocrocite often forms during the corrosion of steel."
    },
    chromite: {
      name: "Chromite",
      description: "Black metallic octahedra, heavy and weakly magnetic.",
      where: "ultramafic rocks, layered intrusions",
      use: "main chromium ore",
      fact: "Chromite supplies chromium for stainless steel and refractories."
    },
    spinel: {
      name: "Spinel",
      description: "Red, blue or black octahedral crystals with strong lustre.",
      where: "limestones, metamorphic rocks, placers",
      use: "gemstone, refractories",
      fact: "Spinel was long confused with ruby: some of the crown's \"rubies\" turned out to be spinel."
    },
    franklinite: {
      name: "Franklinite",
      description: "Black metallic octahedra containing zinc and iron.",
      where: "Franklin, USA; skarns",
      use: "zinc ore, collections",
      fact: "Franklinite is named after the Franklin deposit in New Jersey."
    },
    gahnite: {
      name: "Gahnite",
      description: "Dark green octahedral crystals; a rare zinc spinel.",
      where: "granitic pegmatites, skarns",
      use: "collector mineral",
      fact: "Gahnite is named after the Swedish chemist Gahn."
    },
    hercynite: {
      name: "Hercynite",
      description: "Black octahedra; an iron spinel from metamorphic rocks.",
      where: "schists, skarns, granites",
      use: "collector mineral",
      fact: "Hercynite is a common dark spinel of metamorphic rocks."
    },
    galaxite: {
      name: "Galaxite",
      description: "Red-black small octahedra; a rare manganese spinel.",
      where: "manganese deposits, skarns",
      use: "collector mineral",
      fact: "Galaxite is named after its discovery site in North Carolina."
    },
    cuprite: {
      name: "Cuprite",
      description: "Red transparent cubic crystals; a secondary copper oxide.",
      where: "copper oxidation zones",
      use: "copper ore, collections",
      fact: "Cuprite has a bright red colour and a high copper content."
    },
    tenorite: {
      name: "Tenorite",
      description: "Black earthy or scaly masses; a secondary copper oxide.",
      where: "copper oxidation zones",
      use: "copper ore, collections",
      fact: "Tenorite is named after the Italian botanist Tenore."
    },
    zincite: {
      name: "Zincite",
      description: "Orange-red masses with translucent edges; a rare zinc oxide.",
      where: "zinc deposits, Franklin",
      use: "zinc ore, collections",
      fact: "Zincite glows green under ultraviolet light."
    },
    periclase: {
      name: "Periclase",
      description: "Colourless or grey cubic crystals; a rare natural magnesium oxide.",
      where: "contact-metamorphic rocks",
      use: "refractories, collections",
      fact: "Periclase melts at a very high temperature and is used in refractories."
    }
  });
})();
