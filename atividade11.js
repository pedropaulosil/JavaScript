var produto = prompt("Insira o nome do produto: ")
var valor  = parseFloat(prompt("Insira o valor do produto " + produto +":"))
var juros = parseFloat(prompt("Insira o valor do juros: "))
var contajuros = valor * (juros/100)
var valortotal = contajuros + valor
document.write("O produto " + produto + " com o valor de " + valor + " e juros de " + juros + " %" + ", tem o valor total de "+ valortotal)