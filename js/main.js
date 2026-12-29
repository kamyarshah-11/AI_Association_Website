const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    navLinks
      .querySelectorAll("a")
      .forEach((item) => item.classList.remove("active"));
    link.classList.add("active");
  });
});

// نمایشی: این دکمه فایل صوتی واقعی پخش نمی‌کند.
const playButton = document.getElementById("playButton");
const playerTime = document.getElementById("playerTime");
let isPlaying = false;

playButton.addEventListener("click", () => {
  isPlaying = !isPlaying;
  playButton.textContent = isPlaying ? "Ⅱ" : "▶";
  playerTime.textContent = isPlaying ? "DEMO" : "00:00";
});
