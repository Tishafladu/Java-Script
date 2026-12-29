//Global Scope
let name = "tisha";//variable is declere in global scope that's why                   
function user(){     // it is not give error
    console.log(name);
}
user();
console.log(name);


//Function Scope
function calculate(){
    let num = 200;
    console.log(num);
}
calculate();
//console.log(num); // Error: num is not defined


//Block Scope
{
    let price = 199999;
    const city = "Surat";
    console.log(price);
    console.log(city);
}
//console.log(price); // Error
//console.log(city); // Error


//var is not block scoped
{
    var age = 20;
}
console.log(age); // 20
  

//Local Scope
let val = 100;

function cal(){
    let val = 500;
    console.log(val); // 500
}
cal();
console.log(val); // 100

