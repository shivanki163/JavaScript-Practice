// const score = 400;
// console.log(score);
// const balance = new Number(100);
// console.log(balance);

// console.timeLog(balance.toString().length);
// console.log(balance.toFixed(2));

// const otherNumber = 123.8979

// console.log(otherNumber.toPrecision(3));  // 124

// const ootherNumber = 1123.8979

// console.log(ootherNumber.toPrecision(3));  // 1.12e +3
// console.log(ootherNumber.toPrecision(4));   // 1124

// const hundreds = 1000000;
// console.log(hundreds.toLocaleString('en-IN'));   // 10,00,00


//  ++++++++++++++++++++MATHS++++++++++++++++++

// console.log(Math);        // Object [Math] {}

// console.log(Math.abs(-4))       // 4
// console.log(Math.round(4.9));  // 5
// console.log(Math.ceil(4.2));    // 5
// console.log(Math.floor(4.2));   // 4
// console.log(Math.min(4,3,2,1,6)); // 1

console.log(Math.random());   // its value lies between 0 and 1 
console.log(Math.random() * 10);   // kuch bhi random value decimal m 
console.log((Math.random() * 10) + 1);
console.log(Math.floor(Math.random() * 10) + 1);   // 10 ya kuch bhi  int value floor value 

const min = 10;
const max = 20;

// we have to print no.'s between 10 and 20
console.log(Math.floor(Math.random() * (max - min + 1)) + min);    //random int value 
