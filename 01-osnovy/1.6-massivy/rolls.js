function rollDie(sides = 20) {
    const roll = Math.floor(Math.random() * sides) + 1;
    return roll;
}

function rollMany(count, sides) {
    const set = Array.from({ length: count }, () => rollDie(sides));
    return set;
}

function sum(set) {
    const sum = set.reduce((sum, r) => sum + r, 0);
    return sum;
}

function average(sum, count) {
    const average = Math.round((sum / count) * 10) / 10;
    return average;
}

function maxOfSet(set) {
    const max = Math.max(...set);
    return max;
}

function minOfSet(set) {
    const min = Math.min(...set);
    return min;
}

function countValueMax(max, set) {
    const numberOfMax = set.filter((r) => r === max);
    return numberOfMax.length;
}

function countValueMin(min, set) {
    const numberOfMin = set.filter((r) => r === min);
    return numberOfMin.length;
}

function sortedDesc(set) {
    const sorted = [...set].sort((a, b) => b - a);
    return sorted;
}

function aboveAverage(set, middle) {
    const averageSorted = set.filter((r) => r > middle);
    return averageSorted;
}

function crit(set) {
    if (set.find((r) => r === 20) && set.find((r) => r === 1)) {
        return 'Да, крит успех и крит провал'
    } else if (set.find((r) => r === 20)) {
        return 'Да, крит успех'
    } else if (set.find((r) => r === 1)) {
        return 'Да, крит провал'
    } else {
        return 'Нет'
    }
}



count = Number(process.argv[2]);
sides = Number(process.argv[3]);

if (!Number.isInteger(count) || !Number.isInteger(sides) || count <= 0 || sides <= 0) {
    console.log(`Неверно заданы параметры - нужны числа`);
    process.exit(1);
}

set = rollMany(count, sides);
middle = average(sum(set), count)
max = maxOfSet(set);
min = minOfSet(set);
console.log(`Броски: ${set.join(' ')}`);
console.log(`Cумма: ${sum(set)} | Среднее: ${middle}`);
console.log(`Максимальных (${max}): ${countValueMax(max, set)} | Минимальных (${min}): ${countValueMin(min, set)}`);
console.log(`По убыванию: ${sortedDesc(set).join('-')}`);
console.log(`Выше среднего: ${aboveAverage(set, count, middle)}`);
if (sides === 20) {
    console.log(`Был ли крит: ${crit(set)}`);
}
