// Creating Objects In Java Scripts

//1. Using Object Literals
/*const  person={
    Name:"Selva",
    Age:32,
    Job:"Web Developer"
};
console.log(person);*/

//2.Using The Object Constructor
/*const  person= new Object();
person.Name="Selva";
person.Age=32;
person.Job="Wep Developer";

console.log(person);
*/
   

//3.Using The Object .  Creat() Method
//Object.create (prototye,:propertiesObject);
/*const PersonProto={
    SayHello:function(){
        console.log(`Hello, My Name Is ${this.name}`);
    }
}

const Person=Object.create(PersonProto);
Person.name="Selva";
Person.Age=32;
Person.Job="Wep Developer";
console.log(Person);
Person.SayHello();
*/



//4.Using Class

class Person
{
    constructor(Name,Age,Jab){
        this.Name=Name;
        this.Age=Age;
        this.Jab=Jab;
    }
}
const person =new Person("Selva",32,"Developer");
console.log(person);