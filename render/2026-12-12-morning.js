// MintScript renderer (2026-12-12 morning). Usage: node render.js OUTDIR [LOGO_PNG_ALREADY_KEYED]. Outputs final files (X 2400x1350, IG 1080, TikTok mp4).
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

// 2026-12-12 morning — Trading education (category h): RSI, why overbought/oversold matter less than people think. Format: short guide.
// Lead accent BLUE (#5C98F9); CTA stays mint. No sources on graphics. Textbook facts only (Wilder RSI, 14 periods, 70/30, 0-100, divergence).
// Layouts: X = quote card, IG = explainer steps, TikTok = chart (illustrative divergence, chart draw-in + word-by-word headline).
// Last 2 sets used chart/colour block/classic (11 Dec PM) and split/day sheet/big number (11 Dec AM): only quote card and explainer
// steps were unused, so one layout had to repeat; TikTok uses chart (yesterday's chart was a static X bar chart; this is a vertical line draw-in).
const A = '#5C98F9';
const ACSS = `.eyebrow{color:${A}}.h .m{color:${A}}.num{color:${A}}.gm{background:rgba(92,152,249,.17)}.gp{background:rgba(92,152,249,.07)}`;

// X 1200x675 — QUOTE CARD
const X = base(1200, 675, ACSS + `
.gm{width:560px;height:560px;right:-120px;top:-200px}.gp{width:460px;height:460px;left:-160px;bottom:-200px}
.card{position:absolute;left:64px;right:64px;top:56px;height:452px;padding:44px 52px;border-left:6px solid ${A}}
.eyebrow{font-size:17px}.h{font-size:86px;margin-top:22px}
.body{font-size:27px;margin-top:34px;width:900px}
.scale{position:absolute;right:52px;top:46px;display:flex;gap:10px}
.pill{font-size:14px;padding:7px 14px}
.foot{height:104px;padding:0 64px}.url{font-size:16px}.cta{font-size:19px;padding:14px 24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="card"><div class="scale"><span class="pill" style="color:${C.muted}">RSI 70+</span><span class="pill" style="color:${A}">Not a top</span></div>
<div class="eyebrow">— Crypto trading basics · RSI</div>
<div class="h">Overbought isn't<br><span class="m">a sell signal</span></div>
<p class="body">RSI is built from past closes, so it lags. Strong trends can stay above 70 for a long time. <b>Watch divergence instead.</b></p></div>
<div class="foot"><div class="fl">${logo(40)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// IG 1080x1080 — EXPLAINER STEPS
const step = (n, t, d) => `<div class="row"><div class="n1">${n}</div><div><div class="t">${t}</div><div class="body">${d}</div></div></div>`;
const IG = base(1080, 1080, ACSS + `
.gm{width:640px;height:640px;right:-160px;top:-200px}.gp{width:560px;height:560px;left:-200px;bottom:-220px}
.w{position:absolute;left:84px;right:84px;top:72px}
.eyebrow{font-size:22px}.h{font-size:90px;margin-top:22px}
.steps{margin-top:34px}
.row{display:flex;gap:28px;align-items:flex-start;padding:17px 0;border-top:1.5px solid ${C.line}}
.n1{font-family:'JetBrains Mono';font-weight:700;font-size:26px;color:${A};width:52px;padding-top:4px}
.t{font-family:'Inter';font-weight:600;font-size:30px;color:${C.text}}
.body{font-size:23px;margin-top:4px}
.foot{height:132px;padding:0 84px}.url{font-size:20px}.cta{font-size:24px;padding:18px 28px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="w"><div class="eyebrow">— Crypto trading basics · RSI</div>
<div class="h">Where people<br><span class="m">misread RSI</span></div>
<div class="steps">
${step('01','It lags','Built from past closes, it describes the move that already happened.')}
${step('02','Overbought can last','In a strong uptrend, RSI can sit above 70 for a long time.')}
${step('03','Buying at 75 is often chasing','Much of the move is already behind you. Overbought alone isn\'t a short either.')}
${step('04','Divergence is where the value is','Price makes a higher high, RSI doesn\'t. A warning, not a trigger.')}
</div></div>
<div class="foot"><div class="fl">${logo(48)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// TikTok 1080x1920 — CHART (illustrative divergence), animated. Safe zone x130-950, y250-1480; lower half (y>960) left of x850.
// Price path: higher high. RSI path: lower high. Illustration only, not data.
const PRICE = [[0,250],[60,200],[110,225],[170,140],[230,185],[290,170],[340,195],[400,95],[460,150],[520,120],[560,165]];
const RSIP  = [[0,150],[60,90],[110,120],[170,30],[230,95],[290,85],[340,110],[400,62],[460,115],[520,100],[560,135]];
const pd = (pts) => 'M' + pts.map(p => p.join(',')).join(' L');
const TT = (t) => {
  const a = (s, d=0.5) => Math.max(0, Math.min(1, (t - s) / d));
  const st = (s) => { const p = a(s), e = 1 - Math.pow(1 - p, 3); return `opacity:${p};transform:translateY(${(1-e)*30}px)`; };
  const words = ['Overbought', "isn't", '<span class="m">a sell</span>', '<span class="m">signal</span>'];
  const head = words.map((w, i) => `<span style="opacity:${a(0.3 + i*0.28, 0.3)}">${w}</span>`);
  const draw = a(2.0, 2.4);              // chart draw-in
  const L = 1400, off = L * (1 - draw);
  return base(1080, 1920, ACSS + `
.gm{width:820px;height:820px;right:-240px;top:-200px}.gp{width:760px;height:760px;left:-260px;bottom:-160px}
.s{position:absolute;left:130px;top:270px;width:800px}
.eyebrow{font-size:26px}.h{font-size:100px;margin-top:22px}
.chart{position:absolute;left:130px;top:640px;width:700px}
.lab{font-size:20px}.tag{font-family:'JetBrains Mono';font-weight:700;font-size:20px;letter-spacing:.1em;text-transform:uppercase}
.lower{position:absolute;left:130px;top:1170px;width:700px}
.body{font-size:32px}
.cta{display:inline-block;font-size:28px;padding:18px 28px;margin-top:26px}
.fl{margin-top:26px}.url{font-size:22px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="s"><div style="${st(0)}" class="eyebrow">— Crypto basics · RSI</div>
<div class="h">${head[0]} ${head[1]}<br>${head[2]} ${head[3]}</div></div>
<div class="chart" style="opacity:${a(1.6,0.4)}">
 <div style="display:flex;justify-content:space-between"><span class="lab">Price · illustration</span><span class="tag" style="color:${C.text};opacity:${a(4.4,0.4)}">Higher high</span></div>
 <svg width="700" height="230" viewBox="-10 60 580 210" style="display:block;margin-top:6px"><path d="${pd(PRICE)}" fill="none" stroke="${C.text}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="${L}" stroke-dashoffset="${off}"/>
 <line x1="170" y1="140" x2="400" y2="95" stroke="${C.text}" stroke-width="2.5" stroke-dasharray="8 8" opacity="${a(4.4,0.4)*0.7}"/></svg>
 <div style="display:flex;justify-content:space-between;margin-top:22px"><span class="lab">RSI (14)</span><span class="tag" style="color:${A};opacity:${a(4.8,0.4)}">Lower high</span></div>
 <svg width="700" height="190" viewBox="-10 0 580 170" style="display:block;margin-top:6px"><line x1="0" y1="45" x2="560" y2="45" stroke="${C.muted}" stroke-width="2" stroke-dasharray="6 8"/><text x="562" y="40" fill="${C.muted}" font-family="JetBrains Mono" font-size="16" text-anchor="end">70</text>
 <path d="${pd(RSIP)}" fill="none" stroke="${A}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="${L}" stroke-dashoffset="${off}"/>
 <line x1="170" y1="30" x2="400" y2="62" stroke="${A}" stroke-width="2.5" stroke-dasharray="8 8" opacity="${a(4.8,0.4)*0.8}"/></svg>
</div>
<div class="lower"><p class="body" style="${st(5.4)}">That's divergence. <b>Momentum fading under the surface.</b></p>
<div style="${st(6.4)}"><span class="cta">Join the free Discord</span><div class="fl">${logo(42)}<span class="url">MINTSCRIPT.IO</span></div></div></div></body></html>`;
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
