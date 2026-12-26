//nested objects
const user = {
    fullname : {
        fname : "Tisha",
        lname : "Faldu"
    },
    email : "tisha@gmail.com",
    skills : {
        launage : {
            flaunage : "Java",
            slaunage : "JS"
        },
        projec : {
            project1 : "Chatbot"
        }
    },
    city : "surat"
}
console.log(user);
console.log(user.skills.launage.flaunage);
console.log(Object.keys(user));// gives array of key
console.log(Object.values(user.skills.launage)); // gives array of value
console.log(Object.entries(user));// each outer object become array
console.log(user.hasOwnProperty("city"));// check key is present or not



const ob1 = {a : "abc", b : "xyz"}
const ob2 = {c : "abc", d : "xyz"}
console.log(ob1,ob2);
//join object 2 method
const ob3 = Object.assign({},ob1,ob2) //not commenly use
console.log(ob3);

const ob4 = {...ob1,...ob2}//commenly use
console.log(ob4);



//array insight object
const arr1 = [
    {                   
        fname : "tisha",
        lname : "faldu"
    },
    {
        email : "abc",
        email2 : "xyz"
    },
    city = "Surat"
]
console.log(arr1[1].email2);
console.log(arr1);



