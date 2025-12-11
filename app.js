const notifyBtn = document.getElementById("notifyBtn");

notifyBtn.addEventListener("click", () => {
  if (Notification.permission === "granted") {
    new Notification("Notifikasi Manual", {
      body: "Ini notifikasi dari tombol!",
      icon: "/images/icons/icon-192.png",
    });
  } else if (Notification.permission !== "denied") {
    Notification.requestPermission().then((permission) => {
      if (permission === "granted") {
        new Notification("Notifikasi Diaktifkan!", {
          body: "Sekarang kamu bisa menekan tombol untuk notifikasi.",
          icon: "/images/icons/icon-192.png",
        });
      }
    });
  }
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("/sw.js")
      .then((reg) => console.log("Service Worker registered:", reg))
      .catch((err) => console.error("SW registration failed:", err));
  });
}

// Request Notification permission
if ("Notification" in window) {
  Notification.requestPermission().then((p) => {
    if (p === "granted")
      new Notification("Terima kasih! Notifikasi diaktifkan.");
  });
}
