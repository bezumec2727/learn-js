const { races, profs, features, secrets, motivation } = require("./data.js");
const { parseFormula, rollTerm, totalOf } = require("../1.8-kubiki-2/RollADice.js");

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];


const rarities = [
    { name: "обычный", weight: 60 },
    { name: "необычный", weight: 30 },
    { name: "редкий", weight: 9 },
    { name: "легендарный", weight: 1 },
];


function generateNpc(data) {
    const r = pick(data.races);
    const p = pick(data.profs);
    return {
        name: pick(r.names),
        race: r.race,
        prof: p.prof,
        spec: pick(p.specs),
        feature: pick(data.features),
        motivation: pick(data.motivation),
        secret: pick(data.secrets),
    };
}

console.log(generateNpc(races, profs, features, secrets, motivation))

function formatNpc(npc) {
    return `Это ${npc.race.race}, по имени ${name}. Он ${npc.prof.prof}-${npc.prof.spec}. На самом деле он ${npc.features}, и ${npc.motivation}. По секрету: ${npc.secrets}`
}

console.log(formatNpc(generateNpc(races, profs, features, secrets, motivation)))