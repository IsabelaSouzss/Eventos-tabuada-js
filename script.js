const formulario = document.getElementById("formTabuada");
const campoNumero = document.getElementById("numero");
const mensagem = document.getElementById("mensagem");
const resultado = document.getElementById("resultado");
const tituloResultado = document.getElementById("tituloResultado");
const listaTabuada = document.getElementById("listaTabuada");
const botaoLimpar = document.getElementById("botaoLimpar");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const numero = Number(campoNumero.value);

    if (campoNumero.value.trim() === "" || !Number.isFinite(numero)) {
        mensagem.textContent = "Digite um número válido.";
        resultado.style.display = "none";
        return;
    }

    mensagem.textContent = "";
    tituloResultado.textContent = "Tabuada do " + numero;
    listaTabuada.innerHTML = "";

    for (let i = 1; i <= 10; i++) {
        const item = document.createElement("li");
        item.innerHTML = numero + " x " + i + " = <strong>" + (numero * i) + "</strong>";
        listaTabuada.appendChild(item);
    }

    resultado.style.display = "block";
});

botaoLimpar.addEventListener("click", function() {
    campoNumero.value = "";
    mensagem.textContent = "";
    listaTabuada.innerHTML = "";
    resultado.style.display = "none";
    campoNumero.focus();
});
