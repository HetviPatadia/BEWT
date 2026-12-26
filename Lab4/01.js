const path = require('path');

console.log("Directory Name:", __dirname); //this gives directory path
console.log("File Name:", path.basename(__filename)); //basename extracts file nme
console.log("File Extension:", path.extname(__filename)); //extname is used to extract file extention
console.log("Full Path:", __filename);
