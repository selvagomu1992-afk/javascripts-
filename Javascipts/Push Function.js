//Push Function

let n=[1,2,3,4,5,6]
console.log("Before Push : "+n);
console.log(n.push(70));
console.log("After Push : "+n);

n.push(74,85,60,100);
console.log(n);

let Fruits=["Apple"];
console.log("Before Push : "+Fruits);

Fruits.push("Orange");
console.log("After Push : "+Fruits);

Fruits.push("Orange","Gurd","Bana");
console.log("After Push : "+Fruits);

//Merging Two Array
let users1=["Ram","Ravi","Sam"];
let users2=["Rajesh","Rakesh","Mukesh"];

users1.push(...users2);
console.log(users1);