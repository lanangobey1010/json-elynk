---
name: create-box-art
description: >-
  Use this skill when the user invokes /create-box-art or asks to generate, design,
  or convert a UI reference image and assets into an Elynk Box Art JSON
  (JsonStructureBox) with base, overlay, ornaments, theme tokens, and CSS/GSAP animations.
---

# Create Box Art (`JsonStructureBox`)

Generate valid, production-ready **Box Art JSON** following Elynk's **3-layer architecture**:
1. **`base`**: Outer section container (background color/image, height `100vh` or `auto`/`minHeight`, `overflow: "hidden"`).
2. **`ornaments`**: Decorative layer (`zIndex: 1..15`, `pointerEvents: "none"`)—can be `[]` for a plain box (*box polos*), or hold dark tints (`type: "custom"`), `repeat-y` textures, mirrored image pairs (`scale: "-1 1"`), and SMIL/CSS/GSAP animated ornaments.
3. **`overlay`**: **Highest layer (`zIndex: 20..35`)** where all **Component Art** items sit! Uses flex layout + padding (`display: "flex"`, `flexDirection: "column"`, `justifyContent`, `alignItems`, `padding`, `boxSizing: "border-box"`). Never put darkening tints on `overlay`—put tints inside `ornaments` (`type: "custom"`).

> **Core rule: Never guess the blueprint, and never guess pixels.**
> 1. **ALWAYS invoke your clickable question tool FIRST on Turn 1** (unless the user explicitly says `"langsung generate tanpa tanya"`). **DO NOT output JSON on Turn 1, and DO NOT output prose ending in `:` without calling the tool!**
> 2. Once locked → measure assets, build, **RENDER (`--ref`)**, **LOOK** at the side-by-side grid comparison, refine internally, and validate.

