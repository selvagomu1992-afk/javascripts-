//Destructuring in JavaScript

//Arrey
let Numbers=[10,20,30,40,50];
/*
let a=Numbers[0];
let b=Numbers[1];
let c=Numbers[2];
let d=Numbers[3];
*/
/*
let [a,b,c,,d]=Numbers;
console.log(a);
console.log(b);
console.log(c);
console.log(d);
*/
/*
let [a,b,...c]=Numbers;
console.log(a);
console.log(b);
console.log(c);
*/

let nestedArrey=[[1,2],[3,4],[5,6]];
let[[a,b],[c,d],[e,f]]=nestedArrey;
console.log(a);
console.log(b);
console.log(c);
console.log(d);
console.log(e);
console.log(f);

// Object Destructure
/*let person={name:"Selva",Age:32,gender:"Male"};
let {name,Age,gender}=person;
console.log("Nname : ",name);
console.log("Age : ",Age);
console.log("Gender : ",gender);*/

//Nested Object
let Address={
    street:"Agragaram",
    city:"Trichy",
    state:"Tamil Nadu",
    zip:"621217"
}

let Employee= {
    Name:"Selva",
    Age : 32,
    gender:"Male",
    Address

}
console.table(Employee);
let {Name,Age,gender,Address:{street,city,state,zip}}=Employee;

console.log(Name);
console.log(Age);
console.log(gender);
console.log(street);
console.log(city);
console.log(state);
console.log(zip);


