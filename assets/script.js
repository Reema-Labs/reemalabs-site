/* =========================================================
   Reema Labs – sivujen skripti
   ---------------------------------------------------------
   LINKIT: vaihda tähän oikeat osoitteet. Ne päivittyvät
   automaattisesti kaikille sivuille (suomi ja englanti).
   ========================================================= */
const LINKS = {
  itch: "https://itch.io",           // VAIHDA: Shiba Blockin itch.io-sivu
  tiktok: "https://www.tiktok.com",  // VAIHDA: TikTok-tilisi
  youtube: "https://www.youtube.com" // VAIHDA: YouTube-kanavasi
};

/* Täytä linkit */
document.querySelectorAll("[data-link]").forEach(function (a) {
  const url = LINKS[a.getAttribute("data-link")];
  if (url) {
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener";
  }
});

/* Vuosiluku alapalkkiin */
document.querySelectorAll("[data-year]").forEach(function (el) {
  el.textContent = new Date().getFullYear();
});

/* Valikko: neliörengas pyörähtää logon ympärillä ennen sivun vaihtoa */
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
document.querySelectorAll(".nav a").forEach(function (a) {
  a.addEventListener("click", function (e) {
    if (reduceMotion || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    a.classList.remove("spin");
    void a.offsetWidth; // käynnistää animaation uudelleen
    a.classList.add("spin");
    const target = a.href;
    setTimeout(function () { window.location.href = target; }, 550);
  });
});
