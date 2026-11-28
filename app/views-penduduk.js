// Halaman Penduduk dan Provinsi. Dimuat belakangan (dynamic import dari main.js) bersama
// data-provinsi, supaya muatan pertama beranda tetap ringan.

import { populationSeries, meta } from './data.js';
import { topProvinces, nationalTotal, densest, provincesByIsland, islandShares } from './data-provinces.js';
import { ipmProvinces } from './data.js';
import { lineChart, barChart } from './charts.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const fmtId = (n, digits = 1) =>
  Number(n).toLocaleString('id-ID', { minimumFractionDigits: digits, maximumFractionDigits: digits });

export function population() {
  const top10 = topProvinces.slice(0, 10).map((p) => ({ label: p.name, value: p.pop / 1000 }));
  return `<div class="page-head">
  <h1>Penduduk</h1>
  <p class="lede">Siapa tinggal di mana: jumlah, pertumbuhan, dan sebaran penduduk Indonesia.</p>
  <p class="updated">Terakhir diperbarui: ${esc(meta.updated)}</p>
</div>
<ul class="kpis">
  <li class="kpi"><div class="k-label">Jumlah penduduk 2024</div><div class="k-value">281,6 jt</div><div class="k-note">naik 1,11% dari 278,7 jt pada 2023</div><div class="k-source">Sumber: BPS, 2024</div></li>
  <li class="kpi"><div class="k-label">Peringkat dunia</div><div class="k-value">ke-4</div><div class="k-note">setelah India, Tiongkok, dan Amerika Serikat</div><div class="k-source">Sumber: BPS &amp; Bank Dunia, 2024</div></li>
  <li class="kpi"><div class="k-label">Kepadatan rata-rata</div><div class="k-value">149/km²</div><div class="k-note">tapi DKI Jakarta: 16.165/km²</div><div class="k-source">Sumber: BPS, 2024</div></li>
  <li class="kpi warm"><div class="k-label">Di Pulau Jawa</div><div class="k-value">±55%</div><div class="k-note">lebih dari separuh penduduk di satu pulau</div><div class="k-source">Sumber: BPS, 2024</div></li>
</ul>
<section class="card">
  <h2>Jumlah penduduk, 2015–2024</h2>
  <p>Dalam satu dekade penduduk bertambah 26,1 juta jiwa — dari 255,5 juta pada 2015 menjadi 281,6 juta pada 2024. Sensus 2020 mencatat 270,2 juta jiwa.</p>
  ${lineChart(populationSeries, { unit: ' jt', digits: 1 })}
  <p class="source"><b>Sumber:</b> BPS, Proyeksi Penduduk Interim 2020–2023 (pertengahan tahun), 2015–2024.</p>
</section>
<section class="card">
  <h2>Sepuluh provinsi terpadat, 2024</h2>
  <p>Tiga provinsi di Pulau Jawa — Jawa Barat, Jawa Timur, dan Jawa Tengah — menampung 130 juta jiwa, hampir separuh penduduk Indonesia.</p>
  ${barChart(top10, { unit: ' jt', digits: 1 })}
  <p class="source"><b>Sumber:</b> BPS, Proyeksi Penduduk Interim, 2024 (ribu jiwa).</p>
  <p><a href="#/provinsi">Lihat tabel lengkap 12 provinsi terpadat &rarr;</a></p>
</section>`;
}

// Keadaan tabel provinsi: pencarian + mode urut. Disimpan di modul supaya bertahan saat ganti halaman.
const tableState = { query: '', sort: 'pop-desc' };

