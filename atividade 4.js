var nome = prompt("Digite o seu nome")
var sobrenome = prompt("Digite o sobrenome")
var datadenascimento = prompt("Digite sua data de nascimento: ")
var anodenasc = parseInt(prompt("Digite seu ano de nascimento"))
var idade = 2025 - anodenasc

document.write ("Seu nome é: "+ nome +" "+ sobrenome+ ", nasceu em "+ datadenascimento+" e tem ou completará" + idade+ " anos neste ano.")     