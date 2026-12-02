#!/usr/bin/env node
/**
 * Deterministic validator for Elynk Box Art (JsonStructureBox) & Component Art (JsonOutput).
 * Zero external dependencies. Works with Node >= 18.
 *
 * Usage:
 *   node validate-elynk-json.mjs --type box path/to/box.json
 *   node validate-elynk-json.mjs --type component path/to/component.json
 */

import fs from "node:fs";

const KNOWN_COMPONENT_IDS = new Set([
  "1", "2", "3", "4", "5", "6", "7", "8", "9", "10",
  "11", "12", "13", "14", "15", "16", "17", "18", "19", "20",
  "21", "22", "23", "24", "25", "26", "27", "28", "29", "30",
  "31", "33", "34", "35", "36", "37",
]);

const AVAILABLE_NODE_TYPES = new Set([
  "div", "h1", "h2", "h3", "h4", "h5", "h6", "p", "img", "button",
  "span", "section", "a", "ul", "ol", "li", "iframe", "hr", "rawSvg",
  "accordion", "accordion-item", "accordion-trigger", "accordion-content",
  "video", "form-root", "form-field-group",
  "widget-text", "widget-textarea", "widget-phone", "widget-select",
  "widget-multiselect", "widget-radio-group", "widget-pill-group",
  "widget-stepper", "widget-submit", "option", "custom-field-template",
]);

const LEAF_NO_CHILDREN_TYPES = new Set([
  "h1", "h2", "h3", "h4", "h5", "h6", "p", "span", "button", "a",
]);

const COLOR_STYLE_KEYS = new Set([
  "color", "backgroundColor", "borderColor", "outlineColor", "fill", "stroke",
]);

const HEX_COLOR_RE = /#[0-9a-fA-F]{3,8}\b/;

function parseArgs(argv) {
  let type = null;
  let filePath = null;
  let colorMode = "theme";
  const requireMedia = [];
  for (let i = 2; i < argv.length; i++) {
    if (argv[i] === "--type" && argv[i + 1]) {
      type = argv[++i];
    } else if (argv[i] === "--color-mode" && argv[i + 1]) {
      colorMode = argv[++i];
    } else if (argv[i] === "--require-media" && argv[i + 1]) {
      requireMedia.push(...argv[++i].split(",").map((s) => s.trim()).filter(Boolean));
    } else if (!argv[i].startsWith("-")) {
      filePath = argv[i];
    }
  }
  return { type, filePath, colorMode, requireMedia };
}

function validateAnimation(anim, path, errors) {
  if (anim == null) return;
  if (typeof anim !== "object" || Array.isArray(anim)) {
    errors.push(`${path}.animation must be an object`);
    return;
  }
  if (typeof anim.enabled !== "boolean") {
    errors.push(`${path}.animation.enabled must be a boolean`);
  }
  if (typeof anim.preset !== "string" || !anim.preset.trim()) {
    errors.push(`${path}.animation.preset must be a non-empty string`);
  }
  if (!anim.from || typeof anim.from !== "object") {
    errors.push(`${path}.animation.from must be an object`);
  }
  if (!anim.to || typeof anim.to !== "object") {
    errors.push(`${path}.animation.to must be an object`);
  }
  if (!anim.scrollTrigger || typeof anim.scrollTrigger !== "object" || typeof anim.scrollTrigger.start !== "string") {
    errors.push(`${path}.animation.scrollTrigger.start must be a string`);
  }
}

function checkStyleWarnings(styleObj, path, warnings, colorMode) {
  if (!styleObj || typeof styleObj !== "object") return;
  for (const [k, v] of Object.entries(styleObj)) {
    if (k.includes("-")) {
      warnings.push(`${path}.style["${k}"]: CSS property should be camelCase (React.CSSProperties)`);
    }
    if (colorMode === "theme" && COLOR_STYLE_KEYS.has(k) && typeof v === "string" && HEX_COLOR_RE.test(v)) {
      warnings.push(`${path}.style.${k} uses hardcoded hex "${v}"; prefer var(--primaryColor|--secondaryColor|--headingColor|--paragraphColor|--otherColor) unless fixed color is intended.`);
    }
  }
}

