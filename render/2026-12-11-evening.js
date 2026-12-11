// MintScript renderer (2026-12-11 evening). Usage: node render.js OUTDIR [LOGO_PNG_ALREADY_KEYED]. Outputs final files (X 2400x1350, IG 1080, TikTok mp4).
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

// 2026-12-11 evening — Weekly recap (category b): the BTC Fed-day round trip. Format: short guide (3 numbered points).
// Lead accent RED (#E85A6B, down-move topic); CTA stays mint; mint used only semantically for the up number. No sources on graphics.
// Facts (two exchanges each, behind the scenes): Wed 9 Dec intraday high above $51,000 (51,100 / 51,134); Thu 10 Dec back under $47,000
// (lows 46,693 / 46,651); UTC daily closes Mon 47.4K, Tue 47.3K, Wed 50.4K, Thu 46.9K on both.
// Layouts: X = split comparison, IG = day sheet, TikTok = big number (count-down motion + word-by-word headline + staggered reveal).
// Last 2 sets used big number/quote card/steps (10 Dec PM) and chart/classic/colour block (10 Dec AM): only split and day sheet
// 2026-12-11 evening — Explainer (category e): how a CPI print reaches crypto. Format: thread / long read.
// Lead accent AMBER (#F4A823); CTA stays mint. No sources on graphics.
// Facts (two sources behind the scenes): US CPI Nov 2026, released Thu 10 Dec 13:30 UTC (8:30 ET): 3.7% y/y, forecast 3.7%.
// Layouts: X = chart (forecast vs actual bars), IG = colour block, TikTok = classic (word-by-word headline + staggered reveal + bar grow).
// Last 2 sets used split/day sheet/big number (11 Dec AM) and big number/quote card/steps (10 Dec PM).
const A = '#F4A823';
const ACSS = `.eyebrow{color:${A}}.h .m{color:${A}}.num{color:${A}}.gm{background:rgba(244,168,35,.15)}.gp{background:rgba(169,142,250,.10)}`;

