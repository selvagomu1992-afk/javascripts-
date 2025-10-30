// Difference between rest Parameter Function and Spread Operator in Java Script

//Resrt Parameter Function

function myFunction(frist,second, ...rest){
    console.log(frist);
    console.log(second);
    console.log(rest);

}
myFunction(10,20,30,40,50,60,70);

//Spread Operator
let MyArray = [1,2,3];
let newArray=[...MyArray, 4, 5];
console.log(newArray);
