const score = 100
console.log(score);

const num = new Number(200)
console.log(num);
console.log(num.toString());//convert dt num to string
console.log(num.toFixed(2));//after point digit

const newnum = new Number(124.87)
console.log(newnum.toPrecision(4));//total 4 digit

const othernum = new Number(10000000)
console.log(othernum.toLocaleString('en-IN'));//Nunmbers are in good formate    
 
//----------------------MATH--------------------------------//

console.log(Math);//It isn't null. It has many function 

console.log(Math.abs(-4));
console.log(Math.round(3.5));
console.log(Math.ceil(3.1));//after 3 it's gives higer value
console.log(Math.floor(3.9));//after 3 it's gives lower value








