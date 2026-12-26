let student = {
    name: "Hetvi",
    age: 19,
    city: "Rajkot"
};

for (let key in student) {
    console.log(key + ": " + student[key] + "<br>");
}