const FileSystem = require("fs")


fetchByCb

console.log("start")

FileSystem.readFile("f1.txt", function (err, data) {
    if (err) {
        console.log("Cannot read/find file")
    } else {
        console.log(data.toString())
    }
})
// console.log(data.toString())
console.log("end")

FileSystem.readFile("f3.txt", function (err, data) {
    if (err) {
        console.log("Cannot read/find file")
    } else {
        console.log(data.toString())
    }
})

FileSystem.readFile("f2.txt", function (err, data) {
    if (err) {
        console.log("Cannot read/find file")
    } else {
        console.log(data.toString())
    }
})

let a = []
a.push(1)
console.log(a) // [1]