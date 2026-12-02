#!/usr/bin/env bash
# Keep the shared library and tools identical in every skill folder.
# Source of truth: skills/create-component-art  ->  copied to the other skills.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")" && pwd)/skills"
SRC="$ROOT/create-component-art"
for dst in create-box-art; do
  mkdir -p "$ROOT/$dst/library" "$ROOT/$dst/scripts"
  rsync -a --delete "$SRC/library/" "$ROOT/$dst/library/"
  for f in measure-assets.mjs render-preview.mjs validate-elynk-json.mjs; do
    cp "$SRC/scripts/$f" "$ROOT/$dst/scripts/$f"
  done
  cp "$SRC/references/design-tokens.md" "$ROOT/$dst/references/design-tokens.md"
  cp "$SRC/references/gsap-presets.md" "$ROOT/$dst/references/gsap-presets.md"
done
echo "synced: library, scripts and shared references -> create-box-art"
