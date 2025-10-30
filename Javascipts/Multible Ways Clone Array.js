//Multible WayS tO Clon an Array In JavaScript

let originalarray = [1,2,3];

//Spread Operator
//let clonedArray=[...originalarray];
//Slice()

////let clonedArray=originalarray.slice();
//console.log(clonedArray);

let clonedArray=Array.from(originalarray);
console.log(clonedArray);