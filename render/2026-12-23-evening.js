// MintScript renderer (2026-12-23 evening). Usage: node render.js OUTDIR [LOGO_PNG_ALREADY_KEYED]. Outputs final files (X 2400x1350, IG 1080, TikTok mp4).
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

// 2026-12-23 evening — Trading education (category h): RSI, overbought isn't a sell signal. Format: thread / long read.
// Layouts: X = big number ("70"), IG = day sheet (myth -> what it shows rows), TikTok = split comparison (reused from 22 Dec evening;
// only big number and day sheet were unused in the last 2 sets) with count-up + staggered reveal. Lead accent: AMBER (#F4A823); CTA stays mint. No sources on graphics.
const A = '#F4A823';
const pCss = `.eyebrow{color:${A}}.h .m{color:${A}}.num{color:${A}}
.gm{background:rgba(244,168,35,.15)}.gp{background:rgba(244,168,35,.07)}`;

// X 1200x675 — BIG NUMBER
const X = base(1200, 675, pCss + `
.gm{width:620px;height:620px;left:-120px;top:-160px}.gp{width:460px;height:460px;right:-160px;bottom:-220px}
.big{position:absolute;left:56px;top:70px}
.num{font-size:330px}
.lab{font-size:18px;margin-top:6px;padding-left:12px}
.r{position:absolute;left:560px;right:64px;top:84px}
.eyebrow{font-size:17px}.h{font-size:64px;margin-top:18px}
.body{font-size:21px;margin-top:24px}
.foot{height:104px;padding:0 64px}.url{font-size:16px}.cta{font-size:19px;padding:14px 24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="big"><div class="num">70</div><div class="lab">RSI · "Overbought"</div></div>
<div class="r"><div class="eyebrow">— Crypto education · RSI</div>
<div class="h">Overbought<br><span class="m">isn't a sell signal</span></div>
<p class="body">RSI above 70 means <b>price rose fast.</b> It doesn't mean the move is over. Strong trends can stay overbought for a long time.</p></div>
<div class="foot"><div class="fl">${logo(40)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// IG 1080x1080 — DAY SHEET (rows)
const ROWS = [
  ['Above 70 = sell', 'Price rose fast. <b>Strong trends can stay there.</b>'],
  ['Below 30 = buy', 'Price fell fast. <b>Downtrends stay oversold too.</b>'],
  ['RSI predicts', 'It\'s built from past closes. <b>It lags.</b>'],
  ['Just a number', '<b>Divergence</b> from price is where it\'s useful.'],
];
const IG = base(1080, 1080, pCss + `
.gm{width:640px;height:640px;right:-220px;top:-260px}.gp{width:560px;height:560px;left:-220px;bottom:-200px}
.top{position:absolute;left:80px;right:80px;top:76px}
.eyebrow{font-size:21px}.h{font-size:76px;margin-top:20px}
.sheet{position:absolute;left:80px;right:80px;top:330px;padding:10px 40px}
.hd{display:flex;padding:22px 0 14px;border-bottom:1.5px solid ${C.line}}
.lab{font-size:18px}
.rw{display:flex;align-items:center;padding:24px 0;border-bottom:1.5px solid ${C.line}}
.rw:last-child{border-bottom:none}
.c1{width:300px;flex:none}.my{font-family:'JetBrains Mono';font-weight:700;font-size:22px;text-transform:uppercase;letter-spacing:.06em;color:${C.muted};text-decoration:line-through;text-decoration-color:${A}}
.body{font-size:26px;flex:1}
.foot{height:130px;padding:0 80px}.url{font-size:20px}.cta{font-size:24px;padding:18px 30px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="top"><div class="eyebrow">— Crypto education · RSI</div>
<div class="h">What RSI<br><span class="m">actually tells you</span></div></div>
<div class="card sheet"><div class="hd"><div class="lab c1">The myth</div><div class="lab">What it shows</div></div>
${ROWS.map(r=>`<div class="rw"><div class="c1"><span class="my">${r[0]}</span></div><p class="body">${r[1]}</p></div>`).join('')}</div>
<div class="foot"><div class="fl">${logo(48)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// TikTok 1080x1920 — SPLIT COMPARISON, count-up + staggered reveal. Safe zone x130-950, y250-1480; lower half left of x850.
const TT = (t) => {
  const a = (s, d=0.5) => Math.max(0, Math.min(1, (t - s) / d));
  const e3 = (p) => 1 - Math.pow(1 - p, 3);
  const fade = (s, d=0.5) => { const p = e3(a(s, d)); return `opacity:${p};transform:translateY(${(1-p)*28}px)`; };
  const slide = (s, d=0.6) => { const p = e3(a(s, d)); return `opacity:${p};transform:translateX(${(1-p)*-60}px)`; };
  const n = Math.round(e3(a(0.9, 1.4)) * 78);
  return base(1080, 1920, pCss + `
.gm{width:820px;height:820px;right:-240px;top:-200px}.gp{width:760px;height:760px;left:-260px;bottom:-160px}
.s{position:absolute;left:130px;top:262px;width:800px}
.eyebrow{font-size:26px}.h{font-size:78px;margin-top:18px}
.row{display:flex;align-items:baseline;gap:20px;margin-top:22px}
.num{font-size:150px}.lab{font-size:24px}
.half{width:700px;padding:26px 32px;margin-top:22px}
.half .lab{font-size:20px}
.t{font-family:'Archivo';font-weight:900;text-transform:uppercase;font-size:46px;line-height:.95;margin-top:10px}
.half.b{border-color:${A}}
.half.b .t{color:${A}}
.body{font-size:30px;margin-top:10px}
.cta{display:inline-block;font-size:30px;padding:20px 30px;margin-top:24px}
.fl{margin-top:20px}.url{font-size:24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="s"><div class="eyebrow" style="${fade(0)}">— Crypto education</div>
<div class="h" style="${fade(0.25)}">Overbought isn't<br><span class="m">a sell signal</span></div>
<div class="row" style="${fade(0.8)}"><span class="num">${n}</span><span class="lab">RSI reading</span></div>
<div class="card half" style="${slide(2.6)}"><div class="lab">What people think</div><div class="t">Too high. Time to sell.</div></div>
<div class="card half b" style="${slide(3.8)}"><div class="lab">What it means</div><div class="t">Price rose fast</div><p class="body">Strong trends can stay above 70 <b>for a long time.</b></p></div>
<p class="body" style="${fade(5.4)};width:700px;margin-top:22px">Watch for <b>divergence</b> instead.</p>
<div style="${fade(6.4)}"><span class="cta">Join the free Discord</span><div class="fl">${logo(44)}<span class="url">MINTSCRIPT.IO</span></div></div></div></body></html>`;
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
