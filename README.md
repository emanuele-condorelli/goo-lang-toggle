# UI animations collection

Small, self-contained UI animations in plain HTML, CSS and JavaScript. No dependencies, no build step. Each one has a demo page and its own README with how it works and how to rebuild it.

| Animation | What it is | Folder |
| --- | --- | --- |
| **goo-toggle** | Two-state switch with a liquid knob: the track tilts, then the drop stretches to the opposite end and re-forms. | [`goo-toggle/`](goo-toggle/) |
| **language-overlay** | Language-change transition: blurred veil, round icon with a progress ring, rejecting shake, then released to the right while the blur fades. | [`language-overlay/`](language-overlay/) |

<p align="center">
  <img src="assets/goo-toggle.gif" alt="goo-toggle: the track tilts, the drop stretches to the other end and re-forms" height="130">
  &nbsp;&nbsp;
  <img src="assets/language-overlay.gif" alt="language-overlay: blurred veil, round icon with progress ring, shake, release to the right" height="130">
</p>

Open `index.html` (or serve the folder with any static server) to see the gallery.

## Structure

```
index.html            gallery
assets/               preview GIFs
goo-toggle/           index.html, goo-toggle.css, goo-toggle.js, README.md
language-overlay/     index.html, language-overlay.css, language-overlay.js, README.md
LICENSE               MIT
```

Both animations come from my portfolio site and are rewritten here as standalone components. More will be added over time.

## License

MIT, see [LICENSE](LICENSE).
