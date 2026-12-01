const form = document.getElementById("form-corrida");
const inputPiloto = document.getElementById("piloto");
const inputVoltas = document.getElementById("voltas");
const inputVelocidade = document.getElementById("velocidade");

const erroTopo = document.getElementById("mensagem-erro");
const erroPiloto = document.getElementById("erro-piloto");
const erroVoltas = document.getElementById("erro-voltas");
const erroVelocidade = document.getElementById("erro-velocidade");

const estadoVazio = document.getElementById("estado-vazio");
const dadosResultado = document.getElementById("dados-resultado");
const resPiloto = document.getElementById("res-piloto");
const resDistancia = document.getElementById("res-distancia");
const resTempo = document.getElementById("res-tempo");

const EXTENSAO_VOLTA_KM = 4;

function limparErros() {
  erroTopo.hidden = true;
  erroTopo.textContent = "";
  erroPiloto.textContent = "";
  erroVoltas.textContent = "";
  erroVelocidade.textContent = "";
}

form.addEventListener("submit", function (evento) {
  evento.preventDefault();
  limparErros();

  const piloto = inputPiloto.value.trim();
  const voltas = Number(inputVoltas.value);
  const velocidade = Number(inputVelocidade.value);

  let temErro = false;

  if (piloto.length < 2 || /^\d+$/.test(piloto)) {
    erroPiloto.textContent = "Digite um nome de piloto válido (mínimo 2 letras).";
    temErro = true;
  }

  if (inputVoltas.value === "" || !Number.isInteger(voltas) || voltas < 1 || voltas > 200) {
    erroVoltas.textContent = "Informe um número inteiro de voltas entre 1 e 200.";
    temErro = true;
  }

  if (inputVelocidade.value === "" || Number.isNaN(velocidade) || velocidade < 60 || velocidade > 350) {
    erroVelocidade.textContent = "Informe uma velocidade entre 60 e 350 km/h.";
    temErro = true;
  }

  if (temErro) {
    erroTopo.hidden = false;
    erroTopo.textContent = "Corrija os campos inválidos antes de calcular.";
    return;
  }

  const distanciaTotalKm = voltas * EXTENSAO_VOLTA_KM;
  const tempoEmHoras = distanciaTotalKm / velocidade;
  const tempoEmMinutos = tempoEmHoras * 60;

  estadoVazio.hidden = true;
  dadosResultado.hidden = false;

  resPiloto.textContent = piloto;
  resDistancia.textContent = `${distanciaTotalKm} km (${voltas} voltas de ${EXTENSAO_VOLTA_KM} km)`;
  resTempo.textContent = `${tempoEmMinutos.toFixed(1)} minutos (${tempoEmHoras.toFixed(2)} h)`;
});