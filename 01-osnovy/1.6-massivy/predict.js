const party = ["Хэлли", "Торин", "Мира"];
console.log(party.length); // 3
console.log(party[0]); // Хэлли
console.log(party[3]); // undefined
console.log(party.at(-1)); // Мира

party.push("Гром");
console.log(party.length); // 4
const last = party.pop(); 
console.log(last); // Гром
console.log(party.includes("Торин")); // true
console.log(party.indexOf("Гоблин")); // false, оказалось -1
console.log(party.join(", ")); // Хэлли, Торин, Мира, Гром, оказалось без грома

const rolls = [4, 17, 9, 20, 1];
console.log(rolls.map((r) => r + 2)); // 6, 19, 11, 22, 3
console.log(rolls.filter((r) => r >= 10)); // 17, 20
console.log(rolls.find((r) => r > 10)); // 17
console.log(rolls.reduce((sum, r) => sum + r, 0));  // 51
console.log(Math.max(...rolls)); // //20
console.log([10, 9, 1, 100].sort()); // 1, 10, 100, 9 
console.log([10, 9, 1, 100].sort((a, b) => a - b)); // 1, 9, 10, 100
console.log(rolls); //4, 17, 9, 20, 1