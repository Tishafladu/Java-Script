const user = {
    username : "Tisha",//current object
    Price : 9999,
    welcomemsg : function(){ ///When we use this inside an object method, it refers to the current object
        console.log(`${user.username} , welcome to website`);
        console.log(this);//talk about current context      
    }
}
user.welcomemsg()


console.log(this);//this refer to empty object


function users() {
    console.log(this);//this refers to the window object.
}
users();


//Function method 1
function one(){
    let username = "tisha"
    console.log(this.username);//not work in function
    console.log(username);
    
}
one()


//Function method 2
const two = function(){
    let username = "tisha"
    console.log(this.username);//not work in function
    console.log(this); // refers to window object    
}
two()


//Arrow function
const arrow = () => {
    let username = "tisha"
    console.log(this.username);//not work in arrow fuction 
    console.log(this); //gives empty object
    
}
arrow()