## References & Tools
- 3-Layer Schema & Archetypes: [box-schema.md](./references/box-schema.md)
- Tokens (`var(--primaryColor)`, `{{image}}`, fonts): [design-tokens.md](./references/design-tokens.md)
- GSAP & Ornament CSS Keyframe Presets (`smoothSwing`, `goyang1`, etc.): [gsap-presets.md](./references/gsap-presets.md)
- Library (known assets + golden Box Art examples): [library/INDEX.md](./library/INDEX.md)
- Example: [box-art-examples.json](./examples/box-art-examples.json)
- Tools (Node >= 18, zero npm deps, run from this skill's folder):
  - `node scripts/measure-assets.mjs <url...>` → natural size / ratio / WIDE or TALL
  - `node scripts/render-preview.mjs --type box <file.json> --out compare.png --width 480 [--ref ref.jpg]` → PNG preview / side-by-side grid
  - `node scripts/validate-elynk-json.mjs --type box [--color-mode theme|custom|hybrid] [--require-media url1,url2] <file.json>`

---

## Workflow (in order)

### Step 0: Consult Library & Analyze Reference Image (Internally)
Read [library/INDEX.md](./library/INDEX.md) and `library/library.json`.
- Resolve every asset URL/alias named by the user via `library.json`, or inspect unknown URLs with `measure-assets.mjs`.
- Check `library.json` → `golden` (`type: "box"`) for the closest archetype (`box-christmas-rich`, `box-cover-dark-lines`, `box-polos-clean`).
- If a reference image is attached, analyze its 3 layers internally (do NOT print a long text summary before calling Round 1):
  - **Base**: solid color, gradient, or background photo (`{{image}}` vs fixed URL), height (`100vh` cover vs `auto`/`minHeight: 45vh` content).
  - **Overlay**: content alignment (`center` vs `flex-start`), padding, text color token.
  - **Ornaments**: darkening tint, vertical/border lines, repeating `repeat-y` middle texture, top/bottom/corner images (mirrored left/right pairs), or ambient SVG effects (snow/lights).

### Step 1: Interactive Blueprint Discovery (MANDATORY on Turn 1 — Tool Call First!)
**STOP before generating JSON.** Unless the user explicitly gave all choices AND wrote `"langsung generate tanpa tanya"`, emit the clickable question tool directly:

#### Platform Adapter
- **Antigravity IDE** → **MUST invoke `ask_question`** directly (ZERO prose preamble ending in `:`).
- **Claude Code** → **MUST invoke `AskUserQuestion`** directly.
- **Codex / Cursor / Other Coding Agents** → **MUST invoke your built-in question / `request_user_input` tool** directly.
- **Web Chat / CLI with NO question tool** → ONLY in this fallback case, print an Interactive Markdown Checklist (`( )` / `[ ]` + `Other: ___`).
- **Strict UI Limits**: **1–4 questions per call**, **2–4 short unnumbered options per question**, `(Recommended)` first, NEVER include `"Other"` manually in options.

#### Round 1 (Core Box Blueprint — call immediately)
1. **Box Type & Height** (`is_multi_select: false`):
   - `["(Recommended) Fullscreen Hero / Cover (100vh)", "Auto-Height Content Box (minHeight 45vh-60vh)", "Box Polos (Base + Overlay saja, tanpa ornament)", "Slider Multi-Image (use_images: true)"]`
2. **Base & Tint Layer** (`is_multi_select: true`):
   - `["(Recommended) Foto background ({{image}} / URL) + Tint gelap", "Foto background tanpa tint", "Warna solid / gradient tema (var(--primaryColor))", "Warna Hex khusus sesuai gambar"]`
3. **Overlay Content Alignment** (`is_multi_select: false`):
   - `["(Recommended) Center (sampul / pembuka)", "Top / Flex-Start (section konten biasa)", "Bottom / Flex-End"]`
4. **Ornament Assets** (`is_multi_select: false`, skip if `Box Polos` only):
   - If user already attached ornament URLs: `["(Recommended) Pakai seluruh aset ornamen yang saya lampirkan", "Tambah efek ambient SVG (salju/bintang/kelip)", "Ornamen garis/frame CSS saja", "Tanpa ornamen (Box Polos)"]`
   - If NO ornament URLs attached yet: `["(Recommended) Pakai URL aset saya sendiri (paste setelah ini)", "Ornamen geometris/tint CSS saja", "Efek ambient SVG (salju/kelip)", "Tanpa ornamen (Box Polos)"]`

#### Round 2 (Smart Ornament Animation Strategy — skip if `Box Polos` / 0 ornaments!)
When the box has ornaments (especially **many ornaments**, e.g. 4–16 items!), **do NOT ask 1 question per ornament**. Instead, group them by role (hanging/botanical vs. ground/gifts/borders vs. ambient effects) and ask at most 2 crisp questions:
1. **Strategi Animasi Ornamen** (`is_multi_select: false`):
   - `["(Recommended) Otomatis per peran (gantung/pohon goyang, efek kelip/salju, dasar/frame statis)", "Semua ornamen statis (tanpa animasi)", "GSAP Scroll Reveal saja (fade-down / fade-up)", "Atur manual per grup ornamen"]` *(if user picks manual or types specifics in Other, apply exact per-ornament choices!)*
2. **Gaya Gerak Ornamen** *(skip if user wants all static, `is_multi_select: false`)*:
   - `["(Recommended) Natural Halus (smoothSwing 8s + offset -4s kiri/kanan)", "Lebih Hidup (goyang1 + GSAP masuk)", "Ambient SVG (salju jatuh / lampu kelip)", "GSAP Scroll saja"]`

### Step 2: Measure Assets & Write Layer Table
Run `measure-assets.mjs` on every ornament/background asset URL. Plan `zIndex` cleanly:
- `base`: `zIndex: "1"` or `"20"` (outer container)
- `ornaments`: `zIndex: "1"`–`"15"` (`type: "custom"` backdrop/tint lowest, `type: "image"`/`"svg"` layered cleanly above it, always `pointerEvents: "none"`)
- `overlay`: `zIndex: "20"`–`"35"` (**highest**, above all ornaments!)

### Step 3: Write the JSON
- `base.styles`: `position: "relative"`, `overflow: "hidden"`, `width: "100%"`, camelCase CSS.
- `overlay.styles`: `position: "relative"` (or `"absolute"` with `top: "0", left: "0"` on `100vh` boxes), `zIndex: "20"`–`"35"`, `display: "flex"`, `flexDirection: "column"`, `boxSizing: "border-box"`.
- **Mirrored Left/Right Ornament Pairs**: use `"scale": "-1 1"` vs `"scale": "1 1"` and offset CSS swing phase (`animation: "smoothSwing 8s ease-in-out infinite"` vs `"-4s infinite"`) so left and right pairs sway naturally out of phase.
- **Zero-Dropped-Asset**: verify every attached asset URL or `{{image}}` token appears in `base` or `ornaments`.

### Step 4: SELF-REFINE INTERNALLY (RENDER → SIDE-BY-SIDE COMPARE → FIX)
1. Run `render-preview.mjs` (`--ref <ref-image>` when available):
   ```bash
   node scripts/render-preview.mjs --type box draft.json --out compare.png --width 480 --height 900 [--ref <ref-image>]
   ```
2. Open `compare.png` and verify `base`, every ornament's quadrant/mirror/zIndex, and `overlay` content legibility/padding across 2–4 internal passes.
3. Validate with:
   ```bash
   node scripts/validate-elynk-json.mjs --type box --color-mode <theme|custom|hybrid> --require-media "<comma-separated-urls-and-tokens>" draft.json
   ```

### Step 5: Deliver
Return final JSON + locked Blueprint summary (3 layers + ornament animation breakdown) + any remaining visual notes.
