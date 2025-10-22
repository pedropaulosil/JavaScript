var produto = prompt("Insira o nome do produto: ")
var valor = parseFloat(prompt("Digite o valor do produto " + produto + " em reais:"))
var cotação = parseFloat(prompt("Digite a cotação do dollar: "))
var valorfinal = valor/cotação

document.write(" O valor em reais é: " + valor + ", o valor do produto " + produto +" em dollares é: " + valorfinal + ", considerando a cotação do dollar em "+ cotação)
