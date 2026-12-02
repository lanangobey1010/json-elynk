# Elynk Component Data Tokens (`COMPONENT_TOKEN_MAP`)

Always match the component's `id` (`component_name`) to its official data tokens. When running Interactive Blueprint Discovery with the user, present the relevant tokens below **with their explanation and dummy preview value** so the user can choose exact token-to-slot mappings.

## 1. Universal Tokens (`Umum` — Available in All Components)

| Token | Penjelasan / Fungsi | Contoh Dummy Preview |
| :--- | :--- | :--- |
| `{{title}}` | Judul utama section / komponen | `"Judul Undangan"` |
| `{{sub_title}}` | Sub-judul / label kecil di atas judul | `"Sub Judul"` |
| `{{description}}` | Teks deskripsi / pengantar section | `"Lorem ipsum dolor sit amet..."` |
| `{{data}}` | Slot data teks generik | `"Sample Data"` |
| `{{media}}` | Slot URL media/gambar generik | *(URL gambar)* |

## 2. Token Groups by Domain (with Explanations & Dummy Preview)

### Pria
| Token | Penjelasan / Fungsi | Contoh Dummy Preview |
| :--- | :--- | :--- |
| `{{nama_pria}}` | Nama lengkap mempelai pria | `"Ahmad Rizky Pratama"` |
| `{{nama_panggilan_pria}}` | Nama panggilan mempelai pria | `"Rizky"` |
| `{{foto_pria}}` | URL foto mempelai pria | *(URL foto pria)* |
| `{{detail_pria}}` | Keterangan orang tua / detail pria | `"Putra pertama dari Bapak Budi & Ibu Sari"` |
| `{{instagram_pria}}` | Username / handle Instagram pria | `"@rizky.pratama"` |

### Wanita
| Token | Penjelasan / Fungsi | Contoh Dummy Preview |
| :--- | :--- | :--- |
| `{{nama_wanita}}` | Nama lengkap mempelai wanita | `"Siti Aulia Rahma"` |
| `{{nama_panggilan_wanita}}` | Nama panggilan mempelai wanita | `"Aulia"` |
| `{{foto_wanita}}` | URL foto mempelai wanita | *(URL foto wanita)* |
| `{{detail_wanita}}` | Keterangan orang tua / detail wanita | `"Putri pertama dari Bapak Hasan & Ibu Dewi"` |
| `{{deskripsi_wanita}}` | Deskripsi singkat mempelai wanita | `"Seorang yang penuh kasih dan perhatian"` |
| `{{instagram_wanita}}` | Username / handle Instagram wanita | `"@aulia.rahma"` |

### Acara
| Token | Penjelasan / Fungsi | Contoh Dummy Preview |
| :--- | :--- | :--- |
| `{{nama_acara}}` | Nama acara (mis. Akad Nikah / Resepsi) | `"Pernikahan"` |
| `{{tanggal_acara}}` | Angka tanggal acara | `"14"` |
| `{{hari_acara}}` | Nama hari acara | `"Sabtu"` |
| `{{bulan_acara}}` | Nama bulan acara | `"Juni"` |
| `{{tahun_acara}}` | Tahun acara | `"2025"` |
| `{{jam_acara}}` | Waktu/jam pelaksanaan acara | `"09.00 WIB"` |
| `{{lokasi_acara}}` | Nama gedung & alamat acara | `"Gedung Serbaguna Grand Ballroom, Jakarta"` |
| `{{deskripsi_acara}}` | Deskripsi tambahan acara | `"Akad Nikah & Resepsi"` |
| `{{link_maps_acara}}` | URL Google Maps lokasi acara | `"#"` |
| `{{gambar_acara}}` | URL gambar/ilustrasi acara | *(URL gambar)* |
| `{{tombol_acara}}` | Label tombol aksi lokasi/acara | `"Lihat Lokasi"` |

