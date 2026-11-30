// ATLXS MINI PWA setup and install prompt.
const loader = document.getElementById("loader");
const hideLoader = () => loader?.classList.add("is-hidden");

window.addEventListener("load", () => {
  window.setTimeout(hideLoader, 250);
});
window.addEventListener("pageshow", hideLoader);

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js").catch((error) => {
      console.warn("ATLXS MINI offline support could not be enabled:", error);
    });
  });
}

let installPrompt = null;
const installButton = document.getElementById("installButton");

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  installPrompt = event;
  installButton.hidden = false;
});

installButton?.addEventListener("click", async () => {
  if (!installPrompt) return;
  installPrompt.prompt();
  await installPrompt.userChoice;
  installPrompt = null;
  installButton.hidden = true;
});

window.addEventListener("appinstalled", () => {
  installButton.hidden = true;
  installPrompt = null;
});
