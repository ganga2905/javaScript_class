

// let arr=[100,200,300,400];

// let arr1=arr.pop() //last element remove
// console.log(arr1);


// arr.push(500,600,700) // last elemnet added
// console.log(arr);

// arr.shift(); // first element remove

// console.log(arr);

// let arrC=[1,2,3,4];
// let arrCo=[5,6,7,8,9];

// // independent copy
// let newConcat=arrC.concat(arrCo); // two arry of merge in array
// console.log(newConcat);
// console.log(arrC.concat(10,20,30));

// */

// slice method:

// let newSlice=[1,2,3,4,5,6,7,85,95];

// let re=newSlice.slice(3,7)
// console.log(re);


// flat method
//  nested array
//  remove into singal array
// new array created
/*
let arr=[1,2,[4,5,6]];
let fArr=arr.flat() // how nested arry flating using a counted number
// anothetr not counted using a infinity
let inifiniArr=[1,2,[4,5,3,[6,5,[4,7]]]];
 let re=inifiniArr.flat(Infinity)
 console.log(re);
 


console.log(fArr);

// fill 
let FillArr=[1,2,3];

FillArr.fill(100,1,3)
console.log(FillArr);
*/

// sort acending and decending
/*
let sArr=[1,5,4,7,8];

let nSArr=sArr.sort()
console.log(nSArr);

// reverse 
let arr=[100,200,30,40,20];
arr.reverse();
console.log(arr); // revreerse method only accesed tonthe array not sed for string 


// include return the boolean 
let arr1=[10,20,30,40,50];
let re =arr1.includes(50);
console.log(re);


// join  and toString method new string created

let arrJ=[1,2,3,4,5];

let joinedVal=arrJ.join('|');
console.log(joinedVal);



// index of :-  left to right first occure the value identifiesd

let arr=[10,20,10,30,40,60];

let newIn=arr.indexOf(10,2);
console.log(newIn);




// higher order method:-

// api send data manipulate used

let fruits=["apple","orange","banana"];

fruits.forEach((ele)=>( // forecah array return pannum
    console.log(ele)
    
))


 let res= fruits.map((e,index)=>{
    return {index,e} // new array created and manipulated for
    //  the orginal array

})
console.log(res);

*/

// filter only condition statisfied true only for accesded but map truse always return



// let employee=[
//     {name:"ganga",salary:30000},
//     {name:"harish",salary:450000},
//     {name:"gaya", salary:35000}

// ]
// let filteData= employee.filter((e)=>e.salary>=35000);
// console.log(filteData);

// filter and find method  condtion based return 
// and fillater evry obj  checking and return and find fisrt occure the value retutren and ternimate



// find


// sort

// let acen=[10,101,20,3,45,111,600];
// //console.log(acen.sort()); // asciimodel printed 
// let re=acen.sort((a,b)=>(
//     b-a  // positive value swaping but negative not swaping 
// ));

// console.log(re);


// some and every  return true or false

// let arr1=[1,2,3,4,5];
// let val=arr1.some((e)=>e%3==0);
// console.log(val);


 
// reduce; some of value reduce in single value 

// let arr=[1,2,3,4,5,6];

// let total=0;

// for(let i=0;i<arr.length;i++){
//     total+=arr[i]
// }
// console.log(total);


// let result=arr.reduce((acc,ele)=>(
//     acc+ele
// ),0)
// console.log(result);

//join
const producta=["pencil","eraser","notebook"];

console.log(producta);











































