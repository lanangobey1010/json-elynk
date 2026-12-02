# GSAP Animation Presets (`GsapAnimation`)

Both Box Art `ornaments` and Component Art `JsonNode` elements support an optional `animation` object powered by GSAP + ScrollTrigger.

## Schema

```json
{
  "enabled": true,
  "preset": "fade-up",
  "from": { "opacity": 0, "y": 60 },
  "to": { "opacity": 1, "y": 0, "duration": 1, "ease": "power2.out" },
  "scrollTrigger": {
    "start": "top 80%",
    "toggleActions": "play none none reverse",
    "scrub": false,
    "markers": false
  }
}
```

## Official Presets

| Preset ID | `from` | `to` | Best For |
| :--- | :--- | :--- | :--- |
| `fade-in` | `{ "opacity": 0 }` | `{ "opacity": 1, "duration": 1, "ease": "power2.out" }` | Subtle overlays, backgrounds, paragraphs |
| `fade-up` | `{ "opacity": 0, "y": 60 }` | `{ "opacity": 1, "y": 0, "duration": 1, "ease": "power2.out" }` | Cards, headings, sections |
| `fade-down` | `{ "opacity": 0, "y": -60 }` | `{ "opacity": 1, "y": 0, "duration": 1, "ease": "power2.out" }` | Top ornaments, headers |
| `fade-left` | `{ "opacity": 0, "x": 80 }` | `{ "opacity": 1, "x": 0, "duration": 1, "ease": "power2.out" }` | Right-side elements / ornaments |
| `fade-right` | `{ "opacity": 0, "x": -80 }` | `{ "opacity": 1, "x": 0, "duration": 1, "ease": "power2.out" }` | Left-side elements / ornaments |
| `zoom-in` | `{ "opacity": 0, "scale": 0.7 }` | `{ "opacity": 1, "scale": 1, "duration": 1, "ease": "back.out(1.7)" }` | Photos, badges, CTA buttons |
| `zoom-out` | `{ "opacity": 0, "scale": 1.3 }` | `{ "opacity": 1, "scale": 1, "duration": 1, "ease": "power2.out" }` | Hero backgrounds, cover frames |
| `flip-x` | `{ "opacity": 0, "rotationX": 90 }` | `{ "opacity": 1, "rotationX": 0, "duration": 0.9, "ease": "power3.out" }` | Cards, date blocks |
| `flip-y` | `{ "opacity": 0, "rotationY": 90 }` | `{ "opacity": 1, "rotationY": 0, "duration": 0.9, "ease": "power3.out" }` | Profile portraits |
| `bounce` | `{ "opacity": 0, "y": -100 }` | `{ "opacity": 1, "y": 0, "duration": 1, "ease": "bounce.out" }` | Playful badges, icons |
| `slide-up` | `{ "y": "100%", "opacity": 0 }` | `{ "y": "0%", "opacity": 1, "duration": 0.7, "ease": "power3.out" }` | Bottom sheets, footers |
| `rotate-in` | `{ "opacity": 0, "rotation": -45, "scale": 1 }` | `{ "opacity": 1, "rotation": 0, "scale": 1, "duration": 0.9, "ease": "back.out(1.2)" }` | Seals, stamps, floral corners |
| `pulse-rotate` | `{ "rotation": 0, "scale": 1 }` | `{ "rotation": 4, "scale": 1.18, "duration": 0.5, "ease": "sine.inOut", "yoyo": true, "repeat": -1 }` | Floating accents, subtle ornament sway |

---

## Built-in CSS Keyframe Ornament Animations (`style.animation`)

For continuous ambient motion on floral/tree/ornament `<img>` elements (without overriding `transform` on the outer positioning wrapper!), set `style.animation` + `style.transformOrigin` on the inner `<img>`:

| Keyframe Name | Motion | Recommended `style.animation` + `transformOrigin` |
| :--- | :--- | :--- |
| `smoothSwing` | Gentle ±2° sway | `"animation": "smoothSwing 8s ease-in-out infinite"`, `"transformOrigin": "bottom center"` *(or `"50% 90%"`)* |
| `smoothSwing2` | Opposite ±2° sway (pair with `smoothSwing`) | `"animation": "smoothSwing2 8s ease-in-out infinite"`, `"transformOrigin": "50% 90%"` |
| `goyang1` / `goyang12` | Lively ±4° sway + `scale(1.18)` | `"animation": "goyang1 6s ease-in-out infinite"`, `"transformOrigin": "bottom center"` |
| `naturalMove` | Subtle `-3deg` leaf drift + `scale(1.05)` | `"animation": "naturalMove 7s ease-in-out infinite alternate"` |
| `scale` | Gentle `1.0` ↔ `1.1` breathing pulse | `"animation": "scale 5s ease-in-out infinite"` |
| `rotate` / `rotate2` | Continuous 360° / -360° spin (mandalas, seals) | `"animation": "rotate 20s linear infinite"` |
| `cloud` | Horizontal drift (`left: -10%` → `110%`) | `"animation": "cloud 18s linear infinite"` |

> **Tip:** Put positioning (`position: "absolute"`, `transform: "translateX(-50%) scaleX(-1)"`) on an outer wrapper `div`, and put `style.animation` (`smoothSwing ...`) on the inner `<img>` so CSS keyframe `transform` never overwrites the wrapper's flip/offset!
