# StatNusa — Statistik Indonesia

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/naplex666/makefun-national-statistics-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/naplex666/makefun-national-statistics-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

StatNusa adalah situs statistik nasional Indonesia: penduduk, ekonomi, dan masyarakat — angka resmi terbaru dengan sumber dan tahun di setiap angka. Dibangun untuk kompetisi [Make the best national statistics site](https://make.fun/bounty/best-national-statistics-site-20261126-0539) di make.fun.

## Isi situs

- **Beranda** — 8 kartu angka utama (penduduk 281,6 jt, PDB Rp22.139 T, pertumbuhan 5,03%, inflasi 1,57%, pengangguran 4,91%, kemiskinan 8,57%, harapan hidup 71,3 thn) + grafik tren penduduk dan pertumbuhan PDB.
- **Penduduk** — tren penduduk 2015–2024 dan 10 provinsi terpadat.
- **Ekonomi** — pertumbuhan PDB, inflasi, dan perdagangan luar negeri 2024.
- **Masyarakat** — pengangguran, kemiskinan, rasio gini, harapan hidup.
- **Provinsi** — tabel 12 provinsi terpadat dengan pencarian dan pengurutan, daftar kepadatan tertinggi, dan semua 38 provinsi per pulau.
- **Tentang** — sumber data dan catatan metodologi.

## Data

Semua angka nyata dari sumber resmi: **BPS** (penduduk, PDB, inflasi, Sakernas, Susenas), **Bank Dunia** (PDB dolar AS, harapan hidup), **BIG** (pulau, luas daratan), **APJII** (pengguna internet), **Kemendagri** (jumlah provinsi). Setiap angka di situs menyebut sumber dan tahunnya.

## Menjalankan

Situs ini berkas statis tanpa build step dan tanpa jaringan — semua angka tersimpan di `app/` sendiri:

```sh
python3 -m http.server 8000 --directory app
# buka http://localhost:8000
```

Program penyerahan (Node 22) menyalin `app/` dan `screenshots/` ke `/output` dan menulis `dossier.json`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Struktur

- `app/` — situs: `index.html`, `style.css`, `main.js` (router), `views.js`, `views-penduduk.js`, `charts.js` (grafik SVG), `data.js`, `data-provinces.js` (dimuat belakangan)
- `vendor/makefun-frontend.ts` — pustaka make.fun dari kit, tanpa diubah
- `screenshots/` — 4 tangkapan layar situs (satu ukuran HP)
- `main.ts` — program penyerahan

## Lisensi

MIT — lihat `LICENSE`.
