//. Find the smallest number in an array 

let num=[10,20,5,30,50];

let min=num[0];

for(let i=0;i<num.length;i++){
    if(num[i]<min){
           min=num[i]
    }
}
console.log(min);


