"use client";

import { useEffect } from "react";

/** Port of the legacy site.js: header state once scrolled, active nav link, and language switch keeps the current section hash. */
export default function ScrollEffects() {
  useEffect(() => {
    const header = document.querySelector<HTMLElement>(".top");
    if (!header) return;
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main section[id]"));
    const switches = Array.from(document.querySelectorAll<HTMLAnchorElement>("[data-lang-switch]"));
    const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>(".top-nav .nav-section"));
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
      // The last section is too short to reach the header on most screens: count it once the page is scrolled to the end.
      const atEnd = window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (atEnd && sections.length) current = sections[sections.length - 1].id;
      if (current === "hero") current = "";
      navLinks.forEach((a) => {
        const active = current !== "" && a.hash === "#" + current;
        a.classList.toggle("is-active", active);
        if (active) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      });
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
