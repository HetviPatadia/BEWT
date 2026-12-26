
let arr1 = [10, 20, 30];
let arr2 = [40, 50, 60];

let arr3 = [...arr1];//copy array to another array

let arr4 = [...arr1, ...arr2]; //merge both arrays


console.log("Array1: " + arr1 + "<br>");
console.log("Array2: " + arr2 + "<br>");
console.log("Combined Array: " + arr4);