// // for(let i=0;i<=10;i++){
// //     console.log(1);
    

// for(let i=0; i<=10; i++){
//     if(i%2==0)
//         console.log(i); // one value  return to say that
//     // not given the curly bracket 
//     if(i%2==!0){
//         console.log(i); 
//     }

// }

// while loop; 

// let k=1;

// while(k<=5){
//     console.log(k);
//     k++
    
// }

// let i=10;

// while(i>=1){
//     console.log(i);
//     i--
// }

// let num=1234;
// let sum=0;

// for(let i=0;i<4;i++){
//     let digit=num%10
//      sum+=digit
//      num=Math.floor(num/10)
// }
// console.log(sum);

/*Math.floor() works only with numbers
Math.floor("5.9") // 5 (string convert pannidu)
Math.floor("abc") // NaN

parseInt() can read string numbers
parseInt("100px") // 100
parseInt("10.99") // 10
parseInt("abc10") // NaN

🧠 Simple Summary (Easy Remember)
✔ Math.floor()

Number-kaga

Always round down

Negative-kum correct math logic

✔ parseInt()

String → Integer

Decimal truncate

Non-number letters
 irundhalum start-la number irundha parse pannum*/




 // do while
// do type after type must while and return the error 
// let num=10;

// do{
//     console.log(num);
//     num++
    

// }
// while(num<=20)

 // break using  manually stop the loop
// for(let i=0;i<=20;i++){
//     if(i%2==0){
//              console.log(i);
//         if(i==10){
//             break;
//         }           
//     }
// }


// continue iterate only give ythe value skip but itherwise printed 


for(let i=0;i<=20;i++){
    if(i%2==0){
        if(i==10){
            continue;
        }
        console.log(i);
        
    }
}







