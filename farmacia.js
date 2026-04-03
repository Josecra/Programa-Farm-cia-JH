const nameMedicamento = document.getElementById("nameMedicamento")
const inMedicamento = document.getElementById("inMedicamento")
const btMedicamento = document.getElementById("btMedicamento")
const outMedicamento = document.getElementById("outMedicamento")

btMedicamento.addEventListener("click", calcularMedidas)

function calcularMedidas() {
    var name = nameMedicamento
    var desconto = Number(inMedicamento.value)
    var conta = 2*desconto
    var resultado = Math.round(conta)
    outMedidas.innerHTML = "Promoção de " + nameMedicamento <br> "Leve 2 por apenas " + resultado
}