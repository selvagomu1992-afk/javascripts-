// String Function 

let first_Name="Selva";
let Last_Name="Kumar";

//concatenation

let c=first_Name+" "+Last_Name;
console.log("Concatenation : "+c);
c=first_Name.concat(" ",Last_Name);
console.log("Concat : "+c);

//Append

c="Selva ";
c+="Kumar";
console.log("Append : "+c);

//Escaping

c ="She Con\'t Run";
console.log(c)

//length
c=first_Name.length;
console.log("Lenth : "+c);

//Captal
c=first_Name.toUpperCase();
console.log("Upper Name : "+c);

//Smallest
c=first_Name.toLowerCase();
console.log("LowerCase Name : "+c);

// Index Of
c=first_Name.indexOf('a');
console.log("IndexOf a : "+c);

//char
c=first_Name.charAt(4);
console.log("chartat 2 : "+c);

//substr
c=first_Name.substr(0,4);
console.log("substr : "+c);

//substring
let text ="01234567890";
c=text.substring(0,4);
console.log("Substring : "+c);

c=text.substring(4);
console.log("Substring : "+c);

//Slice
c=text.slice(2,4);
console.log("Slice : "+c);

//Slice
c=text.slice(-3);
console.log("Slice : "+c);

//Split In Js
let a="Selvakumar Production Planning Control";
c=a.split(" ");
console.log("Split : "+c);
console.table("Split : "+c);

//replase

a="I am From Trichy";
console.log("Before Replase : "+a);
c=a.replace('Trichy','Coimbatore');


//Include In Js
const pets=['cat','dogs','bats'];
console.log(pets.includes('cat'));
console.log(pets.includes('rat'));

//trim in Js

a=" Selva ";
console.log("Before Trim : "+a.length);
a=a.trim();
console.log("After Trim : "+a.length);

//padStart PadEnd
a="5";
a=a.padStart(4,0);
console.log(a);

a="5";
a=a.padStart(4,'$');
console.log(a);

//Long Litral String

let longString="klhblb,.,bjlkbblkblb.,b ;j;kljbh ouitteryjfg "
+ "iyygkuyru7br iuutdv7utd iutviuty";
console.log(longString);

// String From Char Code
console.log(String.fromCharCode(65,66,67,68,122))

//Template String
let Fullname="Selvakumar";
let Age="35";
let city="Trichy";
let collage="Mit Collage";

let output="";
output="<table border ='1'><tr><th>Name</th><td>"+Fullname+"</td></tr><tr><th>Age</th><td>"+Age+"</td></tr><tr><th>City</th><td>"+city+"</td></tr><tr><th>Collage</th><td>"+collage+"</td></tr></table><hr>";

//Es5
output+="<table border='1'>"+
"<tr><th>Name</th><td>"+Fullname+"</td>"+
"</tr><tr><th>Age</th><td>"+Age+"</td></tr>"+
"<tr><th>City</th><td>"+city+"</td></tr>"+
"<tr><th>Collage</th><td>"+collage+"</td></tr>"
"</table>";

//Es6
output+=`<hr>
<table border='1'>
<tr><th>Name</th><td>${Fullname}</td>
</tr><tr><th>Age</th><td>${Age>=25?"Good":"Bad"}</td></tr>
<tr><th>City</th><td>${city}</td></tr>
<tr><th>Collage</th><td>${collage}</td></tr>
</table><hr>`;




document.body.innerHTML=output;