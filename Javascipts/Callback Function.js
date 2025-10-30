//Callback Function

function MycallBack(){
    console.log("I Am Call Back Function");
}
function higherorderFunction(myCallback){
    myCallback();
}
higherorderFunction( MycallBack);

//setTimeout(function,1000);

setTimeout(function(){
    console.log("Hellow World");

},4000);

//set Intervel
setInterval(function(){
    console.log("Hai Selva");

},4000);

const Number=[1,2,3];
Number.forEach(function(Number){
    console.log(Number);
});
