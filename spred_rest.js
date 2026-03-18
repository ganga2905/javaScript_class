/*
// spread opertor two array of value in one varible to be stored and used and
// array and string used this 

// rest parament onlr used oin function paramat 


let motivate=["issue","god","money","dream"];

let high=["transpirant","good ","effort"];

let job=[...motivate,...high];
console.log(job);


// objet

let empDetail={
    empId:"424",
    empName:"gjagusg",
    empRole:"react"
}

*/
// rest oprator 

function restPara(a,b,...arr){
// redt opratoer always ude in does not a last other params 
    console.log(a,b,arr);
    

}
restPara(0,1,2,3,4,5,6);