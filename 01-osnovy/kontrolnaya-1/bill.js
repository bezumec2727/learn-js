const menu = [
    { name: "картошка", price: 3 },
    { name: "кабанина", price: 40 },
    { name: "похлебка", price: 10 },
    { name: "стейк", price: 500 },
    { name: "крылышки", price: 150 },
    { name: "пуддинг", price: 4 },
    { name: "салат", price: 9 },
]

const order = process.argv[2];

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
                const total = terms[i].amount*menu[ii].price;
                sent.push({...terms[i], total: total});
            }
        }
    }
    return sent
}

function applyDiscount(sent) {
    const dis = Math.floor(sent.total / 10);
    return {...sent, discount: dis}
}

function formatCoins(copper) {
    const numbers = copper.split("")
    const c = numbers[-1]
    const s = numbers[-2]
    if (copper > 100) {}        
    return `${copper}зм ${Math.floor(copper / 10)}см ${Math.floor(copper / 100)}мм.`
}


console.log(orderTotal([{ name: 'картошка', amount: 2 }, { name: 'салат', amount: 2 }, { name: 'пуддинг', amount: 2 }], menu))
console.log(applyDiscount({ name: 'салат', amount: 2, total: 20 }))