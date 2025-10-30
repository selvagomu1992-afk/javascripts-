//Arrey Method

// For Each Method
const Number=[1,2,3,4,5,6,7,8,9,10];
//value,index,arrey
Number.forEach((value)=>{
    console.log(value)
});
Number.forEach((value,index)=>{
    console.log("Index : "+index+"value : "+value);
});

const users=[
    {Fullname:"Ram",age:32,city:"Trichy",Job:"Planing",Salary:1000},
    {Fullname:"Sam",age:25,city:"karur",Job:"ppc",Salary:1001},
    {Fullname:"Kannan",age:35,city:"vallur",Job:"vendor",Salary:1002},
    {Fullname:"Selva",age:40,city:"Puthkottai",Job:"Production",Salary:1003},
    {Fullname:"boss",age:45,city:"Malai",Job:"Hall",Salary:1004},
]

users.forEach((value)=>{
    console.log(value.Fullname);

   
});

users.forEach((value)=>{
    console.log(value.city);
});

