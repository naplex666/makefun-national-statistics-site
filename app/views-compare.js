// Halaman Perbandingan: Indonesia melawan negara ASEAN tetangga, 2024.
// Dimuat belakangan (dynamic import dari main.js) bersama datanya, supaya muatan
// pertama beranda tetap ringan.

import { asean2024, aseanSource } from './data-asean.js';
import { barChart } from './charts.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const fmtId = (n, digits = 1) =>
  Number(n).toLocaleString('id-ID', { minimumFractionDigits: digits, maximumFractionDigits: digits });

export function comparison() {
  const gdpBars = [...asean2024]
    .sort((a, b) => b.gdp - a.gdp)
    .map((c) => ({ label: c.name, value: c.gdp }));
  const rows = [...asean2024].sort((a, b) => b.gdp - a.gdp);
  return `<div class="page-head">
  <h1>Perbandingan ASEAN</h1>
  <p class="lede">Seberapa besar Indonesia di antara tetangga ASEAN-nya — PDB, pertumbuhan, dan penduduk, 2024.</p>
  <p class="updated">Terakhir diperbarui: November 2026 · Sumber: ${esc(aseanSource)}</p>
</div>
<section class="card">
  <h2>PDB 2024: Indonesia terbesar di ASEAN</h2>
  <p>PDB Indonesia (US$1.396,3 miliar) hampir tiga kali Singapura dan Thailand — tapi PDB per kapitanya masih di bawah Malaysia dan jauh di bawah Singapura, karena penduduknya yang besar.</p>
  ${barChart(gdpBars, { unit: '', digits: 0, rowH: 34, padL: 110 })}
  <p class="source"><b>Sumber:</b> ${esc(aseanSource)} (miliar dolar AS).</p>
</section>
<section class="card">
  <h2>Enam ekonomi ASEAN terbesar, 2024</h2>
  <table class="data">
    <thead><tr><th>Negara</th><th class="num">Penduduk (jt)</th><th class="num">PDB (US$ miliar)</th><th class="num">Tumbuh (%)</th></tr></thead>
    <tbody>${rows
      .map(
        (c) =>
          `<tr><td><b>${esc(c.name)}</b>${c.name === 'Indonesia' ? ' ★' : ''}</td><td class="num">${fmtId(c.pop, 1)}</td><td class="num">${fmtId(c.gdp, 1)}</td><td class="num">${fmtId(c.growth, 1)}</td></tr>`,
      )
      .join('')}</tbody>
  </table>
  <p class="source"><b>Sumber:</b> ${esc(aseanSource)}. Penduduk menurut Bank Dunia (Indonesia 283,5 jt — sedikit di atas proyeksi BPS 281,6 jt karena metodenya berbeda). Vietnam tumbuh paling cepat (7,1%), Thailand paling lambat (2,5%).</p>
  <p><a href="#/ekonomi">Kembali ke halaman Ekonomi &rarr;</a></p>
</section>`;
}
