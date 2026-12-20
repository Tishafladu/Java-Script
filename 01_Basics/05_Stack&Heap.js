//STACK(PRIMITIVE)
//Stack is memory storage that gives the copy of primitive data type
let email = "tisha@gmail.com"
let new_email = email
new_email = "rita@gmail.com"

console.log(email);
console.log(new_email);

//HEAP(NON-PRIMITIVE)
//Heap is memory storage that gives reference of non primitive data type
let user_one = {
    id : "12334",
    password : "123@ABC"
}
let user_two = user_one
user_two.id = "5678"
console.log(user_one);
console.log(user_two);



