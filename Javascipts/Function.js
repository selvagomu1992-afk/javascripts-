//Function in Java Scripts

// Function With A Return Type

/*function add(a,b){
    return a+b;
}
console.log(add(12,12));
console.log(add(12,10));

//Function With Arbitary Arguments

function sum()
{
    let total=0;
for(let i=0; i<arguments.length; i++){
    total+=arguments[i];
}
    return total;
}
console.log(sum(12,12));
console.log(sum(12,10,20,30));

function total(...args){
    let total=0;
    for(let i=0; i<args.length; i++){
        total+=args[i];
    }
    return total;
}
console.log(total(12,12));
console.log(total(12,10,20,30,50));

//Function As Expression
const addd=function(a,b){
    return a+b;
}

console.log(addd);
console.log(addd(30,50));*/

//1.Arrow Function
//const functionName = (parameters)=>{function body};

const add=(a,b)=>{ return a+b; };
console.log(add);
console.log(add(25,52));

let Numbers=[1,2,3,4,5];
console.log(Numbers);
let doubleNumber=Numbers.map(Number=>Number*2);
console.log(doubleNumber);

//2.Using Arrow Function Filter();
let words=['apple','Orange','Banana','Graps','Cucumber','Gova','Date'];
console.log(words);

let Filterword=words.filter(words=>words.length>5);
console.log(Filterword);

//3. Using Arrow function Reduce();
console.log(Numbers);

let total=Numbers.reduce((sum,Numbers)=>sum+Numbers,0);
console.log(total);

//4.Using Arrow function to create a Closers

let CreateCounter=()=>{
    let count=0;
    return ()=>{
    count++;
    return count;
    }
}
let counter=CreateCounter();
console.log(counter);
console.log(counter());
console.log(counter());
console.log(counter());
console.log(counter());
console.log(counter());
console.log(counter());
console.log(counter());
