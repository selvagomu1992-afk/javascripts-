//Primitive Data Type
let Name ="Selvakumar";
console.log(typeof Name);

let Age = 32;
console.log(typeof Age);

let isStudent=true;
console.log(typeof isStudent);

let x;
console.log(typeof x);

let id=Symbol();
console.log(typeof id);

let a=10;
let b=a;
console.log("A : "+a);
console.log("B : "+b);

a=25;
console.log("A : "+a);
console.log("B : "+b);


//Reference Type

let Users={name:"Selva",age:30};
let Users2=Users;
console.log("User 1  : ",Users);
console.log("User 2 : ",Users2);

Users.age=25;
console.log("User 1 : ",Users);
console.log("User 2 : ",Users2);

//Array
let arr1=[10,20,30];
let arr2=arr1;
console.log("Arr 01 : ",arr1);
console.log("Arr 02 : ",arr2);

arr1.push(40);
console.log("Arr 01 : ",arr1);
console.log("Arr 02 : ",arr2);

const Obj1={a:1, b:2};
const Obj2={a:3, b:4};
//const Obj3=Object.assign({},Obj1,Obj2);
Obj2.c=45;
const Obj3={...Obj1,...Obj2};
console.log(Obj3);
