export function initReveal(): void {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) {
    document.querySelectorAll(".r-fade, .r-mask").forEach((el) => el.classList.add("is-in"));
    return;
  }

  if (!("IntersectionObserver" in window)) {
    document.querySelectorAll(".r-fade, .r-mask").forEach((el) => el.classList.add("is-in"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add("is-in"), i * 40);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
  );

  document.querySelectorAll(".r-fade, .r-mask").forEach((el) => observer.observe(el));
}

export function initStagger(): void {
  // Sets animation-delay on immediate children of .stagger
  document.querySelectorAll<HTMLElement>(".stagger").forEach((root) => {
    const items = root.querySelectorAll<HTMLElement>(":scope > *");
    items.forEach((el, i) => {
      if (!el.style.transitionDelay) {
        el.style.transitionDelay = `${i * 90}ms`;
      }
    });
  });
}
