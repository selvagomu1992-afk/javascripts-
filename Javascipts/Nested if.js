//Nested If
/*
if(cound)
{
if(cond)
{

}
}
Min Mark >=35
91 - 100 A
81 - 90 B
71 - 80 C

*/
let English = 100;
let Tamil = 100;
let Maths =95;

let total;
let avg;

total = English+Tamil+Maths;
avg = total/3;

console.log("Total is : "+total);
console.log("Average is : "+avg.toFixed(2));

if(English>=35 && Tamil>=35 && Maths>=35)
{
    console.log("Result Is Pass :");
    

    if(avg<=100 && avg>=90)
    {
        console.log("Mark Is A Grade"); 
    }
    else if(avg<=89 && avg>=80)
    {
        console.log("Mark Is B Grade"); 
    }
    else if(avg<=79 && avg>=70)
    {
        console.log("Mark Is C Grade"); 
    }
    else if(avg<=69 && avg>=0)
   {
        console.log("Mark Is D Grade"); 
   }
    else if(avg>=101)
   {
         console.log("Mark Is Invalid"); 
   }
             

}
else
{
    console.log("Result Is Fail :");
    console.log("Total is : "+total);
}
