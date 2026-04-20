export function initNav(): void {
  const header = document.querySelector<HTMLElement>(".header");
  const burger = document.querySelector<HTMLButtonElement>(".header__burger");
  const body = document.body;

  if (header) {
    const onScroll = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  const menu = document.querySelector<HTMLElement>(".mobile-menu");

  const setMenu = (open: boolean) => {
    body.classList.toggle("menu-open", open);
    if (burger) burger.setAttribute("aria-expanded", String(open));
    body.style.overflow = open ? "hidden" : "";
    if (menu) menu.style.transform = open ? "translateY(0)" : "";
  };

  if (burger) {
    burger.addEventListener("click", () => {
      setMenu(!body.classList.contains("menu-open"));
    });
  }

  // Close mobile menu when clicking a link
  document.querySelectorAll<HTMLAnchorElement>(".mobile-menu a").forEach((a) => {
    a.addEventListener("click", () => setMenu(false));
  });

  // Active nav link based on current path
  const path = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll<HTMLAnchorElement>(".nav a, .mobile-menu a").forEach((a) => {
    const href = a.getAttribute("href");
    if (!href) return;
    if (href === path || (path === "" && href === "index.html")) {
      a.classList.add("is-active");
    }
  });
}
