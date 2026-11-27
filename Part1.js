const path = require("path")
const fs = require("fs")
const EventEmitter = require("events")
const os = require("os")
const zlib = require("zlib")
const { pipeline } = require("stream")


//------------------------------------------------------------------------
// 1
// function showCurrentPath() {
//     console.log({
//         File: __filename,
//         Dir: path.dirname(__filename)
//     })
// }
// showCurrentPath()


//------------------------------------------------------------------------
// 2
// function getFileName(filePath) {
//     return path.basename(filePath)
// }
// console.log(getFileName("/user/files/report.pdf"))


//------------------------------------------------------------------------
// 3
// function buildPath(obj) {
//     return path.posix.join(obj.dir, obj.name + obj.ext)
// }
// console.log(buildPath({ dir: "/folder", name: "app", ext: ".js" }))


//------------------------------------------------------------------------
// 4
// function getExtension(filePath) {
//     return path.extname(filePath)
// }
// console.log(getExtension("/docs/readme.md"))


//------------------------------------------------------------------------
// 5
// function parsePath(filePath) {
//     const parsed = path.parse(filePath)
//     return { Name: parsed.name, Ext: parsed.ext }
// }
// console.log(parsePath("/home/app/main.js"))


//------------------------------------------------------------------------
// 6
// function checkAbsolute(filePath) {
//     return path.isAbsolute(filePath)
// }
// console.log(checkAbsolute("/home/user/file.txt"))


//------------------------------------------------------------------------
// 7
// function joinPaths(...parts) {
//     return path.join(...parts)
// }
// console.log(joinPaths("src", "components", "App.js"))


//------------------------------------------------------------------------
// 8
// function toAbsolute(relativePath) {
//     return path.resolve(relativePath)
// }
// console.log(toAbsolute("./index.js"))


//------------------------------------------------------------------------
// 9
// function combinePaths(path1, path2) {
//     return path.join(path1, path2)
// }
// console.log(combinePaths("/folder1", "folder2/file.txt"))


//------------------------------------------------------------------------
// 10
// const filePath = path.join(__dirname, "temp10.txt")
// fs.writeFileSync(filePath, "temp")
// function deleteFile(target) {
//     fs.unlink(target, (err) => {
//         if (err) {
//             console.log(err)
//         } else {
//             console.log("The file.txt is deleted.")
//         }
//     })
// }
// deleteFile(filePath)


//------------------------------------------------------------------------
// 11
// function createFolder(folderName) {
//     fs.mkdirSync(path.join(__dirname, folderName))
//     console.log("Success")
// }
// createFolder("newFolder")


//------------------------------------------------------------------------
// 12
// const myEmitter = new EventEmitter()
// myEmitter.on("start", () => {
//     console.log("Welcome event triggered!")
// })
// myEmitter.emit("start")


//------------------------------------------------------------------------
// 13
// const loginEmitter = new EventEmitter()
// loginEmitter.on("login", (username) => {
//     console.log(`User logged in: ${username}`)
// })
// loginEmitter.emit("login", "Ahmed")


//------------------------------------------------------------------------
// 14
// fs.writeFileSync("./notes.txt", "This is a note.")
// const content = fs.readFileSync("./notes.txt", "utf8")
// console.log(content)


//------------------------------------------------------------------------
// 15
// fs.writeFile("./async.txt", "Async save", (err) => {
//     if (err) console.log(err)
// })


//------------------------------------------------------------------------
// 16
// function pathExists(p) {
//     return fs.existsSync(p)
// }
// console.log(pathExists("./notes.txt"))


//------------------------------------------------------------------------
// 17
// function getOsInfo() {
//     return {
//         Platform: os.platform(),
//         Arch: os.arch()
//     }
// }
// console.log(getOsInfo())


//------------------------------------------------------------------------
// 18
// fs.writeFileSync("./big.txt", "Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ".repeat(5))
// const stream = fs.createReadStream("./big.txt", {
//     encoding: "utf8",
//     highWaterMark: 30
// })
// stream.on("data", (chunk) => {
//     console.log(chunk)
// })
// stream.on("end", () => {
//     console.log("done reading")
// })


//------------------------------------------------------------------------
// 19
// fs.writeFileSync("./source.txt", "hello from source file\n".repeat(50))
// const reader = fs.createReadStream("./source.txt")
// const writer = fs.createWriteStream("./dest.txt")
// reader.pipe(writer)
// writer.on("finish", () => {
//     console.log("File copied using streams")
// })


//------------------------------------------------------------------------
// 20
// fs.writeFileSync("./data.txt", "some data to compress ".repeat(200))
// pipeline(
//     fs.createReadStream("./data.txt"),
//     zlib.createGzip(),
//     fs.createWriteStream("./data.txt.gz"),
//     (err) => {
//         if (err) {
//             console.log(err)
//         } else {
//             console.log("compressed successfully")
//         }
//     }
// )
