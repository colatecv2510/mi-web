// Marca en la navegación la sección que cruza la línea de lectura.
// La línea baja de arriba a abajo de la ventana según avanza el desplazamiento,
// para que las secciones cortas del final también tengan su turno.
const links = [...document.querySelectorAll(".nav a")];
const sections = links.map((link) => document.querySelector(link.hash));
let chosen = -1; // sección pulsada en el menú, hasta que el usuario se desplace

function markCurrent() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? Math.min(Math.max(window.scrollY / scrollable, 0), 1) : 0;
  const line = window.innerHeight * progress;
  let current = 0;
  sections.forEach((section, i) => {
    if (section.getBoundingClientRect().top <= line) current = i;
  });
  if (chosen >= 0) current = chosen;
  links.forEach((link, i) => {
    if (i === current) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  });
}

links.forEach((link, i) => {
  link.addEventListener("click", () => {
    chosen = i;
    markCurrent();
  });
});

["wheel", "touchmove", "keydown", "pointerdown"].forEach((type) => {
  window.addEventListener(type, () => { chosen = -1; }, { passive: true });
});

window.addEventListener("scroll", markCurrent, { passive: true });
window.addEventListener("resize", markCurrent);
markCurrent();

// Copia el correo; sin permiso de portapapeles queda el enlace mailto.
const copyButton = document.querySelector("[data-copy]");
let timer;

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(copyButton.dataset.copy);
    copyButton.textContent = "Copiado";
  } catch {
    copyButton.textContent = "No se pudo copiar";
  }
  clearTimeout(timer);
  timer = setTimeout(() => { copyButton.textContent = "Copiar"; }, 2000);
});
