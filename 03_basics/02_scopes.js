
// we have 3 keywords to declare a variable in js
/* 1.let , 2.const , 3.var  
we are not using var bcz it can be accessed outside the local scope and can be redeclared 
types of scope : global , block
values in global scope can be accessed in block scope but vice versa is not true*/

// var c = 300
 // scope ke bahar global aur scope ke andar local 
//  if (true) {
//     let a = 10
//     const b = 20
//     var c = 30    // o/p 30 ayega bahar var c declare krne se kuch fark ni padega jo scope ke andar value denge vahi print hogi
// }
// console.log(a); /* this will print that a is not declared*/
// console.log(b); /* this will print that b is not declared*/
// console.log(c); /*this will print the value of c bcz of var keyword */

// global wala console global value print krega aur local wala local value mtlb scope wala scole value aur global global wala 
let a = 300
if (true) {
    let a = 10
    const b = 20
//    console.log("INNER: ", a);    // 10
}
// console.log(a);          // 300
// console.log(b);
// console.log(c);

// for(let i = 0; i < Array.length; i++)
// {
//     const element = array[i];
// }


// nested scope 

function one()
{
    const username = "shivanki"

    function two()
    {
        const website = "youtube"
        console.log(username);
    }
    // console.log(website);

    two()
}

// one()

if(true)
{
    const username = "shivanki"
    if(username === "shivanki")
    {
        const website = " youtube"
        // console.log(username + website);
    }
    // console.log(website); error
}
// console.log(username);   error


// ++++++++++++++++++++++++ Interesting ++++++++++++++++++++++++++++


/* *************** Hoisting ****************************** */
/* JavaScript Hoisting refers to the process whereby the interpreter appears to move the declaration of functions, variables, classes, 
or imports to the top of their scope, prior to execution of the code.
*/

console.log(addone(5))
function addone(num)
{
    return num + 1
}
// addTwo(5)     error   Cannot access 'addTwo' before initialization
// addTwo(6) /* this is hoisting where we call the variable before the initialization*/
const addTwo = function(num)
{
    return num + 2
}
//addTwo(5)

