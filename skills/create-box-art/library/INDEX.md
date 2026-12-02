# Elynk Library (assets + golden examples)

Files:
- `library.json`: known **assets** (name, aliases, URL, size, what it looks like, raw orientation, placement notes) and the list of **golden** examples.
- `golden/*.json`: verified-correct Component/Box JSON (they look right in the Elynk builder).

## How the agent must use it
1. **Assets**: for every asset in the user's prompt, look it up by URL, name or alias.
   - Compare the library description with what the reference image shows in that slot. If they disagree (e.g. user gave `daurado1` for a slot that clearly shows the ornate baroque divider), use the library entry that matches the image and tell the user which one you switched and why.
   - Use `raw_orientation` to decide flips. Use `placement_notes` for sizes and anchoring.
   - Unknown asset URL: run `scripts/measure-assets.mjs` and view the image; describe it in your answer.
2. **Golden**: read `library.json` -> `golden`, pick the entry whose `component` / look is closest to the request, and **open it**. Copy its STRUCTURE (nesting, wrappers, zIndex, anchoring pattern), then change sizes/positions to the new reference. Never copy numbers blindly.

## Adding to the library (user or agent)
- New golden: `node scripts/add-golden.mjs <file.json> --name c-xxx-slug --component c-xxx --notes "look"` then run `sync-shared.sh` at the repo root.
- New asset: add an entry to `library.json` -> `assets` (measure with `scripts/measure-assets.mjs`, look at the image, fill `desc`, `raw_orientation`, `usual_role`, `placement_notes`), then run `sync-shared.sh`.
