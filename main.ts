// StatNusa — program penyerahan (Node 22, pustaka standar saja).
//
// Situsnya adalah berkas statis di app/ (index.html + modul ES + CSS, tanpa build step,
// tanpa jaringan). Program ini menyerahkan situs itu: menyalin app/ dan screenshots/ dari
// sebelah berkas ini ke /output, lalu menulis /output/dossier.json — ringkasan yang dibaca
// juri (tangkapan layar, berkas dan byte muatan pertama, dan sumber situs) — memakai
// pustaka vendored make.fun. vendor/makefun-frontend.ts dibiarkan apa adanya: pemeriksa
// mengharuskan dossier.json sama persis byte demi byte dengan yang ditulis salinannya.
//
// Di luar wadah penilai, MAKEFUN_OUTPUT_DIR menggantikan /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// Batas pemeriksa (reference/gate.json): teks dossier dibatasi 160 KiB; selebihnya
// menolak entri yang memang akan ditolak pemeriksa (lebih dari 4 tangkapan layar atau
// satu di atas 256 KiB; app/ lebih dari 993 berkas dan direktori atau 16 MiB — app/
// dihitung bersama batas /output sendiri, 1000 entri dan 64 MiB, bersama screenshots/
// dan dossier.json).
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
