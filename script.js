// 1. MODO OSCURO Y CLARO
const botonTema = document.getElementById("btn-tema");

botonTema.addEventListener("click", () => {
    document.body.classList.toggle("modo-oscuro");

    if (document.body.classList.contains("modo-oscuro")) {
        botonTema.textContent = "☀️ Modo Claro";
    } else {
        botonTema.textContent = "🌙 Cambiar Tema";
    }
});

// 2. VALIDACIÓN DEL FORMULARIO DE CONTACTO
const formContacto = document.getElementById("form-contacto");

formContacto.addEventListener("submit", (e) => {
    e.preventDefault(); // Evita que se recargue la página

    const nombre = document.getElementById("nombre").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensaje = document.getElementById("mensaje").value.trim();
    const error = document.getElementById("mensaje-error");
    const exito = document.getElementById("mensaje-exito");

    error.textContent = "";
    exito.textContent = "";

    if (nombre === "") {
        error.textContent = "El nombre es obligatorio.";
        return;
    }

    if (!email.includes("@") || !email.includes(".")) {
        error.textContent = "Ingresa un correo electrónico válido.";
        return;
    }

    if (mensaje.length < 10) {
        error.textContent = "El mensaje debe tener al menos 10 caracteres.";
        return;
    }

    exito.textContent = "¡Gracias, " + nombre + "! Tu mensaje fue enviado.";
    formContacto.reset();
});
// 3. CALCULADORA DE PROMEDIO
const btnCalcular = document.getElementById("btn-calcular");

btnCalcular.addEventListener("click", () => {
    const nota1 = parseFloat(document.getElementById("nota1").value) || 0;
    const nota2 = parseFloat(document.getElementById("nota2").value) || 0;
    const nota3 = parseFloat(document.getElementById("nota3").value) || 0;

    const promedio = (nota1 + nota2 + nota3) / 3;
    let estado;

    if (promedio >= 51) {
        estado = "Aprobado ✅";
    } else {
        estado = "Reprobado ❌";
    }

    document.getElementById("resultado-promedio").textContent =
        "Tu promedio es: " + promedio.toFixed(2) + " – " + estado;
});