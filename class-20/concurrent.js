const fs = require("fs");
const p1 = fs.promises.readFile("f1.txt", "utf-8");
const p2 = fs.promises.readFile("f2.txt", "utf-8");
const p3 = fs.promises.readFile("f3.txt", "utf-8");

p1.then(function (data) {
    console.log(data);
});
p2.then(function (data) {
    console.log(data);
});
p3.then(function (data) {
    console.log(data);
});
