let numbers = [10, 20, 30, 40, 50];

console.log("Using forEach():<br>");

numbers.forEach(function(num) {
    console.log(num + "<br>");
});

let result = numbers.map(function(num) {
    return num * 2;
});

console.log("Using map():<br>");
console.log(result);