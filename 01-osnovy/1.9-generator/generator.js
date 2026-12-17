const data = require("./data.js");
const { parseFormula, rollTerm, totalOf } = require("../1.8-kubiki-2/RollADice.js");
const command = process.argv[2];
const number = process.argv[3];

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

const rarities = [
    { name: "обычный", weight: 60 },
    { name: "необычный", weight: 30 },
    { name: "редкий", weight: 9 },
    { name: "легендарный", weight: 1 },
];

function rollLootByBudget(data, number) {
    const loot = [];
    let luck = Math.floor(Math.random() * 100 + 5 * number)
    while (true) {
        const chosen = pick(data.items);
        if (luck < chosen.weight) {
            return loot;
        }
        loot.push(chosen);
        luck -= chosen.weight;
    }
}

function formLoot(loot) {
    if (loot.length === 0) {
        return "Из сундука ничего не выпало!";
    }
    const names = loot.map((item) => item.name).join(", ");
    return `Из сундука выпало: ${names}`;
}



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

function formatNpc(npc) {
    return `Это ${npc.race}, по имени ${npc.name}. Он ${npc.prof}-${npc.spec}. На самом деле он ${npc.feature}, и ${npc.motivation}. По секрету: ${npc.secret}`
}

if (command === "npc") {
    for (let i = 0; i < number; i++) {
        console.log(`${i + 1}: ${formatNpc(generateNpc(data))}`);
    }
}

if (command === "loot") {
    console.log(formLoot(rollLootByBudget(data, number)))
}