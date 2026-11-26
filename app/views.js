// Halaman-halaman yang dimuat pertama: Beranda, Ekonomi, Masyarakat, Tentang.
// Tampilan dirakit dari data.js menjadi HTML; setiap angka membawa sumber dan tahunnya.

import { headlines, populationSeries, gdpGrowthSeries, inflationSeries, unemploymentSeries, povertySeries, quickFacts, trade2024, meta } from './data.js';
import { lineChart } from './charts.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function kpiCards() {
  return `<ul class="kpis">${headlines
    .map(
      (k) => `<li class="kpi${k.warm ? ' warm' : ''}">
  <div class="k-label">${esc(k.label)}</div>
  <div class="k-value">${esc(k.value)}</div>
  <div class="k-note">${esc(k.note)}</div>
  <div class="k-source">Sumber: ${esc(k.source)}</div>
</li>`,
    )
    .join('')}</ul>`;
}

export function home() {
  return `<div class="page-head">
  <h1>Indonesia dalam angka</h1>
  <p class="lede">Penduduk, ekonomi, dan masyarakat Indonesia — angka resmi terbaru, dijelaskan dengan bahasa yang mudah dibaca, lengkap dengan sumber dan tahunnya.</p>
  <p class="updated">Terakhir diperbarui: ${esc(meta.updated)} · Sumber: ${esc(meta.sourcesNote)}</p>
</div>
${kpiCards()}
<section class="card">
  <h2>Penduduk terus bertambah, tapi melambat</h2>
  <p>Jumlah penduduk Indonesia mencapai <b>281,6 juta jiwa</b> pada pertengahan 2024, naik sekitar 2,9 juta dari tahun sebelumnya. Laju tumbuhnya 1,11% — lebih lambat dari satu dekade lalu, ketika penduduk bertambah lebih dari 3 juta jiwa per tahun.</p>
  ${lineChart(populationSeries, { unit: ' jt', digits: 1 })}
  <p class="source"><b>Sumber:</b> BPS, Proyeksi Penduduk Interim 2020–2023 (pertengahan tahun), 2015–2024.</p>
  <p><a href="#/penduduk">Lihat halaman Penduduk &rarr;</a></p>
</section>
<section class="card">
  <h2>Ekonomi tumbuh di atas 5%</h2>
  <p>Ekonomi Indonesia tumbuh <b>5,03%</b> pada 2024 — tahun kelima berturut-turut di kisaran 5% setelah kontraksi pandemi 2020. Inflasi tahun 2024 hanya <b>1,57%</b>, terendah dalam satu dekade.</p>
  ${lineChart(gdpGrowthSeries, { unit: '%', digits: 2 })}
  <p class="source"><b>Sumber:</b> BPS, Berita Resmi Statistik, 2015–2024.</p>
  <p><a href="#/ekonomi">Lihat halaman Ekonomi &rarr;</a></p>
</section>
<div class="cols">
  <section class="card">
    <h2>Sekilas Indonesia</h2>
    <ul class="facts">${quickFacts
      .map((f) => `<li><b>${esc(f.label)}:</b> ${esc(f.value)} <span class="source">(${esc(f.source)})</span></li>`)
      .join('')}</ul>
  </section>
  <section class="card">
    <h2>Kenapa angka ini penting?</h2>
    <p>Indonesia adalah negara keempat terpadat di dunia dan ekonomi terbesar ke-16 (Bank Dunia, 2024). Lebih dari separuh penduduknya tinggal di Pulau Jawa, dan hampir 7 dari 10 penduduk berusia 44 tahun ke bawah — bonus demografi yang hanya datang sekali.</p>
    <p><a href="#/masyarakat">Lihat halaman Masyarakat &rarr;</a> · <a href="#/provinsi">Lihat halaman Provinsi &rarr;</a></p>
  </section>
</div>`;
}

