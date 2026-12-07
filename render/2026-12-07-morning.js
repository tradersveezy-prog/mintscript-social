// MintScript renderer. Usage: node render.js OUTDIR [LOGO_PNG_ALREADY_KEYED]. Outputs final files (X 2400x1350, IG 1080, TikTok mp4).
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const F = path.join(__dirname, 'node_modules/@fontsource');
const ff = (fam, dir, w) => `@font-face{font-family:'${fam}';font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(`${F}/${dir}/files/${dir}-latin-${w}-normal.woff2`).toString('base64')}) format('woff2');}`;
const FONTS = ff('Archivo','archivo',900)+ff('Inter','inter',400)+ff('Inter','inter',600)+ff('JetBrains Mono','jetbrains-mono',500)+ff('JetBrains Mono','jetbrains-mono',700);
const out = process.argv[2], logoPath = process.argv[3] || path.join(__dirname, '../assets/mintscript-logo-keyed.png');
const LOGO = logoPath && fs.existsSync(logoPath) ? `data:image/png;base64,${fs.readFileSync(logoPath).toString('base64')}` : null;
const logo = (h) => LOGO ? `<img src="${LOGO}" style="height:${h}px;display:block">` : '';

const C = { bg:'#0B0C12', card:'#14151D', card2:'#191A23', line:'#282A33', text:'#F3F2F7', muted:'#8E93A4', mint:'#2FD98A', amber:'#F4A823', purple:'#A98EFA', blue:'#5C98F9' };
const base = (w, h, css) => `<!doctype html><html><head><meta charset="utf-8"><style>${FONTS}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:${w}px;height:${h}px;background:${C.bg};overflow:hidden;color:${C.text};font-family:'Inter',sans-serif;position:relative}
.lines{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.028) 1px,transparent 1px);background-size:100% 80px}
.gm,.gp{position:absolute;border-radius:50%;filter:blur(90px)}
.gm{background:rgba(47,217,138,.16)}.gp{background:rgba(169,142,250,.13)}
.eyebrow{font-family:'JetBrains Mono';font-weight:700;text-transform:uppercase;letter-spacing:.16em;color:${C.mint}}
.h{font-family:'Archivo';font-weight:900;text-transform:uppercase;line-height:.92;letter-spacing:-.01em}
.h .m{color:${C.mint}}
.num{font-family:'Archivo';font-weight:900;letter-spacing:-.04em;line-height:.9;color:${C.mint}}
.body{color:${C.muted};line-height:1.5;font-weight:400}.body b{color:${C.text};font-weight:600}
.lab{font-family:'JetBrains Mono';font-weight:500;text-transform:uppercase;letter-spacing:.12em;color:${C.muted}}
.card{background:${C.card};border:1.5px solid ${C.line};border-radius:26px;box-shadow:0 30px 80px rgba(0,0,0,.55)}
.pill{display:inline-block;font-family:'JetBrains Mono';font-weight:700;text-transform:uppercase;letter-spacing:.12em;border-radius:999px;border:1.5px solid currentColor}
.cta{font-family:'Inter';font-weight:600;background:${C.mint};color:${C.bg};border-radius:14px;white-space:nowrap}
.url{font-family:'JetBrains Mono';font-weight:500;color:${C.muted};letter-spacing:.1em}
.foot{position:absolute;left:0;right:0;bottom:0;border-top:1.5px solid ${C.line};display:flex;align-items:center;justify-content:space-between}
.fl{display:flex;align-items:center;gap:22px}
.sticker{display:inline-block;background:${C.amber};color:${C.bg};font-family:'JetBrains Mono';font-weight:700;text-transform:uppercase;letter-spacing:.1em;transform:rotate(-2deg);border-radius:8px}
${css}</style></head><body><div class="lines"></div>`;

// 2026-12-07 morning — BTC weekly outlook (category a, Monday default). Format: short and useful.
// Angle: the wick is where price visited, the close is where the week settled.
// Lead accent BLUE (#5C98F9); CTA stays mint. No sources on graphics. Levels as verified facts only, no targets or calls.
// Layouts: X = split comparison (wick vs close), IG = explainer steps (read the week in 3 steps),
// TikTok = chart (last week's real weekly candle; motion: chart draw-in, wick and body grow, labels pop in).
// Note: only split comparison and explainer steps were unused in the last 2 sets (6 Dec AM: chart/colour block/quote card;
// 6 Dec PM: classic/big number/day sheet), so TikTok reuses "chart" with a real-data candle instead of the illustrative RSI line chart.
// Facts (each checked against 2 sources): week high above $61,000 Tue 1 Dec; low below $41,000 Sat 5 Dec; weekly close near $46,400
// (about -23%), ninth straight down week; BTC near $48,000 Monday morning; Fed decision Wed 9 Dec; US CPI Thu 10 Dec.
const A = '#5C98F9';
const ACSS = `.eyebrow{color:${A}}.h .m{color:${A}}.num{color:${A}}.gm{background:rgba(92,152,249,.16)}`;

