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
        default: clsDie = 10;
    }
    hero.hp = clsDie + (level - 1) * (clsDie / 2 + 1)
    return hero;
}

function rollDie(sides = 20) {
    return Math.floor(Math.random() * sides) + 1;
}

function rollInitiative(party) {
    return party.map((hero) => {
      const roll = rollDie(20);
      return { ...hero, initiative: roll + hero.dex };
    });
}

function damage(hero, amount) {
    const newHp = Math.max(hero.hp - amount, 0);
    return { ...hero, hp: newHp, down: newHp === 0 };
}

function formatHero(hero) {
    return `${hero.name} (${hero.cls} ур. ${hero.level}) — Здоровье: ${hero.hp}, инициатива: ${hero.initiative} ${hero.down ? " (без сознания)" : ""}` 
}

// console.log(formatHero(mira))

function sortByInitiative(party) {
    return [...party].sort((a, b) => b.initiative - a.initiative);
}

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

for (const hero of sorted) {
    console.log(formatHero(damage(hero, 14)));
}