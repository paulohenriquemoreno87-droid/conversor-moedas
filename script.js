function converter() {
    let valor = document.getElementById("valor").value;

    let cotacao = 5;

    let convertido = valor / cotacao;

    document.getElementById("resultado").innerText =
    "valor em dólar: $" + convertido.toFixed(2);

}

function converter() {

    let valor = document.getElementById("valor").value;
    let moeda = document.getElementById("moeda").value;

    let cotacao;

    if (moeda === "dolar") {
        cotacao = 5;
    } else {
        cotacao = 5.9;
    }

    let convertido = valor / cotacao;

    document.getElementById("resultado").innerText =
    "valor convertido: " + convertido.toFixed(2);

    if (valor ==="") {
        alert("Digite um valor!");
        return;
    }
}



