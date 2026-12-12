const main = document.querySelector(".fill main");

if (main) {
  const container = main.closest(".website-container");
  const FADE_DISTANCE = 48;

  const update = () => {
    const canScroll = main.scrollHeight > main.clientHeight + 1;
    const remaining = main.scrollHeight - main.clientHeight - main.scrollTop;
    const fade = canScroll
      ? Math.min(Math.max(remaining / FADE_DISTANCE, 0), 1)
      : 0;
    container.style.setProperty("--fade", fade);
  };

  main.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  window.addEventListener("load", update);

  if ("ResizeObserver" in window) {
    const observer = new ResizeObserver(update);
    observer.observe(main);
    Array.from(main.children).forEach((child) => observer.observe(child));
  }

  update();
}
