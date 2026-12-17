/* Hoja de Vida — Jorge Armando Moreno Vargas
   Comportamiento modular: tema, menú móvil, impresión PDF, calculadora y contacto. */

/* ==========================================================================
   1. AÑO AUTOMÁTICO EN EL PIE DE PÁGINA
   ========================================================================== */
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

/* ==========================================================================
   2. TEMA OSCURO / CLARO CON PERSISTENCIA EN localStorage
   ========================================================================== */
const root = document.documentElement;
const botonTema = document.getElementById("btn-tema");

try {
  const savedTheme = localStorage.getItem("cv-theme");
  if (savedTheme === "light") {
    root.classList.remove("dark");
  } else if (savedTheme === "dark") {
    root.classList.add("dark");
  }
} catch (e) {}

function syncThemeButton() {
  if (!botonTema) return;
  const isDark = root.classList.contains("dark");
  botonTema.textContent = isDark ? "Claro" : "Oscuro";
  botonTema.setAttribute("aria-pressed", String(isDark));
}

if (botonTema) {
  botonTema.addEventListener("click", () => {
    const isDark = root.classList.toggle("dark");
    try {
      localStorage.setItem("cv-theme", isDark ? "dark" : "light");
    } catch (e) {}
    syncThemeButton();
  });
  syncThemeButton();
}

/* ==========================================================================
   3. MENÚ MÓVIL RESPONSIVE Y ACCESIBLE
   ========================================================================== */
const navToggle = document.getElementById("navToggle");
const mobileNav = document.getElementById("mobileNav");

if (navToggle && mobileNav) {
  function setMobileMenu(open) {
    mobileNav.classList.toggle("hidden", !open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    navToggle.textContent = open ? "✕" : "☰";
  }

  navToggle.addEventListener("click", () => {
    setMobileMenu(mobileNav.classList.contains("hidden"));
  });

  mobileNav.addEventListener("click", (e) => {
    if (e.target.closest("a")) setMobileMenu(false);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setMobileMenu(false);
  });
}

/* ==========================================================================
   4. IMPRIMIR / GUARDAR COMO PDF
   Cambia temporalmente a modo claro al imprimir para ahorrar tinta y mejorar contraste.
   ========================================================================== */
function printCV() {
  const wasDark = root.classList.contains("dark");
  if (wasDark) root.classList.remove("dark");
  window.print();
  if (wasDark) root.classList.add("dark");
}

const btnImprimir = document.getElementById("btn-imprimir");
const btnImprimirMobile = document.getElementById("btn-imprimir-mobile");
if (btnImprimir) btnImprimir.addEventListener("click", printCV);
if (btnImprimirMobile) btnImprimirMobile.addEventListener("click", printCV);

/* ==========================================================================
   5. CALCULADORA DE PROMEDIO (VALIDACIÓN DE RANGO 0–100)
   ========================================================================== */
const btnCalcular = document.getElementById("btn-calcular");
const btnLimpiar = document.getElementById("btn-limpiar");
const resultadoPromedio = document.getElementById("resultado-promedio");
const notaInputs = [
  document.getElementById("nota1"),
  document.getElementById("nota2"),
  document.getElementById("nota3")
];

if (btnCalcular && resultadoPromedio) {
  btnCalcular.addEventListener("click", () => {
    const valores = [];

    for (let i = 0; i < notaInputs.length; i++) {
      const raw = notaInputs[i].value.trim();
      const num = Number(raw);

      if (raw === "" || Number.isNaN(num) || num < 0 || num > 100) {
        notaInputs[i].setAttribute("aria-invalid", "true");
        notaInputs[i].focus();
        resultadoPromedio.className = "mt-5 text-sm font-semibold min-h-[1.5rem] text-red-700 dark:text-red-400";
        resultadoPromedio.textContent = `Ingresa una nota válida entre 0 y 100 en Nota ${i + 1}.`;
        return;
      }

      notaInputs[i].setAttribute("aria-invalid", "false");
      valores.push(num);
    }

    const promedio = (valores[0] + valores[1] + valores[2]) / 3;
    const aprobado = promedio >= 51;

    resultadoPromedio.className = aprobado
      ? "mt-5 text-sm font-semibold min-h-[1.5rem] text-emerald-700 dark:text-emerald-400"
      : "mt-5 text-sm font-semibold min-h-[1.5rem] text-red-700 dark:text-red-400";

    resultadoPromedio.textContent = `Promedio: ${promedio.toFixed(2)} — ${aprobado ? "Aprobado" : "Reprobado"}`;
  });
}

if (btnLimpiar && resultadoPromedio) {
  btnLimpiar.addEventListener("click", () => {
    notaInputs.forEach((input) => {
      if (input) {
        input.value = "";
        input.setAttribute("aria-invalid", "false");
      }
    });
    resultadoPromedio.textContent = "";
  });
}

/* ==========================================================================
   6. VALIDACIÓN ACCESIBLE DEL FORMULARIO DE CONTACTO
   ========================================================================== */
const formContacto = document.getElementById("form-contacto");

if (formContacto) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  formContacto.addEventListener("submit", (e) => {
    e.preventDefault();

    const nombreInput = document.getElementById("nombre");
    const emailInput = document.getElementById("email");
    const mensajeInput = document.getElementById("mensaje");
    const errorEl = document.getElementById("mensaje-error");
    const exitoEl = document.getElementById("mensaje-exito");

    const nombre = nombreInput.value.trim();
    const email = emailInput.value.trim();
    const mensaje = mensajeInput.value.trim();

    errorEl.textContent = "";
    exitoEl.textContent = "";
    [nombreInput, emailInput, mensajeInput].forEach((el) => el.setAttribute("aria-invalid", "false"));

    if (nombre.length < 2) {
      errorEl.textContent = "Por favor, escribe tu nombre completo.";
      nombreInput.setAttribute("aria-invalid", "true");
      nombreInput.focus();
      return;
    }

    if (!emailRegex.test(email)) {
      errorEl.textContent = "Ingresa un correo electrónico válido (ejemplo: nombre@dominio.com).";
      emailInput.setAttribute("aria-invalid", "true");
      emailInput.focus();
      return;
    }

    if (mensaje.length < 10) {
      errorEl.textContent = "El mensaje debe tener al menos 10 caracteres.";
      mensajeInput.setAttribute("aria-invalid", "true");
      mensajeInput.focus();
      return;
    }

    exitoEl.textContent = `¡Gracias, ${nombre}! Tu mensaje fue validado correctamente.`;
    formContacto.reset();
  });
}
