async function dataGiver() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Hello World");
        }, 2000);
    });    
}

// async keyword knows when it is returning a promise
// and it will automatically wrap the return value in a promise
// so we don't need to wrap it in a promise
// but if we want to return a promise then we can do it
// and it will not wrap the return value (a promise) in another promise

let dataPromise = dataGiver();
console.log(dataPromise); // Promise {<fulfilled>: "Hello World"}

async function fetchDataPromise(dataPromise) {
    console.log("Fetching Data");
    let reuslt = await dataPromise;
    console.log(reuslt);
    console.log("Data Fetched");
}

fetchDataPromise(dataPromise);

function waiter(time) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Waited for " + time + "ms");
        }, time);
    });
}

async function wait() {
    console.log("Waiting");
    let result = await waiter(2000);
    console.log(result);
    console.log("Waited");
}

wait();