### Sampul
| Token | Penjelasan / Fungsi | Contoh Dummy Preview |
| :--- | :--- | :--- |
| `{{sampul}}` | URL foto sampul / cover utama | *(URL foto sampul)* |

### Countdown
| Token | Penjelasan / Fungsi | Contoh Dummy Preview |
| :--- | :--- | :--- |
| `{{countdown}}` | Timestamp target hitung mundur (ISO) | `"2025-06-14T09:00:00"` |
| `{{tombol_countdown}}` | Label tombol pada section countdown | `"Buka Undangan"` |

### Profile
| Token | Penjelasan / Fungsi | Contoh Dummy Preview |
| :--- | :--- | :--- |
| `{{nama_lengkap}}` | Nama lengkap profil | `"Ahmad Rizky Pratama"` |
| `{{nama_panggilan}}` | Nama panggilan profil | `"Rizky"` |
| `{{foto_profile}}` | URL foto profil | *(URL foto profil)* |
| `{{deskripsi_profile}}` | Bio / keterangan profil | `"Putra pertama dari Bapak Budi & Ibu Sari"` |
| `{{link_ig}}` | URL profil Instagram | `"https://instagram.com/rizky.pratama"` |

### Agama
| Token | Penjelasan / Fungsi | Contoh Dummy Preview |
| :--- | :--- | :--- |
| `{{agama}}` | Teks salam pembuka keagamaan | `"Bismillahirrahmanirrahim"` |

### Link
| Token | Penjelasan / Fungsi | Contoh Dummy Preview |
| :--- | :--- | :--- |
| `{{judul_link}}` | Judul blok tautan | `"Link Penting"` |
| `{{link_desc}}` | Deskripsi tautan | `"Informasi lebih lanjut tersedia di link berikut."` |
| `{{link}}` | URL tujuan tautan | `"https://example.com"` |
| `{{link_text}}` | Teks tombol / label tautan | `"Klik di sini"` |

### Map
| Token | Penjelasan / Fungsi | Contoh Dummy Preview |
| :--- | :--- | :--- |
| `{{map}}` | Embed HTML/URL Google Maps (`iframe`) | *(`<iframe ...>`)* |

### Gallery
| Token | Penjelasan / Fungsi | Contoh Dummy Preview |
| :--- | :--- | :--- |
| `{{gallery}}` | URL foto galeri (slot loop / utama) | *(URL foto)* |
| `{{foto_gallery_1}}` .. `{{foto_gallery_6}}` | URL foto galeri slot ke-1 s.d. ke-6 | *(URL foto)* |

### ImageList
| Token | Penjelasan / Fungsi | Contoh Dummy Preview |
| :--- | :--- | :--- |
| `{{judul_image_list}}` | Judul item image list | `"Judul Image List"` |
| `{{deskripsi_image_list}}` | Deskripsi item image list | `"Deskripsi Image List"` |
| `{{gambar_image_list}}` | URL gambar item | *(URL gambar)* |

### Story
| Token | Penjelasan / Fungsi | Contoh Dummy Preview |
| :--- | :--- | :--- |
| `{{judul_story}}` | Judul momen/bab cerita (repeated per item) | `"Kisah Kami"` |
| `{{sub_judul_story}}` | Sub-judul / nomor urut chapter cerita | `"Pertemuan Pertama"` *(sering juga diisi nomor seperti `"01"`)* |
| `{{deskripsi_story}}` | Isi cerita / narasi momen | `"Kami pertama kali bertemu..."` |
| `{{tanggal_story}}` | Tanggal/tahun momen cerita | `"14 Februari 2020"` |
| `{{gambar_story}}` | URL foto pendukung cerita | *(URL gambar)* |

### Susunan Acara
| Token | Penjelasan / Fungsi | Contoh Dummy Preview |
| :--- | :--- | :--- |
| `{{judul_susunan_acara}}` | Nama sesi dalam rundown acara | `"Akad Nikah"` |
| `{{deskripsi_susunan_acara}}` | Keterangan sesi | `"Prosesi ijab kabul"` |
| `{{waktu_susunan_acara}}` | Rentang jam sesi | `"09.00 - 10.00 WIB"` |
| `{{icon}}` | Markup SVG ikon sesi | *(`<svg>...</svg>`)* |

