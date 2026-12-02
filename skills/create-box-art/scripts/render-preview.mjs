#!/usr/bin/env node
/**
 * Render an Elynk Component Art / Box Art JSON to a PNG so the agent can LOOK at the
 * result and compare it with the user's reference image. Zero npm dependencies.
 * Requires Node >= 18 and a Chromium-based browser (Chrome/Chromium/Edge/Brave).
 *
 * Usage:
 *   node render-preview.mjs --type component <file.json> [--out preview.png]
 *        [--width 390] [--height 1000] [--photo <image-url-or-path>] [--chrome <path>]
 *   node render-preview.mjs --type box <file.json> ...
 *
 * Notes:
 *  - {{tokens}} are replaced with dummy text; image-like tokens use --photo (or a gray placeholder).
 *  - CSS vars get neutral defaults (override with --vars '{"--primaryColor":"#b8860b"}').
 *  - GSAP animations are NOT played; elements are shown in their final state.
 */
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { spawnSync } from "node:child_process";
import { pathToFileURL } from "node:url";

const args = process.argv.slice(2);
const opt = (name, def) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 && args[i + 1] ? args[i + 1] : def;
};
const type = opt("type", "component");
const file = args.find((a, i) => !a.startsWith("--") && !args[i - 1]?.startsWith("--"));
if (!file) {
  console.error("Usage: node render-preview.mjs --type <component|box> <file.json> [--out x.png] [--width 390] [--photo url]");
  process.exit(2);
}
const out = path.resolve(opt("out", file.replace(/\.json$/i, "") + ".preview.png"));
const width = Number(opt("width", 480));
const height = Number(opt("height", 1000));
const refArg = opt("ref", "");
const refUrl = refArg ? (/^(https?:|data:|file:)/.test(refArg) ? refArg : pathToFileURL(path.resolve(refArg)).href) : "";
let photo = opt("photo", "");
if (photo && !/^(https?:|data:|file:)/.test(photo)) photo = pathToFileURL(path.resolve(photo)).href;
const PLACEHOLDER =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    "<svg xmlns='http://www.w3.org/2000/svg' width='400' height='600'><rect width='400' height='600' fill='#cbd5e1'/><text x='200' y='300' font-size='28' text-anchor='middle' fill='#475569' font-family='sans-serif'>photo</text></svg>",
  ).replace(/'/g, "%27").replace(/\(/g, "%28").replace(/\)/g, "%29");

const DEFAULT_VARS = {
  "--primaryColor": "#b8860b",
  "--secondaryColor": "#8a6d3b",
  "--headingColor": "#111827",
  "--paragraphColor": "#374151",
  "--otherColor": "#d1d5db",
  "--font-head": "Georgia, serif",
  "--font-sub": "Helvetica, Arial, sans-serif",
  "--font-desc": "Helvetica, Arial, sans-serif",
  ...JSON.parse(opt("vars", "{}")),
};

const TEXT = {
  data: "Sample Data",
  title: "Judul Undangan",
  sub_title: "Sub Judul",
  description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.",
  nama_pria: "Ahmad Rizky Pratama",
  nama_panggilan_pria: "Rizky",
  detail_pria: "Putra pertama dari Bapak Budi & Ibu Sari",
  instagram_pria: "@rizky.pratama",
  nama_wanita: "Siti Aulia Rahma",
  nama_panggilan_wanita: "Aulia",
  detail_wanita: "Putri pertama dari Bapak Hasan & Ibu Dewi",
  deskripsi_wanita: "Seorang yang penuh kasih dan perhatian",
  instagram_wanita: "@aulia.rahma",
  nama_acara: "Pernikahan",
  tanggal_acara: "14",
  hari_acara: "Sabtu",
  bulan_acara: "Juni",
  tahun_acara: "2025",
  lokasi_acara: "Gedung Serbaguna Grand Ballroom, Jakarta",
  deskripsi_acara: "Akad Nikah & Resepsi",
  jam_acara: "09.00 WIB",
  tombol_acara: "Lihat Lokasi",
  tombol_countdown: "Buka Undangan",
  nama_lengkap: "Ahmad Rizky Pratama",
  nama_panggilan: "Rizky",
  deskripsi_profile: "Putra pertama dari Bapak Budi & Ibu Sari",
  agama: "Bismillahirrahmanirrahim",
  judul_link: "Link Penting",
  link_text: "Klik di sini",
  link_desc: "Informasi lebih lanjut tersedia di link berikut.",
  judul_story: "Kisah Kami",
  sub_judul_story: "Pertemuan Pertama",
  deskripsi_story: "Kami pertama kali bertemu di sebuah acara kampus yang tidak terduga. Dari sana, persahabatan kami tumbuh menjadi cinta.",
  tanggal_story: "14 Februari 2020",
  judul_susunan_acara: "Akad Nikah",
  deskripsi_susunan_acara: "Prosesi ijab kabul",
  waktu_susunan_acara: "09.00 - 10.00 WIB",
  nama_tamu: "Bapak Bodo",
  judul_dresscode: "Dresscode",
  deskripsi_dresscode: "Kami menyarankan tamu undangan menggunakan warna-warna berikut.",
  question: "Apakah di lokasi acara menyediakan lahan parkir?",
  answer: "Ya, tersedia lahan parkir yang cukup luas untuk tamu undangan.",
  ucapan: "Selamat menempuh hidup baru, semoga sakinah mawaddah warahmah!",
  nama_pengirim: "Kang Dedi Muliadi",
  waktu_ucapan: "2 jam yang lalu",
  total_ucapan: "12",
};
const IMG_RE = /(foto|gambar|sampul|image|media|gallery|icon)/i;

function resolveTokens(val, { forUrl = false } = {}) {
  return String(val).replace(/\{\{([^}]+)\}\}/g, (m, key) => {
    if (IMG_RE.test(key)) return photo || PLACEHOLDER;
    return TEXT[key] ?? key;
  });
}
const kebab = (s) => (/^(Webkit|Moz|ms)/.test(s) ? "-" : "") + s.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase());
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

