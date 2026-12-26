
var a = 1;
var a = 2;  // Redeclaration allowed
a = 30;      // Reassignment allowed
console.log("var:", a);


let b = 8;
b = 9;      // Reassignment allowed
// let b = 10;  // Redeclaration not allowed
console.log("let:", b);


const c = 10;
// c = 20;    // Reassignment not allowed
console.log("const:", c);

// var can be accessed outside the block.
// let and const cannot be accessed outside the block.