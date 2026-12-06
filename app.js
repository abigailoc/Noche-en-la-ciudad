const titles = [
  "Antes de rodar",
  "La noche comienza",
  "Entre luces y reflejos",
  "Al ritmo de la noche",
  "Inmóvil entre el caos",
  "Sin rumbo, sin prisa",
  "La ciudad para mí",
  "En mi propia compañía",
  "El placer de lo simple",
  "Una última pausa"
];

const images = [
  "Antes de rodar.jpg",
  "La noche comienza.jpg",
  "Entre luces y reflejos.jpg",
  "Al ritmo de la noche.jpg",
  "Inmovil entre el caos.jpg",
  "Sin rumbo, sin prisa.jpg",
  "La ciudad para mi.jpg",
  "En mi propia compañía.jpg",
  "El placer de lo simple.jpg",
  "Una ultima pausa.jpg"
];

// PANTALLA DEL TÍTULO

const overlay = document.getElementById("titleOverlay");

if (overlay) {
  const titleButton = document.getElementById("openPhoto");
  const number = document.getElementById("overlayNumber");
  const closeButton = document.getElementById("closeOverlay");

  let selected = 0;
  let selectedCard = null;

  document.querySelectorAll(".photo-card").forEach(card => {
    card.addEventListener("click", () => {

      selected = Number(card.dataset.index);
      selectedCard = card;

      number.textContent = String(selected + 1).padStart(2, "0");

      titleButton.innerHTML = `${titles[selected]} <span>↗</span>`;

      overlay.classList.add("open");
      overlay.setAttribute("aria-hidden", "false");

      document.body.style.overflow = "hidden";
      titleButton.focus();

    });
  });

  const close = () => {

    overlay.classList.remove("open");
    overlay.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

    if (selectedCard) {
      selectedCard.focus();
    }

  };

  closeButton.addEventListener("click", close);

  overlay.addEventListener("click", e => {
    if (e.target === overlay) close();
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && overlay.classList.contains("open")) {
      close();
    }
  });

  titleButton.addEventListener("click", () => {
    window.location.href = `foto.html?foto=${selected + 1}`;
  });

}

// VISUALIZACIÓN INDIVIDUAL

const fullPhoto = document.getElementById("fullPhoto");

if (fullPhoto) {

  const params = new URLSearchParams(window.location.search);

  const n = Math.min(
    titles.length,
    Math.max(1, parseInt(params.get("foto"), 10) || 1)
  );

  const title = titles[n - 1];

  document.title = `${title} | Sin rumbo`;

  document.getElementById("photoNumber").textContent =
    `FOTOGRAFÍA ${String(n).padStart(2, "0")} / 10`;

  document.getElementById("photoTitle").textContent = title;

  fullPhoto.alt = title;

  const missingPhoto = document.getElementById("missingPhoto");

  fullPhoto.onerror = () => {
    fullPhoto.style.display = "none";
    missingPhoto.style.display = "block";
  };

  fullPhoto.onload = () => {
    fullPhoto.style.display = "block";
    missingPhoto.style.display = "none";
  };

  fullPhoto.src = encodeURIComponent(images[n - 1]);

  document.getElementById("previousPhoto").href =
    n === 1
      ? "index.html#proyecto"
      : `foto.html?foto=${n - 1}`;

  document.getElementById("nextPhoto").href =
    n === titles.length
      ? "index.html#proyecto"
      : `foto.html?foto=${n + 1}`;

}

// NAVEGACIÓN PRINCIPAL

const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(link => {
  link.addEventListener("click", () => {
    navLinks.forEach(item => item.classList.remove("active"));
    link.classList.add("active");
  });
});
