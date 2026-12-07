/* goo-toggle: gooToggle(el, { values, value, duration, onChange }). No dependencies. */
(function (root) {
  "use strict";
  var SVG_NS = "http://www.w3.org/2000/svg";

  // The goo filter goes into <body> once (never inside a display:none element, or url(#gt-goo) breaks).
  function ensureFilter() {
    if (document.getElementById("gt-goo")) return;
    var wrap = document.createElement("div");
    wrap.innerHTML = '<svg xmlns="' + SVG_NS + '" class="gt-defs" width="0" height="0" aria-hidden="true" focusable="false">' +
      '<filter id="gt-goo" x="-30%" y="-60%" width="160%" height="220%">' +
      '<feGaussianBlur in="SourceGraphic" stdDeviation="3.2" result="b"/>' +
      '<feColorMatrix in="b" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -8"/></filter></svg>';
    document.body.insertBefore(wrap.firstChild, document.body.firstChild);
  }

  function gooToggle(el, opts) {
    opts = opts || {};
    var values = opts.values || ["IT", "EN"];
    var D = opts.duration || 1100;
    var onChange = opts.onChange;
    var pos = values.indexOf(opts.value) === 1 ? 1 : 0;
    var busy = false;
    ensureFilter();

    var sw = document.createElement("button");
    sw.type = "button";
    sw.className = "gt";
    sw.setAttribute("role", "switch");
    sw.innerHTML = '<span class="gt-track" aria-hidden="true"></span>' +
      '<span class="gt-goo" aria-hidden="true"><i class="gt-tail"></i><i class="gt-knob"></i></span>' +
      '<span class="gt-lbl gt-a" aria-hidden="true"></span><span class="gt-lbl gt-b" aria-hidden="true"></span>';
    sw.querySelector(".gt-a").textContent = values[0];
    sw.querySelector(".gt-b").textContent = values[1];
    el.appendChild(sw);

    function render() {
      sw.dataset.pos = pos ? "end" : "start";
      sw.setAttribute("aria-checked", pos ? "true" : "false");
      sw.setAttribute("aria-label", values[0] + " / " + values[1] + ": " + values[pos]);
    }

    function go(next) {
      if (busy || next === pos) return;
      busy = true;
      var done = function () {
        pos = next;
        sw.classList.remove("go");
        render();
        busy = false;
        if (onChange) onChange(values[pos]);
      };
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return done();

      var dx = next ? 38 : -38;
      var head = sw.querySelector(".gt-knob"), tail = sw.querySelector(".gt-tail"), track = sw.querySelector(".gt-track");
      sw.classList.add("go");
      // Same keyframes as the original portfolio toggle. The last offset is 1.
      var k = function (offset, x, sx, sy, r, easing) {
        return { offset: offset, transform: "translate(" + x + "px,0) scale(" + sx + "," + sy + ")", borderRadius: r, easing: easing || "cubic-bezier(.45,0,.25,1)" };
      };
      var path = function (f) {
        return [
          k(0, 0, 1, 1, "50%"),
          k(0.12, -dx * 0.08 * f, 0.88, 1.12, "50%", "ease-out"),
          k(0.3, dx * 0.35, 1.9 * f + (1 - f), 0.62, "62% 38% 72% 28% / 38% 66% 34% 62%"),
          k(0.52, dx * 0.85, 2.2 * f + (1 - f), 0.52, "34% 66% 40% 60% / 72% 34% 66% 28%"),
          k(0.7, dx * 1.12, 0.8, 1.2, "56% 44% 34% 66% / 40% 62% 46% 54%", "ease-out"),
          k(0.86, dx * 0.97, 1.1, 0.94, "46% 54% 52% 48% / 54% 46% 54% 46%", "ease-in-out"),
          k(1, dx, 1, 1, "50%")
        ];
      };
      var a1 = head.animate(path(1), { duration: D, fill: "forwards", easing: "linear" });
      var a2 = tail.animate(path(0.8), { duration: D, fill: "forwards", easing: "linear", delay: 140 });
      var ang = next ? 18 : -18;
      track.animate([
        { offset: 0, transform: "rotate(0deg)" },
        { offset: 0.5, transform: "rotate(" + ang + "deg)" },
        { offset: 1, transform: "rotate(0deg)" }
      ], { duration: D, easing: "cubic-bezier(.68,-.15,.265,1.35)" });

      // The tail ends last (delay 140 ms). Then move the resting position and drop the held animations.
      Promise.all([a1.finished, a2.finished]).then(function () {
        done();
        a1.cancel();
        a2.cancel();
      }, function () { busy = false; sw.classList.remove("go"); });
    }

    sw.addEventListener("click", function () { go(pos ? 0 : 1); });
    sw.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { e.preventDefault(); go(0); }
      else if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
    });
    render();
    return { get value() { return values[pos]; }, element: sw };
  }

  root.gooToggle = gooToggle;
  if (typeof module !== "undefined" && module.exports) module.exports = gooToggle;
})(typeof window !== "undefined" ? window : this);
