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

function dropLowest(dice, lowest) {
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

let total = 0;
let rerolls = -1;  
const MIN_TOTAL = 80

while (total < MIN_TOTAL) {
  rerolls++;
  total = 0;
  lines = [];  
  for (let i = 1; i < 7; i++) {
      const dice = rollFourDice();
      const lowest = findLowest(dice);
      const value = dropLowest(dice);
      total += value;
      console.log(formatStat(i, dice, value, lowest));
  }
}
console.log(rerolls)