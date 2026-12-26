
const path = require('path');

const filePath = "\folder\subfolder\file.txt";

if (path.isAbsolute(filePath)) {
    console.log("The path is Absolute.");
} else {
    console.log("The path is Relative.");
}

//absolute path means: from the root eg: C:/Users/Student/file.txt
//relative path means: from current location eg:folder/file.txt