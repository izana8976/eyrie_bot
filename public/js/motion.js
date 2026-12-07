/* =====================================================================
   motion.js – macOS style animations (scroll reveal, spotlight, nav pill, count-up)
   Bondho korte index.html theke ei file er <script> line ta muche dao.
   ===================================================================== */
(function () {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const links = document.getElementById("links");
  const header = document.querySelector("header");
  const app = document.getElementById("app");

  // sliding pill behind the active nav link (like a macOS segmented control)
  const ind = document.createElement("span");
  ind.className = "ind snap";
  links.prepend(ind);
  links.classList.add("has-ind");
  let first = true;
  function moveInd() {
    const a = links.querySelector("a.on");
    if (!a) { ind.style.opacity = 0; return; }
    ind.style.opacity = 1;
    ind.style.width = a.offsetWidth + "px";
    ind.style.height = a.offsetHeight + "px";
    ind.style.transform = `translate(${a.offsetLeft}px, ${a.offsetTop}px)`;
    if (first) { first = false; requestAnimationFrame(() => requestAnimationFrame(() => ind.classList.remove("snap"))); }
  }

  // numbers count up (27+, 146+ ...)
  function countUp(el) {
    const m = /^(\d+)(.*)$/.exec(el.textContent.trim());
    if (!m || reduced) return;
    const end = +m[1], suffix = m[2], t0 = performance.now(), dur = 1500;
    (function tick(t) {
      const p = Math.min((t - t0) / dur, 1);
      el.textContent = Math.round(end * (p === 1 ? 1 : 1 - Math.pow(2, -10 * p))) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    })(t0);
  }

  // staggered scroll reveal
  const SELECT = [
    ".hero > div:first-child > *", ".term", ".term .msg", ".stats .card", ".grid .card", ".head", ".cta",
    "section > h2", "section > .sub", ".tabs", "input[type=search]", ".tw", "details"
  ].join(",");
  let io;
  function reveal() {
    if (io) io.disconnect();
    io = new IntersectionObserver(entries => entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      io.unobserve(e.target);
      if (e.target.matches(".stats .card")) countUp(e.target.querySelector("b"));
    }), { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    app.querySelectorAll(SELECT).forEach(el => {
      const i = [...el.parentElement.children].indexOf(el);
      el.style.setProperty("--i", Math.min(i, 8));
      el.classList.add("rv");
      io.observe(el);
    });
  }

  // runs after every page change (called from app.js)
  window.onRoute = function () {
    app.classList.remove("enter"); void app.offsetWidth; app.classList.add("enter");
    reveal(); moveInd();
  };

  // cursor spotlight on cards
  document.addEventListener("pointermove", e => {
    const c = e.target.closest && e.target.closest(".card");
    if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty("--mx", e.clientX - r.left + "px");
    c.style.setProperty("--my", e.clientY - r.top + "px");
  }, { passive: true });

  // header gets a soft shadow after scrolling
  addEventListener("scroll", () => header.classList.toggle("scrolled", scrollY > 8), { passive: true });
  addEventListener("resize", moveInd);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(moveInd);

  window.onRoute(); // first load
})();
