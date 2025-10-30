//Fill Method(value,start,end)

let n=[0,1,2,3,4,5,6];

console.log("Before Fill : "+n);
n.fill(20);
console.log("After Fill : "+n);
n.fill('a');
console.log("After Fill : "+n);

n.fill(20,3)
console.log("After Fill : "+n);

n.fill(20,3,4);
console.log("After Fill : "+n);