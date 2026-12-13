const formula = process.argv[2];
console.log("Формула:", formula);

function parseFormula(formula) {
    if (!formula) {
        return null
    }
    const terms = [];
    const splitted = formula.replaceAll("-", "+-").split("+")
    for (const i of splitted) {
        const p = {};
        const sign = i.startsWith("-") ? -1 : 1;
        const body = sign === -1 ? i.slice(1) : i;
        p.sign = sign;
        if (body.includes("d")) {
            const parts = body.split("d");
            if (parts.length !== 2) {
                return null;
            }
            const count = parts[0] === "" ? 1 : Number(parts[0]);
            const sides = Number(parts[1]);
            if (!Number.isInteger(count) || count < 1 || !Number.isInteger(sides) || sides < 2) {
                return null;
            }
            p.count = Number(count);
            p.sides = Number(sides);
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

console.log(parseFormula(formula))

const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

console.log(same(parseFormula("d20"), [{ sign: 1, count: 1, sides: 20 }]));
console.log(same(parseFormula("2d6+3"), [{ sign: 1, count: 2, sides: 6 }, { sign: 1, value: 3 }]));
console.log(same(parseFormula("1d8-1"), [{ sign: 1, count: 1, sides: 8 }, { sign: -1, value: 1 }]));
console.log(parseFormula("2x6") === null);
console.log(parseFormula("3d") === null);
console.log(parseFormula("0d6") === null);
console.log(parseFormula("2.5d6") === null);
console.log(parseFormula("") === null);

