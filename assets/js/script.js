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

/* ==========================================================================
   7. CARRUSEL AUTOMOVIBLE DE HABILIDADES CON MOCKUPS
   Cambia cada 5 segundos, se pausa al pasar el cursor y soporta swipe móvil.
   ========================================================================== */
const SKILL_SLIDES = [
  {
    category: "01 / Frontend Web",
    title: "Desarrollo Web Moderno",
    desc: "Maquetación con HTML5 semántico, personalización de variables en Tailwind CSS v4 y componentes interactivos accesibles en JavaScript puro.",
    tags: ["HTML5", "CSS3", "Tailwind CSS v4", "JavaScript", "W3C"]
  },
  {
    category: "02 / Escritorio",
    title: "C# / .NET Windows Forms",
    desc: "Construcción de aplicaciones de escritorio orientadas a control de trámites, registro de expedientes y generación estructurada de reportes.",
    tags: ["C#", ".NET", "Windows Forms", "Reportes"]
  },
  {
    category: "03 / Productividad",
    title: "Excel VBA y Automatización",
    desc: "Diseño de macros y flujos automáticos para consolidar listados diarios, evitar errores repetitivos y acelerar tareas administrativas.",
    tags: ["Excel VBA", "Macros", "Automatización", "Reportes diarios"]
  },
  {
    category: "04 / Infraestructura",
    title: "Git, Despliegue y Servidores",
    desc: "Control de versiones en equipo con Git y GitHub, publicación continua en Vercel, además de virtualización y administración básica de servidores.",
    tags: ["Git", "GitHub", "Vercel", "Virtualización", "Servidores"]
  }
];

const skillsCarousel = document.getElementById("skillsCarousel");
const skillMockups = document.querySelectorAll(".skill-mockup");
const skillTabs = document.querySelectorAll(".skill-tab");
const skillPauseBtn = document.getElementById("skillPause");

if (skillsCarousel && skillMockups.length > 0) {
  const SKILL_DURATION = 5000;
  let skillIndex = 0;
  let skillPaused = false;
  let skillTimer = null;

  function renderSkill(index) {
    skillIndex = (index + SKILL_SLIDES.length) % SKILL_SLIDES.length;
    const item = SKILL_SLIDES[skillIndex];

    document.getElementById("skillCategory").textContent = item.category;
    document.getElementById("skillCounter").textContent = `${skillIndex + 1} / ${SKILL_SLIDES.length}`;
    document.getElementById("skillTitle").textContent = item.title;
    document.getElementById("skillDesc").textContent = item.desc;

    const tagsBox = document.getElementById("skillTags");
    tagsBox.replaceChildren();
    item.tags.forEach((tag) => {
      const span = document.createElement("span");
      span.className = "px-2.5 py-1 rounded border border-steel/25 dark:border-platinum/15 bg-[#F7F8F6] dark:bg-navy";
      span.textContent = tag;
      tagsBox.appendChild(span);
    });

    skillMockups.forEach((mockup, i) => {
      mockup.classList.toggle("hidden", i !== skillIndex);
    });

    skillTabs.forEach((tab, i) => {
      const bar = tab.querySelector(".skill-bar");
      bar.classList.remove("progress-fill");
      bar.style.transform = i === skillIndex ? "" : "scaleX(0)";
      tab.classList.toggle("bg-platinum/55", i === skillIndex);
      tab.classList.toggle("dark:bg-navy-card", i === skillIndex);
      if (i === skillIndex) {
        void bar.offsetWidth;
        bar.classList.add("progress-fill");
      }
    });

    restartSkillTimer();
  }

  function restartSkillTimer() {
    clearInterval(skillTimer);
    if (!skillPaused) {
      skillTimer = setInterval(() => renderSkill(skillIndex + 1), SKILL_DURATION);
    }
  }

  document.getElementById("skillPrev").addEventListener("click", () => renderSkill(skillIndex - 1));
  document.getElementById("skillNext").addEventListener("click", () => renderSkill(skillIndex + 1));

  skillTabs.forEach((tab) => {
    tab.addEventListener("click", () => renderSkill(Number(tab.dataset.skill)));
  });

  if (skillPauseBtn) {
    skillPauseBtn.addEventListener("click", () => {
      skillPaused = !skillPaused;
      skillsCarousel.classList.toggle("carousel-paused", skillPaused);
      skillPauseBtn.textContent = skillPaused ? "Reanudar" : "Pausar";
      restartSkillTimer();
    });
  }

  skillsCarousel.addEventListener("mouseenter", () => {
    if (!skillPaused) {
      skillsCarousel.classList.add("carousel-paused");
      clearInterval(skillTimer);
    }
  });

  skillsCarousel.addEventListener("mouseleave", () => {
    if (!skillPaused) {
      skillsCarousel.classList.remove("carousel-paused");
      restartSkillTimer();
    }
  });

  let touchX = 0;
  skillsCarousel.addEventListener("touchstart", (e) => {
    touchX = e.changedTouches[0].screenX;
  }, { passive: true });

  skillsCarousel.addEventListener("touchend", (e) => {
    const diff = e.changedTouches[0].screenX - touchX;
    if (Math.abs(diff) > 45) {
      renderSkill(diff < 0 ? skillIndex + 1 : skillIndex - 1);
    }
  }, { passive: true });

  renderSkill(0);
}

