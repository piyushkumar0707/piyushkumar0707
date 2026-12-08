// Builds the hand-designed README graphics: the terminal + ID-badge hero and the project cards.
//
//   node scripts/static.mjs           -> assets/hero.svg, assets/project-<id>.svg
//   node scripts/static.mjs --still   -> same, with animations off (for previews)
//
// Photo and screenshots are embedded from assets-src/ as data URIs, because SVGs shown
// through <img> on GitHub cannot load outside files. Edit the TEXT below and re-run to update.

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const STILL = process.argv.includes('--still');
const img = f => `data:image/jpeg;base64,${readFileSync(join(ROOT, 'assets-src', f)).toString('base64')}`;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const SANS = `'Segoe UI', -apple-system, 'Helvetica Neue', Helvetica, Arial, sans-serif`;
const MONO = `'SFMono-Regular', 'Cascadia Code', Consolas, 'Liberation Mono', Menlo, monospace`;
const C = { ink: '#f4f4f6', ink2: '#a9a9b6', ink3: '#6e6e7c', pink: '#ff3d7f', orange: '#ff7a18', purple: '#b44bff', green: '#2ee87a', blue: '#3fb6ff' };
const GRAD = `<stop offset="0" stop-color="#ff7a18"/><stop offset="0.5" stop-color="#ff3d7f"/><stop offset="1" stop-color="#b44bff"/>`;

// Animations only ever move things *into* their final state using `backwards` fill, so a viewer
// that ignores CSS animation (or a static preview) still shows everything.
const anim = css => (STILL ? '' : css);

