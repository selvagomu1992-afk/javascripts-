//Iterating Through

//Ussing For In Loop
const user ={
    name:"Selva",
    Age:30,
    Job:"Web Devolpper"
};
console.log(user);

for(let key in user){
    console.log(`${key} : ${user[key]}`);
}

//Using Object.keys()
const key=Object.keys(user);
console.log(key);
key.forEach(key=>{
    console.log(`${key} : ${user[key]}`);
});

//Using In Values

const values=Object.values(user);
console.log(values);
values.forEach(values=>{
    console.log(`${values}`);
});

//Using Object Entries
const entries=Object.entries(user);
console.log(entries);
entries.forEach(entry=>{
    console.log(`${entry[0]} : ${entry[1]}`)
});

for(let i=0; i<entries.length; i++){
    console.log(`${entries[i][0]}: ${entries[i][1]}`);
}