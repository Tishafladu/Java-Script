const course = {
    coursename : "Java script",
    price : 1999,
    couserInstructor : "Tisha"
}
console.log(course.couserInstructor);//method 1

// De-Structure 
const {coursename} = course
console.log(coursename);

const {couserInstructor : faculty} = course //method 2
console.log(faculty);
