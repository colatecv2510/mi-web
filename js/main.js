// Al llegar a un proyecto desde un enlace (#dns, #active-directory...), lo abre.
function openProject(hash) {
  const target = hash.length > 1 && document.getElementById(hash.slice(1));
  const details = target && target.matches(".project") && target.querySelector("details");
  if (details) details.open = true;
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", () => openProject(link.hash));
});
addEventListener("hashchange", () => openProject(location.hash));
openProject(location.hash);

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
