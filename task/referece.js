let a=10;
let b=a;
console.log(a);
console.log(b);
a=20;
console.log(a);


let arr1=[10,20,30];
let arr2=arr1;

arr1.push(40);  // any changes heep memeory updated only address of arr1 and arr2 is same because both are reference type
console.log(arr1);
console.log(arr2);
