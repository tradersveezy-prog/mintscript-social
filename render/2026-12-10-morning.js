// MintScript renderer (2026-12-10 morning). Usage: node render.js OUTDIR [LOGO_PNG_ALREADY_KEYED]. Outputs final files (X 2400x1350, IG 1080, TikTok mp4).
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

// 2026-12-10 morning — Trading education (category h): support and resistance are zones, not lines. Format: short guide (4 numbered points).
// Lead accent BLUE (#5C98F9); CTA stays mint. No sources on graphics. Textbook concepts only, no numbers, no method.
// Layouts: X = chart (illustrative price path with a shaded zone, labelled as an illustration), IG = classic (headline + card, no sticker:
// it would add a third accent), TikTok = colour block (full-bleed blue panel, dark text; word-by-word headline + staggered reveal).
// Last 2 sets used split/day sheet/steps (9 Dec PM) and colour block/quote card/big number (9 Dec AM): only chart and classic were
// unused, so TikTok reuses colour block (from the older set) in a vertical, animated form.
const A = '#5C98F9';
const ACSS = `.eyebrow{color:${A}}.h .m{color:${A}}.num{color:${A}}.gm{background:rgba(92,152,249,.16)}.gp{background:rgba(92,152,249,.08)}`;

// Illustrative price path (not data). viewBox 0..560 x 0..330; zone y 205..245.
const PATH = (w=560) => {
  const pts = [[0,60],[40,90],[80,80],[120,130],[160,150],[200,210],[230,200],[260,150],[300,120],[330,160],[360,200],[385,268],[405,225],[440,170],[480,130],[520,95],[560,70]];
  return pts.map(p => p.join(',')).join(' ');
};
const chartSVG = (draw=1) => `<svg viewBox="0 0 560 330" width="100%" height="100%" style="display:block;overflow:visible">
<rect x="0" y="200" width="560" height="50" fill="rgba(92,152,249,.16)" stroke="${A}" stroke-width="1.5" stroke-dasharray="6 6"/>
<line x1="0" y1="225" x2="560" y2="225" stroke="#8E93A4" stroke-width="1.5" stroke-dasharray="2 6" opacity=".7"/>
<polyline points="${PATH()}" fill="none" stroke="${A}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${1-draw}"/>
<circle cx="385" cy="268" r="7" fill="#0B0C12" stroke="#F3F2F7" stroke-width="3" opacity="${draw>.75?1:0}"/>
</svg>`;

