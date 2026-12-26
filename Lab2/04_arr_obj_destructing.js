//array destructing

console.log("array destructing:"+ "<br>")

let arr = [10 , 20 , 30 , 40 , 50]

let [ a , b , c , d] = arr

console.log("a = " + a + "<br>");
console.log("b = " + b + "<br>");
console.log("c = " + c + "<br>");
console.log("d = " + d);


//object destructing

console.log("<br>"+"object destructing:" +"<br>")

let obj = {
    name: "abc",
    age: 20,
    branch : "CSE",
    subject : "BEWT"
}

let { name, age, branch , subject } = obj;

console.log("Name: " + name + "<br>");
console.log("Age: " + age + "<br>");
console.log("branch: " + branch + "<br>");
console.log("subject: " + subject + "<br>");

