const formulario = document.getElementById("form-relato");
const lista = document.getElementById("lista-alertas");

formulario.addEventListener("submit",function (evento) {
    evento.preventDefault();

    const bairro = document.getElementById("bairro").value;
    const ponto = document.getElementById("ponto").value;
    const gravidade = document.getElementById("gravidade").value;
    const descricao = document.getElementById("descricao").value;

    const item = document.createElement("li");
    item.textContent = bairro + " - " + ponto + " (" + gravidade + "): " + descricao;

    lista.prepend(item);
    formulario.reset();
});
