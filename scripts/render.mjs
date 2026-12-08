// Builds the live stats cards shown in README.md.
//
//   node scripts/render.mjs <outDir>   -> <outDir>/stats.svg, <outDir>/languages.svg
//
// Runs daily in GitHub Actions (.github/workflows/snake.yml). Plain Node 18+, no dependencies.
// Cards use see-through backgrounds and mid-tone colours, so they read well in GitHub's light AND dark themes.
// With GITHUB_TOKEN set, languages are measured in bytes; without it, each repo's main language is counted.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const USER = 'piyushkumar0707';
const TOKEN = process.env.GITHUB_TOKEN;
const outDir = join(process.cwd(), process.argv[2] || 'dist');

const SANS = `'Segoe UI', -apple-system, 'Helvetica Neue', Helvetica, Arial, sans-serif`;
const GRAY = '#8b949e'; // GitHub's own muted text colour: readable on white and on black
const LANG_COLORS = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  Python: '#3572A5',
  'C++': '#f34b7d',
  HTML: '#e34c26',
  CSS: '#663399',
  Kotlin: '#A97BFF',
  Java: '#b07219',
  'Jupyter Notebook': '#DA5B0B',
  Shell: '#89e051',
  C: '#555555',
  Dockerfile: '#384d54',
};
const FALLBACK = ['#ff3d7f', '#ff7a18', '#b44bff', '#2ee87a', '#3fb6ff', '#ffc53d'];

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

async function gh(path) {
  const res = await fetch(`https://api.github.com${path}`, {
    headers: { Accept: 'application/vnd.github+json', ...(TOKEN && { Authorization: `Bearer ${TOKEN}` }) },
  });
  if (!res.ok) throw new Error(`${path}: ${res.status}`);
  return res.json();
}

const card = (w, h, title, inner) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" fill="none" role="img" aria-label="${esc(title)}">
<defs>
  <linearGradient id="g" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#ff7a18"/><stop offset="0.5" stop-color="#ff3d7f"/><stop offset="1" stop-color="#b44bff"/>
  </linearGradient>
  <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#ff3d7f" stop-opacity="0.4"/><stop offset="1" stop-color="#ff3d7f" stop-opacity="0"/>
  </linearGradient>
</defs>
<style>text { font-family: ${SANS}; }</style>
<rect x="0.5" y="0.5" width="${w - 1}" height="${h - 1}" rx="16" fill="#7f7f7f" fill-opacity="0.06" stroke="#7f7f7f" stroke-opacity="0.3"/>
<rect x="24" y="0" width="${w - 48}" height="3" rx="1.5" fill="url(#g)"/>
<text x="24" y="42" font-size="19" font-weight="700" fill="#ff3d7f">${esc(title)}</text>
${inner}
</svg>
`;

async function main() {
  const [cal, repos] = await Promise.all([
    fetch(`https://github-contributions-api.jogruber.de/v4/${USER}?y=last`).then(r => {
      if (!r.ok) throw new Error(`contributions: ${r.status}`);
      return r.json();
    }),
    gh(`/users/${USER}/repos?per_page=100&type=owner`),
  ]);

  // ---------- stats card
  const days = cal.contributions;
  const total = cal.total.lastYear;
  const active = days.filter(d => d.count > 0).length;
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
  const own = repos.filter(r => !r.fork);
  const stars = own.reduce((s, r) => s + r.stargazers_count, 0);

  const weeks = [];
  for (let k = 0; k < days.length; k += 7) weeks.push(days.slice(k, k + 7).reduce((s, d) => s + d.count, 0));

  const W = 600;
  const H = 250;
  const cols = [24, 214, 404];
  const stats = [
    [total.toLocaleString('en-IN'), 'contributions, last year'],
    [`${current} day${current === 1 ? '' : 's'}`, 'current streak'],
    [`${longest} days`, 'longest streak'],
    [active, 'active days'],
    [own.length, 'public repos'],
    [stars, 'stars earned'],
  ];
  let statSvg = stats
    .map(([v, l], k) => {
      const x = cols[k % 3];
      const y = 88 + Math.floor(k / 3) * 62;
      return `<text x="${x}" y="${y}" font-size="32" font-weight="800" fill="url(#g)">${esc(v)}</text>
  <text x="${x}" y="${y + 23}" font-size="15" fill="${GRAY}">${esc(l)}</text>`;
    })
    .join('\n  ');

  const sx = 24;
  const sw = W - 48;
  const sy = 196;
  const sh = 38;
  const max = Math.max(...weeks, 1);
  const pts = weeks.map((v, k) => [sx + (k / (weeks.length - 1)) * sw, sy + sh - (v / max) * sh]);
  const line = pts.map(([x, y], k) => `${k ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
  statSvg += `
  <path d="${line} L${sx + sw} ${sy + sh} L${sx} ${sy + sh} Z" fill="url(#area)"/>
  <path d="${line}" stroke="#ff3d7f" stroke-width="2" fill="none" stroke-linejoin="round"/>
  <text x="${W - 24}" y="42" text-anchor="end" font-size="13" fill="${GRAY}">weekly activity ↓</text>`;

  // ---------- languages card
  const totals = {};
  if (TOKEN) {
    for (const r of own) {
      const langs = await gh(`/repos/${USER}/${r.name}/languages`);
      for (const [l, b] of Object.entries(langs)) totals[l] = (totals[l] || 0) + b;
    }
  } else {
    for (const r of own) if (r.language) totals[r.language] = (totals[r.language] || 0) + 1;
  }
  const sorted = Object.entries(totals)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6);
  const sum = sorted.reduce((s, [, v]) => s + v, 0) || 1;
  const color = (l, k) => LANG_COLORS[l] || FALLBACK[k];
  let bx = 24;
  const barW = W - 48;
  const bar = sorted
    .map(([l, v], k) => {
      const w = (v / sum) * barW;
      const s = `<rect x="${bx.toFixed(1)}" y="66" width="${Math.max(w - 3, 2).toFixed(1)}" height="16" rx="4" fill="${color(l, k)}"/>`;
      bx += w;
      return s;
    })
    .join('\n  ');
  const list = sorted
    .map(([l, v], k) => {
      const x = 24 + (k % 2) * 286;
      const y = 130 + Math.floor(k / 2) * 42;
      return `<circle cx="${x + 7}" cy="${y - 5}" r="7" fill="${color(l, k)}"/>
  <text x="${x + 24}" y="${y}" font-size="17" font-weight="600" fill="${GRAY}">${esc(l)}</text>
  <text x="${x + 262}" y="${y}" text-anchor="end" font-size="17" font-weight="800" fill="url(#g)">${((v / sum) * 100).toFixed(1)}%</text>`;
    })
    .join('\n  ');

  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'stats.svg'), card(W, H, '⚡ GitHub stats', statSvg));
  writeFileSync(join(outDir, 'languages.svg'), card(W, H, '🧪 Most used languages', `  ${bar}\n  ${list}`));
  console.log(`stats: ${total} contributions · streak ${current}/${longest} · ${own.length} repos · ${stars} stars`);
  console.log(`languages (${TOKEN ? 'bytes' : 'main language per repo'}): ${sorted.map(([l, v]) => `${l} ${((v / sum) * 100).toFixed(0)}%`).join(', ')}`);
}

await main();
