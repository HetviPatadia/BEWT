let marks = [45, 80, 65, 90, 35, 75];

let filtered = marks.filter(function(mark) {
    return mark > 60;
});

console.log("Using filter(): " + filtered + "<br>");

let found = marks.find(function(mark) {
    return mark > 60;
});

console.log("Using find(): " + found);