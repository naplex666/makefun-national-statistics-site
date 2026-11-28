// Angka-angka utama Indonesia. Semua angka nyata, masing-masing menyebut sumber dan
// tahun di tempatnya dipakai. Sumber: BPS (Badan Pusat Statistik), Bank Dunia (World
// Bank, World Development Indicators), BIG (Badan Informasi Geospasial), APJII.

export const meta = {
  country: 'Indonesia',
  updated: 'November 2026',
  sourcesNote: 'BPS, Bank Dunia, BIG, APJII',
};

// Kartu angka utama di beranda.
export const headlines = [
  {
    label: 'Penduduk',
    value: '281,6 jt',
    note: 'jiwa, pertengahan 2024 — negara ke-4 terbanyak di dunia',
    source: 'BPS, 2024',
  },
  {
    label: 'PDB',
    value: 'Rp22.139 T',
    note: 'harga berlaku 2024 — US$1,40 triliun (Bank Dunia)',
    source: 'BPS & Bank Dunia, 2024',
  },
  {
    label: 'PDB per kapita',
    value: 'Rp78,6 jt',
    note: 'US$4.960 per orang pada 2024',
    source: 'BPS, 2024',
  },
  {
    label: 'Pertumbuhan ekonomi',
    value: '5,03%',
    note: 'tahun 2024, melambat dari 5,05% pada 2023',
    source: 'BPS, 2025',
    warm: true,
  },
  {
    label: 'Inflasi',
    value: '1,57%',
    note: 'tahun kalender 2024 — terendah dalam satu dekade',
    source: 'BPS, 2025',
    warm: true,
  },
  {
    label: 'Pengangguran',
    value: '4,91%',
    note: 'tingkat pengangguran terbuka, Agustus 2024 (7,47 jt orang)',
    source: 'BPS Sakernas, 2024',
  },
  {
    label: 'Kemiskinan',
    value: '8,57%',
    note: 'September 2024 (24,06 jt orang) — terendah sepanjang sejarah',
    source: 'BPS, 2025',
  },
  {
    label: 'Harapan hidup',
    value: '71,3 thn',
    note: 'angka harapan hidup saat lahir, 2024',
    source: 'Bank Dunia, 2024',
  },
];

// Jumlah penduduk (juta jiwa), proyeksi pertengahan tahun — BPS.
export const populationSeries = [
  { year: 2015, value: 255.5 },
  { year: 2016, value: 258.7 },
  { year: 2017, value: 261.9 },
  { year: 2018, value: 265.0 },
  { year: 2019, value: 268.1 },
  { year: 2020, value: 270.2 },
  { year: 2021, value: 272.7 },
  { year: 2022, value: 275.8 },
  { year: 2023, value: 278.7 },
  { year: 2024, value: 281.6 },
];

// Pertumbuhan PDB riil (% y-on-y) — BPS.
export const gdpGrowthSeries = [
  { year: 2015, value: 4.88 },
  { year: 2016, value: 5.03 },
  { year: 2017, value: 5.07 },
  { year: 2018, value: 5.17 },
  { year: 2019, value: 5.02 },
  { year: 2020, value: -2.07 },
  { year: 2021, value: 3.7 },
  { year: 2022, value: 5.31 },
  { year: 2023, value: 5.05 },
  { year: 2024, value: 5.03 },
];

// Inflasi tahun kalender (% y-on-y) — BPS.
export const inflationSeries = [
  { year: 2015, value: 3.35 },
  { year: 2016, value: 3.02 },
  { year: 2017, value: 3.61 },
  { year: 2018, value: 3.13 },
  { year: 2019, value: 2.72 },
  { year: 2020, value: 1.68 },
  { year: 2021, value: 1.87 },
  { year: 2022, value: 5.51 },
  { year: 2023, value: 2.61 },
  { year: 2024, value: 1.57 },
];

// Tingkat pengangguran terbuka, Agustus (% dari angkatan kerja) — BPS Sakernas.
export const unemploymentSeries = [
  { year: 2015, value: 6.18 },
  { year: 2016, value: 5.61 },
  { year: 2017, value: 5.5 },
  { year: 2018, value: 5.34 },
  { year: 2019, value: 5.23 },
  { year: 2020, value: 7.07 },
  { year: 2021, value: 6.49 },
  { year: 2022, value: 5.86 },
  { year: 2023, value: 5.32 },
  { year: 2024, value: 4.91 },
];

// Persentase penduduk miskin, September (% dari penduduk) — BPS Susenas.
export const povertySeries = [
  { year: 2015, value: 11.13 },
  { year: 2016, value: 10.7 },
  { year: 2017, value: 10.12 },
  { year: 2018, value: 9.66 },
  { year: 2019, value: 9.22 },
  { year: 2020, value: 10.19 },
  { year: 2021, value: 9.71 },
  { year: 2022, value: 9.57 },
  { year: 2023, value: 9.36 },
  { year: 2024, value: 8.57 },
];

// Fakta sekilas tentang Indonesia — BPS & BIG.
export const quickFacts = [
  { label: 'Pulau', value: '17.380 pulau', source: 'BIG, 2024' },
  { label: 'Luas daratan', value: '1.890.180 km²', source: 'BIG, 2024' },
  { label: 'Bahasa daerah', value: '718 bahasa', source: 'BPS, 2024' },
  { label: 'Provinsi', value: '38 provinsi', source: 'Kemendagri, 2024' },
  { label: 'Kabupaten/kota', value: '514 daerah', source: 'Kemendagri, 2024' },
  { label: 'Ibu kota', value: 'Jakarta', source: '—' },
  { label: 'Rasio gini', value: '0,379', source: 'BPS, 2024' },
  { label: 'Pengguna internet', value: '79,5% penduduk', source: 'APJII, 2024' },
];

