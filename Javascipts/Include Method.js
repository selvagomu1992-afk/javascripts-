//Include method (value,start_index)
const product=["Pen","Pencil","Rubber","Box","Book","Bike"];

let result = product.includes("Pen");
console.log(result);

result = product.includes("Scale");
console.log(result);

result=product.includes("Pen",2);
console.log(result);

result=product.includes("Pen",0);
console.log(result);