// ------------------------------------------------------------------ hero
function hero() {
  const W = 1200;
  const H = 510;
  const tx = 32; // terminal box
  const ty = 32;
  const tw = 790;
  const th = H - 64;
  const lx = tx + 28; // text left
  const lh = 25.5;
  let y = ty + 80;
  let i = 0;
  const delay = () => (i++ * 0.42).toFixed(2);

  const prompt = cmd => {
    const d = delay();
    const s = `<text x="${lx}" y="${y}" class="mono t cmd" style="animation-delay:${d}s"><tspan fill="${C.pink}">➜</tspan><tspan fill="${C.blue}" dx="10">~</tspan><tspan fill="${C.ink}" dx="10">${esc(cmd)}</tspan></text>`;
    y += lh;
    return s;
  };
  const out = (parts, extra = '') => {
    const d = delay();
    const s = `<text y="${y}" class="mono t out" style="animation-delay:${d}s"${extra}>${parts}</text>`;
    y += lh;
    return s;
  };
  const gap = () => {
    y += 6;
    return '';
  };
  const row = (name, what, val, delta) =>
    out(
      `<tspan x="${lx + 14}" fill="${C.ink}" font-weight="600">${esc(name)}</tspan><tspan x="${lx + 160}" fill="${C.ink2}">${esc(what)}</tspan><tspan x="${lx + 350}" fill="${C.ink2}">${esc(val)}</tspan><tspan x="${lx + 560}" fill="url(#gt)" font-weight="700">${esc(delta)}</tspan>`
    );

  const lines = [
    prompt('whoami'),
    out(`<tspan x="${lx}" fill="${C.ink}" font-weight="700">Piyush Kumar Singh</tspan><tspan fill="${C.ink2}"> · backend · full-stack · AI engineer</tspan>`),
    gap(),
    prompt('cat now.txt'),
    out(`<tspan x="${lx}" fill="${C.ink}">AI Development Trainee @ </tspan><tspan fill="${C.orange}" font-weight="700">Kommonify Ventures</tspan>`),
    out(`<tspan x="${lx}" fill="${C.ink3}"># shipping an LLM résumé builder to real students</tspan>`),
    gap(),
    prompt('./impact --top 4'),
    row('MediQueue', 'query latency', '79.7 → 5.3 ms', '−93%'),
    row('Travira', 'throughput', '22 → 49 req/s', '2.2× faster'),
    row('Travira', 'p95 latency', '549 → 289 ms', '−47%'),
    row("GSSoC '25", 'global rank', '#32 / 3,414', 'top 1%'),
    gap(),
    prompt('echo $STATUS'),
    out(`<tspan x="${lx}" fill="${C.green}">●</tspan><tspan fill="${C.ink}" dx="8">open to </tspan><tspan fill="${C.ink}" font-weight="700">SDE · backend · AI</tspan><tspan fill="${C.ink}"> roles, class of 2027</tspan>`),
  ].join('\n  ');
  const cursorDelay = (i * 0.42).toFixed(2);

  // --- badge
  const bx = 900; // card left
  const bw = 250;
  const by = 96;
  const bh = 356;
  const cx = bx + bw / 2;
  const badge = `
  <g class="swing">
    <path d="M${cx - 62} -20 L${cx - 9} ${by - 6}" stroke="url(#gs)" stroke-width="15"/>
    <path d="M${cx + 62} -20 L${cx + 9} ${by - 6}" stroke="url(#gs2)" stroke-width="15"/>
    <rect x="${cx - 15}" y="${by - 18}" width="30" height="26" rx="7" fill="url(#metal)" stroke="#00000055"/>
    <rect x="${cx - 8}" y="${by - 11}" width="16" height="6" rx="3" fill="#2b2b33"/>
    <g filter="url(#shadow)">
      <rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="18" fill="#121219" stroke="#ffffff22"/>
    </g>
    <g clip-path="url(#cardclip)">
      <rect x="${bx}" y="${by}" width="${bw}" height="44" fill="url(#g)"/>
      <rect x="${cx - 22}" y="${by + 9}" width="44" height="8" rx="4" fill="#0b0b10"/>
      <text x="${bx + 16}" y="${by + 35}" class="mono" font-size="10" fill="#fff" letter-spacing="1.5">ENGINEER PASS</text>
      <circle cx="${bx + bw - 64}" cy="${by + 31}" r="3.5" fill="${C.green}" class="pulse"/>
      <text x="${bx + bw - 16}" y="${by + 35}" text-anchor="end" class="mono" font-size="10" fill="#fff" letter-spacing="1.5">ACTIVE</text>
      <clipPath id="photoclip"><rect x="${bx + 14}" y="${by + 58}" width="${bw - 28}" height="190" rx="12"/></clipPath>
      <image href="${img('photo.jpg')}" x="${bx + 14}" y="${by + 58}" width="${bw - 28}" height="190" preserveAspectRatio="xMidYMin slice" clip-path="url(#photoclip)"/>
      <text x="${bx + 18}" y="${by + 280}" font-size="21" font-weight="800" fill="#fff">Piyush Kumar Singh</text>
      <text x="${bx + 18}" y="${by + 302}" font-size="13" fill="#d6d6de">AI Development Trainee</text>
      <text x="${bx + 18}" y="${by + 319}" font-size="13" font-weight="600" fill="#ff7aa6">Kommonify Ventures</text>
      <line x1="${bx + 18}" y1="${by + 332}" x2="${bx + bw - 18}" y2="${by + 332}" stroke="#ffffff22" stroke-dasharray="3 3"/>
      <text x="${bx + 18}" y="${by + 347}" class="mono" font-size="9.5" fill="${C.ink3}" letter-spacing="1">CLASS 2027 · MITS GWALIOR</text>
      <rect class="shine" x="${bx - 160}" y="${by - 40}" width="80" height="${bh + 80}" fill="url(#shine)" transform="rotate(18 ${cx} ${by + bh / 2})"/>
    </g>
  </g>`;

  const style = `
  text { font-family: ${SANS}; }
  .mono { font-family: ${MONO}; }
  .t { font-size: 16px; }
  ${anim(`.cmd { animation: type .55s steps(12) backwards; }
  @keyframes type { from { clip-path: inset(0 100% 0 0); } }
  .out { animation: show .35s ease-out backwards; }
  @keyframes show { from { opacity: 0; } }
  .cursor { animation: blink 1s steps(1) infinite; }
  @keyframes blink { 50% { opacity: 0; } }
  .pulse { animation: pulse 1.6s ease-in-out infinite; }
  @keyframes pulse { 50% { opacity: .25; } }
  .swing { transform-origin: ${cx}px -20px; animation: swing 5s ease-in-out infinite alternate; }
  @keyframes swing { from { transform: rotate(-2.5deg); } to { transform: rotate(2.5deg); } }
  .shine { animation: shine 6s ease-in-out infinite; }
  @keyframes shine { 0%, 60% { transform: rotate(18deg) translateX(0); } 100% { transform: rotate(18deg) translateX(560px); } }
  .glow { animation: drift 14s ease-in-out infinite alternate; }
  @keyframes drift { to { transform: translate(-50px, 30px); } }`)}`;

  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" fill="none" role="img" aria-label="Piyush Kumar Singh: backend, full-stack and AI engineer. AI Development Trainee at Kommonify Ventures. MediQueue query latency cut 93%; Travira 2.2x throughput; GSSoC 2025 rank 32 of 3,414. Open to SDE, backend and AI roles, class of 2027.">
<defs>
  <linearGradient id="g" x1="0" y1="0" x2="1" y2="0">${GRAD}</linearGradient>
  <linearGradient id="gt" x1="${lx + 560}" y1="0" x2="${lx + 720}" y2="0" gradientUnits="userSpaceOnUse">${GRAD}</linearGradient>
  <linearGradient id="gs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b44bff"/><stop offset="1" stop-color="#ff3d7f"/></linearGradient>
  <linearGradient id="gs2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff7a18"/><stop offset="1" stop-color="#ff3d7f"/></linearGradient>
  <linearGradient id="metal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0f0f4"/><stop offset=".55" stop-color="#8d8d99"/><stop offset="1" stop-color="#c9c9d2"/></linearGradient>
  <linearGradient id="shine" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".16"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <radialGradient id="ga"><stop offset="0" stop-color="#ff3d7f" stop-opacity=".45"/><stop offset="1" stop-color="#ff3d7f" stop-opacity="0"/></radialGradient>
  <radialGradient id="gb"><stop offset="0" stop-color="#ff7a18" stop-opacity=".3"/><stop offset="1" stop-color="#ff7a18" stop-opacity="0"/></radialGradient>
  <radialGradient id="gc"><stop offset="0" stop-color="#b44bff" stop-opacity=".35"/><stop offset="1" stop-color="#b44bff" stop-opacity="0"/></radialGradient>
  <pattern id="grid" width="36" height="36" patternUnits="userSpaceOnUse"><path d="M36 0H0V36" stroke="#ffffff0b"/></pattern>
  <clipPath id="frame"><rect width="${W}" height="${H}" rx="22"/></clipPath>
  <clipPath id="cardclip"><rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="18"/></clipPath>
  <filter id="shadow" x="-30%" y="-20%" width="160%" height="150%"><feDropShadow dx="0" dy="22" stdDeviation="22" flood-color="#ff3d7f" flood-opacity=".28"/></filter>
</defs>
<style>${style}
</style>
<g clip-path="url(#frame)">
  <rect width="${W}" height="${H}" fill="#09090d"/>
  <rect width="${W}" height="${H}" fill="url(#grid)"/>
  <circle class="glow" cx="1050" cy="120" r="360" fill="url(#ga)"/>
  <circle class="glow" cx="80" cy="470" r="330" fill="url(#gb)"/>
  <circle class="glow" cx="620" cy="520" r="300" fill="url(#gc)"/>

  <rect x="${tx}" y="${ty}" width="${tw}" height="${th}" rx="14" fill="#0d0d13" fill-opacity=".88" stroke="#ffffff1f"/>
  <path d="M${tx} ${ty + 40}H${tx + tw}" stroke="#ffffff14"/>
  <circle cx="${tx + 22}" cy="${ty + 20}" r="6" fill="#ff5f57"/><circle cx="${tx + 42}" cy="${ty + 20}" r="6" fill="#febc2e"/><circle cx="${tx + 62}" cy="${ty + 20}" r="6" fill="#28c840"/>
  <text x="${tx + tw / 2}" y="${ty + 25}" text-anchor="middle" class="mono" font-size="12.5" fill="${C.ink3}">recruiter@github — ~/piyush — zsh</text>
  ${lines}
  <rect x="${lx}" y="${y - 17}" width="10" height="20" fill="${C.pink}" class="cursor" style="animation-delay:${cursorDelay}s"/>
  ${badge}
</g>
<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="21.5" stroke="#ffffff1c"/>
</svg>
`;
}

// ------------------------------------------------------------------ project cards
const PROJECTS = [
  { id: 'mediqueue', title: 'MediQueue', sub: 'Healthcare queues · encrypted vault · AI triage', url: 'medi-queue-ten.vercel.app', chips: ['−93% query latency', 'AES-256-GCM'] },
  { id: 'travira', title: 'Travira', sub: 'Live tourist safety · ML risk scoring', url: 'travira-iota.vercel.app', chips: ['2.2× throughput', '−47% p95'] },
  { id: 'tutorai', title: 'Tutor-AI', sub: 'Streaming RAG tutor · adaptive quizzes', url: 'tutor-ai-nu.vercel.app', chips: ['SSE streaming', 'RAG'] },
  { id: 'taskflow', title: 'TaskFlow', sub: 'Team projects · Kanban · 3-role RBAC', url: 'task-flow-two-liard.vercel.app', chips: ['RBAC + JWT', 'Kanban'] },
];

function projectCard(p) {
  const W = 760;
  const bar = 46;
  const shotH = 475;
  const info = 104;
  const H = bar + shotH + info;
  let chipX = W - 24;
  const chips = [...p.chips]
    .reverse()
    .map((c, k) => {
      const w = c.length * 8.6 + 30;
      chipX -= w;
      const x = chipX;
      chipX -= 10;
      const primary = k === p.chips.length - 1;
      return `<rect x="${x}" y="${bar + shotH + 18}" width="${w}" height="34" rx="17" fill="${primary ? 'url(#g)' : '#ffffff10'}" stroke="${primary ? 'none' : '#ffffff26'}"/>
  <text x="${x + w / 2}" y="${bar + shotH + 40}" text-anchor="middle" font-size="15" font-weight="700" fill="#fff">${esc(c)}</text>`;
    })
    .join('\n  ');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" fill="none" role="img" aria-label="${esc(`${p.title}: ${p.sub}. ${p.chips.join(', ')}`)}">
<defs>
  <linearGradient id="g" x1="0" y1="0" x2="1" y2="0">${GRAD}</linearGradient>
  <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0e0e14" stop-opacity="0"/><stop offset="1" stop-color="#0e0e14"/></linearGradient>
  <clipPath id="frame"><rect width="${W}" height="${H}" rx="18"/></clipPath>
</defs>
<style>text { font-family: ${SANS}; } .mono { font-family: ${MONO}; }</style>
<g clip-path="url(#frame)">
  <rect width="${W}" height="${H}" fill="#0e0e14"/>
  <rect width="${W}" height="${bar}" fill="#18181f"/>
  <circle cx="22" cy="23" r="6" fill="#ff5f57"/><circle cx="42" cy="23" r="6" fill="#febc2e"/><circle cx="62" cy="23" r="6" fill="#28c840"/>
  <rect x="92" y="11" width="${W - 184}" height="24" rx="12" fill="#0e0e14"/>
  <text x="${W / 2}" y="28" text-anchor="middle" class="mono" font-size="13" fill="#9a9aa8">🔒 ${esc(p.url)}</text>
  <image href="${img(`${p.id}.jpg`)}" x="0" y="${bar}" width="${W}" height="${shotH}" preserveAspectRatio="xMidYMin slice"/>
  <rect x="0" y="${bar + shotH - 90}" width="${W}" height="90" fill="url(#fade)"/>
  <rect x="0" y="${bar + shotH}" width="${W}" height="${info}" fill="#0e0e14"/>
  <rect x="24" y="${bar + shotH - 2}" width="64" height="4" rx="2" fill="url(#g)"/>
  <text x="24" y="${bar + shotH + 46}" font-size="32" font-weight="800" fill="#fff" letter-spacing="-0.5">${esc(p.title)}</text>
  <text x="24" y="${bar + shotH + 76}" font-size="16" fill="#a9a9b6">${esc(p.sub)}</text>
  ${chips}
</g>
<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="17.5" stroke="#ffffff22"/>
</svg>
`;
}

mkdirSync(join(ROOT, 'assets'), { recursive: true });
writeFileSync(join(ROOT, 'assets/hero.svg'), hero());
for (const p of PROJECTS) writeFileSync(join(ROOT, `assets/project-${p.id}.svg`), projectCard(p));
console.log(`assets written${STILL ? ' (still)' : ''}`);
