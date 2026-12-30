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
console.log(loginUserMessage())
console.log(loginUserMessage("Shivanki"))     // aise bhi likh sakte h shivanki sam ko overwrite 