function validateJsonNodes(nodes, path, seenIds, errors, warnings, colorMode, parentIsFlex = false) {
  if (!Array.isArray(nodes)) {
    errors.push(`${path} must be an array`);
    return;
  }
  nodes.forEach((node, idx) => {
    const nodePath = `${path}[${idx}]`;
    if (!node || typeof node !== "object") {
      errors.push(`${nodePath} must be an object`);
      return;
    }
    if (typeof node.id !== "string" || !node.id.trim()) {
      errors.push(`${nodePath}.id must be a non-empty string`);
    } else if (seenIds.has(node.id)) {
      errors.push(`${nodePath}.id "${node.id}" is duplicated; every node id must be unique`);
    } else {
      seenIds.add(node.id);
    }

    if (typeof node.type !== "string" || !AVAILABLE_NODE_TYPES.has(node.type)) {
      errors.push(`${nodePath}.type "${node.type}" is not a supported Elynk node type`);
    }

    if (node.style !== undefined) {
      if (typeof node.style !== "object" || Array.isArray(node.style)) {
        errors.push(`${nodePath}.style must be an object`);
      } else {
        checkStyleWarnings(node.style, nodePath, warnings, colorMode);
      }
    }

    if (node.type === "img") {
      const src = node.props?.src;
      if (typeof src !== "string" || !src.trim()) {
        errors.push(`${nodePath} (img) is missing non-empty props.src`);
      }
      const st = node.style ?? {};
      if (!st.width && !st.minWidth) {
        warnings.push(`${nodePath} (img) is missing explicit style.width; image may shrink or collapse.`);
      }
      if (!st.height && !st.aspectRatio) {
        warnings.push(`${nodePath} (img) is missing style.height (e.g. "auto" or fixed/aspectRatio).`);
      }
      if (parentIsFlex && st.flexShrink === undefined) {
        warnings.push(`${nodePath} (img inside flex) should set flexShrink: "0" so sibling text never squishes it.`);
      }
      if (st.width && st.height && st.height !== "auto" && !st.objectFit) {
        warnings.push(`${nodePath} (img with fixed width & height) is missing objectFit ("cover" or "contain") and may distort.`);
      }
    }

    if (node.type === "rawSvg" && (!node.rawSvgContent || typeof node.rawSvgContent !== "string")) {
      warnings.push(`${nodePath} (rawSvg) is missing rawSvgContent`);
    }

    if (LEAF_NO_CHILDREN_TYPES.has(node.type) && Array.isArray(node.children) && node.children.length > 0) {
      errors.push(`${nodePath} (type "${node.type}") must NOT have \`children\`; Elynk Builder (MainPanel.tsx) ignores children on "${node.type}". Put text or inline HTML/SVG in \`props.data\` instead.`);
    }

    if (node.animation !== undefined) {
      validateAnimation(node.animation, nodePath, errors);
    }

    if (node.children !== undefined) {
      const isFlex = node.style?.display === "flex" || node.style?.display === "inline-flex";
      validateJsonNodes(node.children, `${nodePath}.children`, seenIds, errors, warnings, colorMode, isFlex);
    }
  });
}