### Guest Name
| Token | Penjelasan / Fungsi | Contoh Dummy Preview |
| :--- | :--- | :--- |
| `{{nama_tamu}}` | Nama tamu undangan yang dituju | `"Bapak Bodo"` |

### Dresscode
| Token | Penjelasan / Fungsi | Contoh Dummy Preview |
| :--- | :--- | :--- |
| `{{judul_dresscode}}` | Judul panduan dresscode | `"Dresscode"` |
| `{{deskripsi_dresscode}}` | Keterangan anjuran busana | `"Kami menyarankan tamu..."` |
| `{{gambar_dresscode}}` | URL ilustrasi referensi busana | *(URL gambar)* |
| `{{warna_dresscode}}` | Warna dresscode utama (hex) | `"#8fa8c7"` |
| `{{warna_dresscode_1}}` .. `{{warna_dresscode_5}}` | Swatch palet warna dresscode ke-1 s.d. ke-5 | `"#8fa8c7"`, `"#b9d0e6"`, `"#f1ecd9"`, `"#8fa581"`, `"#ffffff"` |

### FAQ
| Token | Penjelasan / Fungsi | Contoh Dummy Preview |
| :--- | :--- | :--- |
| `{{index}}` | Nomor urut pertanyaan | `"1"` |
| `{{question}}` | Teks pertanyaan | `"Apakah di lokasi acara menyediakan lahan parkir?"` |
| `{{answer}}` | Teks jawaban | `"Ya, tersedia lahan parkir yang cukup luas..."` |

### Kehadiran (RSVP)
| Token | Penjelasan / Fungsi | Contoh Dummy Preview |
| :--- | :--- | :--- |
| `{{field:nama_tamu}}` | Binding field input nama tamu | `"nama_tamu"` |
| `{{placeholder}}` | Teks placeholder input | `"Tulis di sini..."` |
| `{{submit_label}}` | Label tombol kirim RSVP | `"Kirim"` |
| `{{label:nama_tamu}}` | Label field nama | `"Nama"` |
| `{{label:email_tamu}}` | Label field email | `"Email"` |
| `{{label:wa_tamu}}` | Label field WhatsApp | `"Whatsapp"` |
| `{{label:ucapan}}` | Label field ucapan/doa | `"Ucapan"` |
| `{{label:kehadiran}}` | Label field status kehadiran | `"Konfirmasi Kehadiran"` |
| `{{label:hadir_acara}}` | Label field pilihan acara yang dihadiri | `"Acara yang Dihadiri"` |
| `{{label:jumlah_hadir}}` | Label field jumlah tamu | `"Jumlah Tamu"` |
| `{{update_rsvp_text}}` | Teks tautan ubah konfirmasi RSVP | `"Klik disini"` |

### Daftar Ucapan
| Token | Penjelasan / Fungsi | Contoh Dummy Preview |
| :--- | :--- | :--- |
| `{{nama_pengirim}}` | Nama tamu pengirim ucapan | `"Kang Dedi Muliadi"` |
| `{{ucapan}}` | Isi doa / ucapan tamu | `"Selamat menempuh hidup baru..."` |
| `{{waktu_ucapan}}` | Waktu pengiriman ucapan | `"2 jam yang lalu"` |
| `{{balasan_ucapan}}` | Isi balasan dari pemilik acara | `"Terima kasih atas doa dan ucapannya!"` |
| `{{waktu_balasan_ucapan}}` | Waktu balasan | `"1 jam yang lalu"` |
| `{{pemilik_acara}}` | Label nama pemilik acara pada balasan | `"Pemilik Acara"` |
| `{{total_ucapan}}` | Jumlah total ucapan masuk | `"12"` |
| `{{foto_profile}}` | URL avatar pengirim/pemilik | *(URL gambar)* |

