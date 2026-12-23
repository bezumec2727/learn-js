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
        const o = {};
        if (dish.includes(":")) {
            const parts = dish.split(":");
            if (parts.length !== 2) {
                return null;
            }
            const nameOfDish = parts[0].trim();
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
    if (terms.length === 0){
        return null
    }
    return terms
}

function orderTotal(terms, menu) {
    const totalOrder = [];
    for (let i = 0; i < terms.length; i++) {
        for (let ii = 0; ii < menu.length; ii++) {
            if (menu[ii].name === terms[i].name) {
                const total = terms[i].amount * menu[ii].price;
                totalOrder.push({ ...terms[i], total: total });
            }
        }
    }
    if (totalOrder.length !== terms.length) {
        return null
    }
    return totalOrder
}

function applyDiscount(total) {
    return Math.floor(total / 10)
}

function formatCoins(copper) {
    if (copper === 0) {
        return `0 мм`
    }
    const c = copper % 10;
    const s = Math.floor((copper % 100) / 10);
    const g = Math.floor(copper / 100);
    const term = [];
    if (g !== 0) {
        term.push(`${g} зм`);
    }
    if (s !== 0) {
        term.push(`${s} см`)
    }
    if (c !== 0) {
        term.push(`${c} мм`)
    }
    return term.join(" ")
}

function formatDish(list) {
    return `- ${list.name} × ${list.amount} — ${formatCoins(list.total)}`
}

function totalOf(results) {
    let sum = 0
    for (let i = 0; i < results.length; i++) {
        sum += results[i].total;
    }
    return sum
}

function runTests() {
    const check = (label, ok) => console.log(ok ? "OK   " : "FAIL ", label);
    const testOrder = "картошка:4,салат:2,пуддинг:2"
    const test = [
        { name: 'картошка', amount: 4 },
        { name: 'салат', amount: 2 },
        { name: 'пуддинг', amount: 2 }
    ]
    const testTotal = [
        { name: 'картошка', amount: 4, total: 12 },
        { name: 'салат', amount: 2, total: 18 },
        { name: 'пуддинг', amount: 2, total: 8 }
    ]
    // parseOrder

    check("parseOrder: верно ли разделяет строки в объекты.", parseOrder(testOrder, menu).length === test.length);
    check("parseOrder: верно ли обрезает пробелы", parseOrder(" картошка:4, салат:2,пуддинг:2 ", menu)[0].name === "картошка");
    check("parseOrder: верно ли обрезает ил пробелы после двоеточия.", parseOrder("салат : 2", menu)[0].name === "салат");
    check("parseOrder: верно ли возвращает null при пустой строке.", parseOrder("", menu) === null);
    check("parseOrder: верно ли возвращает null при ошибке ввода.", parseOrder("картошка:4,салат:2.пуддинг:2", menu) === null);
    check("parseOrder: верно ли возвращает null при недопустимом количестве.", parseOrder("картошка:4,салат:Infinity,пуддинг:2", menu) === null);
    check("parseOrder: верно ли возвращает null при отсутствии двоеточия.", parseOrder("картошка:4,салат2,пуддинг:2", menu) === null);
    // orderTotal

    check("orderTotal: верно ли добавляет total к объектам.", orderTotal(test, menu)[1].total === 18);
    check("orderTotal: верно ли возвращает null если блюда нет в меню.", orderTotal(parseOrder("муму:2,картошка:4"), menu) === null);
    // applyDiscount 

    check("applyDiscount: верно ли возвращает 10%", applyDiscount(21) === 2);
    // formatCoins

    check("formatCoins: верно ли формирует строку.", formatCoins(1234) === "12 зм 3 см 4 мм");
    check("formatCoins: верно ли не добавляет нулевые значения.", formatCoins(105) === "1 зм 5 мм");
    check("formatCoins: верно ли возвращает 0.", formatCoins(0) === "0 мм");
    // totalOf

    check("totalOf: верно ли складывает сумму.", totalOf(testTotal) === 38);
}

const order = process.argv[2];
const reg = process.argv[3];
const input = parseOrder(order)

if (order === "--test") {
    runTests()
} else {
    if (order === undefined) {
        console.log(`Неверный шаблон заказа: пропробуйте "салат:2,картошка:1"`);
        process.exit(1);
    } else if (reg !== undefined && reg !== "--regular") {
        console.log(`Нет такой команды. Попробуйте "--regular"`);
        process.exit(1);
    } else if (input === null) {
        console.log(`Ошибка в обработке заказа. Заказ должен быть отделенным только запятыми и иметь определенное количество. Пример: "салат:2,картошка:1" `)
        process.exit(1);
    }

    const orderedInput = orderTotal(input, menu)

    if (orderedInput === null) {
        console.log(`Ошибка в поиске блюда. Одного из ваших блюд нет в меню.`)
        process.exit(1);
    }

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
}




