function createHero(name, cls, level, dex) {
    const hero = {};
    hero.name = name;
    hero.cls = cls;
    hero.level = level;
    hero.dex = dex;
    let clsDie = 0
    switch (cls) {
        case "воин": clsDie = 10; break;
        case "плут": clsDie = 8; break;
        case "бард": clsDie = 8; break;
        case "волшебник": clsDie = 6; break;
        default: clsDie = 0;
    }
    hero.hp = clsDie + (level - 1) * (clsDie / 2 + 1)
    return hero;
}

console.log(createHero("Т", "воин", 3, 0).hp === 22);
console.log(createHero("Т", "волшебник", 1, 0).hp === 6);
console.log(createHero("Т", "плут", 4, 0).hp === 23);

function rollDie(sides = 20) {
    return Math.floor(Math.random() * sides) + 1;
}

function rollInitiative(party) {
    return party.map((hero) => {
        const roll = rollDie(20);
        return { ...hero, initiative: roll + hero.dex };
    });
}

const p = [createHero("А", "воин", 1, 3)];
const rolled = rollInitiative(p);
console.log(p[0].initiative === undefined);
console.log(rolled[0].initiative >= 4 && rolled[0].initiative <= 23);

function damage(hero, amount) {
    const newHp = Math.max(hero.hp - amount, 0);
    return { ...hero, hp: newHp, down: newHp === 0 };
}

const t = createHero("Т", "воин", 3, 0);
const hit = damage(t, 5);
console.log(hit.hp === 17 && hit.down === false);
const exact = damage(t, 22);
console.log(exact.hp === 0 && exact.down === true);
const over = damage(t, 30);
console.log(over.hp === 0 && over.down === true);
console.log(t.hp === 22 && t.down === undefined);

function formatHero(hero) {
    return `${hero.name} (${hero.cls} ур. ${hero.level}) — Здоровье: ${hero.hp}, инициатива: ${hero.initiative}${hero.down ? " (без сознания)" : ""}`
}

console.log(formatHero(over).includes("(без сознания)"));
console.log(!formatHero(hit).endsWith(" "));

function sortByInitiative(party) {
    return [...party].sort((a, b) => b.initiative - a.initiative);
}

const fake = [
    { name: "А", initiative: 5 },
    { name: "Б", initiative: 18 },
    { name: "В", initiative: 11 },
  ];
  const s = sortByInitiative(fake);
  console.log(s.map((h) => h.name).join("") === "БВА");
  console.log(fake.map((h) => h.name).join("") === "АБВ");

const mira = createHero("Мира", "плут", 4, 4);
const torin = createHero("Торин", "воин", 3, 0);
const helly = createHero("Хэлли", "бард", 2, 2);
const eldryn = createHero("Элдрин", "волшебник", 3, 1);

const party = [];
party.push(mira);
party.push(torin)
party.push(helly);
party.push(eldryn);

const sorted = sortByInitiative((rollInitiative(party)));

console.log(`Порядок инициативы:`);

for (const hero of sorted) {
    console.log(formatHero(hero));
}

console.log("Огненный шар! Теперь:");

const burned = sorted.map((hero) => damage(hero, 14));

burned.forEach((hero, i) => {
    const previousHP = sorted[i].hp;
    console.log(`${hero.name}: ${previousHP} → ${hero.hp}${hero.down ? " (без сознания)" : ""}`);
});