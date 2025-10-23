let user = {
    name: "Mohamed",
    age: 29,
    sayHello: function () {
        return 'Hello ' + this.name
    }
}


console.log(user.name)
console.log(user.age)
console.log(user.sayHello())



const car = new Object();

car.name = "E200"
car.brand = "Mercedes";

console.log(car)

///////////////////////////////////////////////////////////////////

var PersonFn = function (name, age, gender) {
    this.name = name;
    this.age = age;
    this.gender = gender
}


var personOneFn = new PersonFn("Ali", 40, "Male");
console.log(personOneFn)


class Person {
    constructor(name, age, gender) {
        this.name = name
        this.age = age
        this.gender = gender
    }
}

var personOne = new Person('Nour', 2, "Female");
console.log(personOne)

class Employee extends Person {
    constructor(name, age, gender, title, id) {
        super(name, age, gender)
        this.title = title
        this.id = id
    }
}

var employeeOne = new Employee("Wael", 32, "Male", "Doctor", 12)

console.log(employeeOne);

var username = new String('test');
console.log(username)


String.prototype.getFullName = (firstName, lastName) => firstName + lastName

console.log("".getFullName("Mohamed ", "Ahmed"))
