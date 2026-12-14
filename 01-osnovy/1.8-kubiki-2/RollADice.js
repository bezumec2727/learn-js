const formula = process.argv[2];

function parseFormula(formula) {
    if (!formula) {
        return null;
    }
    const terms = [];
    const splitted = formula.replaceAll("-", "+-").split("+")
    for (let i = 0; i < splitted.length; i++) {
        const term = splitted[i];
        if (term === "" && i === 0) continue;
        const p = {};
        const sign = term.startsWith("-") ? -1 : 1;
        const body = sign === -1 ? term.slice(1) : term;
        p.sign = sign;
        if (body.includes("d")) {
            const parts = body.split("d");
            if (parts.length !== 2) {
                return null;
            }
            const count = parts[0] === "" ? 1 : Number(parts[0]);
            const sides = Number(parts[1]);
            if (!Number.isInteger(count) || count < 1 || count > 100 || !Number.isInteger(sides) || sides < 2) {
                return null;
            }
            p.count = count;
            p.sides = sides;
        } else {
            if (body === "" || !Number.isInteger(Number(body))) {
                return null;
            }
            p.value = Number(body);
        }
        terms.push(p);
    }
    return terms;
}

/* const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

console.log(same(parseFormula("d20"), [{ sign: 1, count: 1, sides: 20 }]));
console.log(same(parseFormula("2d6+3"), [{ sign: 1, count: 2, sides: 6 }, { sign: 1, value: 3 }]));
console.log(same(parseFormula("1d8-1"), [{ sign: 1, count: 1, sides: 8 }, { sign: -1, value: 1 }]));
console.log(parseFormula("2x6") === null);
console.log(parseFormula("3d") === null);
console.log(parseFormula("0d6") === null);
console.log(parseFormula("2.5d6") === null);
console.log(parseFormula("") === null);
console.log(same(parseFormula("-1d20"), [{ sign: -1, count: 1, sides: 20 }]));  //минус в начале
console.log(parseFormula("1dfkfk") === null); //мусор
console.log(parseFormula("1d20+") === null); //плюс в конце
console.log(parseFormula("10000d3") === null); */

function rollDie(sides) {
    const roll = Math.floor(Math.random() * sides) + 1;
    return roll;
}

function rollTerm(term) {
    const rolls = [];
    let total = 0
    if (term.value !== undefined) {
        const subtotal = term.value * term.sign;
        return { ...term, subtotal: subtotal };
    } else {
        for (let i = 0; i < term.count; i++) {
            const roll = rollDie(term.sides);
            rolls.push(roll);
            total += roll;
        }
        const subtotal = term.sign * total;
        return { ...term, rolls: rolls, subtotal: subtotal };
    }
}

function totalOf(results) {
    return results.reduce((sum, r) => sum + r.subtotal, 0);
}

function formatResult(r) {
    const signChar = r.sign === 1 ? "+" : "-";
    if (r.sides !== undefined) {
        return `${signChar}${r.count}d${r.sides}: [${r.rolls.join(", ")}] = ${Math.abs(r.subtotal)}`;
    } else {
        return `${signChar}${r.value}`;
    }
}

/* const fake = [
    { sign: 1, count: 2, sides: 6, rolls: [3, 5], subtotal: 8 },
    { sign: -1, value: 2, rolls: [], subtotal: -2 },
];
console.log(totalOf(fake) === 6);
console.log(formatResult(fake[0]) === "+2d6: [3, 5] = 8");
console.log(formatResult(fake[1]) === "-2");

const r = rollTerm({ sign: 1, count: 3, sides: 6 });
console.log(r.rolls.length === 3 && r.rolls.every((x) => x >= 1 && x <= 6)); */

const terms = parseFormula(formula);
if (terms === null) {
    console.log(`Ошибка. Возможно, вы неправильно ввели формулу, недописали ее или число слишком большое. Не ставьте пробелы между символами.`);
    process.exit(1);
}

const results = terms.map(rollTerm);
console.log(`Формула: ${formula}`);
console.log(results.map(formatResult).join("\n"));
console.log(`Итого: ${totalOf(results)}`);