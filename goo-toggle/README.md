# goo-toggle

A two-state switch (for example IT / EN) whose knob behaves like a drop of liquid. When you flip it, the knob stretches, loses its round shape, and re-forms on the other side while the track tilts. Pure HTML, CSS and JS: no dependencies, no build step.

![goo-toggle preview](../assets/goo-toggle.gif)

A pill-shaped track with a coloured blob inside. On click, the blob splits into a head and a delayed tail. They smear across the track, merge like mercury, and settle on the other side. The track rocks about 18 degrees and back.

## How it works

1. An SVG filter (`feGaussianBlur` + `feColorMatrix` with a steep alpha ramp) blurs the shapes and then re-sharpens the alpha. Shapes that overlap look like one liquid body.
2. The knob is made of two blobs, a head and a tail. The head stretches into a bar that reaches the opposite end of the track, then re-forms into the round knob. The tail stays behind, is absorbed by the bar, and catches up 160 ms later.
3. Both blobs are animated with the Web Animations API. The head animates `left`, `width`, `height` and `border-radius`; the tail animates `transform` and `border-radius`.
4. First the whole control (track, knob and labels) tilts by +/-18 degrees towards the direction of travel; the drop starts 280 ms later, and the control returns to flat as the drop lands.
5. The drop takes 1100 ms by default (about 1540 ms with the tilt and delays). `onChange` fires when it ends.

## Usage

```html
<link rel="stylesheet" href="goo-toggle.css">
<div id="lang"></div>
<script src="goo-toggle.js"></script>
<script>
  gooToggle(document.getElementById("lang"), {
    values: ["IT", "EN"],
    value: "IT",
    onChange: function (value) { console.log(value); }
  });
</script>
```

The script adds the SVG filter to `<body>` once. Do not put the toggle (or the filter) inside a `display:none` element: the filter would stop working.

## Options

| Option | Default | Meaning |
| --- | --- | --- |
| `values` | `["IT", "EN"]` | The two labels. First = off, second = on. |
| `value` | first value | Initial value. |
| `duration` | `1100` | Animation length in ms. |
| `onChange(value)` | none | Called after the animation ends. |

Returns `{ value, element }`. `value` is the current value.

CSS custom properties (set them on `.gt` or on a rule that targets it): `--gt-accent` (knob and focus), `--gt-track` (track border), `--gt-label` (inactive label), `--gt-on-accent` (active label).

The control is a `<button role="switch">` with `aria-checked` and `aria-label`. Enter and Space toggle it. Left and Right arrows select the first and second value.

## Reduced motion

With `prefers-reduced-motion: reduce`, the animation is skipped. The value changes at once, `onChange` fires, and CSS transitions are turned off.

## License

MIT, see [LICENSE](../LICENSE).
