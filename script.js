function escuro() {
    window.document.body.style.background = "black"
}
function claro() {
    window.document.body.style.background = "cadetblue"
}
function sair() {
    var resposta = window.confirm ("Você deseja continuar?")
if(resposta == true){
    window.Location.href = 'sair.html'
    }
    else{ alert ("Você continua na pagina.")
    }
}

function calcular(){
    var numero1 = parseFloat(document.getElementById('num1').value)
    var numero2 = parseFloat(document.getElementById('num2').value)
    var soma = numero1 + numero2
    document.write(soma)
    document.write('resultado').innerHTML = "A soma é: " + soma
    if(soma>= 10) {
        document.write('resultado').innerHTML = "A soma é maior ou igual a 10: " + soma
    } else if (soma >= 5){
        document.write('resultado').innerHTML = "A soma é maior ou igual a 5: " + soma
    } else {
        alert("A soma é menor que 5:" + soma)
    }
}