export function economy() {
  return `<div class="page-head">
  <h1>Ekonomi</h1>
  <p class="lede">Seberapa besar ekonomi Indonesia, seberapa cepat ia tumbuh, dan seberapa stabil harganya.</p>
  <p class="updated">Terakhir diperbarui: ${esc(meta.updated)}</p>
</div>
<ul class="kpis">
  <li class="kpi"><div class="k-label">PDB 2024</div><div class="k-value">Rp22.139 T</div><div class="k-note">harga berlaku — US$1,40 triliun</div><div class="k-source">Sumber: BPS &amp; Bank Dunia, 2024</div></li>
  <li class="kpi warm"><div class="k-label">Pertumbuhan 2024</div><div class="k-value">5,03%</div><div class="k-note">melambat dari 5,05% pada 2023</div><div class="k-source">Sumber: BPS, 2025</div></li>
  <li class="kpi"><div class="k-label">PDB per kapita</div><div class="k-value">Rp78,6 jt</div><div class="k-note">US$4.960 per orang</div><div class="k-source">Sumber: BPS, 2024</div></li>
  <li class="kpi warm"><div class="k-label">Inflasi 2024</div><div class="k-value">1,57%</div><div class="k-note">terendah dalam satu dekade</div><div class="k-source">Sumber: BPS, 2025</div></li>
</ul>
<section class="card">
  <h2>Pertumbuhan PDB, 2015–2024</h2>
  <p>Setelah jatuh 2,07% pada 2020 saat pandemi, ekonomi pulih dan tumbuh stabil di atas 5% selama tiga tahun terakhir. Lapangan usaha dengan pertumbuhan tertinggi pada 2024 adalah Jasa Lainnya (9,80%).</p>
  ${lineChart(gdpGrowthSeries, { unit: '%', digits: 2 })}
  <p class="source"><b>Sumber:</b> BPS, Berita Resmi Statistik pertumbuhan ekonomi, 2015–2024.</p>
</section>
<section class="card">
  <h2>Inflasi, 2015–2024</h2>
  <p>Inflasi melonjak ke 5,51% pada 2022 saat harga energi dunia naik, lalu turun cepat: 2,61% pada 2023 dan 1,57% pada 2024.</p>
  ${lineChart(inflationSeries, { unit: '%', digits: 2 })}
  <p class="source"><b>Sumber:</b> BPS, Berita Resmi Statistik inflasi, 2015–2024.</p>
</section>
<section class="card">
  <h2>Perdagangan luar negeri 2024</h2>
  <p>Ekspor Indonesia mencapai <b>${esc(trade2024.exports)}</b> sepanjang 2024, sementara impor <b>${esc(trade2024.imports)}</b> — surplus <b>${esc(trade2024.surplus)}</b>.</p>
  <p class="source"><b>Sumber:</b> ${esc(trade2024.source)}.</p>
</section>`;
}

