//Scope

/*if(true){
    let BlockScopeVariable='i am a Variable with Block Scope';
    console.log(BlockScopeVariable);
}
console.log(BlockScopeVariable);
*/

//Function Level Scope
function myFunction()
{
    var functionScopeVariable='I Am a Variable With Function Scope';
    console.log(functionScopeVariable);

    function add()
    {
        console.log(functionScopeVariable);
    }
    add();
}
myFunction();