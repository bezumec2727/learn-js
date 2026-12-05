let sum = Number(0);
let total = Number(0);
let min = Infinity;
let roll = Number(0);

/* function count(roll) {
  const onDesk = [];
  onDesk.push(roll);
  console.log(onDesk);
  return onDesk;
} */

function d6() {
  roll = Math.floor(Math.random() * 6) + 1;
  return roll;
}

function rollStat() {
  for (let i = 0; i < 4; i++) {
    d6(roll);
    sum += roll;
    if (roll < min) min = roll;
    /* count(roll);
    console.log(`Пул бросков: ${onDesk}`); */
  }
  sum = sum - min;
  total += sum;
  min = Infinity;
  return sum;
}

function sixStats() {
  const stat = [];
  for (let p = 0; p < 6; p++) {
    rollStat();
    stat.push(sum);
    sum = 0;
  }  
  if (total < 70) {
    console.log ("Слабые броски, переброс...");
    total = 0;
    sixStats()
  } else {
    console.log(stat);
  }
  return stat;
}

sixStats()

