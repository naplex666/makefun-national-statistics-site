// Router StatNusa: rute hash, satu halaman per rute. Halaman Penduduk dan Provinsi
// (beserta datanya) dimuat belakangan lewat dynamic import, supaya muatan pertama kecil.
// window.__shotReady false saat halaman dirender, true sesudah tampil — penanda untuk
// skrip tangkapan layar.
//
//   #/                Beranda
//   #/penduduk        Penduduk
//   #/ekonomi         Ekonomi
//   #/masyarakat      Masyarakat
//   #/provinsi        Provinsi (tabel + cari + urut)
//   #/perbandingan   Perbandingan ASEAN
//   #/tentang         Tentang & sumber

import { home, economy, people, about, missing } from './views.js';

const app = document.getElementById('app');

function setActiveNav(route) {
  document.querySelectorAll('[data-nav]').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('data-nav') === route);
  });
}

async function render() {
  window.__shotReady = false;
  const hash = location.hash || '#/';
  const route = hash.replace(/^#\//, '').split('/')[0] || 'home';
  let html;
  let bind = null;

  if (route === 'home') {
    document.title = 'StatNusa — Statistik Indonesia';
    html = home();
  } else if (route === 'ekonomi') {
    document.title = 'Ekonomi | StatNusa';
    html = economy();
  } else if (route === 'masyarakat') {
    document.title = 'Masyarakat | StatNusa';
    html = people();
  } else if (route === 'perbandingan') {
    // Muat belakangan: halaman + data ASEAN tidak ikut muatan pertama.
    const mod = await import('./views-compare.js');
    document.title = 'Perbandingan ASEAN | StatNusa';
    html = mod.comparison();
  } else if (route === 'tentang') {
    document.title = 'Tentang & Sumber | StatNusa';
    html = about();
  } else if (route === 'penduduk' || route === 'provinsi') {
    // Muat belakangan: halaman + data provinsi tidak ikut muatan pertama.
    const mod = await import('./views-penduduk.js');
    if (route === 'penduduk') {
      document.title = 'Penduduk | StatNusa';
      html = mod.population();
    } else {
      document.title = 'Provinsi | StatNusa';
      html = mod.provinces();
      bind = () => mod.bindProvincesControls(render);
    }
  } else {
    document.title = 'Tidak ditemukan | StatNusa';
    html = missing();
  }

  app.innerHTML = html;
  setActiveNav(route === 'home' ? 'home' : route);
  if (bind) bind();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
