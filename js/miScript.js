
class IMC {
    constructor(peso, altura) {
    this.peso = peso;
    this.altura = altura;
    }

    calcular() {
    return this.peso / (this.altura * this.altura);
    }

    categoria(imc) {
    if (imc < 18.5) return "Bajo peso";
    else if (imc < 25) return "Normal";
    else if (imc < 30) return "Sobrepeso";
    else return "Obesidad";
    }
}


document.getElementById("btnCalcular").addEventListener("click", function() {
let peso = parseFloat(document.getElementById("peso").value);
let altura = parseFloat(document.getElementById("altura").value);
let resultado = document.getElementById("resultado");

    if (isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
    resultado.textContent = "Por favor, ingresa valores válidos.";
    return;
    }

    let persona = new IMC(peso, altura);
    let imc = persona.calcular().toFixed(2);
    let cat = persona.categoria(imc);

    let imagen = "";
    if (cat === "Bajo peso") imagen = "img/bajoPeso.png";
    else if (cat === "Normal") imagen = "img/pesoNormal.png";
    else if (cat === "Sobrepeso") imagen = "img/sobrePeso.png";
    else imagen = "img/obesidad.png";

    resultado.innerHTML = `
    <p>Tu IMC es <b>${imc}</b> - ${cat}</p>
    <img src="${imagen}" alt="${cat}">
    `;
});