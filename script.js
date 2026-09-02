const sources = [
  "assets/IMG_5035.webp",
  "assets/IMG_5036.webp",
  "assets/IMG_5038.webp",
  "assets/IMG_5046.webp",
  "assets/IMG_5045.webp",
  "assets/IMG_5044.webp",
  "assets/IMG_5043.webp",
  "assets/IMG_5042.webp",
  "assets/IMG_5041.webp",
  "assets/IMG_5040.webp",
  "assets/BD0809AE-8E09-47D1-A7F5-EA6B4D26025D.webp",
];

const lightbox = document.querySelector(".lightbox");
const expanded = document.querySelector(".expanded");
const dots = document.querySelector(".dots");
const closeButton = document.querySelector(".close");
let active = 0;
let touchStart = null;

sources.forEach((_, index) => {
  const dot = document.createElement("span");
  dot.className = "dot";
  dot.dataset.index = index;
  dots.append(dot);
});

function show(index) {
  active = (index + sources.length) % sources.length;
  expanded.src = sources[active];
  [...dots.children].forEach((dot, dotIndex) => {
    dot.classList.toggle("active", dotIndex === active);
  });
}

function open(index) {
  show(index);
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
  closeButton.focus();
}

function close() {
  lightbox.hidden = true;
  expanded.removeAttribute("src");
  document.body.style.overflow = "";
}

document.querySelectorAll(".photo").forEach((button) => {
  button.addEventListener("click", () => open(Number(button.dataset.index)));
});

closeButton.addEventListener("click", close);
document.querySelector(".previous").addEventListener("click", () => show(active - 1));
document.querySelector(".next").addEventListener("click", () => show(active + 1));

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) close();
});

lightbox.addEventListener("touchstart", (event) => {
  touchStart = event.changedTouches[0].clientX;
}, { passive: true });

lightbox.addEventListener("touchend", (event) => {
  if (touchStart === null) return;
  const movement = event.changedTouches[0].clientX - touchStart;
  if (Math.abs(movement) > 55) show(active + (movement < 0 ? 1 : -1));
  touchStart = null;
}, { passive: true });

window.addEventListener("keydown", (event) => {
  if (lightbox.hidden) return;
  if (event.key === "Escape") close();
  if (event.key === "ArrowLeft") show(active - 1);
  if (event.key === "ArrowRight") show(active + 1);
});
