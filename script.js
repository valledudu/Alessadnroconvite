// MOSTRAR CAMPO PARA DIGITAR NOME

function confirmar(){

const campo = document.getElementById("campoNome");

campo.style.display = "flex";

criarBaloes();

}

// ESPERA A PÁGINA CARREGAR

document.addEventListener("DOMContentLoaded", () => {

const enviarBtn = document.getElementById("enviarBtn");

if(enviarBtn){

enviarBtn.addEventListener("click", enviarConfirmacao);

}

});

// FUNÇÃO DE ENVIO

function enviarConfirmacao(){

const nome = document.getElementById("nome").value.trim();

if(nome === ""){
alert("Digite seu nome!");
return;
}

soltarConfete();

const numero = "5561999615380";

const mensagem =
`Olá! Meu nome é ${nome} e estou confirmando presença na tarde com os amigos 🎉`;

const url =
`https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;

setTimeout(() => {

window.open(url, "_blank");

},1200);

}

// BALÕES

function criarBaloes(){

const container = document.getElementById("baloes-container");

for(let i=0;i<15;i++){

const balao = document.createElement("div");

balao.className = "balao";
balao.innerHTML = "🎈";

balao.style.left = Math.random()*100 + "vw";
balao.style.animationDuration = (5 + Math.random()*4) + "s";

container.appendChild(balao);

setTimeout(()=>{
balao.remove();
},9000);

}

}

// CONFETE

function soltarConfete(){

const canvas = document.getElementById("confete");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let pecas = [];

for(let i=0;i<150;i++){

pecas.push({

x: Math.random() * canvas.width,
y: -20, // começa acima da tela
r: Math.random() * 6 + 2,
velY: Math.random() * 3 + 2,
velX: Math.random() * 2 - 1

});

}

let tempo = 0;

function animar(){

ctx.clearRect(0,0,canvas.width,canvas.height);

ctx.fillStyle = "#FFD700";

pecas.forEach(p => {

ctx.beginPath();
ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
ctx.fill();

p.y += p.velY;
p.x += p.velX;

});

tempo++;

if(tempo < 180){
requestAnimationFrame(animar);
}

}

animar();

}