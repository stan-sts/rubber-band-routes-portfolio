const viewer = document.querySelector("#image-viewer");
const image = document.querySelector("#enlarged");
const title = document.querySelector("#image-title");
let opener;

for (const link of document.querySelectorAll("a.zoom")) {
  link.addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !viewer.showModal) return;
    event.preventDefault();
    opener = link;
    image.src = link.href;
    image.alt = link.querySelector("img").alt;
    title.textContent = link.dataset.title;
    viewer.showModal();
  });
}
viewer.addEventListener("close", () => opener?.focus());
viewer.addEventListener("click", (event) => {
  if (event.target === viewer) {
    const bounds = viewer.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) viewer.close();
  }
});