function validateBoxArt(data, errors, warnings, colorMode) {
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    errors.push("Root Box Art JSON must be an object");
    return;
  }
  if (!data.base || typeof data.base !== "object") {
    errors.push("Box Art requires a `base` section object");
  } else if (!data.base.styles || typeof data.base.styles !== "object") {
    errors.push("`base.styles` must be an object");
  } else {
    checkStyleWarnings(data.base.styles, "base", warnings, colorMode);
    if (data.base.use_images === true && !Array.isArray(data.base.images)) {
      errors.push("`base.images` must be an array when `base.use_images` is true");
    }
  }

  if (data.overlay !== undefined) {
    if (typeof data.overlay !== "object" || !data.overlay.styles || typeof data.overlay.styles !== "object") {
      errors.push("`overlay.styles` must be an object when `overlay` is present");
    } else {
      checkStyleWarnings(data.overlay.styles, "overlay", warnings, colorMode);
    }
  }

  if (data.ornaments !== undefined) {
    if (!Array.isArray(data.ornaments)) {
      errors.push("`ornaments` must be an array");
    } else {
      const seenIds = new Set();
      data.ornaments.forEach((orn, idx) => {
        const p = `ornaments[${idx}]`;
        if (!orn || typeof orn !== "object") {
          errors.push(`${p} must be an object`);
          return;
        }
        if (typeof orn.type !== "string" || !orn.type.trim()) {
          errors.push(`${p}.type must be a non-empty string`);
        }
        if (!orn.style || typeof orn.style !== "object") {
          errors.push(`${p}.style must be an object`);
        } else {
          checkStyleWarnings(orn.style, p, warnings, colorMode);
        }
        if (orn.type === "svg" && (typeof orn.svgContent !== "string" || !orn.svgContent.trim())) {
          errors.push(`${p} (type "svg") requires non-empty svgContent`);
        } else if ((orn.type === "image" || orn.type === "video") && (typeof orn.url !== "string" || !orn.url.trim())) {
          errors.push(`${p} (type "${orn.type}") requires non-empty url`);
        } else if (orn.type === "div" || orn.type === "custom") {
          validateJsonNodes(orn.children ?? [], `${p}.children`, seenIds, errors, warnings, colorMode);
        }
        if (orn.animation !== undefined) {
          validateAnimation(orn.animation, p, errors);
        }
      });
    }
  }
}

function validateComponentArt(data, errors, warnings, colorMode) {
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    errors.push("Root Component Art JSON must be an object");
    return;
  }
  if (typeof data.id !== "string" || !data.id.trim()) {
    errors.push("Root `id` (numeric all_component_id string, e.g. \"13\" or \"22\") must be a non-empty string");
  } else if (!/^\d+$/.test(data.id.trim())) {
    errors.push(`Root \`id\` is "${data.id}", which looks like a slug instead of a numeric all_component_id string (e.g. "22", "13", "6"). Check the component's numeric ID!`);
  } else if (!KNOWN_COMPONENT_IDS.has(data.id.trim())) {
    warnings.push(`Root \`id\` "${data.id}" is not in the known all-components ID list (1..31, 33..37). Verify in references/component-tokens.md.`);
  }
  if (data.type !== "div") {
    errors.push(`Root \`type\` must be "div", got "${data.type}"`);
  }
  const seenIds = new Set();
  validateJsonNodes(data.children, "children", seenIds, errors, warnings, colorMode);
}

const { type, filePath, colorMode, requireMedia } = parseArgs(process.argv);
if (!type || !["box", "component"].includes(type) || !filePath) {
  console.error("Usage: node validate-elynk-json.mjs --type <box|component> [--color-mode theme|custom|hybrid] [--require-media url1,token2] <file.json>");
  process.exit(2);
}

let raw;
try {
  raw = fs.readFileSync(filePath, "utf8");
} catch (err) {
  console.error(`Failed to read file "${filePath}": ${err.message}`);
  process.exit(2);
}

let parsed;
try {
  parsed = JSON.parse(raw);
} catch (err) {
  console.error(`Invalid JSON syntax: ${err.message}`);
  process.exit(1);
}

const items = Array.isArray(parsed) ? parsed : [parsed];
const errors = [];
const warnings = [];

items.forEach((item, index) => {
  const localErrors = [];
  const localWarnings = [];
  if (type === "box") validateBoxArt(item, localErrors, localWarnings, colorMode);
  else validateComponentArt(item, localErrors, localWarnings, colorMode);

  const prefix = items.length > 1 ? `[item ${index}] ` : "";
  localErrors.forEach((e) => errors.push(`${prefix}${e}`));
  localWarnings.forEach((w) => warnings.push(`${prefix}${w}`));
});

if (requireMedia.length > 0) {
  for (const media of requireMedia) {
    if (!raw.includes(media)) {
      errors.push(`Missing required media/asset in JSON: "${media}"`);
    }
  }
}

if (warnings.length > 0) {
  console.log("WARNINGS:");
  warnings.forEach((w) => console.log(`  - ${w}`));
}

if (errors.length > 0) {
  console.error("ERRORS:");
  errors.forEach((e) => console.error(`  - ${e}`));
  process.exit(1);
}

console.log(`OK: Valid Elynk ${type} JSON (${items.length} item${items.length > 1 ? "s" : ""}).`);
