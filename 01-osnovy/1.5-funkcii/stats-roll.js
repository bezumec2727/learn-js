function rollDie(sides = 6) {
    let roll = Math.floor(Math.random() * sides) + 1;
    return roll;
}

function rollFourDice() {
    const dice = [];
    for (let i = 0; i < 4; i++) {
        dice.push(rollDie());
    }
    return dice
}

function dropLowest(dice) {
    let sum = 0;
    for (const die of dice) {
        sum += die;
    }
    return sum - findLowest(dice);
}

function findLowest(dice) {
    let min = Infinity;
    for (const die of dice) {
        if (die < min) min = die;
    }
    return min
}

function formatStat(number, dice, value, lowest) {
    const statement = `Хар. ${number}: ${dice}; отброшено ${lowest}; = ${value}`;
    return statement;
}

console.log(dropLowest([5, 3, 6, 2]) === 14);
console.log(dropLowest([1, 1, 1, 1]) === 3);
console.log(dropLowest([6, 6, 6, 6]) === 18);
console.log(dropLowest([2, 6, 2, 5]) === 13);
console.log(findLowest([4, 9, 2, 7]) === 2);

let total = 0;
let rerolls = -1;
let lines = [];
const MIN_TOTAL = 70

while (total < MIN_TOTAL) {
    rerolls++;
    total = 0;
    lines = [];
    for (let i = 1; i < 7; i++) {
        const dice = rollFourDice();
        const lowest = findLowest(dice);
        const value = dropLowest(dice);
        total += value;
        lines.push(formatStat(i, dice, value, lowest));
    }
}
for (const stroke of lines) {
    console.log(stroke)
}
console.log(`Сумма: ${total}`)
console.log(`Перебросы: ${rerolls}`)
