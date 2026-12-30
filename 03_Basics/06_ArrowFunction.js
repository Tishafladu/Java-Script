//Arrow Function
const one = (num1,num2)=>{
    return num1+num2
}
console.log(one(3,4));


//Implicit Return 1
const two = (num1,num2) => num1 - num2 // do not need to write return
console.log(two(4,3));

//Implicit Return 2
const sum = (num1,num2) => (num1 + num2)
console.log(two(4,3));

//Implicit Return for object
const obj = () => ({username : "tisha"})
console.log(obj());

//Implicit Return for array
const arr = () => ([1,2,3])
console.log(arr());



