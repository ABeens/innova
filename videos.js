// Pega aquí el enlace de YouTube de cada video (sirve el enlace completo o solo el ID).
// Mientras esté vacío, la página muestra "Muy pronto en YouTube".
const VIDEOS = {
  seguimiento: "",
  recorrido: "",
};

function youtubeId(value) {
  if (!value) return "";
  const m = value.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
  return m ? m[1] : value.trim();
}

document.querySelectorAll(".video").forEach((fig) => {
  const frame = fig.querySelector(".frame");
  const id = youtubeId(VIDEOS[fig.dataset.video]);

  if (!id) {
    frame.innerHTML = '<div class="soon"><div><b>Muy pronto en YouTube</b>Estamos terminando de subir este video.</div></div>';
    return;
  }

  // Carga el reproductor solo al tocar, así la página abre más rápido.
  const title = fig.querySelector("figcaption b").textContent;
  const btn = document.createElement("button");
  btn.className = "play";
  btn.setAttribute("aria-label", "Reproducir: " + title);
  btn.innerHTML = '<img alt="" loading="lazy" src="https://i.ytimg.com/vi/' + id + '/hqdefault.jpg"><i></i>';
  btn.addEventListener("click", () => {
    frame.innerHTML =
      '<iframe src="https://www.youtube-nocookie.com/embed/' + id +
      '?autoplay=1&rel=0" title="' + title +
      '" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
  });
  frame.appendChild(btn);
});
