# Component Art JSON Schema (`JsonOutput` & `JsonNode`)

Component Art defines the internal HTML/widget tree inside a theme box.

## Root Structure (`JsonOutput`)

```json
{
  "id": "13",
  "type": "div",
  "children": [
    {
      "id": "div-1",
      "type": "div",
      "style": {
        "display": "flex",
        "flexDirection": "column",
        "alignItems": "center",
        "gap": "12px",
        "width": "100%"
      },
      "children": []
    }
  ]
}
```

- `id` (`string`, required): The **numeric `all_component_id` string** from Elynk's `/all-components` table (e.g., `"5"`, `"13"`, `"22"`), **NOT** the `component_name` slug (`"c-sampul"` / `"c-acara"`). In `ComponentBuilderStore.ts`, `toJSON()` always serializes `String(componentId.id)`. If the numeric ID for the chosen `component_name` is unknown, ask the user before generating.
- `type` (`"div"`, required): Root container is always `"div"`.
- `children` (`JsonNode[]`, required): Array of child nodes.

## `JsonNode` Structure

Each node in `children` supports:
- `id` (`string`, required): Must be **unique** across the entire tree (e.g., `"div-1"`, `"h1-1"`, `"p-1"`, `"img-1"`).
- `type` (`string`, required): Must be one of the supported node types:
  - **Layout & HTML**: `"div"`, `"section"`, `"h1"`, `"h2"`, `"h3"`, `"h4"`, `"h5"`, `"h6"`, `"p"`, `"span"`, `"img"`, `"button"`, `"a"`, `"ul"`, `"ol"`, `"li"`, `"iframe"`, `"hr"`, `"video"`, `"rawSvg"`
  - **Accordion**: `"accordion"`, `"accordion-item"`, `"accordion-trigger"`, `"accordion-content"`
  - **Form & Widgets**: `"form-root"`, `"form-field-group"`, `"widget-text"`, `"widget-textarea"`, `"widget-phone"`, `"widget-select"`, `"widget-multiselect"`, `"widget-radio-group"`, `"widget-pill-group"`, `"widget-stepper"`, `"widget-submit"`, `"option"`, `"custom-field-template"`
- `style` (`Record<string, string>`, optional): CamelCase `React.CSSProperties`.
- `svgStyle` (`Record<string, string>`, optional): Style applied specifically to the SVG inside `rawSvg` or icon wrappers.
- `props` (`Record<string, string>`, optional): Element properties:
  - **CRITICAL — Leaf Nodes (`h1`–`h6`, `p`, `span`, `button`, `a`, `li`)**: In Elynk's `MainPanel.tsx`, these tags **DO NOT render `node.children`**. Put their text—or inline HTML/SVG markup such as `"<div style='display:flex; align-items:center; gap:6px;'><svg ...></svg><span>{{instagram_wanita}}</span></div>"`—inside **`props.data`**, NOT inside `children`.
  - `img`: `"src"` (e.g., `"{{foto_pria}}"` or asset URL), `"alt"` (e.g., `"{{nama_pria}}"`).
  - `a`: `"href"` (e.g., `"{{link_maps_acara}}"`, `"https://instagram.com/{{instagram_wanita}}"`, `"{{link}}"`), `"target": "_blank"`, `"data"` (text or inline flex HTML with `<svg>`). *(Note: `href` containing `{{instagram_pria}}`, `{{instagram_wanita}}`, `{{link_ig}}`, `{{link_maps_acara}}`, or `{{tombol_acara}}` auto-hides in production if empty.)*

## Special Production `id` Conventions (`renderNode.tsx`)
- **Repeating top-level lists**: Give the repeated container/item wrapper `id: "list-<key>"` matching the component:
  - `list-acara` (`c-acara`), `list-story` (`c-story`), `list-susunan-acara` (`c-susunan-acara`), `list-galery` (`c-galery`), `list-image-list` (`c-image-list`), `list-profile` (`c-profile`), `list-link` (`c-link`), `list-dresscode` (`c-dresscode`), `list-faq` (`c-faq`), `list-list-ucapan` (`c-list-ucapan`).
- **Sublists**: `id: "list-colors"` inside `list-dresscode` (binds `{{warna_dresscode}}`).
- **Alternating / Positional children inside a `list-*` item**: children with `id: "left"` / `"right"` (odd/even alternating), `id: "timeline-item-left"` / `"timeline-item-right"`, or `id: "start"` / `"mid"` / `"end"`.
  - `iframe`: `"src"` or `"data"` (e.g., `"{{map}}"`).
  - `accordion`: parent container for `"accordion-item"`, which contains `"accordion-trigger"` (`{"data": "{{question}}"}`) and `"accordion-content"` (`{"data": "{{answer}}"}`).
  - Form widgets (inside `"form-root"`):
    - Wrap each field in `"form-field-group"` containing a `"p"` label (`{"data": "{{label:nama_tamu}}"}`) and a widget (`"widget-text"`, `"widget-textarea"`, `"widget-phone"`, `"widget-select"`, `"widget-multiselect"`, `"widget-radio-group"`, `"widget-pill-group"`, `"widget-stepper"`).
    - Widget `props`: `"field"` (e.g. `"{{field:nama_tamu}}"`), `"placeholder"` (e.g. `"{{placeholder}}"` or custom placeholder).
    - Include `"custom-field-template"` (empty children) inside `"form-root"` for dynamic user fields, and `"widget-submit"` with `{"label": "{{submit_label}}"}`.
- `rawSvgContent` (`string`, optional): Raw `<svg>...</svg>` markup when `type === "rawSvg"`.
- `noWrapper` (`boolean`, optional): Omit extra wrapper element when rendering.
- `animation` (`GsapAnimation`, optional): Scroll-triggered or looping GSAP animation.
- `children` (`JsonNode[]`, optional): Nested child nodes.
