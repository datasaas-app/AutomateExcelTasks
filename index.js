const fs = require("fs");
const path = require("path");

console.log("__dirname", __dirname);

const content = fs.readdirSync(__dirname);

console.log("content", content);

const oneUp = path.join(__dirname, "..");

const oneUpContent = fs.readdirSync(oneUp);
console.log("oneUpContent", oneUpContent);

const toMyFolder = path.join(__dirname, "..", "..", "..", "CodeExamples");
console.log("fs.readdirSync(toMyFolder", fs.readdirSync(toMyFolder));
