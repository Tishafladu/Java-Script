let score = 33;
console.log(typeof score)// method 1
console.log(typeof (score)) // method 2
let convent = String(score) //convert number into string
console.log(typeof convent)

let city = "Surat"
let num = Number(city)//convert String to number
console.log(typeof num)
console.log(num)// print NAN(Not a Number)bcz Surat is not number

let rank = null
let a = String(rank)
console.log(typeof a)
console.log(a)// convert null value is gives 0 in number

let b = undefined
let c = String(b)
console.log(typeof c)
console.log(c)