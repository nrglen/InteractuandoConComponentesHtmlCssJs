

function Votar(this) {
    alert("¡Gracias por tu voto!");
    
    let contadorVotos = this.document.getElementById("contadorVotos");
    let votos = parseInt(contadorVotos.innerText);
    votos += 1;
    contadorVotos.innerText = votos;
    console.log(`Van ${votos} Votos`);
}