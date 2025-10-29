const luzVermelha = document.getElementById("vermelho");
const luzAmarela = document.getElementById("amarelo");
const luzVerde = document.getElementById("verde");
const statusTexto = document.getElementById("status");
const inputVelocidade = document.getElementById("velocidade");
const valorVelocidade = document.getElementById("valorVelocidade");

let intervalo = null;
let etapaAtual = 0; 
let tempo = parseInt(inputVelocidade.value);


inputVelocidade.addEventListener("input", () => {
  tempo = parseInt(inputVelocidade.value);
  valorVelocidade.textContent = tempo;
  if (intervalo) {
    iniciarSequencia(); 
  }
});


function apagarTodas() {
  luzVermelha.classList.remove("aceso");
  luzAmarela.classList.remove("aceso");
  luzVerde.classList.remove("aceso");
}

function acenderVermelho() {
  apagarTodas();
  luzVermelha.classList.add("aceso");
  statusTexto.textContent = "Estado atual: VERMELHO";
}

function acenderAmarelo() {
  apagarTodas();
  luzAmarela.classList.add("aceso");
  statusTexto.textContent = "Estado atual: AMARELO";
}

function acenderVerde() {
  apagarTodas();
  luzVerde.classList.add("aceso");
  statusTexto.textContent = "Estado atual: VERDE";
}

function iniciarSequencia() {
  pararSequencia(); 
  etapaAtual = 0;
  intervalo = setInterval(() => {
    if (etapaAtual === 0) acenderVermelho();
    else if (etapaAtual === 1) acenderAmarelo();
    else acenderVerde();
    etapaAtual = (etapaAtual + 1) % 3; 
  }, tempo);

  statusTexto.textContent = "Sequência automática iniciada";
}
function pararSequencia() {
  clearInterval(intervalo);
  intervalo = null;
  apagarTodas();
  statusTexto.textContent = "Sequência pausada";
}
document.getElementById("btnIniciar").addEventListener("click", iniciarSequencia);
document.getElementById("btnParar").addEventListener("click", pararSequencia);

document.getElementById("btnVermelho").addEventListener("click", () => {
  pararSequencia();
  acenderVermelho();
});

document.getElementById("btnAmarelo").addEventListener("click", () => {
  pararSequencia();
  acenderAmarelo();
});

document.getElementById("btnVerde").addEventListener("click", () => {
  pararSequencia();
  acenderVerde();
});
