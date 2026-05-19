//Find largest number in array

let a=[1,2,3,4,5,6];

let max=a[0];




for(let i=0;i<=a.length-1;i++){
    if(max<a[i]){
        max=a[i]
    }
}

console.log(max);


//Find sum of array elements;

let total=0;

for(let i=0;i<=a.length-1;i++){
    total+=a[i]
}

console.log(total);

//Find even numbers in array;

let even=[];

for(let i=0;i<=a.length-1;i++){
    if(a[i]%2==0){
        even.push(a[i])
    }
}

console.log(even);



/*//Find odd numbers in array;
let odd=[];

for(let i=0;i=a.length-1;i++){
    if(a[i]%2==!0){
        odd.push(a[i])
    }
}

console.log(odd);*/


//Reverse an array;

let reverse=[];

for(let i=a.length-1;i>=0;i--){
    reverse.push(a[i])
}

console.log(reverse);

//Remove duplicates from array;

let duplicate=a








