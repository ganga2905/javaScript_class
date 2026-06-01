/*// 1.Given the array [1, 2, 4, 5], insert the number 3 between 4 and 5.

let num=[1,2,4,5];

num.splice(3,0,3);
console.log(num);

//Remove the third element from the array [10, 20, 30, 40, 50].
let num1= [10, 20, 30, 40, 50];
num1.splice(2,1);
console.log(num1);
// 3.Replace the second element in the array [5, 10, 15] with 20.


let num2=[5,10,15] 
num2.splice(1,1,20);
console.log(num2);

//4. Add the elements 7 and 8 at the end of the array [1, 2, 3, 4, 5].
let num3=[1, 2, 3, 4, 5]
num3.push(7)
num3.push(8);
console.log(num3);
// 5.Insert the element 99 at the beginning of the array [10, 20, 30].
let num4=[10, 20, 30];
num4.unshift(99);
console.log(num4);
// 6.Remove the last element from the array [2, 4, 6, 8, 10].
let num5=[2, 4, 6, 8, 10];
num5.pop();
console.log(num5);

// 7.Replace all occurrences of 5 with 50 in the array [5, 10, 5, 20, 5].

let num6=[5, 10, 5, 20, 5];
let result=num6.map((e)=>e==5?50:num6)
console.log(result);

//8 Given the array [3, 6, 9, 12, 15], insert 0 at index 2.

let num7=[3, 6, 9, 12, 15];
num7.splice(2,1,0);
console.log(num7);

// 9.Remove all even numbers from the array [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].

let num8=[1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let even=num8.filter((e)=>e%2!==0);
console.log(even);

// 10.Given the array [5, 10, 20, 30], insert 15 between 10 and 20.

let num9= [5, 10, 20, 30];
num9.splice(2,0,15);
console.log(num9);




// let element=[10,20,30,40,50];
// let result=[];

// for(let i=0;i<element.length;i++){
//     if(element[i]!==30){
//        result.push(element[i])

//     }
// }
// console.log(result);


*/



const fruits=["apple","banana","cherry","orange"];

console.log(fruits);
fruits.forEach((fruit)=>
    console.log(fruit)
)

const numbers=[1,2,3,4,5];
let total=0;

numbers.forEach((num)=>
    total+=num
)
console.log(total);

// doubled and new array create
const double = []

numbers.forEach((num)=>(
    double.push(num*2)

))
console.log(double);


let max=numbers[0];

numbers.forEach((num)=>{
    if(num>max){
        max=num

    }
})
console.log(max);


const num=[10,20,30,4,50];

let total1=0;
num.forEach((n)=>(
    total1+=n
))
let avreage=total1/num.length;
console.log(avreage);



const number1=[1,2,3,4,5,6,7,8,9,10];

const evenNum=[];

number1.forEach((e)=>{
    if(e%2===0){
        evenNum.push(e)
    }
})
console.log(evenNum);


// filter:-

// reduce:-



//set method are used in duplicate value removed :-

const users=["ram","jam","ram","sivam"];

const duplicate=new Set(users);
console.log(duplicate);
