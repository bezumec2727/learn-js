console.log(Array.from({ length: 3 }));
console.log(Array.from({ length: 3 }, () => 7));
console.log(Array.from({ length: 3 }, () => Math.floor(Math.random() * 20) + 1));
console.log(Array.from({ length: 5 }, (_, i) => i));