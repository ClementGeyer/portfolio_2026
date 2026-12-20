"use client";

import { useEffect } from "react";

/** Port of the legacy site.js: header rule once scrolled, and language switch keeps the current section hash. */
export default function ScrollEffects() {
  useEffect(() => {
    const header = document.querySelector<HTMLElement>(".top");
    if (!header) return;
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main section[id]"));
    const switches = Array.from(document.querySelectorAll<HTMLAnchorElement>("[data-lang-switch]"));
    const bases = switches.map((a) => (a.getAttribute("href") ?? "").split("#")[0]);
    let ticking = false;

    const update = () => {
      ticking = false;
      header.classList.toggle("is-scrolled", window.scrollY > 0);
      const offset = header.offsetHeight + 1;
      let current = "";
      sections.forEach((s) => {
        if (s.getBoundingClientRect().top <= offset) current = s.id;
      });
      if (current === "hero") current = "";
      switches.forEach((a, i) => a.setAttribute("href", bases[i] + (current ? "#" + current : "")));
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("hashchange", onScroll);
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("hashchange", onScroll);
    };
  }, []);
  return null;
}
