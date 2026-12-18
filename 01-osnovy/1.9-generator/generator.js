const data = require("./data.js");
const { parseFormula, rollTerm, totalOf, rollDie } = require("../1.8-kubiki-2/RollADice.js");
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

function tierFor(level, data) {
    const money = data.money;
    for (let i = 0; i < money.length; i++) {
        if (level <= money[i].level) {
            const term = parseFormula(money[i].value);
            const mult = money[i].mult
            term[0].mult = mult
            const total = rollTerm(term[0]).subtotal;
            // return Math.floor(total * mult / 10 + level * 5)
            return rollTerm(term[0])
        }
    }
}

function formatMoney(term) {
    return `Монеты: ${term.count}d${term.sides} × ${term.mult / 10} → [${term.rolls.join(", ")}] × ${term.mult / 10} = ${term.subtotal} зм`
}

if (command === undefined) {
    console.log(`Пожалуйста, введите команду.`)
    process.exit(1)
} else if (command === "money") {
    if (number === undefined || number > 20) {
        console.log(`Введите уровень для определения. Не больше 20.`)
        process.exit(1)
    }
    console.log(formatMoney(tierFor(number, data)));
} else if (command === "npc") {
    for (let i = 0; i < number; i++) {
        console.log(`${i + 1}: ${formatNpc(generateNpc(data))}`);
    }
} else if (command === "loot") {
    if (number === undefined || number > 20) {
        console.log(`Введите уровень для определения. Не больше 20.`)
        process.exit(1)
    }
    console.log(formLoot(rollLootByBudget(data, number)))
} else if (command === "--test") {
    console.log(parseFormula("1d20"))
    //
    //
} else {
    console.log (`Неизвестная команда.`)
}