export function provinces() {
  const q = tableState.query.trim().toLowerCase();
  let rows = topProvinces.filter((p) => !q || p.name.toLowerCase().includes(q));
  if (tableState.sort === 'pop-desc') rows = [...rows].sort((a, b) => b.pop - a.pop);
  if (tableState.sort === 'pop-asc') rows = [...rows].sort((a, b) => a.pop - b.pop);
  if (tableState.sort === 'name') rows = [...rows].sort((a, b) => a.name.localeCompare(b.name, 'id'));

  const body = rows.length
    ? rows
        .map((p, i) => {
          const rank = topProvinces.indexOf(p) + 1;
          const share = (p.pop / nationalTotal) * 100;
          return `<tr><td class="num">${rank}</td><td>${esc(p.name)}</td><td>${esc(p.island)}</td><td class="num">${fmtId(p.pop / 1000, 1)} jt</td><td class="num">${fmtId(share, 2)}%</td></tr>`;
        })
        .join('')
    : `<tr><td colspan="5">Tidak ada provinsi yang cocok dengan “${esc(tableState.query)}”. Coba kata kunci lain.</td></tr>`;

  return `<div class="page-head">
  <h1>Provinsi</h1>
  <p class="lede">Dua belas provinsi dengan penduduk terbanyak (BPS 2024) — plus sebaran penduduk menurut pulau (Dukcapil 2024). Cari berdasarkan nama, atau urutkan menurut jumlah penduduk.</p>
  <p class="updated">Terakhir diperbarui: ${esc(meta.updated)} · Total nasional: 281,6 juta jiwa (BPS, 2024)</p>
</div>
<div class="controls">
  <input type="search" id="prov-search" placeholder="Cari provinsi… (mis. Jawa)" value="${esc(tableState.query)}" aria-label="Cari provinsi">
  <button type="button" data-sort="pop-desc" aria-pressed="${tableState.sort === 'pop-desc'}">Terbanyak dulu</button>
  <button type="button" data-sort="pop-asc" aria-pressed="${tableState.sort === 'pop-asc'}">Tersedikit dulu</button>
  <button type="button" data-sort="name" aria-pressed="${tableState.sort === 'name'}">Nama A–Z</button>
</div>
<section class="card">
  <table class="data">
    <thead><tr><th class="num">#</th><th>Provinsi</th><th>Pulau</th><th class="num">Penduduk 2024</th><th class="num">Pangsa</th></tr></thead>
    <tbody>${body}</tbody>
  </table>
  <p class="source"><b>Sumber:</b> BPS, Proyeksi Penduduk Interim 2020–2023 (pertengahan tahun), 2024. Pangsa dihitung terhadap total nasional 281.603,8 ribu jiwa.</p>
</section>
<div class="cols">
  <section class="card">
    <h2>Sebaran menurut pulau</h2>
    <p>Penduduk (juta jiwa) dan pangsa, Semester I 2024 — Jawa sendiri menampung lebih dari separuh penduduk Indonesia.</p>
    <table class="data">
      <thead><tr><th>Pulau</th><th class="num">Penduduk</th><th class="num">Pangsa</th></tr></thead>
      <tbody>${islandShares.map((g) => `<tr><td>${esc(g.island)}</td><td class="num">${fmtId(g.pop, 2)} jt</td><td class="num">${fmtId(g.share, 2)}%</td></tr>`).join('')}</tbody>
    </table>
    <p class="source"><b>Sumber:</b> Ditjen Dukcapil Kemendagri, Data Kependudukan Bersih Semester I 2024 (total 282,48 jt jiwa — data administrasi, sedikit di atas proyeksi BPS).</p>
  </section>
  <section class="card">
    <h2>Kepadatan tertinggi</h2>
    <p>Jiwa per km², 2024 — DKI Jakarta 100 kali lebih padat dari rata-rata nasional.</p>
    <table class="data">
      <thead><tr><th>Provinsi</th><th class="num">Jiwa/km²</th></tr></thead>
      <tbody>${densest.map((d) => `<tr><td>${esc(d.name)}</td><td class="num">${fmtId(d.density, 0)}</td></tr>`).join('')}</tbody>
    </table>
    <p class="source"><b>Sumber:</b> BPS, 2024.</p>
    <h3>IPM provinsi 2024</h3>
    <p>IPM tertinggi ${esc(ipmProvinces[0].name)} (<b>${fmtId(ipmProvinces[0].value, 2)}</b>), terendah ${esc(ipmProvinces[1].name)} (<b>${fmtId(ipmProvinces[1].value, 2)}</b>).</p>
    <p class="source"><b>Sumber:</b> BPS, 2024.</p>
  </section>
</div>
<section class="card">
  <h2>Semua 38 provinsi</h2>
  <p>Indonesia punya 38 provinsi di enam gugus pulau. Angka penduduk lengkap per provinsi diterbitkan BPS setiap tahun; tabel di atas memuat 12 yang terpadat.</p>
  ${provincesByIsland.map((g) => `<h3>${esc(g.island)}</h3><p>${g.names.map(esc).join(', ')}</p>`).join('')}
  <p class="source"><b>Sumber:</b> Kemendagri, 2024.</p>
</section>`;
}

// Dipanggil sesudah halaman provinsi dirender: pasang pendengar pada kontrol.
export function bindProvincesControls(rerender) {
  const search = document.getElementById('prov-search');
  if (search) {
    search.addEventListener('input', () => {
      tableState.query = search.value;
      rerender();
      const again = document.getElementById('prov-search');
      if (again) {
        again.focus();
        again.setSelectionRange(again.value.length, again.value.length);
      }
    });
  }
  document.querySelectorAll('[data-sort]').forEach((btn) => {
    btn.addEventListener('click', () => {
      tableState.sort = btn.getAttribute('data-sort');
      rerender();
    });
  });
}
