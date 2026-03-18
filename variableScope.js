
// var - function scope functio inside this this all places to aheived 
function outerFun(){
if(true){
    var functionVar=" i am a variable";
    console.log(functionVar);
    
}
   console.log(functionVar);
    
}
outerFun()

// let -block scope beacause of curly bract 
function blockScope(){
    if(true){
        let blockScoped='i am black'
        console.log(blockScoped);    
    }
        console.log(blockScoped); // reference error 

}
blockScope()