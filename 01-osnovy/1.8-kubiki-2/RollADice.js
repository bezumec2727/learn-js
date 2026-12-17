if (require.main === module) {

    const formula = process.argv[2];
    const mode = process.argv[3];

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

    function rollDie(sides) {
        const roll = Math.floor(Math.random() * sides) + 1;
        return roll;
    }

    function rollTerm(term, mode) {
        if (term.value !== undefined) {
            const subtotal = term.value * term.sign;
            return { ...term, subtotal: subtotal };
        }
        if (mode !== undefined && term.count === 1 && term.sides === 20) {
            const rolls = [rollDie(20), rollDie(20)];
            const kept = mode === "adv" ? Math.max(...rolls) : Math.min(...rolls);
            return { ...term, rolls, kept, subtotal: term.sign * kept, mode: mode };
        } else {
            const rolls = [];
            let total = 0;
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
        const adv = r.mode === "adv" ? "преимущество" : "помеха";
        if (r.kept !== undefined) {
            return `${signChar}${r.count}d${r.sides} (${adv}): [${r.rolls.join(", ")}] = ${Math.abs(r.kept)}`;
        } else if (r.value !== undefined) {
            return `${signChar}${r.value}`;
        } else {
            return `${signChar}${r.count}d${r.sides}: [${r.rolls.join(", ")}] = ${Math.abs(r.subtotal)}`;
        }
    }

    function runTest() {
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

        const fake = [
            { sign: 1, count: 2, sides: 6, rolls: [3, 5], subtotal: 8 },
            { sign: -1, value: 2, rolls: [], subtotal: -2 },
        ];
        console.log(totalOf(fake) === 6);
        console.log(formatResult(fake[0]) === "+2d6: [3, 5] = 8");
        console.log(formatResult(fake[1]) === "-2");

        const r = rollTerm({ sign: 1, count: 3, sides: 6 });
        console.log(r.rolls.length === 3 && r.rolls.every((x) => x >= 1 && x <= 6));

        const fakeAdv = [
            { sign: 1, count: 1, sides: 20, rolls: [3, 5], kept: 5, subtotal: 5, mode: "adv" },
            { sign: -1, value: 2, rolls: [], subtotal: -2 },
        ]
        console.log(totalOf(fakeAdv) === 3);
        console.log(formatResult(fakeAdv[0]) === "+1d20 (преимущество): [3, 5] = 5");
    }


    if (process.argv[2] === "--test") {
        runTest();
        process.exit(0);
    }

    const terms = parseFormula(formula);
    if (terms === null) {
        console.log(`Неверная формула: ${formula}. Пример: 2d6+1d4-2. Не больше 100 бросков, без пробелов, без знаков в конце.`);
        process.exit(1);
    }

    if (mode !== undefined && mode !== "dis" && mode !== "adv") {
        console.log(`Неизвестный режим: ${mode}. Можно: adv или dis`);
        process.exit(1);
    } else {
        const results = terms.map((t) => rollTerm(t, mode));
        console.log(`Формула: ${formula}`);
        console.log(results.map(formatResult).join("\n"));
        console.log(`Итого: ${totalOf(results)}`);
    }

    module.exports = { parseFormula, rollTerm, totalOf };
}