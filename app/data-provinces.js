// Dua belas provinsi terpadat di Indonesia, 2024 (ribu jiwa, pertengahan tahun) — BPS,
// Proyeksi Penduduk Interim 2020–2023. Dimuat belakangan (dynamic import) supaya muatan
// pertama beranda tetap ringan; halaman Penduduk dan Provinsi yang memakainya.

// Penduduk dalam ribu jiwa. Pangsa dihitung terhadap total nasional 281.603,8 ribu.
export const topProvinces = [
  { name: 'Jawa Barat', pop: 50345.2, island: 'Jawa' },
  { name: 'Jawa Timur', pop: 41814.5, island: 'Jawa' },
  { name: 'Jawa Tengah', pop: 37892.3, island: 'Jawa' },
  { name: 'Sumatera Utara', pop: 15588.5, island: 'Sumatera' },
  { name: 'Banten', pop: 12431.4, island: 'Jawa' },
  { name: 'DKI Jakarta', pop: 10684.9, island: 'Jawa' },
  { name: 'Sulawesi Selatan', pop: 9463.4, island: 'Sulawesi' },
  { name: 'Lampung', pop: 9419.6, island: 'Sumatera' },
  { name: 'Sumatera Selatan', pop: 8837.3, island: 'Sumatera' },
  { name: 'Riau', pop: 6728.1, island: 'Sumatera' },
  { name: 'Sumatera Barat', pop: 5836.2, island: 'Sumatera' },
  { name: 'Kalimantan Barat', pop: 5695.5, island: 'Kalimantan' },
];

export const nationalTotal = 281603.8; // ribu jiwa, BPS 2024

// Kepadatan penduduk tertinggi (jiwa/km²), 2024 — BPS.
export const densest = [
  { name: 'DKI Jakarta', density: 16165 },
  { name: 'Jawa Barat', density: 1359 },
  { name: 'Banten', density: 1329 },
  { name: 'DI Yogyakarta', density: 1186 },
  { name: 'Jawa Tengah', density: 1104 },
  { name: 'Jawa Timur', density: 870 },
  { name: 'Bali', density: 793 },
];

// Semua 38 provinsi, dikelompokkan per pulau (nama saja, tanpa angka) — Kemendagri 2024.
export const provincesByIsland = [
  { island: 'Sumatera', names: ['Aceh', 'Sumatera Utara', 'Sumatera Barat', 'Riau', 'Kepulauan Riau', 'Jambi', 'Sumatera Selatan', 'Kepulauan Bangka Belitung', 'Bengkulu', 'Lampung'] },
  { island: 'Jawa', names: ['DKI Jakarta', 'Jawa Barat', 'Banten', 'Jawa Tengah', 'DI Yogyakarta', 'Jawa Timur'] },
  { island: 'Kalimantan', names: ['Kalimantan Barat', 'Kalimantan Tengah', 'Kalimantan Selatan', 'Kalimantan Timur', 'Kalimantan Utara'] },
  { island: 'Sulawesi', names: ['Sulawesi Utara', 'Gorontalo', 'Sulawesi Tengah', 'Sulawesi Barat', 'Sulawesi Selatan', 'Sulawesi Tenggara'] },
  { island: 'Bali & Nusa Tenggara', names: ['Bali', 'Nusa Tenggara Barat', 'Nusa Tenggara Timur'] },
  { island: 'Maluku & Papua', names: ['Maluku', 'Maluku Utara', 'Papua', 'Papua Barat', 'Papua Selatan', 'Papua Tengah', 'Papua Pegunungan', 'Papua Barat Daya'] },
];

// Sebaran penduduk menurut pulau, Semester I 2024 — Ditjen Dukcapil Kemendagri,
// Data Kependudukan Bersih (DKB) Semester I 2024. Total 282.477.584 jiwa (data
// administrasi kependudukan; sedikit di atas proyeksi BPS 281,6 juta jiwa karena
// cara hitungnya berbeda).
export const islandShares = [
  { island: 'Jawa', pop: 157.39, share: 55.93 },
  { island: 'Sumatera', pop: 61.58, share: 21.81 },
  { island: 'Sulawesi', pop: 20.78, share: 7.36 },
  { island: 'Kalimantan', pop: 17.45, share: 6.18 },
  { island: 'Bali & Nusa Tenggara', pop: 15.71, share: 5.56 },
  { island: 'Papua', pop: 5.65, share: 2.0 },
  { island: 'Maluku', pop: 3.08, share: 1.17 },
];
