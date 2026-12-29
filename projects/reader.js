const chapters = [...document.querySelectorAll(".chapter")];
const label = document.querySelector(".reading-bar span");
const dialog = document.querySelector("dialog");
const viewport = dialog.querySelector(".viewport");
const image = viewport.querySelector("img");
const zoom = dialog.querySelector(".zoom");
const closeButton = dialog.querySelector(".close");

function showChapter() {
  const chapter = chapters.filter(el => el.getBoundingClientRect().top < innerHeight / 2).pop();
  label.textContent = (chapter || chapters[0]).querySelector(".eyebrow").textContent;
}
window.addEventListener("scroll", showChapter, { passive: true });
showChapter();

// Recenter on the chosen point when switching from fit to full resolution.
function setZoom(enlarge, x = .5, y = .5) {
  viewport.classList.toggle("enlarged", enlarge);
  zoom.textContent = enlarge ? "Fit page" : "Zoom in";
  viewport.scrollLeft = image.clientWidth * x - viewport.clientWidth / 2;
  viewport.scrollTop = image.clientHeight * y - viewport.clientHeight / 2;
}
zoom.onclick = () => setZoom(!viewport.classList.contains("enlarged"));
image.onclick = e => setZoom(!viewport.classList.contains("enlarged"),
  e.offsetX / image.clientWidth, e.offsetY / image.clientHeight);
closeButton.onclick = () => dialog.close();
dialog.onclick = event => {
  if (event.target === dialog || event.target === viewport) dialog.close();
};
document.querySelectorAll(".plate a").forEach(link => {
  link.addEventListener("click", event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const section = link.closest(".chapter");
    image.alt = section.querySelector("img[width]").alt;
    image.src = link.href;
    dialog.querySelector("span").textContent = section.querySelector(".eyebrow").textContent;
    dialog.showModal();
    setZoom(false);
  });
});
