const names=["Selva","Kumar","Ajay","Krishnan"];
console.log("Before Short : "+names);
names.sort();
console.log("After Sort : "+names);

const num=[10,30,25,3,4,51,55,20];
console.log("Before sort : "+num);
num.sort();
console.log("After Sort : "+num);
num.sort();

num.sort((a,b)=>{

    return a-b;
});
console.log("Compaer Sort Assending : "+num);

num.sort((a,b)=>{

    return b-a;
});
console.log("Compaer Sort Desending: "+num);


const users=[
    {fullname:"Selva",age:32,city:"Trichy",salary:1000},
    {fullname:"Kumar",age:28,city:"Salam",salary:1001},
    {fullname:"Ashock",age:30,city:"Nmakal",salary:1002},
    {fullname:"Ramn",age:15,city:"Erode",salary:1002},
    {fullname:"SAM",age:28,city:"puthor",salary:1005},
];
console.table(users)

users.sort((a,b)=>{
 return a.age-b.age;
});
console.table(users);

users.sort((a,b)=>{
    if(a.fullname>b.fullname) return 1;
    if(a.fullname<b.fullname) return -1;
    return 0;
});
console.table(users);