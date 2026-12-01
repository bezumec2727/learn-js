for (let i = 0; i < 3; i++) {
    console.log(i);  
  }
  
  let total = 0;
  for (let i = 1; i <= 4; i++) {
    total += i; 
  }
  console.log(total);
  
  let n = 10;
  while (n > 1) {
    n = Math.floor(n / 2);
  }
  console.log(n);
  
  for (const ch of "d20") {
    console.log(ch);
  }
  
  for (let i = 0; i < 10; i++) {
    if (i % 2 === 0) continue;
    if (i > 6) break;
    console.log(i);
  }
  
  let k = 0;
  while (k < 3) {
    k++;
  }
  console.log(k);
  
  for (let i = 3; i > 0; i--) console.log(`${i}...`);

/*
  0
  1
  2
  10
  1
  d
  2
  0
  1
  3
  5
  3
  3...
  2...
  1... */