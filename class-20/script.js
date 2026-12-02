// const chaiPromise = new Promise(function (resolve, reject) {
//     console.log("Chaiwala starts making chai...");

//     setTimeout(function () {
//         let chaiReady = false;
//         if (chaiReady) {
//             resolve("Chai is ready!");
//         } else {
//             reject("Sorry, no milk available");
//         }
//     }, 3000);

// });

// console.log("Before .then()");
// console.log(chaiPromise);

// chaiPromise.then(function (value) {
//     console.log("Fulfilled:", value);
// }).catch(function (error) {
//     console.log("Rejected:", error);
// }).finally(function() {
//     console.log("Pick your back and leave the shop");
// });

// console.log("After .then()");


function makeChai() {
    return new Promise(function (resolve, reject) {
        console.log("Making Chai...");
        setTimeout(function () {
            resolve("Chai is ready");
        }, 2000);
    });
}

function toastBread(message) {
    return new Promise(function (resolve, reject) {
        console.log("Received:", message);
        setTimeout(function () {
            reject("Bread is toasted");
        }, 1000);
    });
}

function serveBreakfast(message) {
    return new Promise(function (resolve, reject) {
        console.log("Received:", message);
        console.log("Serving breakfast");
        setTimeout(function () {
            resolve("Breakfast is served");
        }, 500);
    });
}

makeChai().then(function (chaiResult) {
    console.log(chaiResult);
    return toastBread(chaiResult);
}).then(function (breadResult) {
    console.log(breadResult);
    return serveBreakfast(breadResult);
}).then(function (breakfastResult) {
    console.log(breakfastResult);
}).catch(function (error) {
    console.log("Something went wrong:", error);
})