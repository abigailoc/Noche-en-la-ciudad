const titles = [
  "La ciudad también tiene sus momentos",
  "Esta noche es para mí",
  "Sin prisa",
  "Detenerme a observar",
  "Mi pequeño universo",
  "Mi propia compañía",
  "También disfruto estar conmigo",
  "Encontrar mi propia luz",
  "La tranquilidad de no tener prisa",
  "Siempre puedo volver a mí"
];

const overlay = document.getElementById("titleOverlay");
if (overlay) {
  const titleButton = document.getElementById("openPhoto");
  const number = document.getElementById("overlayNumber");
  let selected = 0;
  document.querySelectorAll(".photo-card").forEach(card => {
    card.addEventListener("click", () => {
      selected = Number(card.dataset.index);
      number.textContent = String(selected + 1).padStart(2, "0");
      titleButton.innerHTML = `${titles[selected]} <span>↗</span>`;
      overlay.classList.add("open");
      overlay.setAttribute("aria-hidden", "false");
    });
  });
  const close = () => {
    overlay.classList.remove("open");
    overlay.setAttribute("aria-hidden", "true");
  };
  document.getElementById("closeOverlay").addEventListener("click", close);
  overlay.addEventListener("click", e => { if (e.target === overlay) close(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
  titleButton.addEventListener("click", () => {
    window.location.href = `foto.html?foto=${selected + 1}`;
  });
}

const fullPhoto = document.getElementById("fullPhoto");
if (fullPhoto) {
  const params = new URLSearchParams(window.location.search);
  const n = Math.min(10, Math.max(1, Number(params.get("foto")) || 1));
  const title = titles[n - 1];
  document.getElementById("photoNumber").textContent = `FOTOGRAFÍA ${String(n).padStart(2,"0")} / 10`;
  document.getElementById("photoTitle").textContent = title;
  fullPhoto.src = `fotos/foto-${String(n).padStart(2,"0")}.jpg`;
  fullPhoto.alt = title;
  fullPhoto.onerror = () => {
    fullPhoto.style.display = "none";
    document.getElementById("missingPhoto").style.display = "block";
  };
  fullPhoto.onload = () => { document.getElementById("missingPhoto").style.display = "none"; };
  document.getElementById("previousPhoto").href = n === 1 ? "index.html#proyecto" : `foto.html?foto=${n-1}`;
  document.getElementById("nextPhoto").href = n === 10 ? "index.html#proyecto" : `foto.html?foto=${n+1}`;
}
