// Primitive data types
// 7 types : String, Number, Boolean, Null, Undefined, Symbol, BigInt

//Javascript is a dynamically typed language, JavaScript mein hume variable ka data type declare karne ki zarurat nahi hoti. 
// JavaScript automatically runtime par data type identify kar leta hai.

// Reference data types / non primitive data types
// Array, objects, function

const score = 100 
const scoreValue = 100.3
const isLoggedIn = false 
const outsideTemp = null
let userEmail; // undefined     aise bhi likh sakte h let userEmail = undefined

const id = Symbol('123')
const anotherId = Symbol('123')
console.log(id === anotherId); // false

const bigNumber = 3456789012345635467738n

// array
const heros = ['shaktimaan', 'naagraj', 'doga']
let myobj = {
    name: "shivanki",
    age: 22,
}

// function
const myFunction = function() {
    console.log("hello world");
}


console.log(typeof bigNumber); // bigint

// undefined type - undefined
// null type - object
// boolean type - boolean
// number type - number
// string type - string
// object type - object
// function type - function
// symbol type - symbol

console.log(typeof myFunction); // function
console.log(typeof heros); // object

//+++++++++++++++++++++++++++++++++++++++++++++++

// Stack(Primitive) , Heap(Non Primitive)

let myYouTubeName = "shivankihehehecom"
let anotherName = myYouTubeName
anotherName = "chaiaurcode"

console.log(myYouTubeName);
console.log(anotherName);

let userOne = {
    email: "shivankigmail.com",
    upi: "shivankigmail@upi"
}

let userTwo = userOne

userTwo.email = "shivanki7gmail@.com"
console.log(userOne.email); // shivanki7gmail@.com
console.log(userTwo.email); // shivanki7gmail@.com