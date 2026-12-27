function saymyname() {
    console.log("t");
    console.log("i");
    console.log("s")
    console.log("h");
    console.log("a");
}
saymyname()



function addTwoNum(num1,num2){
    //console.log(num1+num2); //can not use console it give undefine value  
    let result = num1 + num2
    return result
}
const result = addTwoNum(2,3)
console.log("Result : " ,result);



function msg(username = "sam"){//if it has not any value,  it take same 
    return `${username} just log in!!!!`
}
console.log(msg("Tisha"));
console.log(msg());//empty gives undefined

