# Layout Recipes (Component Art)

Recipes show **structure**. The numbers (px, offsets) come from measuring the reference image and assets — never copy them blindly.

## 1. Ornament anchored to a photo (floral, leaf, seal)
Structure: wrapper (`position:relative`, sized EXACTLY like the photo) → [photo frame `zIndex:2`, ornament box `position:absolute; zIndex:1; pointerEvents:none`].

Choose the anchored edge from the picture:

| Situation in the reference | Anchor | Why |
| :--- | :--- | :--- |
| TALL ornament, its base near the photo's bottom corner, head rising above the photo | `bottom: -6px` (+ `right`/`left` negative to peek out) | Height = width × (h/w) grows **upward**. This is how the real sampul works: `width:140px` on a 280×592 PNG → ~296px tall, head ends up beside the subtitle. |
| Ornament hangs from the top corner | `top: …` | grows downward |
| Ornament beside the photo middle | `top: 50%` + `transform: translateY(-50%)` | |

Check the result by rendering (see SKILL.md Step 4). If the flower head is too high/low, change `width` (this scales height too) before changing offsets.

Mirror only if the reference is mirrored relative to the raw asset: `transform: "scaleX(-1)"` on the ornament **box** (not the wrapper).

## 2. Photo shapes
| Looks like | `borderRadius` |
| :--- | :--- |
| Straight sides + semicircle ends (capsule / "pill") | `"200px"` (≥ half of width) |
| Full ellipse / circle | `"50%"` |
| Arch (round top, flat bottom) | `"999px 999px 0 0"` |
| Rounded rectangle | `"16px"`–`"28px"` |

## 3. Double ring around photo
`border: "1.5px solid var(--primaryColor)"`, `outline: "2px solid var(--primaryColor)"`, `outlineOffset: "6px"`. No extra wrapper needed.

## 4. Photo with bottom fade
Frame = `div` with `background: "url('{{sampul}}') center/cover no-repeat"`, `overflow:hidden`, `position:relative`; child `div`: `position:absolute; left:0; right:0; bottom:0; height:28%; background: linear-gradient(to top, var(--primaryColor) 0%, rgba(255,255,255,0) 100%); pointerEvents:none`.

## 5. Dividers
WIDE assets (ratio > 1.6) are horizontal dividers: `width: 210–260px; height:auto; margin: 0 auto 16px auto; display:block`. Top and bottom dividers can be DIFFERENT files — match each to the picture.

## 6. Generous Component Sizing Scale (avoid tiny UI!)
Components sit inside Box Art containers that already provide outer padding and scale from `390px` mobile up to `768px` tablet and desktop. Keep proportions **generous and readable**:
- **Container width**: `width: "100%"`, `maxWidth: "100%"` for card/list/form/timeline components (`c-story`, `c-acara`, `c-kehadiran`, `c-list-ucapan`, `c-faq`); `maxWidth: "480px"` (or `"100%"`) for centered cover/portrait cards. Avoid `360px` or narrower caps.
- **Title `h1`**: `fontSize: "38px"`–`"44px"`, `lineHeight: "1.2"`, `fontFamily: "var(--font-head)"`
- **Card / Section heading `h2`/`h3`**: `fontSize: "22px"`–`"28px"`, `lineHeight: "1.2"`
- **Eyebrow / Subtitle `h3`/`span`**: `fontSize: "14px"`–`"18px"`, `fontWeight: "600"`, `letterSpacing: "2px"`, `textTransform: "uppercase"`, `fontFamily: "var(--font-sub)"`
- **Body / Description `p`**: `fontSize: "15px"`–`"16px"`, `lineHeight: "1.65"`, `fontFamily: "var(--font-desc)"`
- **Portrait / Feature images**: `200px`–`260px` wide (or `width: "100%"` inside grid/flex columns)
- **Card padding & gaps**: `padding: "28px 24px"`–`"36px 28px"`, `gap: "16px"`–`"20px"`, `marginBottom: "24px"`–`"32px"`
Measure the reference against a `480px`–`600px` stage width so elements are never scaled down too small.

