const path = require('path')

const Original="//folder//subfolder////file.txt";

const cleanPath = path.normalize(Original); //normalise is used to clean the path by removing unnecessary

console.log("Original path: ",Original);
console.log("Clean path: ", cleanPath);
