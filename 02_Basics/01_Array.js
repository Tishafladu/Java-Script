//first method of decleare array 
let arr = [0,1,2,3,4]
console.log(arr[0]);

//second method of decleare array
const arr1 = new Array(1,2,3,4)
console.log(arr1[2]);
console.log(arr1.push(6));//value is add in last index
console.log(arr1.pop());//always remove last element
console.log(arr1.unshift(9));//value is add in 0 index
console.log(arr1.shift());//always remove first element
console.log(arr1.includes(9));//check element
console.log(arr1.indexOf(7));//check index 
 
console.log(arr1);

const newarr = arr1.join()//join is convert dt in string
console.log(arr1);
console.log(newarr);
console.log(typeof newarr);

//--------------------------------------------------------------------
console.log("-------------------------");

//Diff btw slice and splice
const main = new Array(0,1,2,3,4,5)
console.log("Main : ",main);

const arrA = main//Slice does not change the original array
console.log("A : ",arrA.slice(1,4));//Take start index and does not include end index
console.log("Main : ",main);

const arrB = main//Splice change the original array
console.log("B : ",arrB.splice(1,4));//take start and end index 
console.log("Main : ",main);//In original array, gives alter element









