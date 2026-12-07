<div align="center">

# UI animations collection

### Small, self-contained UI animations in plain HTML, CSS and JavaScript

**_Copy a folder, link two files, done. No dependencies, no build step._**

![dependencies](https://img.shields.io/badge/dependencies-0-brightgreen)
![build step](https://img.shields.io/badge/build%20step-none-brightgreen)
![license](https://img.shields.io/badge/license-MIT-blue)

<img src="assets/goo-toggle.gif" alt="goo-toggle: the track tilts, the drop stretches to the other end and re-forms" height="130">
&nbsp;&nbsp;
<img src="assets/language-overlay.gif" alt="language-overlay: blurred veil, round icon with progress ring, shake, release to the right" height="130">

</div>

Each animation is a folder with a demo page, one CSS file, one JS file and its own README (how it works, options, how to rebuild it). Both come from my portfolio site and are rewritten here as standalone components. More will be added over time.

| | goo-toggle | language-overlay |
| --- | --- | --- |
| What it is | Two-state switch with a liquid knob | Language-change transition with a progress ring |
| Size (CSS + JS, not minified) | 7.6 KB | 5.9 KB |
| Dependencies | 0 | 0 |
| Accessibility | `role="switch"`, keyboard, reduced motion | reduced motion |
| Folder | [`goo-toggle/`](goo-toggle/) | [`language-overlay/`](language-overlay/) |

Sizes measured with `wc -c` on the files in this repo (2011 + 5545 and 3571 + 2350 bytes).

---

## The problem

Language switches and toggles on most sites are a flat swap: the text changes, nothing tells you it happened. A good transition usually needs a library, a build setup or a few hundred lines you have to read first. These two are one CSS file and one JS file each, small enough to read in a sitting.

---

## What each one does

- **goo-toggle**: the track tilts, then the drop stretches to the opposite end and re-forms. An SVG filter (blur plus a steep alpha ramp) makes overlapping shapes look like one liquid body.
- **language-overlay**: a blurred veil, a round icon with the language code, a ring that fills, a rejecting shake, then the icon is released to the right while the blur fades.

Details, options and the code walk-through are in each folder's README.

---

## Quick start

1. Open `index.html` in a browser (or serve the folder with any static server) to see the gallery.
2. Copy the folder you want into your project.
3. Link its CSS and JS, then call it:

```html
<link rel="stylesheet" href="goo-toggle/goo-toggle.css">
<div id="lang"></div>
<script src="goo-toggle/goo-toggle.js"></script>
<script>
  gooToggle(document.getElementById("lang"), {
    values: ["IT", "EN"],
    onChange: function (value) { console.log(value); }
  });
</script>
```

For `language-overlay`, call `languageOverlay.show({ code: "EN" })`; see [`language-overlay/README.md`](language-overlay/README.md).

---

## Repository structure

```
README.md               this file
index.html              gallery of all animations
assets/                 preview GIFs (226 KB and 528 KB)
goo-toggle/             index.html, goo-toggle.css, goo-toggle.js, README.md
language-overlay/       index.html, language-overlay.css, language-overlay.js, README.md
LICENSE                 MIT
```

---

## Limitations

Stated plainly:

- **No automated tests.** There is no test suite. Other browsers and older versions are not covered by any test.
- **language-overlay needs recent CSS.** It uses `color-mix()`, `backdrop-filter`, `mask-image` and `@property` (see its README for the list).
- **The progress ring is not real progress.** It fills over a fixed time; you can make the release wait for a promise with `until`.
- **goo-toggle breaks inside `display:none`.** The SVG filter stops working there.
- **Files are not minified** and there is no npm package: you copy them.
- **The preview GIFs are heavier than the code** (754 KB together, against 13.5 KB of source).

---

## Documentation

| Document | What it is for |
| --- | --- |
| [`goo-toggle/README.md`](goo-toggle/README.md) | How the drop works, options, keyboard, reduced motion |
| [`language-overlay/README.md`](language-overlay/README.md) | How the veil and ring work, options, notes on browser support |

---

## License

MIT, see [LICENSE](LICENSE). The shake in `language-overlay` follows an idea from the "Single Keyframe Tricks" CodePen by David East; the code here is written from scratch (details in its README).
