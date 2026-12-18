const name = "Tisha" //never change vaule
let age = "25" //can change value
var city = "New York" //scope{} problem not use 
email = "tisha@example.com" // not recommended to use var or let without declaration
let state;

console.log("Name:", name)
console.log("Age:", age) 
console.log("City:", city)
console.log("Email:", email)

console.table({ name, age, city, email, state }) //object literal shorthand