// console.log("S");
// console.log("H");
// console.log("I");
// console.log("V");
// console.log("A");
// console.log("N");
// console.log("K");
// console.log("I");

function sayMyName()
{
    console.log("S");
    console.log("H");
    console.log("I");
    console.log("V");
    console.log("A");
    console.log("N");
    console.log("K");
    console.log("I");
}

// sayMyName() // function call or reference / execute 

// function addTwoNumbers(number1, number2)    // number1 and number2 are parameters
// {
//     console.log(number1 + number2);
// }
// addTwoNumbers(3,4);         // 7    // 3 and 4 are arguments 
// addTwoNumbers(3, "4");     // 34
// addTwoNumbers(3,null);     // 3

// const result = addTwoNumbers(3,5);
// console.log(result);      // 8 undefined 

function addTwoNumbers(number1, number2){
    let result = number1 + number2;
    // return result;
    // console.log("Shivanki")            // return ke baad ham function m kuch bhi likhenge vo execute ni hoga return se phle likh sakte h
    return number1 + number2; 
}   

const result = addTwoNumbers(3, 5)
// console.log("Result: ", result);    // 8

function loginUserMessage(username)          // username = "Sam" aise bhi likh sakte h
{
    if(username === undefined)              // ! undefined 
    {
        console.log("Please enter a username");
        return 
    }
    return `${username} just logged in`;
}

//loginUserMessage("Shivanki")     // kuch bhi print ni hoga 

// console.log(loginUserMessage("Shivanki"))       // Shivanki just logged in
// console.log(loginUserMessage())
// console.log(loginUserMessage("Shivanki"))     // aise bhi likh sakte h shivanki sam ko overwrite 

// function calculateCartPrice(num1) {    
//     return num1
// }

// console.log(calculateCartPrice(200, 300, 400));    // 200

// function calculateCartPrice(...num1) {     // ... rest operator or spread operator depend on use ki kab spread kehna h aur kab rest abhi rest h 
//     return num1
// }
// console.log(calculateCartPrice(200, 300, 400));     // [ 200, 300, 400 ] array aya 

function calculateCartPrice(val1, val2, ...num1) {    
    return num1
}

// console.log(calculateCartPrice(200, 300, 400, 500));    // [ 400, 500 ] kyuki val1 m 200 gya, val2 m 300, aur baki sb num1 

const user = {
    username: "shivanki",
    price: 199
}

function handleObject(anyObject)
{
    console.log(`username is ${anyObject.username} and price is ${anyObject.price}`);
}

// handleObject(user);       // username is shivanki and price is 199
// in object form 
handleObject({
    username: "sam",
    price: 399
})                               // username is sam and price is 399

// in array form 
const myNewArray = [200, 400, 600]
function returnSecondValue(getArray)
{
    return getArray[0];
}
// console.log(returnSecondValue(myNewArray));     // 200
console.log(returnSecondValue([200, 400, 500, 1000]));     // 200

