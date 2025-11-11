function mostrarModulo(num) {
  // Ocultar inicio
  document.getElementById("inicio").style.display = "none";
  document.getElementById("footer-inicio").style.display = "none";

  // Ocultar todos los módulos
  document.querySelectorAll(".modulo").forEach(m => m.style.display = "none");

  // Mostrar el módulo seleccionado
  document.getElementById("modulo" + num).style.display = "block";
}

function volverInicio() {
  // Mostrar inicio
  document.getElementById("inicio").style.display = "grid";
  document.getElementById("footer-inicio").style.display = "block";

  // Ocultar todos los módulos
  document.querySelectorAll(".modulo").forEach(m => m.style.display = "none");
}

// Acordeones principales
const acordeonBtns = document.querySelectorAll(".acordeon-titulo");

acordeonBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const item = btn.parentElement;
    item.classList.toggle("activo");

    // Cierra otros acordeones principales
    acordeonBtns.forEach((other) => {
      if (other !== btn) other.parentElement.classList.remove("activo");
    });
  });
});

// Subacordeones internos
const subAcordeonBtns = document.querySelectorAll(".subacordeon-titulo");

subAcordeonBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const subItem = btn.parentElement;
    subItem.classList.toggle("activo");
  });
});

document.querySelectorAll(".nav-toggle").forEach(button => {
  button.addEventListener("click", () => {
    const section = button.parentElement;
    section.classList.toggle("active");
  });
});

