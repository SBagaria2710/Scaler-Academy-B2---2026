// console.log("First");
// console.log("Second");
// console.log("Third");

// Async Intro
// console.log("First");
// setTimeout(function() {
//     console.log("Second");
// }, 2000);
// console.log("Third");

// ADVANCE
console.log("1. Script starts");

setTimeout(function timerOne() {
  console.log("5. Timer 1 runs");
}, 0);

setTimeout(function timerTwo() {
  console.log("6. Timer 2 runs");
}, 0);

function firstFunction() {
  console.log("2. firstFunction starts");
  secondFunction();
  console.log("4. firstFunction ends");
}

function secondFunction() {
  console.log("3. secondFunction runs");
}

firstFunction();

console.log("Script ends");
// -------
// Browser | Node