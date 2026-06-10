let nombre = prompt("¿Cuál es tu nombre?");
document.getElementById("nombre-usuario").innerText = nombre;

let formulario = document.getElementById("formulario-danza");

formulario.addEventListener("submit", function(event) {
    event.preventDefault(); 
    
    let danzaSeleccionada = document.getElementById("danza-seleccionada").value;
    let comentarioEscrito = document.getElementById("danza-escrita").value;
    
    alert("Usuario: " + nombre + "\nDanza: " + danzaSeleccionada + "\nComentario: " + comentarioEscrito);
});