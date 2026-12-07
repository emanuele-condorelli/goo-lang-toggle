/* languageOverlay.show({ code, duration, until }) -> Promise resolved when the overlay is gone. No dependencies.
 *   code      text in the round icon, e.g. "EN"
 *   duration  ms the ring takes to fill (default 2200); the overlay never leaves before the ring is full
 *   until     optional Promise (e.g. "page loaded"): the release waits for it too
 */
(function (root) {
  "use strict";

  function show(opts) {
    opts = opts || {};
    var code = String(opts.code || "").toUpperCase();
    var duration = opts.duration || 2200;
    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    var veil = document.createElement("div");
    veil.className = "lo-veil";
    veil.setAttribute("aria-hidden", "true");

    var badge = document.createElement("div");
    badge.className = "lo-badge";
    badge.setAttribute("role", "status");
    badge.setAttribute("aria-label", code);
    badge.style.setProperty("--lo-duration", duration + "ms");
    badge.innerHTML = '<svg class="lo-ring" viewBox="0 0 100 100" aria-hidden="true">' +
      '<circle class="lo-track" cx="50" cy="50" r="44"/><circle class="lo-arc" cx="50" cy="50" r="44" pathLength="100"/></svg><b></b>';
    badge.querySelector("b").textContent = code;

    document.body.appendChild(veil);
    document.body.appendChild(badge);
    // next frame: the veil fades in (a CSS transition needs the starting state to be painted first)
    requestAnimationFrame(function () { requestAnimationFrame(function () { veil.classList.add("on"); }); });
    var shakeTimer = setTimeout(function () { badge.classList.add("shake"); }, Math.min(1000, duration * 0.45));

    var minTime = new Promise(function (r) { setTimeout(r, duration); });
    var ready = Promise.all([minTime, opts.until || Promise.resolve()]);

    return ready.then(function () {
      clearTimeout(shakeTimer);
      badge.classList.remove("shake");
      if (reduced) return;
      badge.classList.add("out");
      veil.classList.add("out");
      return new Promise(function (r) { setTimeout(r, 1300); });
    }).then(function () {
      veil.remove();
      badge.remove();
    });
  }

  root.languageOverlay = { show: show };
  if (typeof module !== "undefined" && module.exports) module.exports = root.languageOverlay;
})(typeof window !== "undefined" ? window : this);
