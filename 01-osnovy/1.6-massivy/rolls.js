function rollDie(sides = 20) {
    return Math.floor(Math.random() * sides) + 1;
}

function rollMany(count, sides) {
    return Array.from({ length: count }, () => rollDie(sides));
}

function sum(set) {
    return set.reduce((sum, r) => sum + r, 0);;
}

function average(arr, count) {
    return Math.round((arr / count) * 10) / 10;

}

function countValue(total, value) {
    return total.filter((r) => r === value).length;
}

function sortedDesc(set) {
    return [...set].sort((a, b) => b - a);
}

function aboveAverage(set, middle) {
    return set.filter((r) => r > middle);
}

function crit(set) {
    if (set.includes(20) && set.includes(1)) {
        return 'Да, крит успех и крит провал'
    } else if (set.includes(20)) {
        return 'Да, крит успех'
    } else if (set.includes(1)) {
        return 'Да, крит провал'
    } else {
        return 'Нет'
    }
}


const count = Number(process.argv[2]);
const sides = Number(process.argv[3]);

if (!Number.isInteger(count) || !Number.isInteger(sides) || count <= 0 || sides <= 0) {
    console.log(`Неверно заданы параметры - нужны числа`);
    process.exit(1);
}

const set = rollMany(count, sides);
const middle = average(sum(set), count)
const max = Math.max(...set);
const min = Math.min(...set);

console.log(`Броски: ${set.join(' ')}`);
console.log(`Сумма: ${sum(set)} | Среднее: ${middle}`);
console.log(`Максимальных (${max}): ${countValue(set, max)} | Минимальных (${min}): ${countValue(set, min)}`);
console.log(`По убыванию: ${sortedDesc(set).join('-')}`);
console.log(`Выше среднего: ${aboveAverage(set, middle)}`);
if (sides === 20) {
    console.log(`Был ли крит: ${crit(set)}`);
}
