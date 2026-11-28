// RumahKas — grafik SVG buatan tangan (tanpa library, tanpa network).
import { CATEGORY_COLORS } from './data.js';
import { rupiahShort } from './store.js';

function polar(cx, cy, r, angleDeg) {
  const a = ((angleDeg - 90) * Math.PI) / 180;
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
}

function arcPath(cx, cy, rOuter, rInner, startDeg, endDeg) {
  const [x1, y1] = polar(cx, cy, rOuter, startDeg);
  const [x2, y2] = polar(cx, cy, rOuter, endDeg);
  const [x3, y3] = polar(cx, cy, rInner, endDeg);
  const [x4, y4] = polar(cx, cy, rInner, startDeg);
  const large = endDeg - startDeg > 180 ? 1 : 0;
  return `M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${rOuter} ${rOuter} 0 ${large} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} L ${x3.toFixed(1)} ${y3.toFixed(1)} A ${rInner} ${rInner} 0 ${large} 0 ${x4.toFixed(1)} ${y4.toFixed(1)} Z`;
}

// Donat pengeluaran per kategori. entries: [[kategori, jumlah], ...] terurut menurun.
export function donut(entries, total, size = 160) {
  const cx = size / 2, cy = size / 2, rO = size / 2 - 4, rI = rO - 34;
  let angle = 0;
  const parts = [];
  for (const [cat, amount] of entries) {
    const frac = total > 0 ? amount / total : 0;
    const sweep = frac * 360;
    if (sweep <= 0.5) continue;
    const color = CATEGORY_COLORS[cat] || '#6b7280';
    // Beri celah 1,5 derajat antar irisan supaya terbaca.
    parts.push(`<path d="${arcPath(cx, cy, rO, rI, angle + 0.75, angle + sweep - 0.75)}" fill="${color}"><title>${cat}: ${rupiahShort(amount)}</title></path>`);
    angle += sweep;
  }
  const pct = (n) => (total > 0 ? Math.round((n / total) * 100) : 0);
  const top = entries[0];
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" role="img" aria-label="Pengeluaran per kategori">
    ${parts.join('')}
    <text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="15" font-weight="700" fill="#1c2b21">${top ? top[0] : '—'}</text>
    <text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="13" fill="#6b7a6e">${top ? pct(top[1]) + '% dari total' : ''}</text>
  </svg>`;
}

// Grafik batang pemasukan vs pengeluaran per bulan. rows: [{label, income, expense}]
export function monthBars(rows, width = 640, height = 260) {
  const padL = 8, padB = 26, padT = 14;
  const max = Math.max(...rows.map((r) => Math.max(r.income, r.expense)), 1);
  const innerW = width - padL * 2;
  const innerH = height - padT - padB;
  const groupW = innerW / rows.length;
  const barW = Math.min(30, (groupW - 18) / 2);
  let rects = '';
  let labels = '';
  rows.forEach((r, i) => {
    const gx = padL + i * groupW + groupW / 2;
    const hIn = (r.income / max) * innerH;
    const hEx = (r.expense / max) * innerH;
    const yBase = padT + innerH;
    rects += `<rect x="${(gx - barW - 2).toFixed(1)}" y="${(yBase - hIn).toFixed(1)}" width="${barW}" height="${hIn.toFixed(1)}" rx="3" fill="#16a34a"><title>${r.label}: pemasukan ${rupiahShort(r.income)}</title></rect>`;
    rects += `<rect x="${(gx + 2).toFixed(1)}" y="${(yBase - hEx).toFixed(1)}" width="${barW}" height="${hEx.toFixed(1)}" rx="3" fill="#dc2626"><title>${r.label}: pengeluaran ${rupiahShort(r.expense)}</title></rect>`;
    labels += `<text x="${gx.toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="13" fill="#6b7a6e">${r.label}</text>`;
  });
  return `<svg width="100%" viewBox="0 0 ${width} ${height}" role="img" aria-label="Pemasukan vs pengeluaran 6 bulan">
    <line x1="${padL}" y1="${padT + innerH}" x2="${width - padL}" y2="${padT + innerH}" stroke="#e4ddcd" stroke-width="1"/>
    ${rects}${labels}
  </svg>
  <p class="muted" style="margin:6px 0 0"><span style="color:#16a34a">■</span> Pemasukan &nbsp; <span style="color:#dc2626">■</span> Pengeluaran</p>`;
}
