const formulario = document.getElementById("form-relato");
const lista = document.getElementById("lista-alertas");
const filtro = document.getElementById("filtro-bairro");

let alertas = JSON.parse(localStorage.getItem("alertas")) || [];

function mostrarAlertas() {
    const termo = filtro.value.toLowerCase();
    lista.innerHTML = "";

    alertas
        .filter(function (alerta) {
            return alerta.bairro.toLowerCase().includes(termo);
        })
        .forEach(function (alerta) {
            const item = document.createElement("li");
            item.className = "risco-" + alerta.gravidade;
            item.textContent = alerta.bairro + " - " + alerta.ponto + " (" + alerta.gravidade + "): " + alerta.descricao;
            lista.appendChild(item);
        });
}

formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const novoAlerta = {
        bairro: document.getElementById("bairro").value,
        ponto: document.getElementById("ponto").value,
        gravidade: document.getElementById("gravidade").value,
        descricao: document.getElementById("descricao").value
    };

    alertas.unshift(novoAlerta);
    localStorage.setItem("alertas", JSON.stringify(alertas));

    mostrarAlertas();
    formulario.reset();
});

filtro.addEventListener("input", mostrarAlertas);

mostrarAlertas();;