console.log("Hello, World!");
console.log("This is a JavaScript file.");
console.log(1<2);


var car = ['Toyota', 'Honda', 'Ford'];

console.log(car[0]); // Output: Toyota
console.log(car[1]); // Output: Honda
console.log(car[2]); // Output: Ford


for(var i =0; i <car.length; i++){

    console.log(car[i],car.length);
}

var person={};
person.name = "John";
person.age = 30;
person.city = "New York";

person.helloworld= function(a) {
    console.log(a);
};

console.log(typeof(person.name)); // Output: string
console.log(person.age); // Output: 30
console.log(person.city); // Output: New York
console.log(person.helloworld("abdi")); // Output: abdi
// referncess error
//console.log(username);
// try {
//   let a = b; // ReferenceError
// } catch (error) {
//   console.log(error.name);    // ReferenceError
//   console.log(error.message); // b is not defined
//   console.log(error.stack);   // Stack trace
// }


function withDefaultParams(number) {
    console.log('Result:', number * number)
}
withDefaultParams(); // Output: Result: 100
let {PI}=Math;
console.log(PI); // Output: 3.141592653589793
PI=3.14;
console.log(PI); // Output: 3.14
PI===Math.PI; // Output: false



const fruits = ['kiwi','mango','apple','pear'];
function appendIndex(fruit, index) {
    console.log(`${index}. ${fruit}`)
}
fruits.forEach(appendIndex);


const names = ['Alice', 'Bob', 'Charlie'];
function great(name,hello){
    console.log(`Hello, ${name}! ${hello}`);
}
names.forEach(great);

function add(val){
    return val +5;
}
module.exports = add;


if(true){

const dishData = [
    { name: 'Italian pasta', price: 9.55 },
    { name: 'Rice with veggies', price: 8.65 },
    { name: 'Chicken with potatoes', price: 15.55 },
    { name: 'Vegetarian Pizza', price: 6.45 }
]
}



