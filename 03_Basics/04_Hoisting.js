function one(){
    const username = "tisha"
    const age = 21
    function two(){
        const website = 'shopping app'
        console.log(username);//Function two() can access variables from its parent function one().
        
    }
    //console.log(website);//gives error bcz function one() cannot access variables declared inside its child function two().
    two()
    
}
one()



if(true){
    const username = "tisha"
    if(username === "tisha"){
        const website = "shopping app"
    }
    //console.log(website);//Give error
}
//console.log(username);//Give error



///Two method for function declaration
//1. Function Declaration (Hoisting) => A function declaration is hoisted, so you can call it before its definition appears in the code.
console.log(one(5));
function one(num){
    return num + 2
}

//2. Function Expression => a function is stored inside a variable named two. This is called a Function Expression.You cannot call it before initialization.
const two = function(num){
    return num + 2
}
console.log(two(5));


