const roll = Number(process.argv[2]);
const bonus = Number(process.argv[3]);
const ac = Number(process.argv[4]);
const cls = process.argv[5] ?? "воин";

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
    const result = total >= ac ? "Попадание!" : "Промах!";
    console.log(result);
}

let hitDie = 0
let realCls = "Неизвестный класс";

switch (cls) {
    case "воин": hitDie = 10; realCls = "воин"; break;
    case "плут": hitDie = 8; realCls = "плут";break;
    case "волшебник": hitDie = 6; realCls = "волшебник"; break;
    default: hitDie = 10;
}

console.log(`Кость хитов: d${hitDie}, класс: ${realCls}`)

// 20 0 30, Крит попадание, д10 воин
// 1 15 5, Крит промах д10 воин
// 14 5 16, попадание д10 воин
// 10 5 16, промах д10 воин
// 21 0 10, ошибка рол должен быть числом, и ролл не может быть больше 20 
// abc 3 12, ошибка рол должен быть числом, и ролл не может быть больше 20
// 14 5 16 плут, попадание, д8 плут
