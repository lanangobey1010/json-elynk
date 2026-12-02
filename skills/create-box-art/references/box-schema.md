# Box Art JSON Schema (`JsonStructureBox`)

`JsonStructureBox` defines the 3-layer outer theme section wrapper in Elynk (`LivePreview.tsx`):
1. **`base`** — Outer container holding background image/color/slider, height (`100vh` or `auto`/`minHeight`), and `overflow: "hidden"`.
2. **`ornaments`** — Decorative layer between `base` and `overlay` (`zIndex: 1..15`, `pointerEvents: "none"`). Can be `[]` for a clean/plain box (*box polos*).
3. **`overlay`** — **Highest content layer** (`zIndex: 20..35`, above `base` and `ornaments`) where all **Component Art** items (`c-sampul`, `c-data-pria`, `c-acara`, etc.) are rendered! It uses flex layout + padding (`display: "flex"`, `flexDirection: "column"`, `justifyContent`, `alignItems`, `padding`, `boxSizing: "border-box"`).

> **Important:** Darkening tints (`rgba(0,0,0,0.45)`), repeated textures (`repeat-y`), and decorative lines belong in **`ornaments`** (`type: "custom"`), NOT on `overlay`—because `overlay` is the component content container itself!

## 3 Box Art Archetypes

### 1. Rich Multi-Ornament Box (Cover / Seasonal / Atmospheric)
- `base`: `height: "100vh"`, `minHeight: "100vh"`, `maxHeight: "100vh"`, `overflow: "hidden"`, `zIndex: "20"`, `background: "url('...') center / cover no-repeat"`, `use_images: true`, `images: []`.
- `overlay`: `position: "relative"`, `zIndex: "35"`, `width: "100%"`, `height: "100%"`, `padding: "45px 28px 65px 28px"`, `display: "flex"`, `flexDirection: "column"`, `justifyContent: "center"`, `alignItems: "center"`, `textAlign: "center"`, `boxSizing: "border-box"`.
- `ornaments`: layered `custom` (`repeat-y` backdrop or tint), `image` (mirrored pairs using `scale: "-1 1"` / `"1 1"`, `smoothSwing` with `-4s` phase offset, `goyang1`), and `svg` (SMIL animated lights/snowfall).

### 2. Minimalist Box with Tint & Geometric Lines
- `base`: `minHeight: "100vh"`, `height: "100vh"`, `background: "url('{{image}}') center / cover no-repeat"`, `backgroundColor: "var(--secondaryColor)"`.
- `overlay`: `position: "absolute"`, `top: "0"`, `left: "0"`, `width: "100%"`, `height: "100%"`, `zIndex: "30"`, flex-centered, `color: "var(--primaryColor)"`.
- `ornaments`: `type: "custom"` full-bleed tint (`rgba(0,0,0,0.45)`, `zIndex: "2"`) + thin vertical/frame `custom` bars (`zIndex: "10"`, optional GSAP `fade-down` / `fade-up`).

### 3. Plain Box (*Box Polos* — `ornaments: []`)
- `base`: `height: "auto"`, `minHeight: "45vh"`, `background` / `backgroundColor`, `zIndex: "1"`.
- `overlay`: `position: "relative"`, `width: "100%"`, `height: "auto"`, `padding: "40px 20px"`, flex-column `justifyContent: "flex-start"`, `zIndex: "20"`.
- `ornaments`: `[]`.

## Ornament Item Reference
- `type`: `"image" | "custom" | "div" | "svg" | "video"`
  - `"image"`: requires `url` (asset URL or `"{{image}}"`). Supports `scale: "-1 1"` for horizontal mirroring and `animation: "smoothSwing 8s ease-in-out infinite"` (use `-4s` delay on the opposite side for asymmetric motion).
  - `"custom"` / `"div"`: requires `children: []` (for tints, `repeat-y` textures, borders, geometric lines) or nested `JsonNode[]`.
  - `"svg"`: requires `svgContent` (supports inline `<svg>` and SMIL `<animate>` / `<animateTransform>`).
  - `"video"`: requires `url`.
- `style`: camelCase `React.CSSProperties`. Always set `pointerEvents: "none"` on decorative ornaments.
- `animation` (optional): GSAP ScrollTrigger preset (`fade-down`, `fade-up`, etc.).
