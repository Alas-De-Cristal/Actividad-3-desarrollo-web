
// Animación de scroll: muestra secciones al hacer scroll
const secciones = document.querySelectorAll("section");

function mostrarSeccion() {
  secciones.forEach(sec => {
    const rect = sec.getBoundingClientRect();
    if (rect.top < window.innerHeight - 50) {
      sec.classList.add("visible");
    }
  });
}

window.addEventListener("scroll", mostrarSeccion);
window.addEventListener("load", mostrarSeccion);
