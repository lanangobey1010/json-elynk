---
name: json-elynk
description: >-
  Umbrella skill for designing full Elynk theme sections combining Box Art
  (JsonStructureBox) and Component Art (JsonOutput). Use when the user asks to
  build a complete Elynk theme, convert a full-section screenshot into both Box
  Art and Component Art, or needs guidance on how Box Art and Component Art
  work together. For single targets, prefer create-box-art or create-component-art.
---

# Elynk Theme Builder (`json-elynk`)

Use this skill when generating a **complete Elynk theme section** (both **Box Art** and **Component Art**) or converting a full-page/section reference image into Elynk JSON structures.

- Architecture guide: [theme-architecture.md](./references/theme-architecture.md)
- For Box Art only: use the **`create-box-art`** skill (`/create-box-art`).
- For Component Art only: use the **`create-component-art`** skill (`/create-component-art`).

## Workflow (Full Section / Image + Assets → Box Art + Component Art)

1. **Separate Layers**:
   - **Box Art (`JsonStructureBox`)**: Extract the outer background (`var(--primaryColor)` or `url('{{image}}')`), overlay tint/gradient, and decorative corner/border ornaments (`ornaments[]`).
   - **Component Art (`JsonOutput`)**: Extract the inner content hierarchy (cards, photos, headings, dates, buttons, forms) bound to the target `component_name` and its official `{{...}}` tokens.
2. **Follow Each Skill's Rules & Validator**:
   - Generate Box Art following `create-box-art` and validate with `validate-elynk-json.mjs --type box`.
   - Generate Component Art following `create-component-art` and validate with `validate-elynk-json.mjs --type component`.
3. **Output Both Clearly**:
   - Present the **Box Art JSON** and **Component Art JSON** in separate labeled code blocks, along with a summary of tokens and asset slots.
