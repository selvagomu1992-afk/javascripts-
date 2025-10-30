//Object Inside Array

const Users=[
    {Name:'Selva',Age:30,Email:'Selva@gmail.com'},
    {Name:'Dhinesh',Age:28,Email:'dhinesh@gmail.com'},
    {Name:'Sam',Age:30,Email:'sam@gmail.com'}
];
console.log(Users);

for(const user of Users)
{
    console.log(user.Name);
}
const olderUsers=Users.filter(user=>user.Age>28);
console.log(olderUsers);