// X 1200x675 — SPLIT COMPARISON: left half = where price visited (range), right half = where the week settled (close).
const X = base(1200, 675, ACSS + `
.gm{width:520px;height:520px;right:-120px;top:-180px}.gp{width:460px;height:460px;left:-160px;bottom:-200px}
.top{position:absolute;left:64px;top:52px;right:64px}
.eyebrow{font-size:17px}.h{font-size:60px;margin-top:16px}
.half{position:absolute;top:212px;height:330px;width:524px;padding:30px 34px}
.L{left:64px}.R{right:64px;background:rgba(92,152,249,.10);border:1.5px solid ${A};border-radius:26px}
.lab{font-size:15px;letter-spacing:.14em}
.R .lab{color:${A}}
.rr{display:flex;justify-content:space-between;align-items:baseline;border-top:1.5px solid ${C.line};padding:18px 0 14px;margin-top:20px}
.rr+.rr{margin-top:0}
.v{font-family:'Archivo';font-weight:900;font-size:46px;letter-spacing:-.03em;color:${C.text}}
.d{font-family:'JetBrains Mono';font-weight:500;font-size:15px;letter-spacing:.12em;color:${C.muted};text-transform:uppercase}
.num{font-size:88px;margin-top:26px}
.body{font-size:19px;margin-top:16px}
.foot{height:104px;padding:0 64px}.url{font-size:16px}.cta{font-size:19px;padding:14px 24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="top"><div class="eyebrow">— BTC weekly outlook · 7 Dec</div>
<div class="h">The wick vs <span class="m">the close</span></div></div>
<div class="half L card"><div class="lab">Where price visited</div>
<div class="rr"><span class="v">&gt;$61,000</span><span class="d">High · Tue</span></div>
<div class="rr"><span class="v">&lt;$41,000</span><span class="d">Low · Sat</span></div>
<p class="body" style="margin-top:6px">A range of about <b>$20,000</b> in one week.</p></div>
<div class="half R"><div class="lab">Where the week settled</div>
<div class="num">~$46,400</div>
<p class="body">Weekly close, <b>down about 23%.</b> Fed decision Wednesday, US CPI Thursday.</p></div>
<div class="foot"><div class="fl">${logo(40)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// IG 1080x1080 — EXPLAINER STEPS: read last week in three numbered steps.
const STEPS = [
  ['01', 'The range', 'High above <b>$61,000</b> on Tuesday. Low below <b>$41,000</b> on Saturday.'],
  ['02', 'The close', 'The week settled near <b>$46,400</b>, down about 23%. The ninth down week in a row.'],
  ['03', 'The calendar', 'Fed decision <b>Wednesday 9 Dec</b>. US CPI <b>Thursday 10 Dec</b>.'],
];
const IG = base(1080, 1080, ACSS + `
.gm{width:620px;height:620px;right:-180px;top:-220px}.gp{width:560px;height:560px;left:-220px;bottom:-240px}
.s{position:absolute;left:80px;top:78px;right:80px}
.eyebrow{font-size:22px}.h{font-size:84px;margin-top:22px}
.st{display:flex;gap:34px;align-items:flex-start;padding:38px 0;border-top:1.5px solid ${C.line}}
.steps{margin-top:44px}
.n1{font-family:'Archivo';font-weight:900;font-size:76px;letter-spacing:-.04em;line-height:.85;color:${A};width:120px;flex:none}
.t{font-family:'Inter';font-weight:600;font-size:30px;color:${C.text};line-height:1.2}
.body{font-size:24px;margin-top:6px;line-height:1.4}
.foot{height:132px;padding:0 80px}.url{font-size:20px}.cta{font-size:24px;padding:18px 30px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="s"><div class="eyebrow">— BTC weekly outlook</div>
<div class="h">Read the week<br>in <span class="m">three steps</span></div>
<div class="steps">${STEPS.map(([n,t,d]) => `<div class="st"><div class="n1">${n}</div><div><div class="t">${t}</div><p class="body">${d}</p></div></div>`).join('')}</div></div>
<div class="foot"><div class="fl">${logo(50)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// TikTok 1080x1920 — CHART: last week's real BTC weekly candle draws in (wick up to the high, down to the low, body to the close),
// labels pop in, then two text beats. Safe zone x130-950, y250-1480; lower half (y>960) left of x850.
const TT = (t) => {
  const a = (s, d = 0.45) => Math.max(0, Math.min(1, (t - s) / d));
  const e3 = (p) => 1 - Math.pow(1 - p, 3);
  const up = (s) => { const p = a(s); return `opacity:${p};transform:translateY(${(1 - e3(p)) * 30}px)`; };
  const pop = (s) => { const p = a(s, 0.35); return `opacity:${p};transform:scale(${0.85 + 0.15 * e3(p)});transform-origin:left center`; };
  // chart: price scale 62,000 (top) to 40,000 (bottom) over 440px
  const CH = 440, py = (p) => (62000 - p) / 22000 * CH;
  const O = 60000, Hh = 61428, Lw = 40782, Cl = 46400;
  const yo = py(O), yh = py(Hh), yl = py(Lw), yc = py(Cl);
  const upW = e3(a(1.0, 0.5)) * (yo - yh);           // upper wick grows open -> high
  const dnW = e3(a(1.7, 1.0)) * (yl - yo);           // lower wick grows open -> low
  const body = e3(a(2.0, 0.9)) * (yc - yo);          // body grows open -> close
  const grid = [60000, 50000, 40000];
  return base(1080, 1920, ACSS + `
.gm{width:820px;height:820px;right:-240px;top:-200px}.gp{width:760px;height:760px;left:-260px;bottom:-160px}
.s{position:absolute;left:130px;top:270px;width:800px}
.eyebrow{font-size:26px}.h{font-size:92px;margin-top:22px}
.chart{position:relative;margin-top:44px;height:${CH}px;width:800px}
.g{position:absolute;left:0;right:0;border-top:1.5px dashed ${C.line}}
.gl{position:absolute;left:0;font-family:'JetBrains Mono';font-weight:500;font-size:20px;color:${C.muted};letter-spacing:.08em;transform:translateY(-130%)}
.wk{position:absolute;left:228px;width:6px;background:${A};border-radius:3px}
.bd{position:absolute;left:190px;width:82px;background:${A};border-radius:6px}
.lab{position:absolute;left:310px;font-size:22px;letter-spacing:.12em;transform:translateY(-50%);white-space:nowrap}
.lab b{font-family:'Archivo';font-weight:900;font-size:40px;letter-spacing:-.03em;color:${C.text};margin-right:14px;text-transform:none}
.lab.c b{color:${A}}
.body{font-size:34px;margin-top:84px;width:700px}
.pl{display:flex;gap:14px;margin-top:24px}
.pill{font-size:21px;padding:10px 20px;color:${A}}
.cta{display:inline-block;font-size:30px;padding:20px 30px;margin-top:34px}
.fl{margin-top:26px}.url{font-size:24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="s"><div class="eyebrow" style="${up(0)}">— Crypto weekly close · BTC</div>
<div class="h" style="${up(0.25)}">Last week<br>in <span class="m">one candle</span></div>
<div class="chart" style="opacity:${a(0.7)}">
${grid.map(g => `<div class="g" style="top:${py(g)}px"></div><div class="gl" style="top:${py(g)}px">$${g / 1000}K</div>`).join('')}
<div class="wk" style="top:${yo - upW}px;height:${upW}px"></div>
<div class="wk" style="top:${yo}px;height:${dnW}px"></div>
<div class="bd" style="top:${yo}px;height:${Math.max(body, 0)}px"></div>
<div class="lab" style="top:${yh}px;${pop(1.4)}"><b>&gt;$61,000</b>High · Tue</div>
<div class="lab" style="top:${yl}px;${pop(2.7)}"><b>&lt;$41,000</b>Low · Sat</div>
<div class="lab c" style="top:${yc}px;${pop(3.3)}"><b>~$46,400</b>Weekly close</div>
</div>
<p class="body" style="${up(4.3)}">The wick is where price visited. <b>The close is where the week settled.</b></p>
<div class="pl" style="${up(5.4)}"><span class="pill">Fed · Wed</span><span class="pill">US CPI · Thu</span></div>
<div style="${up(6.4)};width:700px"><span class="cta">Join the free Discord</span><div class="fl">${logo(44)}<span class="url">MINTSCRIPT.IO</span></div></div></div></body></html>`;
};
const overlay = `<div style="position:absolute;inset:0;pointer-events:none">
<div style="position:absolute;left:0;right:0;top:0;height:250px;background:rgba(255,0,0,.35)"></div>
<div style="position:absolute;left:0;right:0;top:1480px;bottom:0;background:rgba(255,0,0,.35)"></div>
<div style="position:absolute;left:0;top:250px;width:130px;height:1230px;background:rgba(255,0,0,.35)"></div>
<div style="position:absolute;left:950px;top:250px;right:0;height:710px;background:rgba(255,0,0,.35)"></div>
<div style="position:absolute;left:850px;top:960px;right:0;height:520px;background:rgba(255,0,0,.35)"></div></div>`;

// OUTPUT QUALITY (Sumant, 2 Dec: X images looked grainy). Everything renders at 2x:
// X is uploaded at 2400x1350 so X's JPEG re-encode and retina phones keep text sharp;
// Instagram is rendered at 2160 and downscaled to 1080 with Lanczos; TikTok frames render
// at 2160x3840, are downscaled with Lanczos and encoded at CRF 16.
const { execFileSync } = require('child_process');
(async () => {
  fs.mkdirSync(out + '/frames', { recursive: true });
  const b = await chromium.launch();
  const page = async (html, w, h, sc = 1) => { const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: sc }); await p.setContent(html); await p.evaluate(() => document.fonts.ready); return p; };
  const check = async (html, w, h, name, zone) => {
    const p = await page(html, w, h);
    const r = await p.evaluate(([w,h,zone]) => [...document.querySelectorAll('.eyebrow,.h,.body,.num,.card,.pill,.cta,.url,.sticker,.v,.lab,img,.cap,.row,.t,.n1,.n2')].map(e => { const b = e.getBoundingClientRect(); const bad = b.right > w || b.bottom > h || b.left < 0 || e.scrollWidth > e.clientWidth + 1 || (zone && (b.left < 130 || b.right > 950 || b.top < 250 || b.bottom > 1480 || (b.bottom > 960 && b.right > 850))); return bad ? `${e.className||e.tagName} [${[b.left,b.top,b.right,b.bottom].map(Math.round)}]` : null; }).filter(Boolean), [w,h,zone]);
    console.log(name, r.length ? 'PROBLEMS: ' + r.join('; ') : 'ok'); await p.close();
  };
  await check(X, 1200, 675, 'X'); await check(IG, 1080, 1080, 'IG'); await check(TT(9), 1080, 1920, 'TT', true);
  for (const [html, w, h, f] of [[X,1200,675,'x_2400x1350.png'],[IG,1080,1080,'ig_2160.png'],[TT(9).replace('</body>', overlay+'</body>'),1080,1920,'tt_safezone_check.png']]) { const p = await page(html, w, h, 2); await p.screenshot({ path: `${out}/${f}` }); await p.close(); }
  const ff = (...a) => execFileSync('ffmpeg', ['-loglevel','error','-y',...a], { stdio: 'inherit' });
  ff('-i', `${out}/ig_2160.png`, '-vf', 'scale=1080:1080:flags=lanczos', `${out}/instagram_1080x1080.png`);
  const p = await page(TT(0), 1080, 1920, 2);
  for (let i = 0; i < 270; i++) { await p.setContent(TT(i / 30)); await p.evaluate(() => document.fonts.ready); await p.screenshot({ path: `${out}/frames/f${String(i).padStart(4,'0')}.jpg`, type: 'jpeg', quality: 95 }); }
  await b.close();
  ff('-framerate','30','-i',`${out}/frames/f%04d.jpg`,'-vf','scale=1080:1920:flags=lanczos,format=yuv420p','-c:v','libx264','-preset','medium','-crf','16','-movflags','+faststart',`${out}/tiktok_1080x1920.mp4`);
  ff('-sseof','-0.5','-i',`${out}/tiktok_1080x1920.mp4`,'-frames:v','1',`${out}/tt_late.png`);
  console.log('files: x_2400x1350.png, instagram_1080x1080.png, tiktok_1080x1920.mp4, tt_late.png, tt_safezone_check.png');
})();
