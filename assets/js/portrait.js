(() => {
  const viewer = document.querySelector(".portrait-viewer");
  if (!viewer || !viewer.showModal) return;
  const preview = viewer.querySelector("img");

  document.querySelectorAll("a[data-viewer]").forEach((link) => {
    link.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      preview.src = link.href;
      preview.alt = link.querySelector("img").alt;
      viewer.showModal();
    });
  });
  viewer.addEventListener("click", () => viewer.close());
})();

document.querySelectorAll(".screenshots").forEach((gallery) => {
  const strip = gallery.querySelector(".screenshots-slides");
  const slides = [...strip.children];
  const thumbs = gallery.querySelector(".screenshots-thumbs");
  const dots = [...thumbs.children];
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  let current = 0;

  const scroll = (element, left) => element.scrollTo({ left, behavior: calm.matches ? "auto" : "smooth" });

  function mark(index) {
    if (index === current) return;
    dots[current].removeAttribute("aria-current");
    current = index;
    const dot = dots[current];
    dot.setAttribute("aria-current", "true");
    scroll(thumbs, dot.offsetLeft - (thumbs.clientWidth - dot.clientWidth) / 2);
  }

  function show(index) {
    const next = (index + slides.length) % slides.length;
    // Glide to a neighbour, jump when it is further away.
    const near = Math.abs(next - current) === 1;
    const left = next * strip.clientWidth;
    mark(next);
    near ? scroll(strip, left) : strip.scrollTo({ left, behavior: "instant" });
  }

  let settle;
  strip.addEventListener("scroll", () => {
    clearTimeout(settle);
    settle = setTimeout(() => mark(Math.round(strip.scrollLeft / strip.clientWidth)), 90);
  });
  new ResizeObserver(() => strip.scrollTo({ left: current * strip.clientWidth, behavior: "instant" })).observe(strip);

  dots.forEach((dot, index) => dot.addEventListener("click", () => show(index)));
  gallery.querySelectorAll("[data-step]").forEach((button) => {
    button.addEventListener("click", () => show(current + Number(button.dataset.step)));
    button.hidden = false;
  });
  strip.addEventListener("keydown", (event) => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!step) return;
    event.preventDefault();
    show(current + step);
  });
  thumbs.hidden = false;
});
