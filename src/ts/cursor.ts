export function initCursor(): void {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  const dot = document.createElement("div");
  dot.className = "cursor-dot";
  document.body.appendChild(dot);

  let x = window.innerWidth / 2;
  let y = window.innerHeight / 2;
  let tx = x;
  let ty = y;
  let raf = 0;

  const render = () => {
    x += (tx - x) * 0.22;
    y += (ty - y) * 0.22;
    dot.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
    raf = requestAnimationFrame(render);
  };
  render();

  window.addEventListener("mousemove", (e) => {
    tx = e.clientX;
    ty = e.clientY;
  });

  const hoverTargets = "a, button, .prop, .service, .member, .testimonial__dots button";
  document.addEventListener("mouseover", (e) => {
    const t = e.target as HTMLElement | null;
    if (t && t.closest(hoverTargets)) dot.classList.add("is-hover");
  });
  document.addEventListener("mouseout", (e) => {
    const t = e.target as HTMLElement | null;
    if (t && t.closest(hoverTargets)) dot.classList.remove("is-hover");
  });

  window.addEventListener("beforeunload", () => cancelAnimationFrame(raf));
}
