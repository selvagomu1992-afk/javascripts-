//Evey & Some Function

Number=[1,3,5,,7,9,11];

let Result = Number.every((value)=>{
    return value%2==0;
});
console.log("All Element Are Element : "+Result);

Result = Number.some((value)=>{
    return value%2==0;
});
console.log("All Element Are Element : "+Result);

function checkEven(value){
    return value % 2 == 0;
}
Result=Number.every(checkEven);
console.log("Check Even All Elements Are Even : ",Result);

const Users=[
    {Fullname:"Selva",Age:32},
    {Fullname:"Dhineh",Age:20},
    {Fullname:"Deva",Age:18},
    {Fullname:"Mahesh",Age:10},
    {Fullname:"Saran",Age:30}
];
 
function isEligible(element){
    return element.Age>=18;
}

sults=Users.every(isEligible);
console.log("Every Eligible : ",sults);

sults=Users.some(isEligible);
console.log("Some Eligible : ",sults);
