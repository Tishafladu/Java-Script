//object literals
const sym = Symbol("mykey")

const user = {
    name: "Tisha",
    "full name": "Faldu Tisha",
    age: 15,
    email: "tisha@gmail.com",
    city: "Surat",
    isLoggedIn: false,
    LastLoginDays: ["mon","wed","sat"],
    [sym]: "mykey"
}

console.log(user);
console.log(user.email);//this method is not use commliy
console.log(user["email"]);
console.log(user["full name"]);
//console.log(user.full name); not valid for space
console.log(user[sym]);

user.city = 'baroda'//can change value
console.log(user);
Object.freeze(user)//after freeze can not change value
user.age = 20
console.log(user);




