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

type mobile={
    name:string;
    price:number;
}
type tablet=mobile & {
    color:string;
}

const phone:tablet={
    name:"iPhone",
    price:999,
    color:"Black"
}

console.log(phone)
type focuse=boolean | number
let val:focuse=true
interface focuse2{name:boolean | number}


let price:[number,boolean,string];
price=[999,true,"Black"];
console.log(price)

function display<T extends number |boolean |string>(value:T):T{
    return value
}

console.log(display<string>("Rono"))
console.log(display<number>(23))
console.log(display<boolean>(true))


type college={
    name:string;
    place:string;
    distikt:string;
    state:string;
}
type degree=Pick<college,"name" | "place">
let degree1:degree={
    name:"Skillllvercity",
    place:"Malappuram"
}
console.log(degree1)

type Ball=Record<string,number>
let brazuka:Ball={
    "size":5,
    "color":4
}

function add(value1:number,value2:number):number{
    return value1 + value2;
}
console.log(add(5,6))   
let Result:ReturnType<typeof add>
Result=9
console.log(Result)

type addParams=Parameters<typeof add>
let params:addParams=[5,6]
console.log(params)


class Bike{
     property:string;
    price:number
    constructor(property:string,price:number){
        this.property=property;
        this.price=price;
    }
}
let Bike1= new Bike ("Himalayan",2500)
Bike1.property="Himalayn 450"
console.log(Bike1)

class SportsBike{
    start(){
        console.log("Bike Started..");
        
    }
}

class SportsCar{
    start(){
        console.log("Car Started..");
        
    }
}

function operate(vichle:SportsBike|SportsCar){
       if(vichle instanceof SportsBike){
        vichle.start()
       }else{
        vichle.start()
       }
}
const fortunor=new SportsCar
const Himalayan450=new SportsBike
operate(Himalayan450)

function isString(value:unknown): value is string{
    return typeof value==="string"
}

function displayOne(value: string | number) {
    if (isString(value)) {
        console.log(value.toUpperCase());
    } else {
        console.log(value * 2);
    }
}

displayOne("hello");
// display(10);
