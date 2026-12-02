# `json-elynk` — Cross-Platform AI Skills for Elynk Box Art & Component Art

Kumpulan *AI skills* lintas platform (**Antigravity IDE**, **Claude Code**, **Codex**, **Cursor**, dll.) untuk menghasilkan JSON **Box Art** (`JsonStructureBox`) dan **Component Art** (`JsonOutput`) yang valid, responsif, dan optimal menggunakan *design tokens* serta *data tokens* resmi Elynk.

## Daftar Skill

| Skill / Command | Fungsi | Output |
| :--- | :--- | :--- |
| **`create-box-art`** (`/create-box-art`) | Membuat container tema (`base`, `overlay`, `ornaments`, slider, GSAP) dari deskripsi atau gambar referensi + aset | `JsonStructureBox` JSON |
| **`create-component-art`** (`/create-component-art`) | Membuat struktur komponen (`c-data-pria`, `c-acara`, `c-kehadiran`, dll.) dari deskripsi atau gambar referensi + aset | `JsonOutput` JSON |
| **`json-elynk`** | Orkestrasi tema penuh yang menggabungkan Box Art + Component Art | `JsonStructureBox` + `JsonOutput` |

Setiap skill dilengkapi:
- **Referensi skema & token resmi** (`references/`)
- **Contoh JSON siap pakai** (`examples/`)
- **Validator deterministik** (`scripts/validate-elynk-json.mjs`, Node.js >= 18 tanpa dependency tambahan) agar hasil konsisten di semua platform AI.

---

## Cara Instalasi

### 1. Antigravity IDE / Universal `.agents` (Per Proyek)
Clone repository ini di suatu tempat, lalu salin atau *symlink* folder skill ke `.agents/skills/` di dalam proyek Anda:

```bash
mkdir -p .agents/skills
ln -s /path/to/json-elynk/skills/create-box-art .agents/skills/create-box-art
ln -s /path/to/json-elynk/skills/create-component-art .agents/skills/create-component-art
ln -s /path/to/json-elynk/skills/json-elynk .agents/skills/json-elynk
```

### 2. Antigravity IDE (Global — Berlaku di Semua Proyek)
```bash
mkdir -p ~/.gemini/config/skills
ln -s /path/to/json-elynk/skills/create-box-art ~/.gemini/config/skills/create-box-art
ln -s /path/to/json-elynk/skills/create-component-art ~/.gemini/config/skills/create-component-art
ln -s /path/to/json-elynk/skills/json-elynk ~/.gemini/config/skills/json-elynk
```

### 3. Claude Code (Global atau Per Proyek)
```bash
# Global (semua proyek)
mkdir -p ~/.claude/skills
ln -s /path/to/json-elynk/skills/create-box-art ~/.claude/skills/create-box-art
ln -s /path/to/json-elynk/skills/create-component-art ~/.claude/skills/create-component-art
ln -s /path/to/json-elynk/skills/json-elynk ~/.claude/skills/json-elynk

# Atau khusus 1 proyek: ganti ~/.claude/skills menjadi .claude/skills
```
Atau jika sudah di-push ke GitHub/GitLab, gunakan CLI Agent Skills:
```bash
npx skills add lanangobey1010/json-elynk
```

### 4. Codex / Cursor (Global atau Per Proyek)
Codex dan Cursor membaca standar `.agents/skills/`:
```bash
# Global
mkdir -p ~/.agents/skills
ln -s /path/to/json-elynk/skills/create-box-art ~/.agents/skills/create-box-art
ln -s /path/to/json-elynk/skills/create-component-art ~/.agents/skills/create-component-art
ln -s /path/to/json-elynk/skills/json-elynk ~/.agents/skills/json-elynk

# Atau khusus 1 proyek: jalankan di root proyek dengan .agents/skills/
```

### 5. Versi Web (Gemini Gem / ChatGPT Custom GPT / Claude Project)
Versi web tidak bisa membaca folder lokal komputer atau menjalankan script Chrome/Node lokal (`render-preview.mjs`, `validate-elynk-json.mjs`), sehingga pemasangannya dilakukan lewat fitur **Knowledge / Instructions**:
1. **Instructions / System Prompt:** Salin isi `skills/create-component-art/SKILL.md` dan `skills/create-box-art/SKILL.md` ke kolom *Instructions* (di Gemini Gem, Custom GPT, atau Claude Project).
2. **Knowledge Files:** Upload file-file referensi berikut agar AI tahu skema, token, aset, dan golden examples:
   - `skills/create-component-art/references/component-schema.md`
   - `skills/create-component-art/references/component-tokens.md`
   - `skills/create-component-art/references/design-tokens.md`
   - `skills/create-component-art/references/visual-patterns.md`
   - `skills/create-component-art/references/gsap-presets.md`
   - `skills/create-box-art/references/box-schema.md`
   - `skills/create-component-art/library/library.json` dan file di `library/golden/*.json`
3. **Catatan di Web:** Karena tidak ada tool klik native (`ask_question` / `AskUserQuestion`), AI otomatis memakai mode **Interactive Markdown Checklist** (`( )` / `[ ]`) sehingga Anda tinggal membalas kode pilihannya (misal `1A, 2B, 3A`). Untuk validasi hasil di web, Anda bisa menempelkan JSON-nya langsung ke **JSON Input** di Elynk Builder.

## Library (aset + contoh golden)

`skills/create-component-art/library/` berisi daftar aset yang dikenal (URL, ukuran, ciri visual, orientasi asli, catatan penempatan) dan contoh JSON yang sudah terbukti benar. AI membacanya di Step 0, jadi prompt yang salah URL bisa dikoreksi dengan gambar referensi.

- Tambah contoh golden (JSON yang hasilnya sudah benar di builder):
  ```bash
  node skills/create-component-art/scripts/add-golden.mjs hasil.json --name c-data-pria-card --component c-data-pria --notes "kartu foto bulat dengan ig"
  ./sync-shared.sh
  ```
- Tambah aset baru: isi entri di `library/library.json` → `assets`, lalu `./sync-shared.sh`.
- `sync-shared.sh` menyalin library + script ke `create-box-art` agar kedua skill selalu sama (sumber utama: `create-component-art`).

---

## Contoh Penggunaan

- **Membuat Box Art dari prompt atau gambar + aset:**
  > `/create-box-art` Buatkan box art sampul elegan sesuai gambar referensi ini, gunakan aset bunga sudut berikut: `https://...`
- **Membuat Component Art dari prompt atau gambar:**
  > `/create-component-art` Buatkan component `c-data-pria` dengan card melengkung di atas seperti gambar ini.
- **Validasi manual JSON:**
  ```bash
  node skills/create-box-art/scripts/validate-elynk-json.mjs --type box path/to/box.json
  node skills/create-component-art/scripts/validate-elynk-json.mjs --type component path/to/component.json
  ```
