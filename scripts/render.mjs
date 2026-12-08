// Renders the profile README graphics as SVG.
//
//   node scripts/render.mjs static            -> assets/header.svg, highlights.svg, <project>.svg
//   node scripts/render.mjs activity <outDir> -> <outDir>/activity.svg  (live data; run daily by CI)
//
// Plain Node 18+, no dependencies. Edit scripts/profile.json to update the static cards.

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(readFileSync(join(ROOT, 'scripts/profile.json'), 'utf8'));

const SANS = `'Segoe UI', 'Helvetica Neue', Helvetica, Arial, sans-serif`;
const MONO = `'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace`;
const C = {
  bg: '#07070a',
  card: '#0e0e14',
  line: 'rgba(255,255,255,0.09)',
  ink: '#f6f6f8',
  ink2: '#a3a3b0',
  ink3: '#6c6c7a',
  pink: '#ff3d7f',
  green: '#2ee87a',
};

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const gradDef = (id, x1 = 0, x2 = 1, units = 'objectBoundingBox') =>
  `<linearGradient id="${id}" x1="${x1}" y1="0" x2="${x2}" y2="0" gradientUnits="${units}">
    <stop offset="0" stop-color="#ff7a18"/><stop offset="0.52" stop-color="#ff3d7f"/><stop offset="1" stop-color="#b44bff"/>
  </linearGradient>`;

const glow = (id, color, opacity) =>
  `<radialGradient id="${id}"><stop offset="0" stop-color="${color}" stop-opacity="${opacity}"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient>`;

/** Greedy word wrap by an approximate character budget. */
function wrap(text, max) {
  const lines = [];
  let cur = '';
  for (const w of text.split(' ')) {
    if ((cur + ' ' + w).trim().length > max && cur) {
      lines.push(cur);
      cur = w;
    } else cur = (cur + ' ' + w).trim();
  }
  if (cur) lines.push(cur);
  return lines;
}

const frame = (w, h, inner, extraDefs = '', style = '') => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" fill="none" role="img">
<defs>
  ${gradDef('g')}
  <clipPath id="clip"><rect width="${w}" height="${h}" rx="18"/></clipPath>
  <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" stroke="rgba(255,255,255,0.045)" stroke-width="1"/></pattern>
  ${extraDefs}
</defs>
<style>
  text { font-family: ${SANS}; }
  .mono { font-family: ${MONO}; letter-spacing: 0.06em; }
  .pulse { animation: pulse 2s ease-in-out infinite; }
  @keyframes pulse { 50% { opacity: 0.3; } }
  ${style}
</style>
<g clip-path="url(#clip)">
  <rect width="${w}" height="${h}" fill="${C.bg}"/>
  ${inner}
