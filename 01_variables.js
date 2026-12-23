const accountId = 144553
let accountEmail = "shivanki788@gmail.com"
var accountPassword = "12345"
accountCity = "Jaipur"
let accountState;     // undefine
//accountId = 2    // not allowed 

accountEmail = "shsh@gmail.com";
accountPassword = "5678";
accountCity = "Delhi";

console.log(accountId);
console.table([accountId, accountEmail, accountPassword, accountCity, accountState]);

/*
prefer not to use var because of issue in block scope and functional scope.
*/