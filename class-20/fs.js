const fs = require("fs");

fs.promises
    .readFile("f1.txt", "utf-8")
    .then(function (data1) {
        console.log(data1);
        return fs.promises.readFile("f2.txt", "utf-8");
    })
    .then(function (data2) {
        console.log(data2);
        return fs.promises.readFile("f3.txt", "utf-8");
    })
    .then(function (data3) {
        console.log(data3);
    })
    .catch(function (err) {
        console.log("Error:", err);
    });