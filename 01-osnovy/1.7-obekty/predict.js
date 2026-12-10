const hero = { name: "Хэлли", cls: "бард", hp: 10 };
console.log(hero.name); // Хэлли
console.log(hero["cls"]); // бард
const key = "hp"; 
console.log(hero[key]); //10
console.log(hero.key); //undefined
console.log(hero.level); //undefined
hero.level = 3; 
console.log(Object.keys(hero)); // name, cls, hp, level

let a = 5; 
let b = a;
b += 1;
console.log(a, b); // 5, 6

const h1 = { hp: 10 };
const h2 = h1;
h2.hp -= 4;
console.log(h1.hp); // 6

const h3 = { ...h1 };
h3.hp = 99;
console.log(h1.hp); // 6

// console.log({ hp: 6 } === { hp: 6 });  //false
console.log(h1 === h2); // true

const party = [{ name: "Торин", hp: 12 }, { name: "Мира", hp: 8 }];
console.log(party[1].name); // Мира
console.log(party.map((p) => p.hp)); // 12, 8

const copy = [...party];
copy[0].hp = 0;
console.log(party[0].hp); // 12  оказалось 0

function heal(target) {
  target.hp += 5;
}
heal(h1);
console.log(h1.hp); //11

const { name, hp } = hero;
console.log(`${name}: ${hp}`); //undefined оказалось Хэлли: 0
console.log(hero.weapon?.damage); //undefined