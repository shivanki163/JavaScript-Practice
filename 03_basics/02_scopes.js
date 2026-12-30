// var c = 300
 // scope ke bahar global aur scope ke andar local 
//  if (true) {
//     let a = 10
//     const b = 20
//     var c = 30    // o/p 30 ayega bahar var c declare krne se kuch fark ni padega jo scope ke andar value denge vahi print hogi
// }
// console.log(a);
// console.log(b);
// console.log(c);

// global wala console global value print krega aur local wala local value mtlb scope wala scole value aur global global wala 
let a = 300
if (true) {
    let a = 10
    const b = 20
    console.log("INNER: ", a);    // 10
}
console.log(a);          // 300
// console.log(b);
// console.log(c);

// for(let i = 0; i < Array.length; i++)
// {
//     const element = array[i];
// }