//Rest Operator
function calculate(...num1){//convert single arg in arraay
    return num1
}
console.log(calculate(200,2,365,700))
 

function cal(val1,val2,...num1){//convert single arg in arraay
    return num1
}
console.log(cal(200,2,365,700))


//function with object
const user = {
    name : "tisha",
    price : 199999
}
function win(gift){
    console.log(`Username is ${gift.name} and price is ${gift.price}`);
    return user
}
console.log(win(user))


//Fuction with array
const arr = [2,4,5,3,1]
function num(val){
    return val
}
console.log(num(arr));
