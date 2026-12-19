let name:string="Rono"
console.log(name)
let age:number=23
console.log(age)
let isStudent:boolean=true
console.log(isStudent)
let arry:number[]=[1,2,3,4,5]
console.log(arry)
arry.push(8)
console.log(arry)
let data:any=21
console.log(data)
data="Rono"
console.log(data)
let value:undefined=undefined
console.log(value)
let value1:null=null
console.log(value1)
let club="Hala Madrid"

function student(name:string,age:number):void{
console.log(name,age)
}
student("Rono",23)

// function Student():never{
// throw new Error("This is an error")
// // }
// Student()
function mult(num:number):string{
  return (num*2).toString()
}
console.log(mult(5))

function getAge(num:number):number{
  return (num*2)
}
console.log(getAge(5))
function introduce(name:string,age?:number){
console.log(name,age)
}
console.log("Rono");
function defaultParameter(name:string,age:number=41){
    console.log(name,age);
    
}
defaultParameter("Rono",1);

let multiply:(num1:number,num2:number)=>number

multiply=(num1,num2)=>{
    return num1*num2
}
console.log(multiply(5,6))
type employ={
    name:string;
   readonly age:number;
    result:boolean;
    email?:string;

}
const user1:employ={
    name:"Rono",
    age:23,
    result:true,
    email:"rono@example.com"
}
const user2:employ={
    name:"Messi",
    age:3,
    result:true,
   
}
const company:{
    name:string;
    place:string;
}={
    name:"Bridgeon",
    place:"Bangladesh"
}
user1.name="felix"
user1.name="felix"
user2.result=false
console.log(user1,user2,company)

interface Bike {
    name:string;
    price:number;
}
interface Car extends Bike{
    model:string;
}
const Car={
    name:"BMW",
    price:100000,
    model:"X5"
}
console.log(Car)