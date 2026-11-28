const roll = Number(process.argv[2]);
const bonus = Number(process.argv[3]);
const ac = Number(process.argv[4]);
const cls = process.argv[5];

if (!Number.isInteger(roll) || !Number.isInteger(bonus) || !Number.isInteger(ac) || roll <= 0 || roll > 20 || ac <= 0) {
    console.log(`Неверно заданы параметры. Значения броска, бонуса и КД цели должны быть числами, и должны быть больше нуля (бонус может быть нулем, а значение броска не может быть больше 20.)`);
    process.exit(1);
 }

const total = roll + bonus ;

if (roll === 20) {
    console.log("Критическое попадание!");
} else if (roll === 1) {
    console.log("Критический промах!");
} else {
    const result = total >= ac ? console.log("Попадание!") : console.log("Промах!");
}

switch (cls) {
    case "воин": hitDie = 10; break;
    case "плут": hitDie = 6; break;
    case "волшебник": hitDie = 8; break;
    default: hitDie = 10;
}

console.log(`Кость хитов: d${hitDie}, класс: ${cls ?? "воин"}`)
