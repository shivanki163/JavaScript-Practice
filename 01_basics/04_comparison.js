// console.log(2>1)
// console.log(2>=1)
// console.log(2<1)
// console.log(2<=1)
// console.log(2==1)
// console.log(2!=1)

//console.log("2" > 1); // true  /*treating string as number returns true*/
//console.log("02" > 1); // true

/*javascript treat equality check ===  and comparisons > < <= >= differently

comparison treat null to a number 0 that's why 3rd console statement is true 0>=0 and first statement is false 0>0*/
console.log(null > 0);   // false
console.log(null == 0);  // false
console.log(null >= 0);  // true

// undefined always returns false when compared to any number

// === checks for equality of value but not type
console.log("2" === 2);  // false
console.log(2 === 2);   // true
// datatype change hote hi problem ho jata hai isliye === use karna chahiye