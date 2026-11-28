console.log(Boolean(0)); // false
console.log(Boolean("0")); //true
console.log(Boolean("")); //false
console.log(Boolean(" ")); // true
console.log(Boolean([])); //true
console.log(Boolean(null)); //false
console.log(Boolean(NaN)); //false

const hp = 0;
console.log(hp || 10);  // 10
console.log(hp ?? 10); // 0
console.log(true && "дверь открыта"); //true дверь открыта (оказалось просто дверь открыта)
console.log(false && "дверь открыта"); //false дверь открыта (оказалось просто false)
console.log(!!"гоблин"); //гоблин (оказалось: true)

const roll = 15;
console.log(roll >= 10 ? "успех" : "провал"); //успех

if (roll > 18) {
  console.log("A");
} else if (roll > 10) {
  console.log("B");
} else {
  console.log("C");
}
//B