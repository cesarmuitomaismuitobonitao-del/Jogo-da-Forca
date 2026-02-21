const palavras = [
    {
        palavra: ["MAÇÃ","PERA","MAMÃO","BANANA","MANGA","MORANGO","AMEIXA","MELANCIA","UVA"],
        dica: "Frutas"
    },
    {
        palavra: ["BRASIL","ARGENTINA","FRANÇA","ALEMANHA","ESPANHA","ITÁLIA","INGLATERRA",
                  "PORTUGAL","CHILE","BOLÍVIA","EQUADOR","CANADÁ","MÉXICO","NICARÁGUA",
                  "COSTA RICA","PARAGUAI","URUGUAI","SURINAME","GUIANA","CHINA",
                  "JAPÃO","MONGÓLIA","NEPAL","INDONÉSIA","AUSTRÁLIA",
                  "NOVA ZELANDIA","COREIA DO SUL","TAIWAN","MAURITANIA",
                  "NIGÉRIA","LAOS","BANGLADESH","TOGO","ÁFRICA DO SUL","ARGÉLIA"],
        dica: "Países"
    }
];

let palavraSelecionada = "";
let letrasCorretas = [];
let letrasErradas = [];
let erros = 0;
let pontos = 0;
const maxErros = 6;

// Elementos
const wordEl = document.getElementById("word");
const wrongEl = document.getElementById("wrong-letters");
const tentativasEl = document.getElementById("tentativas");
const mensagemEl = document.getElementById("mensagem");
const dicaEl = document.getElementById("dica");
const pontosEl = document.getElementById("pontos");
const restartBtn = document.getElementById("restart");

const canvas = document.getElementById("forca");
const ctx = canvas.getContext("2d");

restartBtn.addEventListener("click", startGame);

function startGame() {

    const categoria = palavras[Math.floor(Math.random() * palavras.length)];

    palavraSelecionada =
        categoria.palavra[Math.floor(Math.random() * categoria.palavra.length)];

    letrasCorretas = [];
    letrasErradas = [];
    erros = 0;

    dicaEl.innerText = "Dica: " + categoria.dica;
    mensagemEl.innerText = "";

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    desenharBase();

    criarTeclado();
    atualizarTela();
}

function criarTeclado() {
    const teclado = document.getElementById("keyboard");
    teclado.innerHTML = "";

    for (let i = 65; i <= 90; i++) {
        const botao = document.createElement("button");
        botao.innerText = String.fromCharCode(i);

        botao.addEventListener("click", function () {
            this.disabled = true;
            verificarLetra(this.innerText);
        });

        teclado.appendChild(botao);
    }
}

function verificarLetra(letra) {

    if (palavraSelecionada.includes(letra)) {
        if (!letrasCorretas.includes(letra)) {
            letrasCorretas.push(letra);
        }
        mostrarMensagem("Letra correta ✅", "green");
    } else {
        if (!letrasErradas.includes(letra)) {
            letrasErradas.push(letra);
            erros++;
            desenharBoneco(erros);
        }
        mostrarMensagem("Letra errada ❌", "red");
    }

    atualizarTela();
    verificarFim();
}

function atualizarTela() {

    wordEl.innerHTML = palavraSelecionada
        .split("")
        .map(l => letrasCorretas.includes(l) ? l : "_")
        .join(" ");

    wrongEl.innerText = letrasErradas.join(" ");
    tentativasEl.innerText = maxErros - erros;
}

function verificarFim() {

    if (!wordEl.innerText.includes("_")) {
        pontos += 10;
        pontosEl.innerText = pontos;
        mostrarMensagem("Você ganhou 🎉", "blue");
        desativarTeclado();
    }

    if (erros >= maxErros) {
        mostrarMensagem("Você perdeu 😢 Palavra: " + palavraSelecionada, "red");
        desativarTeclado();
    }
}

function desativarTeclado() {
    document.querySelectorAll("#keyboard button")
        .forEach(btn => btn.disabled = true);
}

function mostrarMensagem(texto, cor) {
    mensagemEl.innerText = texto;
    mensagemEl.style.color = cor;
}

function desenharBase() {
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(10, 240);
    ctx.lineTo(190, 240);
    ctx.moveTo(50, 240);
    ctx.lineTo(50, 20);
    ctx.lineTo(140, 20);
    ctx.lineTo(140, 40);
    ctx.stroke();
}

function desenharBoneco(erros) {

    if (erros >= 1) {
        ctx.beginPath();
        ctx.arc(140, 60, 20, 0, Math.PI * 2);
        ctx.stroke();
    }

    if (erros >= 2) {
        ctx.beginPath();
        ctx.moveTo(140, 80);
        ctx.lineTo(140, 150);
        ctx.stroke();
    }

    if (erros >= 3) {
        ctx.beginPath();
        ctx.moveTo(140, 100);
        ctx.lineTo(110, 130);
        ctx.stroke();
    }

    if (erros >= 4) {
        ctx.beginPath();
        ctx.moveTo(140, 100);
        ctx.lineTo(170, 130);
        ctx.stroke();
    }

    if (erros >= 5) {
        ctx.beginPath();
        ctx.moveTo(140, 150);
        ctx.lineTo(110, 200);
        ctx.stroke();
    }

    if (erros >= 6) {
        ctx.beginPath();
        ctx.moveTo(140, 150);
        ctx.lineTo(170, 200);
        ctx.stroke();
    }
}

startGame();