/* security.js – clickjacking fallback (for hosts that cannot send the X-Frame-Options header) */
(function () {
  if (window.top !== window.self) {
    try { window.top.location = window.self.location; }
    catch (e) { document.documentElement.style.display = "none"; }
  }
})();
