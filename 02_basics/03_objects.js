// singleton

// object literals

const mySym = Symbol("key1")
//Object.create // constructor 
const JsUser = {
    name: "Shivanki",  
    "full name": "Shivanki Singhal",          // we cant access this value using dot    we can access this only using []
    [mySym]: "mykey",
    age: 18, 
    location: "Jaipur",
    email: "shivanki@gmail.com",
    isLoggedIn: false,
    lastLoginDays: ["Monday", "Saturday"]
}

// console.log(JsUser.email);
// console.log(JsUser["email"]);
// console.log(JsUser["full name"]); 
// console.log(JsUser.mySym);             // mykey  // incorrect  way
//console.log(typeof JsUser.mySym);      // string
//console.log(JsUser[mySym]);            // correct way
JsUser.email = "shivanki7@gmail.com"
//Object.freeze(JsUser)            // aage ham kuch bhi cahnge krna chahayege vo ni hoga 
JsUser.email = "shivanki8@gmail.com"
//console.log(JsUser);

JsUser.greeting = function(){
    console.log("Hello Js user");
}
//console.log(JsUser.greeting);    // undefined
//console.log(JsUser.greeting());   // error it is not a proper function   
/* ab hamne object freeze hata diya */
//console.log(JsUser.greeting); // [Function (anonymous)]


JsUser.greetingTwo = function(){
    console.log(`Hello Js user, ${this.name}`);
}
console.log(JsUser.greeting());       // Hello Js user undefined
console.log(JsUser.greetingTwo());     //Hello Js user, Shivanki   undefined