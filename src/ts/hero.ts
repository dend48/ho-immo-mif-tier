export function initHero(): void {
  const hero = document.querySelector<HTMLElement>(".hero");
  if (!hero) return;

  // Split hero title into words wrapped in spans (preserves italic <em> children)
  const title = hero.querySelector<HTMLElement>(".hero__title");
  if (title && !title.dataset.split) {
    const html = title.innerHTML;
    const parts = html.split(/(<em[^>]*>.*?<\/em>|\s+)/).filter((p) => p && p.trim().length > 0);
    title.innerHTML = parts
      .map((p) => {
        if (p.startsWith("<em")) return `<span class="word">${p}</span>`;
        return `<span class="word">${p}</span>`;
      })
      .join(" ");
    title.dataset.split = "true";
  }

  requestAnimationFrame(() => hero.classList.add("is-ready"));

  // Parallax on hero image
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) return;
  const visual = hero.querySelector<HTMLImageElement>(".hero__visual img");
  if (!visual) return;

  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const rect = hero.getBoundingClientRect();
      const progress = Math.max(-1, Math.min(1, -rect.top / window.innerHeight));
      visual.style.transform = `scale(1.06) translate3d(0, ${progress * -40}px, 0)`;
      ticking = false;
    });
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

export function initTestimonials(): void {
  const quotes = Array.from(document.querySelectorAll<HTMLElement>(".testimonial-item"));
  const dots = Array.from(document.querySelectorAll<HTMLButtonElement>(".testimonial__dots button"));
  if (quotes.length === 0) return;

  let idx = 0;
  const show = (i: number) => {
    quotes.forEach((q, j) => {
      q.style.display = i === j ? "grid" : "none";
    });
    dots.forEach((d, j) => d.classList.toggle("is-active", i === j));
    idx = i;
  };
  show(0);
  dots.forEach((d, i) => d.addEventListener("click", () => show(i)));

  // Auto-rotate
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) return;
  let timer: ReturnType<typeof setInterval> | null = setInterval(() => {
    show((idx + 1) % quotes.length);
  }, 6500);
  dots.forEach((d) =>
    d.addEventListener("click", () => {
      if (timer) clearInterval(timer);
      timer = null;
    })
  );
}
