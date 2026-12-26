const path = require('path');

const folder1 = "users";
const folder2 = "arjun";
const folder3 = "documents";
const folder4 = "project";

const join = path.join(folder1 , folder2 , folder3 ,folder4);

console.log("joined path is:" ,join);
