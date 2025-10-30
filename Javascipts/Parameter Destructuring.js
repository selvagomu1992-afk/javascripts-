//Parameter Destructuring 

/*function sayHello({name,Age=25})
{
    console.log(`Hello,${name}!`);
    console.log(`Age Is,${Age}!`);
}
const person={name:'Selva',Age:35};
sayHello(person);

const number=[1,2,3];

function add([a,b,c]){
    return a+b+c;
}
console.log(add(number));
*/

const person={name:"Selva",Age:30,city:"Web",Country:"India"};

console.log(person);

function SayHello({name,Age}, ...rest){
    console.log(`hellow, ${name}! You are ${Age} Years old`);
    console.log(rest);

}
SayHello(person);