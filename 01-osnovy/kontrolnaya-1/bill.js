const menu = [
    { name: "картошка", price: 3 },
    { name: "кабанина", price: 40 },
    { name: "похлебка", price: 10 },
    { name: "стейк", price: 500 },
    { name: "крылышки", price: 150 },
    { name: "пуддинг", price: 4 },
    { name: "салат", price: 9 },
]

function parseOrder(order) {
    if (!order) {
        return null;
    }
    const terms = [];
    const splitted = order.split(",")
    for (let i = 0; i < splitted.length; i++) {
        const dish = splitted[i];
        if (dish === "" && i === 0) continue;
        const o = {};
        if (dish.includes(":")) {
            const parts = dish.split(":");
            if (parts.length !== 2) {
                return null;
            }
            const nameOfDish = parts[0];
            const amount = Number(parts[1]);
            if (!Number.isInteger(amount) || amount < 1 || amount > 20) {
                return null;
            }
            o.name = nameOfDish;
            o.amount = amount;
        } else {
            return null
        }
        terms.push(o)
    }
    return terms
}

function orderTotal(terms, menu) {
    const sent = [];
    for (let i = 0; i < terms.length; i++) {
        for (let ii = 0; ii < menu.length; ii++) {
            if (menu[ii].name === terms[i].name) {
                const total = terms[i].amount * menu[ii].price;
                sent.push({ ...terms[i], total: total });
            }
        }
    }
    return sent
}

function applyDiscount(sent) {
    return Math.floor(sent / 10)
}

function formatCoins(copper) {
    const c = copper % 10;
    const s = Math.floor((copper % 100) / 10);
    const g = Math.floor(copper / 100);
    const term = [];
    if (g !== 0) {
        term.push(`${g}зм`);
    }
    if (s !== 0) {
        term.push(`${s}см`)
    }
    if (c !== 0) {
        term.push(`${c}мм`)
    }
    return term.join(" ")
}

function formatDish(list) {
    return `${list.name} × ${list.amount} — ${formatCoins(list.total)}`
}

function totalOf(results) {
    let sum = 0
    for (let i = 0; i < results.length; i++) {
        sum += results[i].total;
    }
    return sum
}

const order = process.argv[2];
const reg = process.argv[3];
const input = parseOrder(order)


if (order === undefined || Number.isFinite(order)) {
    console.log(`error 1`);
    process.exit(1);
} else if (reg !== undefined && reg !== "--regular") {
    console.log(`error 2`);
    process.exit(1);
} else if (input === null) {
    console.log(`error 3`)
    process.exit(1);
}

const orderedInput = orderTotal(input, menu)
const final = totalOf(orderedInput);
const disc = applyDiscount(final);

console.log(`Ваш заказ из ${orderedInput.length} позиций:`)
for (let i = 0; i < orderedInput.length; i++) {
    console.log(formatDish(orderedInput[i]));
}
if (reg === "--regular") {
    console.log(`Скидка постоянному гостю: ${formatCoins(disc)}`)
    console.log(`Итого: ${formatCoins(final - disc)}`)
} else {
    console.log(`Итого: ${formatCoins(final)}`)
}



/* console.log(orderTotal([{ name: 'картошка', amount: 2 }, { name: 'салат', amount: 2 }, { name: 'пуддинг', amount: 2 }], menu))
console.log(applyDiscount(20))
console.log(formatCoins("1234"));
console.log(totalOf([
    { name: 'картошка', amount: 2, total: 6 },
    { name: 'салат', amount: 2, total: 18 },
    { name: 'пуддинг', amount: 2, total: 8 }
  ])) */