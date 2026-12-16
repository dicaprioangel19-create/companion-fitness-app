// Registra el service worker para habilitar la instalación PWA.
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js")
      .then(() => console.log("Impulso: service worker activo"))
      .catch((error) => console.error("Error al registrar service worker:", error));
  });
}
