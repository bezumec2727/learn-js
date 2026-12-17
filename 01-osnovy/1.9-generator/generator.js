const { races, profs, features, secrets, motivation } = require("./data.js");
const { parseFormula, rollTerm, totalOf } = require("../1.8-kubiki-2/RollADice.js");
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];


const rarities = [
    { name: "обычный", weight: 60 },
    { name: "необычный", weight: 30 },
    { name: "редкий", weight: 9 },
    { name: "легендарный", weight: 1 },
  ];

function pickANpc(races, profs, features, secrets, motivation) {
    const nps = {};
    nps.race = pick(races);
    nps.prof = pick(profs);
    nps.features = pick(features);
    nps.motivation = pick(motivation);
    nps.secrets = pick(secrets);
    return nps
}

console.log(pickANpc(races, profs, features, secrets, motivation))

function formatNpc(npc) {
    return `Это ${npc.race.race}, по имени ${pick(npc.race.name)}. Он ${npc.prof.prof}-${npc.prof.spec}. На самом деле он ${npc.features}, и ${npc.motivation}. По секрету: ${npc.secrets}`
}

console.log(formatNpc(pickANpc(races, profs, features, secrets, motivation)))