</g>
<rect x="0.5" y="0.5" width="${w - 1}" height="${h - 1}" rx="17.5" stroke="${C.line}"/>
</svg>
`;

// ---------------------------------------------------------------- header
function header() {
  const W = 1200;
  const H = 360;
  const p = data.profile;
  const inner = `
  <rect width="${W}" height="${H}" fill="url(#grid)"/>
  <circle cx="1040" cy="40" r="340" fill="url(#gA)"><animateTransform attributeName="transform" type="translate" values="0 0; -70 40; 0 0" dur="18s" repeatCount="indefinite"/></circle>
  <circle cx="80" cy="360" r="300" fill="url(#gB)"><animateTransform attributeName="transform" type="translate" values="0 0; 60 -30; 0 0" dur="22s" repeatCount="indefinite"/></circle>
  <circle cx="700" cy="420" r="260" fill="url(#gC)"><animateTransform attributeName="transform" type="translate" values="0 0; -50 -20; 0 0" dur="16s" repeatCount="indefinite"/></circle>

  <g>
    <rect x="56" y="44" width="44" height="44" rx="12" fill="url(#g)"/>
    <text x="68" y="76" fill="#fff" font-family="Georgia, serif" font-style="italic" font-size="30">p</text>
    <circle cx="88" cy="74" r="4" fill="#fff"/>
    <text x="114" y="72" class="mono" fill="${C.ink}" font-size="15" font-weight="600">${esc(p.name.toUpperCase())}</text>
  </g>

  <g>
    <rect x="${W - 268}" y="46" width="212" height="38" rx="19" fill="rgba(46,232,122,0.08)" stroke="rgba(46,232,122,0.4)"/>
    <circle cx="${W - 246}" cy="65" r="5" fill="${C.green}" class="pulse"/>
    <text x="${W - 232}" y="70" class="mono" fill="${C.ink}" font-size="13" font-weight="600">${esc(p.status.toUpperCase())}</text>
  </g>

  <g font-weight="800" font-size="58" letter-spacing="-1.5">
    <text x="56" y="178" fill="${C.ink}">Backends that <tspan fill="url(#gt)">hold up</tspan></text>
    <text x="56" y="246" fill="${C.ink}">under load, and AI that <tspan fill="url(#gt)">ships.</tspan><tspan fill="${C.pink}" class="blink">_</tspan></text>
  </g>

  <line x1="56" y1="290" x2="${W - 56}" y2="290" stroke="rgba(255,255,255,0.12)"/>
  <text x="56" y="322" class="mono" fill="${C.ink2}" font-size="14">
    <tspan fill="${C.ink}">${esc(p.roles.join(' · ').toUpperCase())}</tspan>
    <tspan dx="28">${esc(p.current.toUpperCase())}</tspan>
    <tspan dx="28">${esc(p.location.toUpperCase())}</tspan>
  </text>`;

  const defs = `${gradDef('gt', 56, 1000, 'userSpaceOnUse')}${glow('gA', '#ff3d7f', 0.5)}${glow('gB', '#ff7a18', 0.38)}${glow('gC', '#b44bff', 0.4)}`;
  // Content never starts hidden: some viewers (GitHub mobile, previews) don't run SVG animations.
  const style = `.blink { animation: blink 1.1s steps(1) infinite; }
  @keyframes blink { 50% { opacity: 0; } }`;
  return frame(W, H, inner, defs, style);
}

// ---------------------------------------------------------------- highlights
function highlights() {
  const W = 1200;
  const H = 150;
  const col = (W - 48) / data.highlights.length;
  const cells = data.highlights
    .map((m, i) => {
      const x = 24 + i * col + 24;
      return `
    ${i ? `<line x1="${24 + i * col}" y1="28" x2="${24 + i * col}" y2="${H - 28}" stroke="${C.line}"/>` : ''}
    <text x="${x}" y="46" class="mono" fill="${C.ink3}" font-size="12">${esc(m.label.toUpperCase())}</text>
    <text x="${x}" y="92" font-size="36" font-weight="800" letter-spacing="-1" fill="${i === 0 ? 'url(#gh)' : C.ink}">${esc(m.value)}</text>
    <text x="${x}" y="120" fill="${C.ink2}" font-size="15">${esc(m.detail)}</text>`;
    })
    .join('');
  return frame(W, H, cells, `${gradDef('gh', 48, 230, 'userSpaceOnUse')}${glow('gD', '#ff3d7f', 0.25)}`, '').replace(
    `<rect width="${W}" height="${H}" fill="${C.bg}"/>`,
    `<rect width="${W}" height="${H}" fill="${C.bg}"/><circle cx="200" cy="150" r="260" fill="url(#gD)"/>`
  );
}

// ---------------------------------------------------------------- project cards
function project(p, index) {
  const W = 1200;
  const left = 48;
  const rightX = 620;
  const rightW = W - rightX - 40;
  const benchH = 112;
  const metricH = 78;
  const metricRows = Math.ceil(p.metrics.length / 2);
  const H = Math.max(330, 40 + p.bench.length * (benchH + 12) + metricRows * metricH + 40);

  const subLines = wrap(p.subtitle, 46);
  // tech chips, wrapped into rows
  let cx = left;
  let cy = 222 + subLines.length * 24;
  const chips = p.tech
    .map(t => {
      const w = t.length * 7.4 + 26;
      if (cx + w > rightX - 40) {
        cx = left;
        cy += 38;
      }
      const s = `<rect x="${cx}" y="${cy}" width="${w}" height="28" rx="14" fill="rgba(255,255,255,0.04)" stroke="${C.line}"/><text x="${cx + w / 2}" y="${cy + 19}" text-anchor="middle" fill="${C.ink2}" font-size="13">${esc(t)}</text>`;
      cx += w + 8;
      return s;
    })
    .join('');

  let y = 40;
  const benches = p.bench
    .map((b, i) => {
      const max = Math.max(b.before, b.after);
      const trackX = rightX + 92;
      const trackW = rightW - 92 - 120;
      const bw = v => Math.max(8, (v / max) * trackW);
      const top = y;
      y += benchH + 12;
      const row = (label, v, cls, yy, delay) => `
      <text x="${rightX + 20}" y="${yy + 10}" class="mono" fill="${C.ink3}" font-size="11">${label}</text>
      <rect x="${trackX}" y="${yy}" width="${trackW}" height="12" rx="4" fill="rgba(255,255,255,0.05)"/>
      <rect x="${trackX}" y="${yy}" width="${bw(v)}" height="12" rx="4" fill="${cls}">
        <animate attributeName="width" from="0" to="${bw(v)}" dur="1.4s" begin="${delay}s" fill="freeze" calcMode="spline" keySplines="0.2 0.7 0.1 1" keyTimes="0;1"/>
      </rect>
      <text x="${rightX + rightW - 20}" y="${yy + 11}" text-anchor="end" class="mono" fill="${C.ink}" font-size="13">${esc(`${v} ${b.unit}`)}</text>`;
      return `
    <rect x="${rightX}" y="${top}" width="${rightW}" height="${benchH}" rx="14" fill="rgba(0,0,0,0.35)" stroke="${C.line}"/>
    <text x="${rightX + 20}" y="${top + 30}" class="mono" fill="${C.ink2}" font-size="12">${esc(b.label.toUpperCase())}</text>
    <text x="${rightX + rightW - 20}" y="${top + 38}" text-anchor="end" font-size="34" font-weight="800" fill="url(#gb)">${esc(b.delta)}</text>
    ${row('BEFORE', b.before, 'url(#hatch)', top + 56, 0.2 + i * 0.3)}
    ${row('AFTER', b.after, 'url(#g)', top + 82, 0.55 + i * 0.3)}`;
    })
    .join('');

  const tileW = (rightW - 10) / 2;
  const metrics = p.metrics
    .map((m, i) => {
      const x = rightX + (i % 2) * (tileW + 10);
      const ty = y + Math.floor(i / 2) * metricH;
      const lines = wrap(m.label, 36).slice(0, 2);
      return `
    <rect x="${x}" y="${ty}" width="${tileW}" height="${metricH - 10}" rx="12" fill="rgba(255,255,255,0.03)" stroke="${C.line}"/>
    <text x="${x + 16}" y="${ty + 28}" font-size="20" font-weight="800" fill="${C.ink}">${esc(m.value)}</text>
    ${lines.map((l, k) => `<text x="${x + 16}" y="${ty + 47 + k * 15}" fill="${C.ink3}" font-size="12">${esc(l)}</text>`).join('')}`;
    })
    .join('');

  const inner = `
  <rect width="${W}" height="${H}" fill="${C.card}"/>
  <circle cx="300" cy="${H + 40}" r="320" fill="url(#gP)"/>
  <text x="${left}" y="62" class="mono" fill="url(#gi)" font-size="13" font-weight="600">${String(index + 1).padStart(2, '0')}  —  CASE STUDY · ${esc(p.year)}</text>
  <text x="${left - 3}" y="132" font-size="64" font-weight="800" letter-spacing="-2" fill="${C.ink}">${esc(p.title)}</text>
  ${subLines.map((l, k) => `<text x="${left}" y="${170 + k * 24}" fill="${C.ink2}" font-size="18">${esc(l)}</text>`).join('')}
  ${chips}
  ${benches}
  ${metrics}`;
  const defs = `${gradDef('gb')}${gradDef('gi', left, left + 220, 'userSpaceOnUse')}${glow('gP', '#ff3d7f', 0.2)}
  <pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="3" height="6" fill="#6c6c7a"/></pattern>`;
  return frame(W, H, inner, defs);
}

// ---------------------------------------------------------------- activity (live)
async function activity(outDir) {
  const user = data.profile.github;
  const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${user}?y=last`);
  if (!res.ok) throw new Error(`contributions API: ${res.status}`);
  const cal = await res.json();
  const days = cal.contributions;
  const total = cal.total.lastYear;
  const active = days.filter(d => d.count > 0).length;
  const best = days.reduce((m, d) => (d.count > m.count ? d : m), days[0]);

  let longest = 0;
  let run = 0;
  for (const d of days) {
    run = d.count > 0 ? run + 1 : 0;
    longest = Math.max(longest, run);
  }
  let current = 0;
  let i = days.length - 1;
  if (days[i].count === 0) i--; // today may not have activity yet
  for (; i >= 0 && days[i].count > 0; i--) current++;

  const W = 1200;
  const H = 360;
  const cell = 17;
  const gap = 4;
  const x0 = 48;
  const y0 = 170;
  const lead = new Date(days[0].date + 'T00:00:00Z').getUTCDay();
  const colors = ['rgba(255,255,255,0.05)', 'rgba(255,90,31,0.32)', 'rgba(255,75,90,0.58)', 'rgba(255,61,127,0.82)', '#ff3d7f'];

  let monthLabels = '';
  let lastMonth = -1;
  const cells = days
    .map((d, k) => {
      const pos = k + lead;
      const col = Math.floor(pos / 7);
      const row = pos % 7;
      const x = x0 + col * (cell + gap);
      const y = y0 + row * (cell + gap);
      const m = new Date(d.date + 'T00:00:00Z').getUTCMonth();
      if (row === 0 && m !== lastMonth && col < 51) {
        monthLabels += `<text x="${x}" y="${y0 - 12}" class="mono" fill="${C.ink3}" font-size="11">${new Date(d.date).toLocaleString('en', { month: 'short', timeZone: 'UTC' }).toUpperCase()}</text>`;
        lastMonth = m;
      }
      return `<rect x="${x}" y="${y}" width="${cell}" height="${cell}" rx="4" fill="${colors[d.level]}"/>`;
    })
    .join('');

  const stat = (x, value, label) =>
    `<text x="${x}" y="84" text-anchor="end" font-size="30" font-weight="800" fill="${C.ink}">${esc(value)}</text>
     <text x="${x}" y="108" text-anchor="end" class="mono" fill="${C.ink3}" font-size="11">${esc(label)}</text>`;

  const updated = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' });
  const legendX = W - 48 - 5 * 21 - 40;
  const inner = `
  <circle cx="1060" cy="0" r="320" fill="url(#gA)"/>
  <text x="48" y="54" class="mono" fill="${C.ink3}" font-size="12">GITHUB ACTIVITY · LAST 12 MONTHS</text>
  <text x="46" y="110" font-size="58" font-weight="800" letter-spacing="-2" fill="url(#gn)">${total.toLocaleString('en-IN')}</text>
  <text x="${48 + String(total.toLocaleString('en-IN')).length * 31 + 10}" y="108" fill="${C.ink2}" font-size="17">contributions</text>
  ${stat(W - 48 - 0 * 150, `${current}d`, 'CURRENT STREAK')}
  ${stat(W - 48 - 1 * 150, `${longest}d`, 'LONGEST STREAK')}
  ${stat(W - 48 - 2 * 150, active, 'ACTIVE DAYS')}
  ${stat(W - 48 - 3 * 150, best.count, 'BEST DAY')}
  ${monthLabels}
  <g class="cells">${cells}</g>
  <text x="48" y="${H - 22}" class="mono" fill="${C.ink3}" font-size="11">UPDATED ${esc(updated.toUpperCase())} · REBUILT DAILY BY GITHUB ACTIONS</text>
  <text x="${legendX - 8}" y="${H - 22}" text-anchor="end" class="mono" fill="${C.ink3}" font-size="11">LESS</text>
  ${colors.map((c, k) => `<rect x="${legendX + k * 21}" y="${H - 34}" width="15" height="15" rx="3" fill="${c}"/>`).join('')}
  <text x="${legendX + 5 * 21 + 4}" y="${H - 22}" class="mono" fill="${C.ink3}" font-size="11">MORE</text>`;
  const style = '';
  const svg = frame(W, H, inner, `${gradDef('gn', 46, 220, 'userSpaceOnUse')}${glow('gA', '#ff3d7f', 0.28)}`, style);
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'activity.svg'), svg);
  console.log(`activity.svg: ${total} contributions, ${active} active days, streak ${current}/${longest}`);
}

// ---------------------------------------------------------------- main
const [mode = 'static', out] = process.argv.slice(2);
if (mode === 'static') {
  const dir = join(ROOT, 'assets');
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'header.svg'), header());
  writeFileSync(join(dir, 'highlights.svg'), highlights());
  data.projects.forEach((p, i) => writeFileSync(join(dir, `${p.id}.svg`), project(p, i)));
  console.log('static assets written');
} else if (mode === 'activity') {
  await activity(out ? join(process.cwd(), out) : join(ROOT, 'assets'));
} else {
  console.error('usage: render.mjs static | activity <outDir>');
  process.exit(1);
}
