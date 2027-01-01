// Immediately Invoked Function Expressions (IIFE)

(function chai() {
    // named IIFE
    console.log(`DB Connected`);      // DB Connected 
})();                                 // use semicolon to end this loop 

(function aurcode(){
    console.log(`Db Connected two`)        
})();
// chai()

( (name) => {
    console.log(`DB Connected two ${name}`);
})('Shivanki')                 // argument 

