function welcome(dream){
    console.log("hi ganga"+ " "+dream);
    
}
welcome();
welcome("developer")



// arrow function:-

const name=()=>{
    return "ganga"
}
console.log(name());

// if statement 
 let age=18
if(age>18){
    console.log("eligible for vote");
}
else{
    console.log("yoy are not elible for vote");
    
}

// switch steament :-

let num=1;

switch(num){
    case 1:
        console.log("one");
        break;
        case 2:
            console.log("two");
            break;
            default:
                console.log("is not num");
       break;                
            
}

// while condition :-

let l=0;

while(l<=10){
    console.log(l);
    l++
    
}

// array method:


// foreach:-

let number=[1,2,3,4,5,6,7];

number.forEach((e)=>{
    console.log(e);
    
})
  let fruits=["apple","orange","grapes"];

  fruits.forEach((e)=>{
    console.log(e);
    
  })
