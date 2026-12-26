// array

const myArr = [0, 1, 2, 3, 4, 5]
const myHeros = ["shaktiman", "nagraj"]

/* Javascript arrays are resizeable and can contain mix of datatypes
array copy operations shallow copy  whose properties share the same references 
deep copy do not share the same references
*/

// const myArr2 = new Array(1, 2, 3, 4, 5)
// console.log(myArr[1]); 

// Array Methods 

// myArr.push(6)    // add 6 in array
// // console.log(myArr);
// myArr.pop()     // remove last element

// myArr.unshift(9)     // starting m add hora h number 
// console.log(myArr);
// myArr.shift()       // removing that element 
// console.log(myArr);

// console.log(myArr.includes(9));     // array m 9 hai ya nhi h ?  false
// console.log(myArr.indexOf(9));           // index -1 kyuki 9 hai hi nhi array m 
// console.log(myArr);

// const newArr = myArr.join()
// console.log(myArr);
// console.log(newArr);

// slice , splice 

console.log("A ", myArr);           // A  [ 0, 1, 2, 3, 4, 5 ]
const myn1 = myArr.slice(1, 3)
console.log(myn1);                   // [ 1, 2 ]
console.log("B ",myArr)              // B  [ 0, 1, 2, 3, 4, 5 ]

const myn2 = myArr.splice(1, 3)
console.log("C ",myArr)            // C  [ 0, 4, 5 ]
console.log(myn2);                   // [ 1, 2, 3 ]