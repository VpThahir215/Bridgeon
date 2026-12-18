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
user2.result = false;
console.log(user1, user2, company);
//# sourceMappingURL=index.js.map