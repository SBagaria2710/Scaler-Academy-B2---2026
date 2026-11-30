// const fs = require("fs");

// console.log("Before reading");

// fs.readFile("f1.txt", "utf-8", function(err, data) {
//     if (err) {
//         console.log("Something went wrong!", err.message);
//         return;
//     }
//     console.log("File Content:", data);    
// });

// console.log("After reading");

// const fs = require("fs");

// fs.readFile("f1.txt", "utf-8", function (error, data) {
//   console.log("File 1:", data);
// });
// fs.readFile("f2.txt", "utf-8", function (error, data) {
//   console.log("File 2:", data);
// });
// fs.readFile("f3.txt", "utf-8", function (error, data) {
//   console.log("File 3:", data);
// });

// console.log("All reads started");


const fs = require("fs");

fs.readFile("f1.txt", "utf-8", function (error, data) {
    console.log("File 1:", data);
    fs.readFile("f2.txt", "utf-8", function (error, data) {
        console.log("File 2:", data);
        fs.readFile("f3.txt", "utf-8", function (error, data) {
            console.log("File 3:", data);
        });
    });
});

console.log("All reads started");