## 3. Complete Official Component Registry (`all-components` ↔ Token Groups)

> **IMPORTANT:** In `JsonOutput`, the root `"id"` field MUST be the exact **numeric `id` string** from this table (e.g. `"22"` for `c-sampul`, `"13"` for `c-story`, `"6"` for `c-data-pria`), **NEVER** the `component_name` slug (`"c-sampul"`).

| Numeric `"id"` | `component_name` | UI Label (`c_name`) | `is_can_added` | Allowed Token Groups (plus `Umum`) |
| :--- | :--- | :--- | :--- | :--- |
| `"1"` | `c-panggilan-mempelai` | Mempelai | `true` | `Pria`, `Wanita` |
| `"2"` | `c-doa` | Doa | `true` | `Umum` only |
| `"3"` | `c-salam-agama` | Salam | `true` | `Agama` |
| `"4"` | `c-ucapan-pembuka` | Greeting | `true` | `Umum` only |
| `"5"` | `c-sampul1` | Sampul *(legacy)* | `false` | `Sampul` |
| `"6"` | `c-data-pria` | Groom | `true` | `Pria` |
| `"7"` | `c-sparator` | Split | `true` | `Umum` only |
| `"8"` | `c-data-wanita` | Bride | `true` | `Wanita` |
| `"9"` | `c-nama-acara` | Judul | `true` | `Umum` only |
| `"10"` | `c-acara` | Acara | `false` | `Acara` |
| `"11"` | `c-ucapan-penutup` | Quote | `true` | `Umum` only |
| `"12"` | `c-embed-map` | Peta | `true` | `Map` |
| `"13"` | `c-story` | Story | `true` | `Story` |
| `"14"` | `c-susunan-acara` | Timeline | `true` | `Susunan Acara` |
| `"15"` | `c-hitung-mundur` | Timer | `true` | `Countdown` |
| `"16"` | `c-galery` | Galeri | `true` | `Gallery` |
| `"17"` | `c-hadiah` | Gift | `true` | `Umum` only |
| `"18"` | `c-pengumuman` | Pengumuman | `true` | `Umum` only |
| `"19"` | `c-kehadiran` | RSVP | `true` | `Kehadiran` |
| `"20"` | `c-link` | Link | `true` | `Link` |
| `"21"` | `c-profile` | Profile | `true` | `Profile` |
| `"22"` | `c-sampul` | Sampul *(utama)* | `true` | `Sampul` |
| `"23"` | `c-sampul2` | Sampul *(legacy)* | `false` | `Sampul` |
| `"24"` | `c-image-list` | Foto | `true` | `ImageList` |
| `"25"` | `c-mempelai-acara` | Judul | `false` | `Pria`, `Wanita`, `Acara` |
| `"26"` | `c-ucapan-footer` | Terimakasih | `false` | `Umum` only |
| `"27"` | `c-watermark-indo` | Watermark *(unpublished)* | `false` | `Umum` only |
| `"28"` | `c-sampul-depan` | *(unpublished)* | `false` | `Sampul` |
| `"29"` | `c-guest-name` | Guest Name | `false` | `Guest Name` |
| `"30"` | `c-open-invitation-button` | Open Invitation Button | `true` | `Umum` only |
| `"31"` | `c-gift-registry` | Gift Registry | `true` | `Umum` only |
| `"33"` | `c-video` | Video | `true` | `Umum` only |
| `"34"` | `c-dresscode` | Dresscode | `true` | `Dresscode` |
| `"35"` | `c-faq` | Frequently Asked Question | `true` | `FAQ` |
| `"36"` | `c-spacer` | Spacer | `true` | `Umum` only |
| `"37"` | `c-list-ucapan` | List Ucapan | `true` | `Daftar Ucapan` |

*(Prefer `is_can_added: true` components when recommending options to the user; note `"22"` `c-sampul` is the main Sampul component rather than `"5"` `c-sampul1`.)*
