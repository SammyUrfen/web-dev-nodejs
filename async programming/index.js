// console.log("start")

// function test() {
//     console.log("test")
// }

// setTimeout(() => console.log("test2"), 2)
// setTimeout(test, 0)

function P() {
    console.log("P")
}
function Q() {
    console.log("Q")
}


setTimeout(P, 200)
setTimeout(Q, 100)
console.log("R")