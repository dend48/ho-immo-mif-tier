import "../styles/tokens.css";
import "../styles/base.css";
import "../styles/layout.css";
import "../styles/components.css";

import { initNav } from "./nav";
import { initReveal, initStagger } from "./reveal";
import { initHero, initTestimonials } from "./hero";
import { initCursor } from "./cursor";
import { renderFeatured, renderPropertyList } from "./properties";

function boot() {
  initNav();
  initHero();
  renderFeatured("featured-props", 6);
  renderPropertyList("all-props");
  // Reveal should run after properties are in the DOM
  initStagger();
  initReveal();
  initTestimonials();
  initCursor();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot);
} else {
  boot();
}
