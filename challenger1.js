const leia = require("readline-sync")

let salario = leia.questionFloat("Digite seu salario:\n")
console.log(salario)
let bonus = leia.questionFloat("Digite seu bonus:\n")
console.log(bonus)
let salN = salario + bonus;
console.log(salN)