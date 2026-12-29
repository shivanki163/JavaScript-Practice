// const tinderUser = new Object()
const tinderUser = {}

tinderUser.id = "123abc"
tinderUser.name = "shivanki"
tinderUser.isLoggidIn = false

// console.log(tinderUser);         // {}

// const regularUser = {
//     email: "shivanki@gmail.com",
//     fullname: {
//         userfullname: {
//             firstname: "shivanki",
//             lastname: "singhal"
//         }
//     }
// }
// console.log(regularUser.fullname.userfullname);

const obj1 = {1: "a", 2: "b"}
const obj2 = {3: "c", 4: "d"}
const obj4 = {5: "c", 6: "d"}
// const obj3 = {obj1, obj2}

//const obj3 = Object.assign({}, obj1, obj2, obj4)    // {} empty object
//console.log(obj3);

const obj3 = {...obj1, ...obj2}            // we can also use this spread method instead of empty object
// console.log(obj3);
// { '1': 'a', '2': 'b', '3': 'c', '4': 'd' }   same output from same two methods 

const users = [
    // {
    //     id: 1,
    //     email: "s@gmail.com"
    // },
    // {  ...
    // },
    // {  ...
    // },
]

// users[1].email
// console.log(tinderUser);            // { id: '123abc', name: 'shivanki', isLoggidIn: false }

// console.log(Object.keys(tinderUser));    // [ 'id', 'name', 'isLoggidIn' ]
// console.log(Object.values(tinderUser));    // [ '123abc', 'shivanki', false ]
// console.log(Object.entries(tinderUser));    // [ [ 'id', '123abc' ], [ 'name', 'shivanki' ], [ 'isLoggidIn', false ] ]

// console.log(tinderUser.hasOwnProperty('isLogged'));   // false


const course = {
    coursename: "js in hindi",
    price: "999",
    courseInstructor: "hitesh"
}
// course.courseInstructor
const {courseInstructor: instructor} = course
console.log(instructor)

// const navbar = ({company}) => {

// }
// navbar(company = "hitesh")        // destructuring 


// api keys 
// in object form
// {
//     "name": "shivanki",
//     "coursename": "js in hindi",
//     "price": "free"
// }
// in array form
// [
//     {},
//     {},
//     {}
// ]