function styleStr(style = {}) {
  return Object.entries(style)
    .map(([k, v]) => `${kebab(k)}:${resolveTokens(v)}`)
    .join(";");
}

const VOID = new Set(["img", "hr"]);
const LEAF_NO_CHILDREN = new Set(["h1", "h2", "h3", "h4", "h5", "h6", "p", "span", "button", "a"]);
function renderNode(n) {
  const type = n.type;
  const tag =
    type === "rawSvg" ? "div" : /^(widget-|form-|accordion|custom-field|option)/.test(type) ? "div" : type;
  const props = n.props ?? {};
  let attrs = `style="${esc(styleStr(n.style))}" data-node-id="${esc(n.id)}"`;
  if (type === "img") attrs += ` src="${esc(resolveTokens(props.src ?? ""))}" alt="${esc(props.alt ?? "")}"`;
  if (type === "a") attrs += ` href="#"`;
  if (type === "iframe") return `<div ${attrs}></div>`;
  if (VOID.has(tag)) return `<${tag} ${attrs}>`;
  let inner = "";
  if (type === "rawSvg") inner = n.rawSvgContent ?? "";
  else if (props.data !== undefined || props.children !== undefined) {
    const resolved = resolveTokens(props.data ?? props.children);
    inner = /<[a-z][\s\S]*>/i.test(resolved) ? resolved : esc(resolved);
  }
  if (!LEAF_NO_CHILDREN.has(type)) {
    inner += (n.children ?? []).map(renderNode).join("");
  }
  return `<${tag} ${attrs}>${inner}</${tag}>`;
}

