// ES 6

import sayHello, { x, y } from "./main2.js";

function greet(name) {
    return `Hello, ${name}!`;
}

var greet2 = function (name) {
    return 'Hello, ' + name + '!';
}

console.log(greet('World'));
console.log(greet2('World'));


var greet3 = (name) => `Hello, ${name}!`

console.log(greet3('Arrow Function'));

// 1
var testing = () => {
    return "Testing arrow function";
}
console.log(testing());


// 2
var testing2 = _ => "Testing arrow function 2";
console.log(testing2());


/***************************** This keyword ************************************/
function greet4() {
    console.log(this);
}
greet4() // window object

var greet5 = () => console.log(this);

greet5()  // window object


var my_btn = document.getElementById('myBtn');

my_btn.addEventListener('click', greet4)  // button object
my_btn.addEventListener('click', greet5)  // window object


/***************************** destructing ************************************/
var people = ['John', 'Doe', 'Jane'];

// var person1 = people[0];
// var person2 = people[1];
// var person3 = people[2];

var [person1, , person3] = people;

console.log(person1);
console.log(person3);


var person = {
    name: 'John',
    age: 30,
    city: 'New York'
};

// var name = person.name;
// var age = person.age;
// var city = person.city;

var { age: userAge, city } = person;

console.log(userAge);
// console.log(age); // Error: age is not defined
console.log(city);

/***************************** Spreads operator ************************************/
var numbers = [12, 45, 415, 4, 54, 8, 485, 4];
console.log(numbers);
console.log(...numbers);
console.log(Math.max(...numbers));


var sum = function (...y) {

    // var result = x;

    // for (let index = 0; index < y.length; index++) {
    //     result += y[index];
    // }
    // console.log(result);
    // console.log(x)
    // console.log(y)

    console.log(y.reduce((acc, curr, index) => {
        console.log(acc);
        console.log(curr);
        console.log(index);
        console.log("*****");
        return acc * curr;
    }));
};

sum(4, 8, 7, 2);


for (const number of numbers) {
    console.log(number);
}


// Create Target Object
const person12 = {
    firstName: "John",
    lastName: "Doe",
    age: 50,
    eyeColor: "blue"
};

// Create Source Object
const person22 = { firstName: "Anne", lastName: "Smith" };

console.log(person12);
console.log(person22);


// Assign Source to Target
Object.assign(person12, person22);


console.log(person12);
console.log(person22);


let text = "The rain in SPAIN stays mainly in the plain";
console.log(text.match(/ain/gi));


sayHello('mohamed')
console.log(x);
console.log(y);


const fruits = new Map([
    ["apples", 500],
    ["bananas", 300],
    [54, "erst"]
]);
console.log(fruits);
console.log(fruits.get('apples'));


const letters = new Set();

// Add Values to the Set
letters.add("a");
letters.add("b");
letters.add("c");


console.log(letters);

const letters2 = new Set([1, 2, 3, 4, 1, 2, 3, 4])
console.log(letters2);


const personNew = {
    firstName: "John",
    lastName: "Doe",
    age: 50,
    eyeColor: "blue"
};

let id = Symbol('id');
personNew[id] = 123;

console.log(personNew[id]);
console.log(personNew);
console.log(personNew.id);
