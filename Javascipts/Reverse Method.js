//Reverse Method
const n=[1,2,3,4,5,6,7];
console.log("Before Reverse : "+n);

n.reverse();
console.log("After Reverse : "+n);


// Arrey Element Width Length Property
const x={0:10,1:20,2:30,3:40, length: 4};

Array.prototype.reverse.call(x);
console.log(x);