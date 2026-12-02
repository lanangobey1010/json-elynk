# Elynk Theme Architecture: Box Art + Component Art

An Elynk theme section is composed of two complementary JSON structures:

1. **Box Art (`JsonStructureBox`)** — The 3-layer outer section wrapper:
   - `base`: Outer container (`minHeight`/`height`, `background`, `overflow: "hidden"`).
   - `ornaments`: Decorative layer (`zIndex: 1..15`, `pointerEvents: "none"`) — holds dark tints (`type: "custom"`), `repeat-y` textures, mirrored image pairs (`scale: "-1 1"`), or SMIL/CSS/GSAP animated elements (empty `[]` for *box polos*).
   - `overlay`: **Highest content layer** (`zIndex: 20..35`) with flex layout + padding where all Component Art items are rendered.
2. **Component Art (`JsonOutput`)** — The inner content tree:
   - Root `{ id: "<component_name>", type: "div", children: JsonNode[] }`.
   - Uses `COMPONENT_TOKEN_MAP` data tokens (`{{nama_pria}}`, `{{tanggal_acara}}`, etc.) + CSS theme tokens (`var(--headingColor)`, `var(--font-head)`, etc.).

## Design Coordination Rules
- **No double-boxing**: When Box Art already provides the section background and padding, keep Component Art's root container transparent (or use `var(--secondaryColor)` for inner cards).
- **Consistent tokens**: Both Box Art and Component Art share the same 5 color tokens (`--primaryColor`, `--secondaryColor`, `--headingColor`, `--paragraphColor`, `--otherColor`), so they automatically harmonize when a user switches theme palettes.
- **Image + Assets workflow**: When converting a full-section screenshot into a theme, separate the background/frame/corner florals into **Box Art** (`create-box-art`) and the text/photo/button content into **Component Art** (`create-component-art`).
