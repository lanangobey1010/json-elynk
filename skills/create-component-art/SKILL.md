---
name: create-component-art
description: >-
  Use this skill when the user invokes /create-component-art or asks to generate,
  design, or convert a UI reference image and assets into an Elynk Component Art
  JSON (JsonOutput / JsonNode tree) with official component tokens, CSS theme
  variables, and GSAP animations.
---

# Create Component Art (`JsonOutput`)

Generate valid, production-ready **Component Art JSON** that **accurately matches the user's intent and reference image**.

> **Core rule: Never guess the blueprint, and never guess pixels.**
> 1. **ALWAYS invoke your clickable question tool FIRST on Turn 1** (unless the user explicitly says `"langsung generate tanpa tanya"`). **DO NOT output JSON on Turn 1, and DO NOT output a text-only response ending in `:`!** Call `ask_question` (Antigravity) / `AskUserQuestion` (Claude Code) / `request_user_input` (Codex) immediately as a tool call.
> 2. Once the blueprint is locked → measure assets, build, **RENDER**, **LOOK** at the render next to the reference image, fix until accurate, and validate.

## References & Tools
- Node tree & props schema: [component-schema.md](./references/component-schema.md)
- Component data tokens + explanations (`COMPONENT_TOKEN_MAP`): [component-tokens.md](./references/component-tokens.md)
- CSS color, typography, and `{{image}}` tokens: [design-tokens.md](./references/design-tokens.md)
- Layout recipes (anchoring, frames, shapes, shadows): [visual-patterns.md](./references/visual-patterns.md)
- GSAP presets: [gsap-presets.md](./references/gsap-presets.md)
- Library (known assets + golden examples): [library/INDEX.md](./library/INDEX.md)
- Tools (Node >= 18, zero npm deps, run from this skill's folder):
  - `node scripts/measure-assets.mjs <url...>` → natural size, aspect ratio, WIDE/TALL
  - `node scripts/render-preview.mjs --type component <file.json> --out preview.png --width 480 [--ref ref.jpg]` → PNG preview (or side-by-side grid comparison when `--ref` is passed)
  - `node scripts/validate-elynk-json.mjs --type component [--color-mode theme|custom|hybrid] [--require-media url1,token2] <file.json>` → schema + media check

---

## Workflow (follow in order; do not skip steps)

### Step 0: Consult Library & Analyze Reference Image
Read [library/INDEX.md](./library/INDEX.md), `library/library.json`, and [component-tokens.md](./references/component-tokens.md).
- Resolve any asset URL/alias named by the user via `library.json`, or inspect unknown URLs with `measure-assets.mjs`.
- If the user attached a **reference image**, perform this **5-Zone Visual Scan internally** (do NOT stop to print a long summary before calling Round 1!):
  1. **Above media**: headers, subtitles, dividers, top ornaments.
  2. **Inside / Over media (check all 4 corners + bottom edge!)**: small corner icons (`Instagram`, `Map`, `Play`, `Heart`), badges, or overlaid text (e.g., nickname `"Aulia"` at bottom-right of the photo). **Never ignore small icons inside a photo**—render social/action icon links as `a` (`href: "https://instagram.com/{{instagram_...}}"`) with inline `<svg>` in `props.data` (NEVER put `rawSvg` inside `a.children`, because `MainPanel.tsx` ignores `children` on `a`/`button`!).
  3. **Media shape & aspect**: landscape/portrait/pill/arch/circle, borders, shadows, gradient masks.
  4. **Below / Beside media**: text alignment (`left`, `center`, `right`), exact hierarchy, buttons/links.
  5. **Background / Structural layers**: offset shadow boxes, watermarks, floating ornaments.
  - Note dominant colors (estimate hex values) and typography styles (serif/sans, uppercase, weight, letter-spacing).
- Check `library.json` → `golden` for an existing verified example of the closest component/layout.

### Step 1: Interactive Blueprint Discovery (MANDATORY on Turn 1 — Tool Call First!)
**STOP before generating JSON.** Unless the user explicitly gave all 6 choices AND wrote `"langsung generate tanpa tanya"`, **emit the clickable question tool call immediately** in **2 quick rounds**:

#### Platform Adapter
- **Antigravity IDE** → **MUST invoke the `ask_question` tool** directly (NO prose message before it!).
- **Claude Code** → **MUST invoke `AskUserQuestion`** directly.
- **Codex / Cursor / Other Coding Agents** → **MUST invoke your built-in question / `request_user_input` tool** directly.
- **Web Chat / CLI with NO question tool** → ONLY in this fallback case, print the 5-Zone Visual Scan + an Interactive Markdown Checklist (`( )` / `[ ]` + `Other: ___`) so the user can reply briefly (e.g. `1A, 2B, 3A`).

> **Critical Rules for `ask_question` / `AskUserQuestion`:**
> - **DO NOT write visible text like `"Silakan pilih di bawah ini:"` before calling the tool** — emit the tool call directly with **zero prose preamble** (put any brief context inside the first `question` string instead, e.g. `"Dari gambar terlihat kartu pengantin wanita berbingkai arch & tombol IG. Pilih komponen target:"`).
> - Send **1–4 questions per call**, **2–4 short unnumbered options per question**, put `(Recommended)` at the start of the first option, and **NEVER include `"Other"` or `"ketik di Other"` in options** (the UI adds `"Other"` automatically).

#### Round 1 (Call `ask_question` / `AskUserQuestion` immediately — max 4 questions, 2–4 options each)
1. **Component Name** (`is_multi_select: false`, skip only if user already named the exact `c-...` component):
   - e.g. `["(Recommended) c-data-wanita (id: 8)", "c-data-pria (id: 6)", "c-profile (id: 21)", "c-sampul (id: 22)"]`
2. **Color Mode** (`is_multi_select: false`):
   - `["(Recommended) Custom Hex persis gambar", "Theme Tokens (var(--primaryColor/headingColor))", "Hybrid (Theme + Fallback Hex)"]` *(put whichever fits the reference image first with `(Recommended)`)*.
3. **Font Mode** (`is_multi_select: false`):
   - `["(Recommended) Theme Fonts (var(--font-head/sub/desc))", "Theme Fonts + Fallback sans-serif", "Custom Font"]`
4. **Ornaments & Decorations** (`is_multi_select: true`, max 4 options):
   - **If the user already attached ornament URLs/SVGs in their prompt**: put `"(Recommended) Pakai seluruh aset yang saya lampirkan sesuai gambar"` first, followed by structural extras (`"Tambah dekorasi frame/shadow/watermark"`, `"Ganti sebagian dengan ornamen library"`, `"Tanpa dekorasi ekstra"`).
   - **If the reference image shows ornaments/illustrations, but NO ornament URLs were attached yet**: offer clear actionable paths:
     `["(Recommended) Pakai URL aset saya sendiri (paste URL setelah ini)", "Buat ilustrasi simpel pakai inline SVG", "Pakai placeholder {{image}} / token gambar dulu", "Pilih dari library Elynk / Tanpa dekorasi ekstra"]`
     *(If the user picks `"Pakai URL aset saya sendiri"` without pasting URLs in `"Other"`, ask them to paste the URLs before generating JSON—never invent fake URLs or replace complex watercolor art with crude SVGs!)*

#### Round 2 (Immediately after user answers Round 1 — call `ask_question` / `AskUserQuestion` again!)
Before or alongside Round 2, you may include the short **Token Reference Table** for the chosen `component_name` (from [component-tokens.md](./references/component-tokens.md)), and emit the tool call with:
1. **Data Tokens to Use** (`is_multi_select: true`, max 4 options):
   - e.g. `["(Recommended) Semua token utama komponen ini", "Hanya foto, nama & detail", "Foto, nama, detail & link IG", "Custom slot mapping"]`
2. **Component Scroll Animation (GSAP)** (`is_multi_select: false`, max 4 options):
   - e.g. `["(Recommended) fade-up", "slide-up", "zoom-in", "Tanpa animasi komponen"]`
3. **Ornament Animation (CSS Sway / GSAP)** *(include whenever ornaments/illustrations are present, `is_multi_select: false`, max 4 options)*:
   - `["(Recommended) Gentle Sway CSS (smoothSwing / smoothSwing2)", "Lively Sway / Pulse (goyang1 / scale)", "GSAP Scroll + Sway CSS", "Statis (tanpa animasi ornamen)"]`
4. *(Only if user picked library ornaments in Round 1)*: `["(Recommended) barok (divider atas)", "daurado1 (divider bawah)", "bunga-cat-air-1 (bunga sudut)"]` (`is_multi_select: true`).

Once Round 2 is answered, lock the Blueprint and proceed to Step 2.

---

### Step 2: Measure Assets & Build Role Table
- Run `measure-assets.mjs` on **every** asset URL in the locked blueprint.
- Open the closest **golden** example in `library/golden/` and reuse its proven nesting/anchoring patterns (e.g., `c-sampul1-pill-floral.json` for layered cover ornaments, `c-story-ticket-card.json` for offset shadow + watermark ticket cards).
- Write the element-by-element **Blueprint & Role Table** (including generous sizes scaled to a 480px–600px component canvas so elements never look cramped or undersized, anchor parent, anchored edge, z-index, flips, tokens, colors, fonts).

### Step 3: Write the JSON
- **Root `"id"` rule (critical!)**: Look up the chosen component's exact numeric `"id"` in [component-tokens.md](./references/component-tokens.md) (e.g., `"22"` for `c-sampul`, `"13"` for `c-story`, `"6"` for `c-data-pria`, `"19"` for `c-kehadiran`). NEVER output a slug like `"c-sampul"`.
- Apply the exact confirmed tokens, color mode, font mode, ornaments, and GSAP animations.
- **Generous Sizing & Full-Width Containers (avoid tiny components!)**:
  - Card/list/form/timeline components (`c-story`, `c-acara`, `c-kehadiran`, `c-list-ucapan`, `c-faq`): use `width: "100%"`, `maxWidth: "100%"` (never squeeze into `360px` or `420px`). Centered cover/profile components: use `width: "100%"`, `maxWidth: "480px"` (or `"100%"`).
  - Use generous typography & media sizes: `h1` `36px`–`44px`, card titles (`h2`/`h3`) `22px`–`28px`, subtitle `14px`–`18px`, body `p` `15px`–`16px`, portrait photos `200px`–`280px` wide (or `width: "100%"` of column), dividers `210px`–`260px` wide, card padding `28px 24px`–`36px 28px`, and block gaps `16px`–`24px`.
- **Anti-Shrink & Zero-Dropped-Image Rules (critical!)**:
  - **Every image/media slot from the Blueprint MUST be present**: before finishing Step 3, cross-check every chosen image token (`{{foto_pria}}`, `{{sampul}}`, `{{gambar_acara}}`, etc.) and every user-provided ornament URL/SVG against your JSON—never omit one.
  - **Prevent image shrinking/squishing**: on every `img` and photo-frame wrapper inside `display: flex`, set `flexShrink: "0"`. Give photos explicit `width` (`"100%"` + `maxWidth`, or `px`) + `aspectRatio` (or proportional `height`) + `objectFit: "cover"` + `display: "block"`. Give ornaments explicit `width` + `height: "auto"` + `objectFit: "contain"`.
- **Repeating Lists (`list-{key}`)**: For repeating components (`c-acara`, `c-story`, `c-susunan-acara`, `c-galery`, `c-faq`, `c-dresscode`, `c-list-ucapan`), name the repeated item/list wrapper `id: "list-<key>"` per [component-schema.md](./references/component-schema.md).
- **Leaf Node Rule (`a`, `button`, `h1`–`h6`, `p`, `span`)**: NEVER put `children` inside `a`, `button`, `h1`–`h6`, `p`, or `span`—Elynk Builder ignores `children` on those tags! For buttons/links with SVG icons, put inline flex HTML + `<svg>` inside `props.data` (see [visual-patterns.md](./references/visual-patterns.md)).
- Ensure every `JsonNode` has a unique `id`, camelCase CSS properties, `boxSizing: "border-box"` where padding/borders exist, `position: "relative"` on any parent of `position: "absolute"` children, and `pointerEvents: "none"` on decorative/watermark/shadow layers.
- Never drop structural decorations confirmed in the blueprint (such as offset shadow boxes, watermark divs, or static text prefixes like `"CHAPTER "` + `{{token}}`).

### Step 4: SELF-REFINE INTERNALLY (RENDER → SIDE-BY-SIDE COMPARE → FIX) BEFORE REPLYING
Do the visual refinement **yourself internally** (2–4 passes) so the user does NOT have to send follow-up prompts to fix ornament positions!
1. Run `render-preview.mjs` **with `--ref <path-to-reference-image>`** whenever a reference image is available:
   ```bash
   node scripts/render-preview.mjs --type component draft.json --out compare.png --width 480 --height 900 --ref <ref-image-path>
   ```
   (use `--width 600` for wide card/list components like `c-story`, pass `--photo <cropped-photo>` if testing a photo slot, and `--vars '{...}'` for theme colors/fonts).
2. **Open `compare.png` (Reference on left, Generated on right with alignment grid)** and fix EVERY mismatch internally before delivering:
   - **Image & Overlay Audit**: verify EVERY requested photo, ornament, corner icon (`rawSvg`), badge, and overlaid text inside photos appears at the exact corner/alignment, and none looks shrunk or clipped.
   - **Background Scope & Ornament Quadrant Audit**: verify whether a backdrop (`bg-1.webp`) sits **inside** the card vs. on the outer root, whether each ornament sits in the exact grid cell/quadrant and anchors to the right **sub-card** (e.g., `event-location-section`), and whether its lean needs `scaleX(-1)`.
   - **Typography & Contrast Audit**: check `fontStyle: "italic"`, `textTransform: "uppercase"`, `fontWeight`, `letterSpacing`, and button text-to-background contrast.
   - Check top-to-bottom order, alignment (`left` vs `center` vs `marginLeft: "auto"`), card offset shadows, watermarks, column proportions, photo shape, and spacing.
3. Repeat render + compare + fix (up to 4 passes) until the left and right panes align closely on the grid. Only THEN deliver the final JSON!
4. Validate with (passing ALL blueprint media tokens & asset URLs to `--require-media` so none can be forgotten):
   ```bash
   node scripts/validate-elynk-json.mjs --type component --color-mode <theme|custom|hybrid> --require-media "<comma-separated-image-tokens-and-urls>" draft.json
   ```

### Step 5: Deliver
Return:
1. The **final validated JSON** (ready to paste into Elynk's **JSON Input**).
2. A concise summary of the **locked Blueprint** (component `id`, token mappings, color mode, font mode, ornaments/decorations, animations).
3. Any remaining visual differences (never claim "100% identical" if theme variables or custom fonts will resolve differently in production).