// X 1200x675 — CHART layout (illustrative)
const X = base(1200, 675, ACSS + `
.gm{width:520px;height:520px;right:-120px;top:-160px}.gp{width:460px;height:460px;left:-160px;bottom:-200px}
.l{position:absolute;left:64px;top:60px;width:470px}
.eyebrow{font-size:17px}.h{font-size:70px;margin-top:22px}
.body{font-size:21px;margin-top:24px}
.card{position:absolute;right:64px;top:60px;width:570px;height:446px;padding:26px 30px}
.lab{font-size:14px}.chart{position:relative;height:300px;margin-top:22px}
.t{position:absolute;font-family:'JetBrains Mono';font-weight:700;font-size:13px;text-transform:uppercase;letter-spacing:.1em}
.foot{height:104px;padding:0 64px}.url{font-size:16px}.cta{font-size:19px;padding:14px 24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="l"><div class="eyebrow">— Crypto trading basics</div>
<div class="h">Support isn't<br>a line. <span class="m">It's a zone.</span></div>
<p class="body">Price rarely turns at the exact same tick. Mark the area where buyers stepped in, and <b>judge a break on closes, not wicks.</b></p></div>
<div class="card"><div class="lab">Illustration · how a level gets tested</div>
<div class="chart">${chartSVG(1)}
<span class="t" style="left:8px;top:150px;color:${A}">Support zone</span>
<span class="t" style="left:8px;top:258px;color:#8E93A4">Stop on the line: hit</span>
<span class="t" style="left:262px;top:282px;color:#F3F2F7">Wick through, close back inside</span></div></div>
<div class="foot"><div class="fl">${logo(40)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// IG 1080x1080 — CLASSIC layout (headline + card, no sticker)
const IG = base(1080, 1080, ACSS + `
.gm{width:640px;height:640px;right:-160px;top:-200px}.gp{width:560px;height:560px;left:-200px;bottom:-220px}
.w{position:absolute;left:84px;right:84px;top:80px}
.eyebrow{font-size:22px}.h{font-size:100px;margin-top:26px}
.card{margin-top:44px;padding:34px 38px;border-left:6px solid ${A}}
.lab{font-size:19px;color:${A}}.v{font-family:'Archivo';font-weight:900;text-transform:uppercase;font-size:46px;line-height:1;letter-spacing:-.01em;margin-top:16px}
.body{font-size:27px;margin-top:34px}
.foot{height:132px;padding:0 84px}.url{font-size:20px}.cta{font-size:24px;padding:18px 28px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="w"><div class="eyebrow">— Crypto trading basics</div>
<div class="h">Draw zones,<br><span class="m">not lines</span></div>
<div class="card"><div class="lab">The practical fix</div><div class="v">Stop beyond the zone.<br>Size so it still fits<br>your risk.</div></div>
<p class="body">A stop placed exactly on an obvious line sits where everyone else's stop is. <b>A wick through a level is a test. A close beyond it tells you more.</b></p></div>
<div class="foot"><div class="fl">${logo(48)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// TikTok 1080x1920 — COLOUR BLOCK, animated (word-by-word headline + staggered reveal). Safe zone x130-950, y250-1480; lower half left of x850.
const TT = (t) => {
  const a = (s, d=0.5) => Math.max(0, Math.min(1, (t - s) / d));
  const st = (s) => { const p = a(s), e = 1 - Math.pow(1 - p, 3); return `opacity:${p};transform:translateY(${(1-e)*40}px)`; };
  const words = ['Support', 'is', 'a', 'zone,', 'not', 'a', 'line'];
  const hw = words.map((w, i) => `<span style="opacity:${a(0.4 + i*0.22, 0.3)}">${w}</span>`).join(' ');
  return base(1080, 1920, `
.gm{width:820px;height:820px;right:-240px;bottom:-200px;background:rgba(92,152,249,.14)}.gp{width:760px;height:760px;left:-260px;bottom:-260px;background:rgba(92,152,249,.08)}
.blk{position:absolute;left:0;right:0;top:0;height:1090px;background:${A}}
.s{position:absolute;left:130px;top:280px;width:800px}
.eyebrow{font-size:26px;color:${C.bg}}.h{font-size:118px;margin-top:26px;color:${C.bg}}
.row{display:flex;gap:22px;align-items:baseline;margin-top:22px;font-size:34px;color:${C.bg};font-weight:600;line-height:1.3}
.row .n{font-family:'JetBrains Mono';font-weight:700;font-size:26px;letter-spacing:.1em}
.low{position:absolute;left:130px;top:1150px;width:700px}
.body{font-size:32px}
.cta{display:inline-block;font-size:30px;padding:20px 30px;margin-top:34px}
.fl{margin-top:30px}.url{font-size:24px}
`) + `<div class="blk"></div><div class="gm"></div><div class="gp"></div>
<div class="s"><div style="${st(0)}" class="eyebrow">— Crypto trading basics</div>
<div class="h">${hw}</div>
<div style="margin-top:44px">
<div class="row" style="${st(2.6)}"><span class="n">01</span><span>Price rarely turns at the same tick</span></div>
<div class="row" style="${st(3.4)}"><span class="n">02</span><span>Obvious lines attract stops</span></div>
<div class="row" style="${st(4.2)}"><span class="n">03</span><span>Judge breaks on closes, not wicks</span></div></div></div>
<div class="low"><p class="body" style="${st(5.4)}">Keep your stop <b>beyond the zone,</b> not on the line.</p>
<div style="${st(6.4)}"><span class="cta">Join the free Discord</span><div class="fl">${logo(44)}<span class="url">MINTSCRIPT.IO</span></div></div></div></body></html>`;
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
