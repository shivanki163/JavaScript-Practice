const name = "shivanki"
const repoCount = 50

// console.log(name + repoCount + " Value"); //shivanki50 value

console.log(`Hello my name is ${name} and my repo count is ${repoCount}`); // Hello my name is shivanki and my repo count is 50

const gameName = new String('Shivanki-Singhal')
// console.log(typeof gameName); // object

// console.log(gameName[0]); // s
// console.log(gameName.__proto__); // {}

// console.log(gameName.length);  // 8

// console.log(gameName.toUpperCase());  // SHIVANKI
console.log(gameName.charAt(2));      // i
console.log(gameName.indexOf('v'));   // 3

const newString = gameName.substring(0,4)
console.log(newString);           // Shiv

const anotherString = gameName.slice(-15,4)
console.log(anotherString);  // hiv

const newStringOne = "   Shivanki   "
console.log(newStringOne);  //   Shivanki   
console.log(newStringOne.trim());  // Shivanki

const url = "https://shivanki.com/shivanki%20singhal";
console.log(url.replace('%20', '-')); // https://shivanki.com/shivanki-singhal

console.log(url.includes('shivanki'));  // true

console.log(gameName.split('-'));  // [ 'Shivanki', 'Singhal' ]