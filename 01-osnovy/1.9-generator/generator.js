const data = require("./data.js");
const { parseFormula, rollTerm } = require("../1.8-kubiki-2/RollADice.js");
const command = process.argv[2];
const number = Number(process.argv[3]);

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

if (command === "--test") {
    runTests();
    process.exit(0);
} 

function rollLootByBudget(data, number) {
    if (data.items === undefined) {
        console.log(`Ресурсы не найдены.`);
        process.exit(1);
    }
    const loot = [];
    let luck = Math.floor(Math.random() * 100 + 5 * number)
    while (true) {
        const chosen = pick(data.items);
        if (luck < chosen.weight || loot.length === 10) {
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
    if (data.races === undefined || data.profs === undefined || data.features === undefined || data.motivation === undefined || data.secrets === undefined) {
        console.log(`Ресурсы не найдены.`)
        process.exit(1)
    }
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
    const tier = data.money.find((row) => level <= row.level);
    if (tier === undefined) {
      return undefined;
    }
    const rolled = rollTerm(parseFormula(tier.value)[0]);
    const total = Math.floor(rolled.subtotal * tier.mult / 10 + level * 5);
    return { ...rolled, mult: tier.mult, total };
  }

function formatMoney(term, level) {
    return `Монеты: ${term.count}d${term.sides} × ${term.mult / 10} + 5 × Уровень → [${term.rolls.join(", ")}] × ${term.mult / 10} + 5 × ${level} = ${term.total} зм`
}

function runTests() {
  // Печатает OK или FAIL с названием теста — сразу видно, что упало
  const check = (label, ok) => console.log(ok ? "OK   " : "FAIL ", label);
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

  // ---------- pick ----------
  check("pick: из массива с одним элементом возвращает его", pick(["эльф"]) === "эльф");
  const pool = ["а", "б", "в"];
  check("pick: 100 раз выбирает только из массива",
    Array.from({ length: 100 }, () => pick(pool)).every((x) => pool.includes(x)));

  // ---------- generateNpc ----------
  // Фиксированные данные: по одному варианту в каждой таблице — случайности нет
  const fakeData = {
    races: [{ race: "дварф", names: ["Борна"] }],
    profs: [{ prof: "кузнец", specs: ["оружейник"] }],
    features: ["ворчливый"],
    motivation: ["вернуть молот"],
    secrets: ["должен гильдии"],
  };
  const npc = generateNpc(fakeData);
  check("generateNpc: собирает все поля из данных", same(npc, {
    name: "Борна",
    race: "дварф",
    prof: "кузнец",
    spec: "оружейник",
    feature: "ворчливый",
    motivation: "вернуть молот",
    secret: "должен гильдии",
  }));
  // Свойство на настоящих данных: раса всегда из таблицы
  const realNpc = generateNpc(data);
  check("generateNpc: раса из настоящей таблицы",
    data.races.some((r) => r.race === realNpc.race));
  check("generateNpc: имя подходит к расе",
    data.races.find((r) => r.race === realNpc.race).names.includes(realNpc.name));

  // ---------- formatNpc ----------
  const text = formatNpc(npc);
  check("formatNpc: возвращает строку", typeof text === "string");
  check("formatNpc: в тексте есть имя, раса и профессия",
    text.includes("Борна") && text.includes("дварф") && text.includes("кузнец"));
  check("formatNpc: в тексте есть секрет и мотивация",
    text.includes("должен гильдии") && text.includes("вернуть молот"));

  // ---------- rollLootByBudget ----------
  // Все предметы «дороже» любой удачи (удача максимум 100 + 5 × уровень) → пусто
  const heavy = { items: [{ name: "Трон", weight: 10000 }] };
  check("rollLootByBudget: слишком тяжёлый предмет — лут пустой",
    rollLootByBudget(heavy, 1).length === 0);
  // Вес 0 — удача не тратится, срабатывает ограничение в 10 предметов
  const free = { items: [{ name: "Пыль", weight: 0 }] };
  check("rollLootByBudget: при весе 0 не больше 10 предметов (нет бесконечного цикла)",
    rollLootByBudget(free, 1).length === 10);
  // Свойства на настоящих данных
  const loot = rollLootByBudget(data, 10);
  check("rollLootByBudget: возвращает массив", Array.isArray(loot));
  check("rollLootByBudget: не больше 10 предметов", loot.length <= 10);
  check("rollLootByBudget: все предметы из таблицы",
    loot.every((item) => data.items.includes(item)));

  // ---------- formLoot ----------
  check("formLoot: пустой лут",
    formLoot([]) === "Из сундука ничего не выпало!");
  check("formLoot: один предмет без запятых",
    formLoot([{ name: "Меч", weight: 20 }]) === "Из сундука выпало: Меч");
  check("formLoot: несколько предметов через запятую",
    formLoot([{ name: "Меч", weight: 20 }, { name: "Кольцо", weight: 80 }])
      === "Из сундука выпало: Меч, Кольцо");

  // ---------- tierFor ----------
  // Проверяем границы уровней: какая формула выбрана (count и sides)
  const tierCases = [
    [1, 2, 8],    // ниже первой границы → 2d8
    [2, 2, 8],    // ровно граница → ещё 2d8
    [3, 3, 8],    // сразу после границы → 3d8
    [6, 3, 10],
    [7, 8, 8],
    [12, 8, 12],
    [13, 10, 12],
    [20, 10, 20], // максимум
  ];
  for (const [level, count, sides] of tierCases) {
    const t = tierFor(level, data);
    check(`tierFor(${level}): ${count}d${sides}`, t.count === count && t.sides === sides);
  }
  const t5 = tierFor(5, data);
  check("tierFor: бросков столько, сколько кубиков", t5.rolls.length === t5.count);
  check("tierFor: каждый бросок от 1 до граней",
    t5.rolls.every((r) => r >= 1 && r <= t5.sides));
  check("tierFor(21): уровня нет в таблице → undefined", tierFor(21, data) === undefined);

  // ---------- formatMoney ----------
  const money = formatMoney(tierFor(5, data), number);
  check("formatMoney: возвращает строку", typeof money === "string");
  check("formatMoney: в строке есть «зм»", money.includes("зм"));
  check("formatMoney: в строке есть формула 3d10", money.includes("3d10"));
}

if (command === undefined || !Number.isInteger(number)) {
    console.log(`Пожалуйста, введите команду и число.`);
    process.exit(1);
} else if (command === "money") {
    if (number > 20 || number < 1) {
        console.log(`Введите уровень для определения. Не больше 20.`);
        process.exit(1);
    }
    console.log(formatMoney(tierFor(number, data), number));
} else if (command === "npc") {
    if (number > 10 || number < 1) {
        console.log(`Введите количество персонажей для создания. Не больше 10.`);
        process.exit(1);
    }
    for (let i = 0; i < number; i++) {
        console.log(`${i + 1}: ${formatNpc(generateNpc(data))}`);
    }
} else if (command === "loot") {
    if (number > 20 || number < 1) {
        console.log(`Введите уровень для определения. Не больше 20.`);
        process.exit(1);
    }
    console.log(formLoot(rollLootByBudget(data, number)))
} else {
    console.log(`Неизвестная команда.`);
    process.exit(1);

}

// npc 3 - три рандомно сгенерированных, все по правилам
// npc 0 - понятная ошибка
// npc 11 - понятная ошибка
// npc abc - понятная ошибка на уровне ввода number
// loot 5 - сработало
// loot 21 - понятная ошибка
// money 1 - сработало исправно
// money 20 - сработало исправно
// fly 3 - понятная ошибка на уровне ввода команды
// пусто - понятная ошибка на уровне ввода