## 7. Anti-Shrink & Zero-Dropped-Image Rules
- **Inside `display: flex`**: ALWAYS add `flexShrink: "0"` on `img` nodes and photo-frame `div` wrappers so long sibling text or narrow viewports never squish/shrink the photo.
- **Explicit dimensions**:
  - **Photos/Portraits**: give the frame/image explicit `width` (e.g., `"100%"` with `maxWidth: "360px"`, or `"220px"`) AND either `aspectRatio` (e.g., `"3 / 4"`, `"4 / 5"`, `"1 / 1"`) or proportional `height`, plus `objectFit: "cover"` and `display: "block"`. Avoid undersized percentages like `width: "68%"` when a photo should fill or dominate its container.
  - **Ornaments/Dividers**: give explicit `width` + `height: "auto"` + `objectFit: "contain"` + `display: "block"` so aspect ratios never distort.
- **Never drop a requested image**: every media token (`{{foto_pria}}`, `{{sampul}}`, etc.) and every user-provided asset URL MUST appear in the final JSON. Verify with `validate-elynk-json.mjs --require-media ...`.

## 8. Link / Button with Inline SVG Icon (`<a>` or `<button>`)
**CRITICAL:** In Elynk's `MainPanel.tsx`, `<a>` and `<button>` **ignore `node.children`**. NEVER put `rawSvg` + `span` inside `a.children`!
Instead, put inline flex HTML with `<svg>` directly inside `props.data` (which both `MainPanel.tsx` and production `renderNode.tsx` render via `dangerouslySetInnerHTML`):
```json
{
  "id": "bride-instagram",
  "type": "a",
  "style": {
    "display": "inline-flex",
    "alignItems": "center",
    "justifyContent": "center",
    "padding": "8px 20px",
    "borderRadius": "24px",
    "backgroundColor": "#d8d2c4",
    "color": "var(--headingColor)",
    "fontSize": "13px",
    "fontWeight": "600",
    "textDecoration": "none"
  },
  "props": {
    "data": "<div style='display:flex; align-items:center; gap:6px;'><svg style='width:16px; height:16px; fill:none; stroke:currentColor; stroke-width:2; stroke-linecap:round; stroke-linejoin:round;' viewBox='0 0 24 24'><rect x='2' y='2' width='20' height='20' rx='5' ry='5'></rect><path d='M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z'></path><line x1='17.5' y1='6.5' x2='17.51' y2='6.5'></line></svg><span>{{instagram_wanita}}</span></div>",
    "href": "https://instagram.com/{{instagram_wanita}}",
    "target": "_blank"
  }
}
```
*(Use `rawSvg` + `span` inside a `div` only when the wrapper is a `div`—never directly as `children` of `a` or `button`.)*

## 9. Photo with Corner Icon Link (`a` + `rawSvg`) & Overlaid Text
When the reference image shows a social/action icon (e.g., Instagram) or nickname text **on top of a photo**:
- Wrap the photo in a `div` with `position: "relative"`, `overflow: "hidden"`, explicit `width` + `aspectRatio` (or `height`), and `flexShrink: "0"`.
- Place the `img` inside (`width: "100%"`, `height: "100%"`, `objectFit: "cover"`, `zIndex: "1"`).
- Add a bottom/corner readability gradient (`zIndex: "2"`, `pointerEvents: "none"`) if white text sits over the photo.
- **Corner Icon Link** (`zIndex: "3"`): use `"type": "a"` with `position: "absolute"`, `top: "14px"`, `right: "14px"`, `"href": "https://instagram.com/{{instagram_wanita}}"`, and `"data": "<svg ...></svg>"` inside `props.data` (NOT `children`!).
- **Overlaid Name/Badge** (`zIndex: "3"`): use `"type": "h2"`/`"span"` with `position: "absolute"`, `bottom: "14px"`, `right: "16px"`, and `"props": { "data": "{{nama_panggilan_wanita}}" }`.

## 10. Framed Arch Card (`c-data-wanita` / `c-data-pria`)
When a card has an outer `1px` frame + divider lines above and below an arch photo (see `library/golden/c-data-wanita-arch-card.json`):
- Keep ALL 3 frame borders consistent: outer card `border: "1px solid <color>"`, header `borderBottom: "1px solid <color>"`, AND details container `borderTop: "1px solid <color>"` (do not forget `borderTop` below the photo!).
- Use `"borderRadius": "160px 160px 0 0"` for a gentle tall arch (not `"999px 999px 0 0"` which forces a half-circle cap).
- If the border/pill uses a visible beige/accent tone in the reference (e.g. `#d8d2c4`), confirm Custom Hex or Hybrid rather than `var(--otherColor)` which may be very pale in some themes.

## Full worked example
See `library/golden/c-sampul1-pill-floral.json` (exact JSON of a verified-correct c-sampul) and `library/INDEX.md`.
