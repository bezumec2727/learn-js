const formula = process.argv[2];
console.log("Формула:", formula);

console.log(formula.replaceAll("-", "+-").split("+"))

function parseFormula(formula) {
    const splitted = formula.replaceAll("-", "+-").split("+")
        for (const i of splitted) {
            const p = {};
            if (i.includes("-")) {
                p.sign = -1
            } else {
                p.sign = 1
            }
            if (i.includes("d")) {
                const ii = [i.split("d")];
                if ("0123456789".includes(i[0])) {
                    p.count = ii[0];
                    p.sides = ii[1];
                } else {
                    p.count = 1
                    p.sides = ii[0];
                }
            } else {
                const ii = i.replaceAll("-", "");
                p.bonus = ii
            }
            console.log(p)
        }
}

parseFormula(formula)

