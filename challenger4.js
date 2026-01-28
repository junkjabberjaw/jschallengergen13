const leia = require("readline-sync")

let number1 = leia.questionFloat('Number one:\n')
let number2 = leia.questionFloat('Number two:\n')
let number3 = leia.questionFloat('Number Three:\n')
let number4 = leia.questionFloat('Number Four:\n')

const calculo = number1  * number2 - number3 * number4 ;
console.log(calculo)
