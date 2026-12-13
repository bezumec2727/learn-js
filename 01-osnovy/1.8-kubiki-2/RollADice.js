const formula = process.argv[2];
console.log("Формула:", formula);

function parseFormula(formula) {
    if (!formula) {
        return null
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

const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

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
console.log(parseFormula("10000d3") === null);



