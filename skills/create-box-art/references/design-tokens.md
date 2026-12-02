# Elynk Design & Media Tokens

Always prefer Elynk's theme tokens over hardcoded values so generated Box Art and Component Art adapt automatically to any user's theme customization.

## 1. CSS Color Tokens
Use these CSS variables in `style` properties (`color`, `backgroundColor`, `borderColor`, `background`, `fill`, `stroke`, `boxShadow`):

| Token | Intended Role |
| :--- | :--- |
| `var(--primaryColor)` | Main brand/theme background or primary accent surface |
| `var(--secondaryColor)` | Secondary surface, card background, badge, or soft accent |
| `var(--headingColor)` | Headings (`h1`–`h6`), titles, prominent labels |
| `var(--paragraphColor)` | Body text (`p`, `span`, `li`), descriptions, captions |
| `var(--otherColor)` | Borders, dividers, subtle accents, icons, or tertiary highlights |

### When to use tokens vs. literal colors
- **Default to tokens** for backgrounds, card surfaces, headings, body text, buttons, and borders.
- **When matching a user-provided reference image**:
  - Map the image's dominant background to `var(--primaryColor)` or `var(--secondaryColor)`.
  - Map title text to `var(--headingColor)` and body text to `var(--paragraphColor)`.
  - Map decorative borders/accents to `var(--otherColor)` or `var(--primaryColor)`.
  - Use `rgba(...)` or `linear-gradient(...)` only when semi-transparent overlays, glassmorphism (`backdropFilter: "blur(10px)"`), or shadows are needed, or when the user explicitly requests fixed brand/accent hex colors.

## 2. CSS Typography Tokens
Use these CSS variables in `fontFamily` (especially in Component Art):

| Token | Intended Role |
| :--- | :--- |
| `var(--font-head)` | Main headings (`h1`, `h2`), couple names, section titles |
| `var(--font-sub)` | Subheadings (`h3`, `h4`), dates, subtitles, button labels |
| `var(--font-desc)` | Paragraphs (`p`, `span`, `li`), descriptions, form labels |

## 3. Media / Image Tokens
Use `{{image}}` for customizable user-replaceable media slots:
- In `backgroundImage` / `background`: `"url('{{image}}')"`
- In `ornaments[].url` (when customizable): `"{{image}}"`
- In `base.images` / `overlay.images` (when `use_images: true`): `["{{image}}"]`
- **When the user provides specific asset URLs or SVG files** (e.g., floral corner PNGs, custom SVG dividers, CDN URLs): use those exact provided URLs in `url` / `props.src` or inline `<svg>` in `svgContent` / `rawSvgContent`.
