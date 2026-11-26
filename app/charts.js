// Pembangun grafik SVG murni — tanpa pustaka luar, tanpa jaringan. Grafik digambar dari
// data sebagai string SVG, jadi ia tampil di tangkapan layar apa adanya.

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const fmt = (n, digits = 1) =>
  Number(n).toLocaleString('id-ID', { minimumFractionDigits: digits, maximumFractionDigits: digits });

// Grafik garis: deret {year, value}. Sumbu-y menyesuaikan rentang data.
export function lineChart(series, { height = 260, unit = '', digits = 2 } = {}) {
  const width = 760;
  const padL = 46;
  const padR = 14;
  const padT = 22;
  const padB = 30;
  const values = series.map((p) => p.value);
  const rawMin = Math.min(...values);
  const rawMax = Math.max(...values);
  let min = rawMin;
  let max = rawMax;
  if (min > 0) min = Math.max(0, min - (max - min) * 0.25);
  if (max === min) max = min + 1;
  // Ruang di atas dan di bawah supaya titik dan label nilainya tidak menempel sumbu.
  const pad = (max - min) * 0.12;
  min -= pad;
  max += pad;
  const span = max - min;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;
  const x = (i) => padL + (i * innerW) / (series.length - 1);
  const y = (v) => padT + innerH - ((v - min) / span) * innerH;

  // Garis grid pada nilai data asli (min, tengah, maks) agar angkanya bermakna.
  const gridLines = [rawMin, (rawMin + rawMax) / 2, rawMax].map((v) => {
    const gy = y(v);
    return `<line class="grid" x1="${padL}" y1="${gy}" x2="${width - padR}" y2="${gy}"/><text x="${padL - 6}" y="${gy + 4}" text-anchor="end">${fmt(v, digits)}${unit}</text>`;
  });

  const path = series.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(' ');
  const dots = series
    .map(
      (p, i) =>
        `<circle class="line-dot" cx="${x(i).toFixed(1)}" cy="${y(p.value).toFixed(1)}" r="4.5"><title>${p.year}: ${fmt(p.value, digits)}${unit}</title></circle>`,
    )
    .join('');
  const labels = series
    .map((p, i) => `<text x="${x(i)}" y="${height - 8}" text-anchor="middle">${p.year}</text>`)
    .join('');
  const valueLabels = series
    .map((p, i) => {
      // Tampilkan nilai hanya di titik pertama, terakhir, dan nilai ekstrem agar tidak berdesakan.
      const isExtreme = p.value === Math.max(...values) || p.value === Math.min(...values);
      if (i !== 0 && i !== series.length - 1 && !isExtreme) return '';
      // Label selalu di atas titik; titik ujung digeser ke dalam supaya tidak menabrak label sumbu.
      const anchor = i === 0 ? 'start' : i === series.length - 1 ? 'end' : 'middle';
      const lx = i === 0 ? x(i) + 8 : i === series.length - 1 ? x(i) - 8 : x(i);
      return `<text class="val" x="${lx}" y="${y(p.value) - 10}" text-anchor="${anchor}">${fmt(p.value, digits)}${unit}</text>`;
    })
    .join('');

  return `<svg class="chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="Grafik garis ${series[0].year} sampai ${series[series.length - 1].year}">
${gridLines.join('')}
<line class="axis" x1="${padL}" y1="${padT}" x2="${padL}" y2="${height - padB}"/>
<line class="axis" x1="${padL}" y1="${height - padB}" x2="${width - padR}" y2="${height - padB}"/>
<path class="line-path" d="${path}"/>
${dots}${labels}${valueLabels}
</svg>`;
}

// Grafik batang horizontal: deret {label, value}. Batang terpanjang mendapat warna sorot.
export function barChart(rows, { unit = '', digits = 1 } = {}) {
  const width = 760;
  const rowH = 34;
  const padL = 150;
  const padR = 90;
  const padT = 8;
  const height = padT + rows.length * rowH + 8;
  const max = Math.max(...rows.map((r) => r.value));
  const bars = rows
    .map((r, i) => {
      const y = padT + i * rowH;
      const w = ((r.value / max) * (width - padL - padR)).toFixed(1);
      const hot = i === 0 ? ' hot' : '';
      return `<text x="${padL - 10}" y="${y + 19}" text-anchor="end">${esc(r.label)}</text>
<rect class="bar${hot}" x="${padL}" y="${y + 4}" width="${w}" height="20" rx="3"><title>${esc(r.label)}: ${fmt(r.value, digits)}${unit}</title></rect>
<text class="val" x="${padL + Number(w) + 8}" y="${y + 19}">${fmt(r.value, digits)}${unit}</text>`;
    })
    .join('');
  return `<svg class="chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="Grafik batang ${esc(rows[0].label)} sampai ${esc(rows[rows.length - 1].label)}">
${bars}
</svg>`;
}
