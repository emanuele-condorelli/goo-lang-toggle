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

      var head = sw.querySelector(".gt-knob"), tail = sw.querySelector(".gt-tail");
      sw.classList.add("go");
      // Order: 1) the whole control tilts, 2) after HOLD ms the drop starts: the head stretches to the opposite end
      // (a bar from wall to wall), then re-forms into the knob; the tail stays behind, is absorbed, and catches up.
      var HOLD = 280, TILT = 320, TAIL_DELAY = 160, E = "cubic-bezier(.45,0,.25,1)";
      var A = 4, B = 42; // resting left of the knob: start = 4px, end = 42px; full bar = left 4, width 64
      var L0 = next ? A : B, L1 = next ? B : A;
      var bar = function (offset, left, w, h, r, easing) {
        return { offset: offset, left: left + "px", width: w + "px", height: h + "px", top: (4 + (26 - h) / 2) + "px", borderRadius: r, easing: easing || E };
      };
      var headPath = [
        bar(0, L0, 26, 26, "50%"),
        bar(0.1, L0 + (next ? -1.5 : 1.5), 25, 29, "50%", "ease-out"),
        bar(0.55, A, 64, 17, "40% 60% 58% 42% / 52% 48% 52% 48%"),
        bar(0.78, next ? 26 : A, 42, 21, "55% 45% 50% 50% / 50%", "ease-in-out"),
        bar(0.92, next ? 38 : A, 30, 25, "52% 48% 50% 50% / 50%", "ease-out"),
        bar(1, L1, 26, 26, "50%")
      ];
      var sh = next ? B - A : A - B;
      var tx = function (x, sx, sy, r, offset, easing) {
        return { offset: offset, transform: "translate(" + x + "px,0) scale(" + sx + "," + sy + ")", borderRadius: r, easing: easing || E };
      };
      var tailPath = [
        tx(0, 1, 1, "50%", 0),
        tx(0, 0.82, 0.78, "50%", 0.4),
        tx(sh * 0.55, 1.5, 0.7, "60% 40% 55% 45% / 50%", 0.75, "ease-out"),
        tx(sh, 1, 1, "50%", 1)
      ];
      var opt = { duration: D, fill: "forwards", easing: "linear" };
      var a1 = head.animate(headPath, { duration: opt.duration, fill: opt.fill, easing: opt.easing, delay: HOLD });
      var a2 = tail.animate(tailPath, { duration: opt.duration, fill: opt.fill, easing: opt.easing, delay: HOLD + TAIL_DELAY });
      var ang = next ? 18 : -18, TT = HOLD + TAIL_DELAY + D;
      sw.animate([  // the whole control tilts: track, knob and labels together
        { offset: 0, transform: "rotate(0deg)", easing: "cubic-bezier(.3,1.4,.5,1)" },
        { offset: TILT / TT, transform: "rotate(" + ang + "deg)" },
        { offset: (HOLD + D * 0.55) / TT, transform: "rotate(" + ang + "deg)", easing: "cubic-bezier(.3,1.4,.5,1)" },
        { offset: 1, transform: "rotate(0deg)" }
      ], { duration: TT });

      // The tail ends last. Then move the resting position and drop the held animations.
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
