// Ajustes de la web de KaccauCommunity. Cambia aquí los enlaces, sin tocar las páginas.
window.KC = {
  // Vídeo de presentación (archivo .mp4). Vacío = se ve el hueco del vídeo.
  videoInicio: "videos/presentacion.mp4",
  // Vídeo de la página "Tu llamada".
  videoLlamada: "videos/llamada.mp4",
  // Dónde se envían las solicitudes (por ejemplo, un formulario de Formspree). Vacío = no se envían.
  envioSolicitudes: "https://script.google.com/macros/s/AKfycbxZdkj32ZCdyWOsFrnYu-07gMQ-jlq02cRbfGc3nOEPpwiimAKfOcGBuC05QXG6Pb8r/exec",
  // Enlace para reservar la videollamada (Google Calendar, Calendly o Cal.com).
  reservaLlamada: "https://calendar.google.com/calendar/appointments/schedules/AcZssZ3EiXyA1yHOPKDcofkGACYgIKj8H6mKge1pk7nu6xfUjzvWuvvPzysD2RTcHMfzxEFQNApQg5EW?gv=true",
  // Instagram de la marca.
  instagram: "https://www.instagram.com/"
};

document.documentElement.classList.add("js");

// Vídeo con "toca para activar el sonido" y entrada de bloques al hacer scroll.
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-video]").forEach((box) => {
    const src = window.KC[box.dataset.video];
    if (!src) return;
    box.querySelector(".video__empty")?.remove();
    // Portada fija con botón de play: el vídeo no arranca hasta que la persona lo pide
    const v = document.createElement("video");
    Object.assign(v, { src, preload: "metadata", playsInline: true, poster: src.replace(/\.mp4$/, ".jpg") });
    box.prepend(v);
    const btn = box.querySelector(".sound");
    if (btn) btn.innerHTML = '<span class="play" aria-hidden="true"></span> Ver el vídeo';
    btn?.addEventListener("click", () => {
      v.controls = true; v.play(); btn.remove(); box.classList.add("is-playing");
    });
  });

  const io = "IntersectionObserver" in window
    ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12 })
    : null;
  document.querySelectorAll(".reveal").forEach((el) => (io ? io.observe(el) : el.classList.add("in")));
});
