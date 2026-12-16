(function () {
  var header = document.querySelector(".top");
  var sections = Array.prototype.slice.call(document.querySelectorAll("main section[id]"));
  var switches = Array.prototype.slice.call(document.querySelectorAll("[data-lang-switch]"));
  var bases = switches.map(function (a) { return a.getAttribute("href").split("#")[0]; });
  var ticking = false;

  function update() {
    ticking = false;
    header.classList.toggle("is-scrolled", window.scrollY > 0);

    var offset = header.offsetHeight + 1;
    var current = "";
    sections.forEach(function (s) {
      if (s.getBoundingClientRect().top <= offset) current = s.id;
    });
    if (current === "hero") current = "";
    switches.forEach(function (a, i) {
      a.setAttribute("href", bases[i] + (current ? "#" + current : ""));
    });
  }

  function onScroll() {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  window.addEventListener("hashchange", onScroll);
  update();
})();
