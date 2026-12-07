# language-overlay

The transition shown while a site switches language: a blurred veil, a round icon with the incoming language code, a progress ring that fills from start to end, and a "rejecting" shake. When loading is complete the icon is released to the right and the blur fades along with it, uncovering the page. Pure HTML, CSS and JS, no dependencies.

![language-overlay preview](../assets/language-overlay.gif)

(The preview uses a fixed-length ring, not a real load.)

## How it works

1. A fixed `.lo-veil` fades in with `backdrop-filter: blur()` and a translucent tint.
2. A round glass icon (`.lo-badge b`) pops in with the language code. Around it an SVG ring (`pathLength="100"`, `stroke-dashoffset` 100 to 0) fills over `duration` ms.
3. While waiting, the badge shakes with a single keyframe at 50% and elastic easing (the "Single Keyframe Tricks" idea).
4. On release the badge takes a small step back and flies to the right (`lo-release`). At the same time the veil is revealed left to right: a registered custom property (`@property --lo-wipe`) moves the soft edge of a `mask-image` gradient.
5. Both elements are removed at the end. With `prefers-reduced-motion` the overlay appears and goes away without the flight and the wipe.

## Usage

```html
<link rel="stylesheet" href="language-overlay.css">
<script src="language-overlay.js"></script>
<script>
  languageOverlay.show({
    code: "EN",                 // text in the icon
    duration: 2200,             // ms the ring takes to fill
    until: fetch("/page")       // optional Promise: the release waits for it too
  }).then(function () { /* overlay gone */ });
</script>
```

On a real site you usually call `show()` right after the page reloads in the new language (store a flag in `sessionStorage` before reloading) and pass `until` as a "page loaded" promise.

## Customisation

CSS custom properties on `:root`: `--lo-accent` (ring, icon text, glow), `--lo-card` (icon background), `--lo-paper` (veil tint), `--lo-blur` (blur radius).

## Notes

- The ring runs for a fixed time. It is not tied to real loading progress.
- Needs a browser with `color-mix()`, `backdrop-filter`, `mask-image` and `@property` (current Chrome, Edge, Safari, Firefox).
- The shake follows the "Shakes / Rejecting" example of the Single Keyframe Tricks CodePen by David East, linked from prismic.io/blog/css-animation-examples. The code here is written from scratch.

## License

MIT, see [LICENSE](../LICENSE).
