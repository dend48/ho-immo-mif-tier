import { PROPERTIES, type Property } from "./data/properties";

type Filter = "alle" | "verkauf" | "vermietung";

function formatMeta(p: Property): string {
  const rooms = `${p.rooms} Zi.`;
  const living = `${p.livingArea} m² Wohnfläche`;
  const lot = p.lotArea ? `${p.lotArea} m² Grund` : "";
  return [rooms, living, lot].filter(Boolean).join(" · ");
}

function card(p: Property, reveal = true): string {
  const cls = reveal ? "prop r-fade" : "prop";
  return `
    <a class="${cls}" href="immobilien.html#${p.id}" data-kind="${p.kind}" data-id="${p.id}">
      <div class="prop__img r-mask">
        <span class="prop__tag chip ${p.status === "Exklusiv" ? "chip--ink" : ""}">${p.status}</span>
        <img src="${p.image}" alt="${p.title}" loading="lazy" />
        <span class="prop__price">${p.price}</span>
      </div>
      <div class="prop__body">
        <span class="prop__loc">${p.region} · ${p.city}</span>
        <span class="prop__title">${p.title}</span>
        <div class="prop__meta">
          <span>${p.rooms} Zi.</span>
          <span>${p.livingArea} m²</span>
          <span>${p.tag}</span>
        </div>
      </div>
    </a>
  `;
}

export function renderFeatured(containerId: string, count = 6): void {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = PROPERTIES.slice(0, count).map((p) => card(p)).join("");
}

export function renderPropertyList(containerId: string): void {
  const el = document.getElementById(containerId);
  if (!el) return;

  const render = (filter: Filter) => {
    const list = filter === "alle" ? PROPERTIES : PROPERTIES.filter((p) => p.kind === filter);
    el.innerHTML = list.map((p) => card(p, false)).join("");
  };

  render("alle");

  const filterBar = document.querySelector<HTMLElement>(".filter-bar");
  if (filterBar) {
    filterBar.addEventListener("click", (e) => {
      const target = e.target as HTMLElement;
      const btn = target.closest<HTMLButtonElement>("button[data-filter]");
      if (!btn) return;
      filterBar.querySelectorAll("button").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      render(btn.dataset.filter as Filter);
    });
  }
}
