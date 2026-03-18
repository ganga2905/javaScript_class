// // named function 

// function add(a,b){
//     return a*b
// }
// console.log(add(2,5));

// // anonyms function :-
// const name= function(b,p){
//     return b/p
// }
// console.log(name(10,2));

// // arrow function 

// const get=(a,b)=>(
//          a*b


// )
// console.log(get(2,3));


// higher order function 

/*
function function1(){
    console.log("i am higher oreder");
}
function function2(){
    console.log("i am a callback function");
    
}
function1( function2())
//argument received is called a hiher order function 
// argument pass is called a callback function 

*/

// example 


function add(call,a,b){
    console.log(a+b);
    call(5,2)

}
function sub(a1,a2){
    console.log(a1*a2);
    

}
add(sub,20,30)







