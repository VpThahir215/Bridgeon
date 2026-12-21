"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let name = "Rono";
console.log(name);
let age = 23;
console.log(age);
let isStudent = true;
console.log(isStudent);
let arry = [1, 2, 3, 4, 5];
console.log(arry);
arry.push(8);
console.log(arry);
let data = 21;
console.log(data);
data = "Rono";
console.log(data);
let value = undefined;
console.log(value);
let value1 = null;
console.log(value1);
let club = "Hala Madrid";
function student(name, age) {
    console.log(name, age);
}
student("Rono", 23);
// function Student():never{
// throw new Error("This is an error")
// // }
// Student()
function mult(num) {
    return (num * 2).toString();
}
console.log(mult(5));
function getAge(num) {
    return (num * 2);
}
console.log(getAge(5));
function introduce(name, age) {
    console.log(name, age);
}
console.log("Rono");
function defaultParameter(name, age = 41) {
    console.log(name, age);
}
defaultParameter("Rono", 1);
let multiply;
multiply = (num1, num2) => {
    return num1 * num2;
};
console.log(multiply(5, 6));
const user1 = {
    name: "Rono",
    age: 23,
    result: true,
    email: "rono@example.com"
};
const user2 = {
    name: "Messi",
    age: 3,
    result: true,
};
const company = {
    name: "Bridgeon",
    place: "Bangladesh"
};
user1.name = "felix";
user1.name = "felix";
user2.result = false;
console.log(user1, user2, company);
const Car = {
    name: "BMW",
    price: 100000,
    model: "X5"
};
console.log(Car);
const phone = {
    name: "iPhone",
    price: 999,
    color: "Black"
};
console.log(phone);
let val = true;
let price;
price = [999, true, "Black"];
console.log(price);
function display(value) {
    return value;
}
console.log(display("Rono"));
console.log(display(23));
console.log(display(true));
let degree1 = {
    name: "Skillllvercity",
    place: "Malappuram"
};
console.log(degree1);
let brazuka = {
    "size": 5,
    "color": 4
};
function add(value1, value2) {
    return value1 + value2;
}
console.log(add(5, 6));
let Result;
Result = 9;
console.log(Result);
let params = [5, 6];
console.log(params);
class Bike {
    property;
    price;
    constructor(property, price) {
        this.property = property;
        this.price = price;
    }
}
let Bike1 = new Bike("Himalayan", 2500);
Bike1.property = "Himalayn 450";
console.log(Bike1);
class SportsBike {
    start() {
        console.log("Bike Started..");
    }
}
class SportsCar {
    start() {
        console.log("Car Started..");
    }
}
function operate(vichle) {
    if (vichle instanceof SportsBike) {
        vichle.start();
    }
    else {
        vichle.start();
    }
}
const fortunor = new SportsCar;
const Himalayan450 = new SportsBike;
operate(Himalayan450);
function isString(value) {
    return typeof value === "string";
}
function displayOne(value) {
    if (isString(value)) {
        console.log(value.toUpperCase());
    }
    else {
        console.log(value * 2);
    }
}
displayOne("hello");
// display(10);
//# sourceMappingURL=index.js.map