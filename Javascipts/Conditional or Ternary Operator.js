//condition and Ternary operator (?!)

const age=25;
const result=age>18?"Elegible":"Not"

console.log(result);

//Handiling null values

function welcome(name){
    const result=name?name:"No Name";
    console.log("welcome"+result);
}
welcome(null);
welcome("Selva");

user={'name': 'Selvakumar','age':32};
console.log(user);
console.log(user.name);

const greeting=()=>{
   const name=user?user.name:"No Name";
   return "Hello "+name;

}
console.log(greeting(user));

//Coditional Chain
/*
avg >=90 A Grade
avg >=80 B Grade
c Grade
*/
const avg=95;
const grade=avg>=90? "A Grade : ":avg>=80?"B Grade":"C Grade";
console.log("Grade : ",grade);