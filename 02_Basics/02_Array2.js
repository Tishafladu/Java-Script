const arr = ['tisha','rita','geeta','riya']
const arr2 = ['jay','raj','dev']
console.log(arr.push(arr2));//It gives subarray
console.log(arr);
console.log(arr2);
console.log(arr[4][1]);


const arr3 = ['tisha','rita','geeta','riya']
const arr4 = ['jay','raj','dev']
//method 1
const arr5 = arr3.concat(arr4)//This gives merge array for two array value
console.log(arr5);
//method 2
const arr6 = [...arr3, ...arr4]//This gives merge array for multiple array value
console.log(arr6);
//method 3
const arr7 = [21,22,23,[24,25],26,[27,[28,[29]]]]
console.log(arr7.flat(1));//remove 1 level of nested arrays.
console.log(arr7.flat(2));//remove 2 level of nested arrays.
console.log(arr7.flat(Infinity));//remove all level of nested arrays.


console.log(Array.isArray("Tisha"));
console.log(Array.from("Tisha"));
console.log(Array.from({name : 'Tisha'}));//Empty bcz creates an array from an iterable or array-like object.
 
let score1 = 100
let score2 = 200
let score3 = 300
console.log(Array.of(score1,score2,score3));




