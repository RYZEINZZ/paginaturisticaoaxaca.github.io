function resaltarMenuAlDesplazar() {
  const enlaces = document.querySelectorAll(".enlace-menu");
  const secciones = document.querySelectorAll("main section[id]");
  const desplazamiento = window.scrollY + 140;

  secciones.forEach((seccion) => {
    const inicio = seccion.offsetTop;
    const fin = inicio + seccion.offsetHeight;
    const id = seccion.getAttribute("id");

    if (desplazamiento >= inicio && desplazamiento < fin) {
      enlaces.forEach((enlace) => {
        const coincide = enlace.getAttribute("href") === `#${id}`;
        enlace.classList.toggle("activo", coincide);
      });
    }
  });
}

function activarAnimacionScroll() {
  const elementos = document.querySelectorAll(".revelar");

  const observador = new IntersectionObserver(
    (entradas, obs) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("visible");
          obs.unobserve(entrada.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  elementos.forEach((el) => observador.observe(el));
}

function configurarGaleriaLightbox() {
  const lightbox = document.getElementById("lightbox");
  const imagenModal = document.getElementById("lightbox-imagen");
  const textoModal = document.getElementById("lightbox-descripcion");
  const botonCerrar = document.getElementById("cerrar-lightbox");
  const miniaturas = document.querySelectorAll(".item-galeria");

  function abrirLightbox(imagen) {
    imagenModal.src = imagen.src;
    imagenModal.alt = imagen.alt;
    textoModal.textContent = imagen.alt;
    lightbox.classList.add("abierto");
    lightbox.setAttribute("aria-hidden", "false");
  }

  function cerrarLightbox() {
    lightbox.classList.remove("abierto");
    lightbox.setAttribute("aria-hidden", "true");
    imagenModal.src = "";
  }

  miniaturas.forEach((boton) => {
    boton.addEventListener("click", () => {
      const imagen = boton.querySelector("img");
      abrirLightbox(imagen);
    });
  });

  botonCerrar.addEventListener("click", cerrarLightbox);

  lightbox.addEventListener("click", (evento) => {
    if (evento.target === lightbox) {
      cerrarLightbox();
    }
  });

  document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape" && lightbox.classList.contains("abierto")) {
      cerrarLightbox();
    }
  });
}

function configurarPestanas() {
  const botones = document.querySelectorAll(".boton-pestana");
  const paneles = document.querySelectorAll(".panel-pestana");

  botones.forEach((boton) => {
    boton.addEventListener("click", () => {
      const destino = boton.dataset.objetivo;

      botones.forEach((btn) => {
        const activo = btn === boton;
        btn.classList.toggle("activo", activo);
        btn.setAttribute("aria-selected", String(activo));
      });

      paneles.forEach((panel) => {
        panel.classList.toggle("activo", panel.id === destino);
      });
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  activarAnimacionScroll();
  configurarGaleriaLightbox();
  configurarPestanas();
  resaltarMenuAlDesplazar();
  window.addEventListener("scroll", resaltarMenuAlDesplazar, { passive: true });
});