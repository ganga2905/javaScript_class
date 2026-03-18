
//uncrrying f(a,b,c)

function add(a,b,c){
    console.log(a+b+c);
    
}
add(1,2,3)


// currying f(a)(b)(c)

function cur(a){
    return function(b){
        return function(c){
            console.log(a+b+c);   
        }
    }
}
cur(1)(3)(3)




