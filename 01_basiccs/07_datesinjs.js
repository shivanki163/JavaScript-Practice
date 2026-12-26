// Dates
// let myDate = new Date()
// console.log(myDate);   // 2026-12-26T11:54:56.839Z

// console.log(myDate.toString());          //Sat Dec 26 2026 17:26:51 GMT+0530 (India Standard Time)
// console.log(myDate.toDateString());      //Sat Dec 26 2026

// console.log(myDate.toLocaleString());    // 26/12/2026, 5:30:59 pm
// console.log(typeof myDate);              // object

// let myCreatedDate = new Date(2023,0,23)
// console.log(myCreatedDate.toDateString());   //Mon Jan 23 2023

// let mycreateddate = new Date(2023, 0, 23, 5, 3)
// console.log(mycreateddate.toLocaleDateString());   // 23/1/2023

// let mycreateddate = new Date("01-14-2023");    Date ko string format mein create karna

// let myTimeStamp = Date.now()
// console.log(myTimeStamp);     // 1798286875905          JavaScript timestamps milliseconds mein deta hai.
// console.log(mycreateddate)    // 2023-01-13T18:30:00.000Z+

// console.log(mycreateddate.getTime());     // 1673634600000 ms
// console.log(Date.now());    // 1798288354502 ms

console.log(Math.floor(Date.now()/1000));    //  1798288453 second   Milliseconds ko seconds mein convert karna

let newDate = new Date()
console.log(newDate);
console.log(newDate.getMonth() + 1);
console.log(newDate.getDay());

console.log(newDate.toLocaleDateString('default', {
    weekday: "long"
}));                                                             // Saturday

console.log(newDate.toLocaleDateString('default', {
    weekday: "short"
}));                                                             // Sat

console.log(newDate.toLocaleDateString('default', {
    weekday: "narrow"
}));                                                             // S