document.getElementById("danzaForm").addEventListener("submit", function(e) {
    e.preventDefault();
    const nombre = document.getElementById("nombre").value;
    const danza = document.getElementById("danza").value;
    const mensaje = document.getElementById("mensaje");

    mensaje.textContent = `¡Gracias ${nombre}! Tu opinión sobre la danza ${danza} ha sido registrada.`;
    this.reset();
});