function renderBox(b) {
  const base = b.base?.styles ?? {};
  const overlay = b.overlay?.styles ?? {};
  const orns = (b.ornaments ?? [])
    .map((o) => {
      const st = `style="${esc(styleStr(o.style))}"`;
      if (o.type === "svg") return `<div ${st}>${o.svgContent ?? ""}</div>`;
      if (o.type === "video") return `<div ${st}></div>`;
      if (o.type === "div" || o.type === "custom") return `<div ${st}>${(o.children ?? []).map(renderNode).join("")}</div>`;
      return `<img ${st} src="${esc(resolveTokens(o.url ?? ""))}">`;
    })
    .join("");
  const bs = { position: "relative", ...base };
  const os = { position: "relative", zIndex: "30", ...overlay };
  const sampleOverlayContent =
    `<h2 style="font-size:28px;margin-bottom:8px;font-family:var(--font-head)">Judul Undangan</h2>` +
    `<p style="font-size:15px;opacity:0.85;margin-bottom:16px;font-family:var(--font-desc)">Contoh konten komponen di dalam lapisan overlay</p>` +
    `<span style="display:inline-block;padding:10px 22px;border-radius:999px;background:rgba(255,255,255,0.22);border:1px solid currentColor;font-size:13px">Buka Undangan</span>`;
  return `<div style="${esc(styleStr(bs))}">${orns}<div style="${esc(styleStr(os))}">${sampleOverlayContent}</div></div>`;
}

let data = JSON.parse(fs.readFileSync(file, "utf8"));
if (Array.isArray(data)) data = data[0];
const body = type === "box" ? renderBox(data) : (data.children ?? []).map(renderNode).join("");
const vars = Object.entries(DEFAULT_VARS).map(([k, v]) => `${k}:${v}`).join(";");
const totalW = refUrl ? width * 2 + 24 : width;
const html = `<!doctype html><html><head><meta charset="utf-8"><style>
:root{${vars}} *{box-sizing:border-box} html,body{margin:0;background:#e5e7eb;font-family:Helvetica,Arial,sans-serif}
.compare{display:flex;gap:24px;align-items:flex-start;justify-content:center;padding:0;width:${totalW}px}
.pane{width:${width}px;background:#f9fafb;position:relative}
.pane-label{font:700 12px/1 sans-serif;letter-spacing:1px;text-transform:uppercase;color:#374151;background:#e5e7eb;padding:6px 10px;border-bottom:1px solid #cbd5e1}
.ref-img{width:100%;height:auto;display:block}
.stage{width:${width}px;margin:0 auto;padding:${type === "box" ? "0" : "20px"};background:#f9fafb;display:flex;flex-direction:column;align-items:stretch;position:relative}
.grid-overlay{position:absolute;inset:0;pointer-events:none;z-index:999;background-image:linear-gradient(to right, rgba(59,130,246,0.12) 1px, transparent 1px),linear-gradient(to bottom, rgba(59,130,246,0.12) 1px, transparent 1px);background-size:20% 80px}
h1,h2,h3,h4,h5,h6,p{margin:0}
</style></head><body>${
  refUrl
    ? `<div class="compare"><div class="pane"><div class="pane-label">REFERENCE</div><div style="position:relative"><img class="ref-img" src="${esc(refUrl)}"><div class="grid-overlay"></div></div></div><div class="pane"><div class="pane-label">GENERATED PREVIEW</div><div class="stage">${body}<div class="grid-overlay"></div></div></div></div>`
    : `<div class="stage">${body}</div>`
}</body></html>`;

const tmp = path.join(os.tmpdir(), `elynk-preview-${process.pid}.html`);
fs.writeFileSync(tmp, html);

const candidates = [
  opt("chrome", ""),
  process.env.CHROME_PATH,
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Chromium.app/Contents/MacOS/Chromium",
  "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
  "/Applications/Brave Browser.app/Contents/MacOS/Brave Browser",
  "/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser",
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
].filter(Boolean);
const chrome = candidates.find((c) => fs.existsSync(c));
if (!chrome) {
  console.error("No Chromium-based browser found. Pass --chrome <path> or set CHROME_PATH.");
  process.exit(3);
}
const r = spawnSync(
  chrome,
  ["--headless=new", "--disable-gpu", "--hide-scrollbars", `--window-size=${totalW},${height}`,
   "--virtual-time-budget=4000", `--screenshot=${out}`, pathToFileURL(tmp).href],
  { encoding: "utf8", timeout: 60000 },
);
fs.rmSync(tmp, { force: true });
if (!fs.existsSync(out)) {
  console.error("Render failed:", r.stderr || r.error);
  process.exit(1);
}
console.log(`PREVIEW: ${out}`);
