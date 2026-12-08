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

// 2026-12-08 morning — Trading education (category h): position sizing, stop first, size second. Format: short guide.
// Lead accent AMBER (#F4A823); CTA stays mint. No sources on graphics. All $ figures are a labelled example
// ($10,000 account, $100 risk): 100/0.02=5,000; 100/0.05=2,000; 100/0.10=1,000. Arithmetic, not market data.
// Layouts: X = classic (headline + formula card, no sticker), IG = day sheet (risk sheet: three stops, same $100 risk),
// TikTok = split comparison (tight stop vs wide stop, count-up sizes, word-by-word headline).
// Note: only classic and day sheet were unused in the last 2 sets (7 Dec AM: split/steps/chart; 7 Dec PM: colour block/quote card/big number),
// so TikTok reuses split comparison in a vertical, animated form.
const A = '#F4A823';
const ACSS = `.eyebrow{color:${A}}.h .m{color:${A}}.num{color:${A}}.gm{background:rgba(244,168,35,.15)}`;

// X 1200x675 — CLASSIC: headline + body left, formula card right.
const X = base(1200, 675, ACSS + `
.gm{width:520px;height:520px;right:-120px;top:-160px}.gp{width:460px;height:460px;left:-160px;bottom:-200px}
.l{position:absolute;left:64px;top:60px;width:600px}
.eyebrow{font-size:17px}.h{font-size:76px;margin-top:22px}
.body{font-size:21px;margin-top:24px;width:570px}
.card{position:absolute;right:64px;top:60px;width:420px;height:460px;padding:30px 34px}
.lab{font-size:15px}
.t{font-family:'Archivo';font-weight:900;text-transform:uppercase;font-size:34px;line-height:1.05;margin-top:12px}
.t .m{color:${A}}
.row{display:flex;justify-content:space-between;align-items:baseline;border-top:1.5px solid ${C.line};padding:14px 0 0;margin-top:14px}
.row .lab{font-size:14px}.v{font-family:'Archivo';font-weight:900;font-size:40px;letter-spacing:-.03em}
.foot{height:104px;padding:0 64px}.url{font-size:16px}.cta{font-size:19px;padding:14px 24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="l"><div class="eyebrow">— Crypto risk basics</div>
<div class="h">Stop first.<br><span class="m">Size second.</span></div>
<p class="body">Most traders pick a size, then squeeze a stop in. Flip it: <b>decide the loss, place the stop where the idea is wrong, then let the maths set the size.</b></p></div>
<div class="card"><div class="lab">The formula</div>
<div class="t">Size = risk<br>÷ <span class="m">stop distance</span></div>
<div class="row" style="margin-top:26px"><span class="lab">Example account</span><span class="v">$10,000</span></div>
<div class="row"><span class="lab">Risk 1%</span><span class="v">$100</span></div>
<div class="row"><span class="lab">Stop 2% away</span><span class="v">2%</span></div>
<div class="row"><span class="lab">Position size</span><span class="v" style="color:${A}">$5,000</span></div></div>
<div class="foot"><div class="fl">${logo(40)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// IG 1080x1080 — DAY SHEET: a risk sheet, three stop distances, same $100 risk.
const IG = base(1080, 1080, ACSS + `
.gm{width:640px;height:640px;right:-160px;top:-200px}.gp{width:560px;height:560px;left:-200px;bottom:-220px}
.w{position:absolute;left:84px;right:84px;top:72px}
.eyebrow{font-size:22px}.h{font-size:92px;margin-top:22px}
.card{margin-top:34px;padding:10px 34px}
.row{display:grid;grid-template-columns:1fr 1.2fr 1fr;align-items:center;padding:20px 0;border-top:1.5px solid ${C.line}}
.row:first-child{border-top:none}
.row .lab{font-size:19px}
.v{font-family:'Archivo';font-weight:900;font-size:50px;letter-spacing:-.03em;line-height:1}
.body{font-size:25px;margin-top:28px}
.foot{height:132px;padding:0 84px}.url{font-size:20px}.cta{font-size:24px;padding:18px 28px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="w"><div class="eyebrow">— Risk sheet · example $10k account</div>
<div class="h">Wider stop.<br><span class="m">Smaller size.</span></div>
<div class="card">
<div class="row"><span class="lab">Stop distance</span><span class="lab">Position size</span><span class="lab" style="text-align:right">Loss if hit</span></div>
<div class="row"><span class="v">2%</span><span class="v" style="color:${A}">$5,000</span><span class="v" style="text-align:right">$100</span></div>
<div class="row"><span class="v">5%</span><span class="v" style="color:${A}">$2,000</span><span class="v" style="text-align:right">$100</span></div>
<div class="row"><span class="v">10%</span><span class="v" style="color:${A}">$1,000</span><span class="v" style="text-align:right">$100</span></div></div>
<p class="body">Same risk on every line. <b>A wide stop isn't riskier if the size shrinks to match.</b></p></div>
<div class="foot"><div class="fl">${logo(48)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// TikTok 1080x1920 — SPLIT COMPARISON, animated: word-by-word headline, two halves with count-up sizes, then the punchline.
const TT = (t) => {
  const a = (s, d=0.5) => Math.max(0, Math.min(1, (t - s) / d));
  const st = (s) => { const p = a(s), e = 1 - Math.pow(1 - p, 3); return `opacity:${p};transform:translateY(${(1-e)*40}px)`; };
  const fmt = (n) => '$' + n.toLocaleString('en-US');
  const cnt = (s, to) => { const p = a(s, 1.0), e = 1 - Math.pow(1 - p, 3); return fmt(Math.round(e * to / 10) * 10); };
  const words = ['Stop', 'first.', 'Size', 'second.'];
  const hw = words.map((w, i) => `<span style="opacity:${a(0.3 + i*0.3, 0.25)};${i>1?`color:${A}`:''}">${w}</span>`);
  return base(1080, 1920, ACSS + `
.gm{width:820px;height:820px;right:-240px;top:-200px}.gp{width:760px;height:760px;left:-260px;bottom:-160px}
.s{position:absolute;left:130px;top:262px;width:820px}
.eyebrow{font-size:26px}.h{font-size:98px;margin-top:22px;white-space:nowrap}
.card{padding:24px 32px;margin-top:30px;width:700px}
.lab{font-size:22px}.num{font-size:120px;margin-top:8px;display:block;width:max-content}
.cap{font-size:26px;color:${C.muted};margin-top:6px}
.body{font-size:34px;width:700px}
.cta{display:inline-block;font-size:30px;padding:20px 30px;margin-top:30px}
.fl{margin-top:30px}.url{font-size:24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="s"><div style="${st(0)}" class="eyebrow">— Crypto risk basics</div>
<div class="h">${hw[0]} ${hw[1]}<br>${hw[2]} ${hw[3]}</div>
<div class="card" style="${st(1.8)}"><div class="lab">Tight stop · 2% away</div><div class="num">${cnt(2.0, 5000)}</div><div class="cap">position size · $100 at risk</div></div>
<div class="card" style="${st(3.4)}"><div class="lab">Wide stop · 10% away</div><div class="num">${cnt(3.6, 1000)}</div><div class="cap">position size · $100 at risk</div></div>
<div style="margin-top:34px"><p class="body" style="${st(5.2)}">Same $100 loss if hit.<br><b>Size = risk ÷ stop distance.</b></p>
<div style="${st(6.4)}"><span class="cta">Join the free Discord</span><div class="fl">${logo(44)}<span class="url">MINTSCRIPT.IO</span></div></div></div></div></body></html>`;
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
