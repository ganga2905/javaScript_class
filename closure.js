// outer function la variable inner function accessed used 

function outerFun(){
    let name="ganga";
    function innerFun(){
        console.log(name);
        
    }
  return   innerFun()
}
outerFun()