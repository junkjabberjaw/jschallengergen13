const leia = require("readline-sync")

let cedl1 = leia.questionFloat('Nota 1\n')
let cedl2 = leia.questionFloat('Nota 2\n')
let cedl3 = leia.questionFloat('Nota 3\n')
let cedl4 = leia.questionFloat('Nota 4\n')
const media = parseInt((cedl1 + cedl2 + cedl3 + cedl4) / 4)
console.log(media)