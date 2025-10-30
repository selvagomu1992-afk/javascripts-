//Maps Method

const Numbers=[1,2,3,4,5,6,7,8,9,10];
//value.index,arrey
let sqrt=Numbers.map((value)=>{

    return Math.sqrt(value).toFixed(2);
});
console.table(sqrt);

const users=[
    {Fullname:"Ram",age:15,city:"Trichy",Job:"Planing",Salary:1000},
    {Fullname:"Sam",age:25,city:"karur",Job:"ppc",Salary:1001},
    {Fullname:"Kannan",age:35,city:"vallur",Job:"vendor",Salary:1002},
    {Fullname:"Selva",age:40,city:"Puthkottai",Job:"Production",Salary:1003},
    {Fullname:"boss",age:45,city:"Malai",Job:"Hall",Salary:1004},
]

console.table(users);

let eligible_status=users.map((user)=>({
    name:user.Fullname,
    age:user.age,
    city:user.city,
    salary:user.Salary,
    status:user.age>=18?"Eligible":"Not Eligible"
})); 
console.table(eligible_status);