// X 1200x675 — CHART
const bar = (lab, v, col, hpx) => `<div class="bc"><div class="bv" style="color:${col}">${v}</div><div class="bar" style="height:${hpx}px;background:${col}"></div><div class="bl">${lab}</div></div>`;
const X = base(1200, 675, ACSS + `
.gm{width:560px;height:560px;right:-100px;top:-180px}.gp{width:460px;height:460px;left:-160px;bottom:-200px}
.top{position:absolute;left:64px;top:60px;width:600px}
.eyebrow{font-size:16px}.h{font-size:66px;margin-top:20px}
.body{font-size:21px;margin-top:24px;width:540px}
.chart{position:absolute;right:64px;top:60px;width:460px;height:440px;padding:28px 34px}
.chart .lab{font-size:14px}
.bars{position:absolute;left:34px;right:34px;bottom:62px;height:290px;display:flex;align-items:flex-end;justify-content:space-around;border-bottom:1.5px solid ${C.line}}
.bc{display:flex;flex-direction:column;align-items:center;width:130px;position:relative}
.bar{width:110px;border-radius:12px 12px 0 0}
.bv{font-family:'Archivo';font-weight:900;font-size:46px;letter-spacing:-.03em;margin-bottom:12px}
.bl{position:absolute;bottom:-34px;font-family:'JetBrains Mono';font-weight:700;font-size:13px;letter-spacing:.14em;color:${C.muted};text-transform:uppercase}
.gap{position:absolute;left:64px;top:478px;font-family:'JetBrains Mono';font-weight:700;font-size:16px;letter-spacing:.14em;text-transform:uppercase;color:${C.text}}
.gap span{color:${A}}
.foot{height:104px;padding:0 64px}.url{font-size:16px}.cta{font-size:19px;padding:14px 24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="top"><div class="eyebrow">— Crypto basics · CPI day</div>
<div class="h">Markets trade<br><span class="m">the surprise</span></div>
<p class="body">A high inflation number that <b>matches the forecast</b> is already in the price.</p></div>
<div class="gap">Gap vs forecast: <span>0.0 pts</span></div>
<div class="card chart"><div class="lab">US CPI · Nov 2026 · year over year</div>
<div class="bars">${bar('Forecast','3.7%',C.muted,200)}${bar('Actual','3.7%',A,200)}</div></div>
<div class="foot"><div class="fl">${logo(40)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// IG 1080x1080 — COLOUR BLOCK
const chain = [['01','Hotter than forecast'],['02','Fewer or later rate cuts priced in'],['03','Yields and the dollar firm'],['04','Crypto tends to feel it']];
const IG = base(1080, 1080, ACSS + `
.gm{width:640px;height:640px;right:-160px;top:-200px}.gp{width:560px;height:560px;left:-200px;bottom:-220px}
.block{position:absolute;left:0;right:0;top:0;height:430px;background:${A};padding:78px 84px}
.block .eyebrow{color:${C.bg};font-size:22px}
.block .h{color:${C.bg};font-size:96px;margin-top:24px}
.list{position:absolute;left:84px;right:84px;top:480px}
.r{display:flex;align-items:center;gap:28px;padding:20px 0;border-bottom:1.5px solid ${C.line}}
.r:last-child{border-bottom:none}
.r .n{font-family:'JetBrains Mono';font-weight:700;font-size:24px;letter-spacing:.12em;color:${A}}
.r .t{font-size:31px;font-weight:600;color:${C.text}}
.body{position:absolute;left:84px;right:84px;top:850px;font-size:23px}
.foot{height:132px;padding:0 84px}.url{font-size:20px}.cta{font-size:24px;padding:18px 28px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="block"><div class="eyebrow">— How CPI reaches crypto</div>
<div class="h">It's not the number.<br>It's the gap.</div></div>
<div class="list">${chain.map(([n,t]) => `<div class="r"><span class="n">${n}</span><span class="t">${t}</span></div>`).join('')}</div>
<p class="body">Cooler than forecast works the other way. <b>A tendency, not a rule.</b></p>
<div class="foot"><div class="fl">${logo(48)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// TikTok 1080x1920 — CLASSIC, animated (word-by-word headline, staggered card rows). Safe zone x130-950, y250-1480; lower half left of x850.
const TT = (t) => {
  const a = (s, d=0.5) => Math.max(0, Math.min(1, (t - s) / d));
  const st = (s) => { const p = a(s), e = 1 - Math.pow(1 - p, 3); return `opacity:${p};transform:translateY(${(1-e)*40}px)`; };
  const words = ['Crypto', 'on', 'CPI', 'day:', 'watch', 'the', 'gap'];
  const hw = words.map((w, i) => `<span class="${i>=4?'m':''}" style="opacity:${a(0.4 + i*0.2, 0.3)}">${w}</span>`).join(' ');
  return base(1080, 1920, ACSS + `
.gm{width:820px;height:820px;right:-240px;top:-200px}.gp{width:760px;height:760px;left:-260px;bottom:-160px}
.s{position:absolute;left:130px;top:276px;width:810px}
.eyebrow{font-size:26px}.h{font-size:120px;margin-top:26px}
.body{font-size:34px;margin-top:36px}
.low{position:absolute;left:130px;top:960px;width:700px}
.card{padding:16px 34px}
.row{display:flex;gap:22px;align-items:baseline;padding:20px 0;font-size:31px;font-weight:600;line-height:1.3;border-bottom:1.5px solid ${C.line}}
.row:last-child{border-bottom:none}
.row .n{font-family:'JetBrains Mono';font-weight:700;font-size:24px;letter-spacing:.1em;color:${A}}
.cta{display:inline-block;font-size:30px;padding:20px 30px;margin-top:28px}
.fl{margin-top:24px}.url{font-size:24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="s"><div style="${st(0)}" class="eyebrow">— Crypto basics · CPI</div>
<div class="h">${hw}</div>
<p class="body" style="${st(2.2)}">Not the number. <b>The gap to the forecast.</b></p></div>
<div class="low"><div class="card">
<div class="row" style="${st(3.4)}"><span class="n">01</span><span>Know the forecast first</span></div>
<div class="row" style="${st(4.2)}"><span class="n">02</span><span>Hotter: rate cuts get priced out</span></div>
<div class="row" style="${st(5.0)}"><span class="n">03</span><span>Crypto trades 24/7, it reacts first</span></div></div>
<div style="${st(6.2)}"><span class="cta">Join the free Discord</span><div class="fl">${logo(44)}<span class="url">MINTSCRIPT.IO</span></div></div></div></body></html>`;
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
