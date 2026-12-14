/* ============================================================
   LineMoosa · веса известности и распространённости
   100 — самый известный / самый распространённый.
   Используются для сортировки в справочнике.
   ============================================================ */
(function () {
  'use strict';

  const mineralPopularity = {
    diamond: 100, quartz: 99, gold: 98, calcite: 96, talc: 94, gypsum: 93,
    pyrite: 92, magnetite: 91, hematite: 90, galena: 88, fluorite: 87,
    apatite: 84, corundum: 86, topaz: 83, orthoclase: 82, feldspar: 89,
    muscovite: 81, biotite: 80, halite: 85, graphite: 79, sulfur: 78,
    malachite: 88, azurite: 84, copper: 83, silver: 82, platinum: 80,
    olivine: 84, augite: 72, hornblende: 71, plagioclase: 78,
    garnet: 79, almandine: 74, beryl: 82, tourmaline: 81, zircon: 77,
    rutile: 66, cassiterite: 65, uraninite: 60, monazite: 58,
    sphalerite: 75, chalcopyrite: 78, cinnabar: 76, realgar: 62,
    orpiment: 60, stibnite: 58, molybdenite: 56, wolframite: 54,
    barite: 70, celestine: 55, dolomite: 74, magnesite: 60,
    siderite: 58, rhodochrosite: 57, smithsonite: 54, cerussite: 55,
    aragonite: 63, anhydrite: 52, kaolinite: 72, montmorillonite: 58,
    chlorite: 55, antigorite: 54, pyrophyllite: 45, opal: 86,
    rhodonite: 60, kyanite: 58, andalusite: 52, sillimanite: 48,
    staurolite: 50, cordierite: 46, glaucophane: 42, jadeite: 62,
    nepheline: 50, leucite: 46, diopside: 55, tremolite: 47,
    actinolite: 45, phlogopite: 48, lepidolite: 50, bismuth: 56,
    antimony: 45, turquoise: 78, lazulite: 40
  };

  const mineralAbundance = {
    quartz: 100, feldspar: 99, plagioclase: 97, orthoclase: 90,
    muscovite: 82, biotite: 84, calcite: 92, dolomite: 78,
    olivine: 86, augite: 80, hornblende: 76, clay: 88,
    kaolinite: 84, montmorillonite: 74, chlorite: 70, hematite: 72,
    magnetite: 68, goethite: 66, limonite: 60, pyrite: 64,
    gypsum: 76, anhydrite: 58, halite: 70, sylvite: 44,
    apatite: 62, graphite: 55, talc: 52, serpentine: 60,
    antigorite: 58, garnet: 58, zircon: 50, tourmaline: 52,
    beryl: 40, topaz: 38, corundum: 42, diamond: 18, gold: 20,
    copper: 30, silver: 22, platinum: 12, galena: 38, sphalerite: 40,
    chalcopyrite: 44, barite: 36, fluorite: 34, sulfur: 30
  };

  const rockPopularity = {
    granite: 100, basalt: 98, limestone: 97, sandstone: 94, marble: 96,
    obsidian: 90, pumice: 86, gneiss: 82, schist: 80, slate: 84,
    shale: 78, conglomerate: 72, breccia: 66, andesite: 70,
    rhyolite: 68, gabbro: 64, diorite: 62, syenite: 54,
    peridotite: 58, pegmatite: 60, tuff: 64, porphyry: 56,
    quartzite: 74, amphibolite: 58, migmatite: 52, hornfels: 50,
    serpentinite: 56, eclogite: 48, skarn: 54, loess: 60,
    coal: 88, chalk: 80, chert: 62, dolostone: 58, mudstone: 54,
    kimberlite: 52, carbonatite: 40, komatiite: 36, granodiorite: 48,
    trachyte: 42, arkose: 38, greywacke: 34, tillite: 32,
    granulite: 30, blueschist: 34, mylonite: 36, impactite: 28,
    diabase: 46, dacite: 44, phonolite: 30, pyroxenite: 32,
    diamictite: 24, anthracite: 68
  };

  function fallbackPopularity(item) {
    if (!item) return 20;
    if (item.quiz !== false) return 86;
    if (item.hardness >= 8) return 44;
    if (item.hardness >= 6) return 36;
    return 30;
  }

  window.MineralRanks = {
    popularity: function (mineral) {
      return mineralPopularity[mineral.id] || fallbackPopularity(mineral);
    },
    abundance: function (mineral) {
      return mineralAbundance[mineral.id] || Math.round(fallbackPopularity(mineral) * 0.6);
    },
    popularityMap: mineralPopularity,
    abundanceMap: mineralAbundance
  };

  window.RockRanks = {
    popularity: function (rock) {
      return rockPopularity[rock.id] || 20;
    },
    popularityMap: rockPopularity
  };
})();