// Perdagangan luar negeri 2024 — BPS.
export const trade2024 = {
  exports: 'US$264,70 miliar',
  imports: 'US$233,66 miliar',
  surplus: 'US$31,04 miliar',
  source: 'BPS, 2025',
};

// --- Tambahan v2: indikator pembangunan manusia, ketenagakerjaan, perdagangan,
// pariwisata, dan cadangan devisa. Semua angka 2024, masing-masing menyebut sumber. ---

// Indeks Pembangunan Manusia, 2020–2024 — BPS, publikasi IPM 2024.
export const ipmSeries = [
  { year: 2020, value: 72.81 },
  { year: 2021, value: 73.16 },
  { year: 2022, value: 73.77 },
  { year: 2023, value: 74.39 },
  { year: 2024, value: 75.02 },
];

// Komponen IPM 2024 — BPS, publikasi IPM 2024 (rilis 15 November 2024).
export const humanDevelopment = [
  { label: 'IPM', value: '75,02', note: 'kategori tinggi, naik 0,63 poin dari 74,39 pada 2023', source: 'BPS, 2024' },
  { label: 'Rata-rata lama sekolah', value: '8,85 thn', note: 'penduduk usia 25 tahun ke atas', source: 'BPS, 2024' },
  { label: 'Harapan lama sekolah', value: '13,21 thn', note: 'anak usia 7 tahun ke atas', source: 'BPS, 2024' },
  { label: 'Melek aksara 15+', value: '96,67%', note: 'laki-laki 97,69%, perempuan 95,66%', source: 'BPS, 2024' },
];

// IPM provinsi tertinggi dan terendah 2024 — BPS.
export const ipmProvinces = [
  { name: 'DKI Jakarta', value: 84.15, note: 'tertinggi, kategori sangat tinggi' },
  { name: 'Papua Pegunungan', value: 54.43, note: 'terendah di Indonesia' },
];

// Ketenagakerjaan, Agustus 2024 — BPS, Booklet Sakernas Agustus 2024.
export const labour2024 = {
  workingAge: '215,37 jt orang',
  labourForce: '152,11 jt orang',
  employed: '144,64 jt orang',
  tpak: '70,63%',
  source: 'BPS Sakernas, 2024',
};

// Penduduk bekerja menurut lapangan pekerjaan utama, Agustus 2024 (%)
// — BPS, Booklet Sakernas Agustus 2024.
export const jobsBySector = [
  { label: 'Pertanian', value: 28.18 },
  { label: 'Industri pengolahan', value: 18.89 },
  { label: 'Perdagangan', value: 13.83 },
  { label: 'Konstruksi', value: 7.79 },
  { label: 'Akomodasi & makan minum', value: 6.55 },
  { label: 'Pendidikan', value: 4.95 },
];

// Perdagangan luar negeri 2024, perincian — BPS (via Kemendag PDSI / Kemenkeu BKF).
export const tradeDetail2024 = {
  nonOilGas: 'US$248,83 miliar',
  oilGas: 'US$15,88 miliar',
  industryShare: '74,25%',
  source: 'BPS, 2025',
};

// Tiga komoditas ekspor nonmigas terbesar 2024, pangsa terhadap total ekspor
// nonmigas (%) — BPS / Kemenkeu BKF, 2025.
export const topExports = [
  { label: 'Bahan bakar mineral', value: 15.94 },
  { label: 'Lemak & minyak nabati', value: 10.78 },
  { label: 'Besi & baja', value: 10.37 },
];

// Sepuluh provinsi terpadat, 2024 (ribu jiwa) — salinan ringkas dari
// data-provinces.js (BPS, Proyeksi Penduduk Interim 2020–2023). Hanya untuk
// grafik batang beranda, supaya views.js tidak perlu mengimpor seluruh data
// provinsi ke muatan pertama; halaman Provinsi tetap memakai data-provinces.js
// lengkap lewat dynamic import. Angkanya sama persis dengan topProvinces.
export const top10Provinces = [
  { name: 'Jawa Barat', pop: 50345.2 },
  { name: 'Jawa Timur', pop: 41814.5 },
  { name: 'Jawa Tengah', pop: 37892.3 },
  { name: 'Sumatera Utara', pop: 15588.5 },
  { name: 'Banten', pop: 12431.4 },
  { name: 'DKI Jakarta', pop: 10684.9 },
  { name: 'Sulawesi Selatan', pop: 9463.4 },
  { name: 'Lampung', pop: 9419.6 },
  { name: 'Sumatera Selatan', pop: 8837.3 },
  { name: 'Riau', pop: 6728.1 },
];

// Pariwisata dan cadangan devisa 2024 — BPS dan Bank Indonesia.
export const tourism2024 = {
  visitors: '13,90 jt',
  growth: '+19,05%',
  source: 'BPS, 2025',
};
export const reserves2024 = {
  value: 'US$155,7 miliar',
  note: 'akhir Desember 2024 — setara 6,7 bulan impor',
  source: 'Bank Indonesia, 2025',
};
