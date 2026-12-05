function double(x) {
    return x * 2;
  }
  console.log(double(4));
  
  function shout(x) {
    console.log(x * 2);
  }
  const r = shout(4);
  console.log(r);
  
  function greet(name = "путник") {
    return `Привет, ${name}!`;
  }
  console.log(greet());
  console.log(greet("Хэлли"));
  
  let hp = 10;
  function heal(amount) {
    let hp = 0;
    hp += amount;
    return hp;
  }
  console.log(heal(5));
  console.log(hp);
  
  const square = (n) => n * n;
  console.log(square(3) + square(4));
  
  function check(x) {
    if (x > 10) {
      return "много";
    }
    return "мало";
    console.log("эта строка");
  }
  console.log(check(15));
  console.log(check(3));
  
  console.log(typeof double);

  //8
  //8
  //undefined
 //Привет, путник!
  //Привет, Хэлли!
 // 5
 //10
 // 25
  //много
 // мало
 // function