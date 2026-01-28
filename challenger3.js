const leia = require("readline-sync")

let salB = leia.questionFloat("Qual é o seu salario bruto?\n")
let adN = leia.questionFloat("Adicional norturno:\n")
let hEx= leia.questionFloat("Horas extras:\n")
let desconto = leia.questionFloat('Desconto:\n')

const salLiq = salB + adN+ (hEx * 5) - desconto
console.log(salLiq)