const user = {
    username: "shivanki",
    price: 999,
    welcomeMessage: function(){
        console.log(`${this.username} , welcome to website`);
        console.log(this);
    }
}

// user.welcomeMessage()
// user.username = "sam"
// user.welcomeMessage()

// console.log(this);        // empty {}

// function chai()
// {
//     let username = "shivanki"
//     console.log(this.username);
// }
// chai()     // o/p undefined 

// const chai = function()
// {
//     let username = "shivanki"
//     console.log(this.username);
// }
// chai()         // o/p undefined 


const chai = () => 
{
    let username = "shivanki"
    console.log(this.username);     // console.log(this);  // o/p {} empty
}
// chai()      // undefined 

// const addTwo = (num1, num2) => {
//     return num1 + num2
//}


// in explict use return keyword and in implict don't use return keyword
// const addTwo = (num1, num2) => num1 + num2              // implict 

const addTwo = (num1, num2) => (num1 + num2)               // implict   //7

// const addTwo = (num1, num2) => {username: "shivanki"}         // undefined 
console.log(addTwo(3,4));      // 7

// const myArray = [2, 5, 3, 7, 8]
// myArray.forEach()