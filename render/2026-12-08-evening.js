// MintScript renderer. Usage: node render.js OUTDIR [LOGO_PNG_ALREADY_KEYED]. Outputs final files (X 2400x1350, IG 1080, TikTok mp4).
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const F = path.join(__dirname, 'node_modules/@fontsource');
const ff = (fam, dir, w) => `@font-face{font-family:'${fam}';font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(`${F}/${dir}/files/${dir}-latin-${w}-normal.woff2`).toString('base64')}) format('woff2');}`;
const FONTS = ff('Archivo','archivo',900)+ff('Inter','inter',400)+ff('Inter','inter',600)+ff('JetBrains Mono','jetbrains-mono',500)+ff('JetBrains Mono','jetbrains-mono',700);
const out = process.argv[2], logoPath = process.argv[3] || path.join(__dirname, '../assets/mintscript-logo-keyed.png');
const LOGO = logoPath && fs.existsSync(logoPath) ? `data:image/png;base64,${fs.readFileSync(logoPath).toString('base64')}` : null;
const logo = (h) => LOGO ? `<img src="${LOGO}" style="height:${h}px;display:block">` : '';

const C = { bg:'#0B0C12', card:'#14151D', card2:'#191A23', line:'#282A33', text:'#F3F2F7', muted:'#8E93A4', mint:'#2FD98A', amber:'#F4A823', purple:'#A98EFA' };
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

// 2026-12-08 evening — Market data deep-dive (category d): funding rates. Format: thread / long read.
// Lead accent BLUE (#5C98F9); CTA stays mint. No sources on graphics.
// Facts (checked behind the scenes): positive funding = longs pay shorts; paid between traders, not to the exchange;
// default 0.01% per 8h interval on major exchanges; charged on position (notional) value.
// Arithmetic: 0.01% x 3 x 365 = 10.95% (~11%); 0.03% -> 32.85% (~33%); 0.05% -> 54.75% (~55%); 0.10% -> 109.5% (~110%);
// at 10x leverage, 10.95% of position = 109.5% of margin (~110%).
// Layouts: X = explainer steps (1-2-3), IG = chart (bar chart of annual cost by rate), TikTok = classic (vertical headline + cards).
// Note: only explainer steps and chart were unused in the last 2 sets (7 Dec PM: colour block/quote card/big number;
// 8 Dec AM: classic/day sheet/split), so TikTok reuses classic in a vertical, animated form (staggered slide-in + bar draw-in).
const A = '#5C98F9';
const ACSS = `.eyebrow{color:${A}}.h .m{color:${A}}.num{color:${A}}.gm{background:rgba(92,152,249,.16)}`;