export function people() {
  return `<div class="page-head">
  <h1>Masyarakat</h1>
  <p class="lede">Pekerjaan, kemiskinan, dan kualitas hidup — bagaimana kondisi orang Indonesia hari ini.</p>
  <p class="updated">Terakhir diperbarui: ${esc(meta.updated)}</p>
</div>
<ul class="kpis">
  <li class="kpi"><div class="k-label">Pengangguran</div><div class="k-value">4,91%</div><div class="k-note">Agustus 2024 — di bawah level sebelum pandemi (5,23% pada 2019)</div><div class="k-source">Sumber: BPS Sakernas, 2024</div></li>
  <li class="kpi"><div class="k-label">Kemiskinan</div><div class="k-value">8,57%</div><div class="k-note">September 2024 — 24,06 juta orang</div><div class="k-source">Sumber: BPS, 2025</div></li>
  <li class="kpi"><div class="k-label">Harapan hidup</div><div class="k-value">71,3 thn</div><div class="k-note">saat lahir, 2024</div><div class="k-source">Sumber: Bank Dunia, 2024</div></li>
  <li class="kpi warm"><div class="k-label">Rasio gini</div><div class="k-value">0,379</div><div class="k-note">membaik dari 0,388 pada 2023</div><div class="k-source">Sumber: BPS, 2024</div></li>
</ul>
<section class="card">
  <h2>Pengangguran, Agustus 2015–2024</h2>
  <p>Tingkat pengangguran terbuka sempat melonjak ke 7,07% pada Agustus 2020, lalu turun tiap tahun hingga 4,91% pada Agustus 2024 — di bawah level sebelum pandemi. Jumlah penganggur saat itu 7,47 juta orang, dan angkatan kerja 152,1 juta orang.</p>
  ${lineChart(unemploymentSeries, { unit: '%', digits: 2 })}
  <p class="source"><b>Sumber:</b> BPS, Survei Angkatan Kerja Nasional (Sakernas) Agustus, 2015–2024.</p>
</section>
<section class="card">
  <h2>Kemiskinan, September 2015–2024</h2>
  <p>Persentase penduduk miskin turun dari 11,13% pada 2015 menjadi 8,57% pada September 2024 — level terendah yang pernah dicatat. Garis kemiskinan September 2024 adalah Rp595.242 per kapita per bulan.</p>
  ${lineChart(povertySeries, { unit: '%', digits: 2 })}
  <p class="source"><b>Sumber:</b> BPS, Profil Kemiskinan di Indonesia (Susenas), 2015–2024.</p>
</section>
<div class="callout">
  <p><b>Yang perlu dibaca bersama angka kemiskinan:</b> jumlah penduduk miskin turun 1,16 juta orang antara Maret dan September 2024, tetapi garis kemiskinan naik 2,11% pada periode yang sama — sebagian penurunan datang dari naiknya standar, bukan hanya dari naiknya penghasilan.</p>
  <p class="source">Sumber: BPS, Berita Resmi Statistik No. 07/01/Th. XXVIII, 15 Januari 2025.</p>
</div>`;
}

export function about() {
  return `<div class="page-head">
  <h1>Tentang &amp; sumber</h1>
  <p class="lede">Dari mana angka-angka di situs ini berasal, dan bagaimana membacanya.</p>
</div>
<section class="card">
  <h2>Apa itu StatNusa?</h2>
  <p>StatNusa adalah situs statistik nasional Indonesia yang dibuat independen — bukan situs resmi pemerintah. Tujuannya satu: menyajikan angka-angka resmi yang paling sering dicari orang, dengan bahasa yang mudah dibaca dan sumber yang jelas di setiap angka.</p>
  <h3>Sumber data</h3>
  <ul>
    <li><b>Badan Pusat Statistik (BPS)</b> — penduduk, PDB, inflasi, pengangguran (Sakernas), kemiskinan (Susenas), rasio gini. Publikasi: Berita Resmi Statistik dan proyeksi penduduk interim.</li>
    <li><b>Bank Dunia (World Development Indicators)</b> — PDB dalam dolar AS, PDB per kapita, angka harapan hidup.</li>
    <li><b>Badan Informasi Geospasial (BIG)</b> — jumlah pulau dan luas daratan.</li>
    <li><b>APJII</b> — penetrasi pengguna internet 2024.</li>
    <li><b>Kementerian Dalam Negeri</b> — jumlah provinsi dan kabupaten/kota.</li>
  </ul>
  <h3>Catatan metodologi</h3>
  <ul>
    <li>Angka penduduk adalah proyeksi pertengahan tahun (Juni) BPS; angka sensus 2020 adalah 270,2 juta jiwa.</li>
    <li>Pertumbuhan ekonomi dan inflasi memakai tahun kalender; pengangguran memakai Sakernas Agustus; kemiskinan memakai Susenas September.</li>
    <li>Angka dibulatkan ke satu atau dua desimal seperti yang dirilis sumbernya; pembulatan dapat membuat total tidak persis 100%.</li>
    <li>Situs ini tidak mengambil data dari jaringan: semua angka tersimpan di berkas situs ini sendiri, dan situs berjalan tanpa internet.</li>
  </ul>
  <p class="source">Terakhir diperbarui: ${esc(meta.updated)}.</p>
</section>`;
}

export function missing() {
  return `<div class="notfound">
  <h1>Halaman tidak ditemukan</h1>
  <p>Tidak ada halaman di alamat ini. <a href="#/">Kembali ke Beranda</a>.</p>
</div>`;
}
