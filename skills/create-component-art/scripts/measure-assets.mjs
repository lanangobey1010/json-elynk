#!/usr/bin/env node
/**
 * Measure remote/local image assets (PNG, JPEG, WebP, GIF, SVG) WITHOUT dependencies.
 * Gives natural width/height, aspect ratio and orientation so the agent can size and
 * anchor ornaments correctly instead of guessing.
 *
 * Usage: node measure-assets.mjs <url-or-path> [<url-or-path> ...]
 */
import fs from "node:fs";

async function load(src) {
  if (/^https?:/.test(src)) {
    const res = await fetch(src);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return Buffer.from(await res.arrayBuffer());
  }
  return fs.readFileSync(src);
}

function size(buf) {
  if (buf.slice(0, 8).toString("hex") === "89504e470d0a1a0a")
    return { fmt: "png", w: buf.readUInt32BE(16), h: buf.readUInt32BE(20) };
  if (buf.slice(0, 3).toString() === "GIF") return { fmt: "gif", w: buf.readUInt16LE(6), h: buf.readUInt16LE(8) };
  if (buf[0] === 0xff && buf[1] === 0xd8) {
    let i = 2;
    while (i < buf.length) {
      if (buf[i] !== 0xff) { i++; continue; }
      const m = buf[i + 1];
      const len = buf.readUInt16BE(i + 2);
      if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m))
        return { fmt: "jpeg", h: buf.readUInt16BE(i + 5), w: buf.readUInt16BE(i + 7) };
      i += 2 + len;
    }
  }
  if (buf.slice(0, 4).toString() === "RIFF" && buf.slice(8, 12).toString() === "WEBP") {
    const t = buf.slice(12, 16).toString();
    if (t === "VP8X") return { fmt: "webp", w: 1 + buf.readUIntLE(24, 3), h: 1 + buf.readUIntLE(27, 3) };
    if (t === "VP8 ") return { fmt: "webp", w: buf.readUInt16LE(26) & 0x3fff, h: buf.readUInt16LE(28) & 0x3fff };
    if (t === "VP8L") {
      const b = buf.readUInt32LE(21);
      return { fmt: "webp", w: (b & 0x3fff) + 1, h: ((b >> 14) & 0x3fff) + 1 };
    }
  }
  const txt = buf.slice(0, 2048).toString("utf8");
  if (/<svg/i.test(txt)) {
    const vb = txt.match(/viewBox=["']\s*[-\d.]+[ ,]+[-\d.]+[ ,]+([\d.]+)[ ,]+([\d.]+)/i);
    if (vb) return { fmt: "svg", w: +vb[1], h: +vb[2] };
    const w = txt.match(/width=["']([\d.]+)/i), h = txt.match(/height=["']([\d.]+)/i);
    if (w && h) return { fmt: "svg", w: +w[1], h: +h[1] };
  }
  return null;
}

const srcs = process.argv.slice(2);
if (!srcs.length) {
  console.error("Usage: node measure-assets.mjs <url-or-path> [...]");
  process.exit(2);
}
for (const s of srcs) {
  try {
    const d = size(await load(s));
    if (!d) { console.log(`${s}\n  -> unknown format`); continue; }
    const ratio = d.w / d.h;
    const shape = ratio > 1.6 ? "WIDE (horizontal divider/banner)" : ratio < 0.625 ? "TALL (vertical ornament; anchor by bottom/top edge, grows along the other side)" : "SQUAREISH";
    console.log(`${s}\n  -> ${d.fmt} ${d.w}x${d.h}  ratio(w/h)=${ratio.toFixed(2)}  ${shape}`);
    console.log(`  -> at width:W, rendered height = W / ${ratio.toFixed(3)} = W*${(1 / ratio).toFixed(3)}`);
  } catch (e) {
    console.log(`${s}\n  -> ERROR ${e.message}`);
  }
}