// X 1200x675 — EXPLAINER STEPS
const X = base(1200, 675, ACSS + `
.gm{width:520px;height:520px;right:-120px;top:-180px}.gp{width:460px;height:460px;left:-160px;bottom:-220px}
.w{position:absolute;left:64px;right:64px;top:54px}
.eyebrow{font-size:17px}.h{font-size:66px;margin-top:16px}
.steps{display:grid;grid-template-columns:repeat(3,1fr);gap:22px;margin-top:28px}
.card{padding:22px 26px;height:250px}
.n1{font-family:'Archivo';font-weight:900;font-size:46px;color:${A};line-height:1;letter-spacing:-.03em}
.lab{font-size:15px;margin-top:12px}
.t{font-family:'Inter';font-weight:600;font-size:22px;line-height:1.32;margin-top:10px;color:${C.text}}
.cap{font-size:17px;color:${C.muted};line-height:1.4;margin-top:8px}
.foot{height:100px;padding:0 64px}.url{font-size:16px}.cta{font-size:19px;padding:14px 24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="w"><div class="eyebrow">— Crypto basics · Funding rates</div>
<div class="h">Funding is a bill.<br><span class="m">Not a forecast.</span></div>
<div class="steps">
<div class="card"><div class="n1">01</div><div class="lab">Who pays</div><div class="t">Positive rate: longs pay shorts.</div><div class="cap">Paid between traders, not to the exchange.</div></div>
<div class="card"><div class="n1">02</div><div class="lab">How much</div><div class="t">Default: 0.01% every 8 hours.</div><div class="cap">A small positive rate is the normal state.</div></div>
<div class="card"><div class="n1">03</div><div class="lab">Charged on</div><div class="t">Your full position size.</div><div class="cap">Not your margin. Leverage multiplies it.</div></div>
</div></div>
<div class="foot"><div class="fl">${logo(38)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// IG 1080x1080 — CHART: horizontal bars, annual cost by funding rate (% of position value).
const bars = [['0.01%', 10.95, '11%'], ['0.03%', 32.85, '33%'], ['0.05%', 54.75, '55%'], ['0.10%', 109.5, '110%']];
const IG = base(1080, 1080, ACSS + `
.gm{width:640px;height:640px;right:-160px;top:-220px}.gp{width:560px;height:560px;left:-200px;bottom:-220px}
.w{position:absolute;left:84px;right:84px;top:68px}
.eyebrow{font-size:21px}.h{font-size:84px;margin-top:20px}
.card{margin-top:32px;padding:26px 32px 22px}
.lab{font-size:17px}
.row{display:grid;grid-template-columns:150px 1fr 120px;align-items:center;gap:18px;margin-top:28px}
.tr{height:40px;background:${C.card2};border-radius:8px;overflow:hidden}.bar{height:100%;background:${A};border-radius:8px}
.v{font-family:'Archivo';font-weight:900;font-size:40px;letter-spacing:-.03em;line-height:1;text-align:right}
.rl{font-family:'JetBrains Mono';font-weight:700;font-size:22px;color:${C.text}}
.body{font-size:26px;margin-top:34px}
.foot{height:128px;padding:0 84px}.url{font-size:20px}.cta{font-size:24px;padding:18px 28px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="w"><div class="eyebrow">— Crypto funding rates · example</div>
<div class="h">The quiet cost of<br><span class="m">holding a perp</span></div>
<div class="card"><div class="lab">Rate every 8h → yearly cost, % of position value</div>
${bars.map(([r, v, l]) => `<div class="row"><span class="rl">${r}</span><div class="tr"><div class="bar" style="width:${(v / 109.5 * 100).toFixed(1)}%"></div></div><span class="v">${l}</span></div>`).join('')}
</div>
<p class="body">0.01% is the default on major exchanges. <b>At 10x leverage, even that is ~110% of your margin a year.</b></p></div>
<div class="foot"><div class="fl">${logo(48)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// TikTok 1080x1920 — CLASSIC (vertical), staggered slide-in from the left + bar draw-in. Safe zone x130-950, y250-1480; lower half left of x850.
const TT = (t) => {
  const a = (s, d = 0.5) => Math.max(0, Math.min(1, (t - s) / d));
  const ease = (p) => 1 - Math.pow(1 - p, 3);
  const sl = (s) => { const p = a(s, 0.6); return `opacity:${p};transform:translateX(${(1 - ease(p)) * -60}px)`; };
  const bw = (s, w) => (ease(a(s, 1.0)) * w).toFixed(1);
  return base(1080, 1920, ACSS + `
.gm{width:820px;height:820px;right:-240px;top:-200px}.gp{width:760px;height:760px;left:-260px;bottom:-160px}
.s{position:absolute;left:130px;top:262px;width:800px}
.eyebrow{font-size:26px}.h{font-size:112px;margin-top:22px}
.card{padding:26px 32px;margin-top:30px;width:700px}
.lab{font-size:22px}
.t{font-family:'Archivo';font-weight:900;text-transform:uppercase;font-size:56px;line-height:1;margin-top:10px}
.tr{height:26px;background:${C.card2};border-radius:7px;overflow:hidden;margin-top:16px}.bar{height:100%;background:${A};border-radius:7px}
.cap{font-size:24px;color:${C.muted};margin-top:10px}
.body{font-size:34px;width:700px}
.cta{display:inline-block;font-size:30px;padding:20px 30px;margin-top:28px}
.fl{margin-top:28px}.url{font-size:24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="s"><div style="${sl(0)}" class="eyebrow">— Crypto funding rates</div>
<div class="h"><span style="${sl(0.3)};display:inline-block">A bill.</span><br><span class="m" style="${sl(0.9)};display:inline-block">Not a forecast.</span></div>
<div class="card" style="${sl(2.0)}"><div class="lab">Positive funding</div><div class="t">Longs pay <span style="color:${A}">shorts</span></div><div class="cap">Paid between traders, on full position size.</div></div>
<div class="card" style="${sl(3.6)}"><div class="lab">0.01% every 8h · cost per year</div>
<div class="cap" style="margin-top:18px">of position value · <b style="color:${C.text}">~11%</b></div><div class="tr" style="margin-top:8px"><div class="bar" style="width:${bw(4.0, 10)}%"></div></div>
<div class="cap" style="margin-top:18px">of margin at 10x · <b style="color:${A}">~110%</b></div><div class="tr" style="margin-top:8px"><div class="bar" style="width:${bw(4.6, 100)}%"></div></div></div>
<div style="margin-top:34px"><p class="body" style="${sl(5.4)}"><b>Check the cost before you hold a leveraged position.</b></p>
<div style="${sl(6.6)}"><span class="cta">Join the free Discord</span><div class="fl">${logo(44)}<span class="url">MINTSCRIPT.IO</span></div></div></div></div></body></html>`;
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
