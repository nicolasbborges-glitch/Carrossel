
let produtos = document.querySelectorAll(".produto");

let indiceProduto = 0;

function mostrarProduto() {

    produtos.forEach(function(img) {
        img.classList.remove("ativa");
    });

    produtos[indiceProduto].classList.add("ativa");
}

function proximoProduto() {

    indiceProduto++;

    if (indiceProduto >= produtos.length) {
        indiceProduto = 0;
    }

    mostrarProduto();
}

function anteriorProduto() {

    indiceProduto--;

    if (indiceProduto < 0) {
        indiceProduto = produtos.length - 1;
    }

    mostrarProduto();
}

let filmes = document.querySelectorAll(".filme");

let indiceFilme = 0;

function mostrarFilme() {

    filmes.forEach(function(img) {
        img.classList.remove("ativaFilme");
    });

    filmes[indiceFilme].classList.add("ativaFilme");
}

function avancarAutomatico() {

    indiceFilme++;

    if (indiceFilme >= filmes.length) {
        indiceFilme = 0;
    }

    mostrarFilme();
}

setInterval(avancarAutomatico, 3000);