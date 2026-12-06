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

// 2026-12-06 evening — market data deep-dive (category d): open interest, read next to price. Format: short guide.
// Lead accent AMBER (#F4A823); CTA stays mint. No sources on graphics. IG numbers are a labelled illustration, not market data.
// Layouts: X = classic (headline + card, no sticker) holding a 2x2 price/OI grid, IG = big number (dollar-OI trap),
// TikTok = day sheet (four scenario rows slide in from the left one by one; motion: horizontal staggered reveal + accent bars drawing in).
const A = '#F4A823';
const arr = (up, s = 22, col = A) => `<svg width="${s}" height="${s}" viewBox="0 0 10 10" style="display:inline-block;vertical-align:middle"><path d="${up ? 'M5 1 L9.5 8.5 L0.5 8.5 Z' : 'M5 9 L9.5 1.5 L0.5 1.5 Z'}" fill="${col}"/></svg>`;
const ACSS = `.eyebrow{color:${A}}.h .m{color:${A}}.gm{background:rgba(244,168,35,.15)}`;
const pair = (p, o, s) => `<span class="pp">PRICE ${arr(p, s)}</span><span class="pp">OI ${arr(o, s)}</span>`;
const CASES = [[1,1,'New positions opening','Fresh money behind the move'],[1,0,'Shorts closing','Can fade once the covering is done'],[0,1,'New positions, often shorts','Pressing the move lower'],[0,0,'Longs closing or liquidated','Leverage coming out']];

// X 1200x675 — CLASSIC: headline + card. Card holds a 2x2 price/OI grid.
const X = base(1200, 675, ACSS + `
.gm{width:520px;height:520px;right:-120px;top:-160px}.gp{width:460px;height:460px;left:-160px;bottom:-200px}
.l{position:absolute;left:64px;top:70px;width:520px}
.eyebrow{font-size:17px}.h{font-size:66px;margin-top:22px}
.body{font-size:21px;margin-top:26px;width:500px}
.card{position:absolute;right:56px;top:56px;width:560px;height:448px;padding:22px;display:grid;grid-template-columns:1fr 1fr;gap:14px}
.cell{background:${C.card2};border:1.5px solid ${C.line};border-radius:18px;padding:20px 20px}
.pp{font-family:'JetBrains Mono';font-weight:700;font-size:15px;letter-spacing:.12em;color:${C.text};margin-right:14px}
.t{font-family:'Inter';font-weight:600;font-size:20px;line-height:1.25;margin-top:18px;color:${C.text}}
.lab{font-size:15px;margin-top:10px;line-height:1.4;text-transform:none;letter-spacing:.02em;font-family:'Inter';font-weight:400}
.foot{height:104px;padding:0 64px}.url{font-size:16px}.cta{font-size:19px;padding:14px 24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="l"><div class="eyebrow">— Crypto data · Open interest</div>
<div class="h">Price shows<br>the move. <span class="m">OI shows<br>what drove it</span></div>
<p class="body">Open interest is the number of futures positions still open. <b>Read it next to price, not on its own.</b></p></div>
<div class="card">${CASES.map(([p,o,t,d]) => `<div class="cell"><div>${pair(p,o,16)}</div><div class="t">${t}</div><div class="lab">${d}</div></div>`).join('')}</div>
<div class="foot"><div class="fl">${logo(40)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// IG 1080x1080 — BIG NUMBER: same 100 BTC open, dollar OI falls 33% when price falls.
const IG = base(1080, 1080, ACSS + `
.gm{width:640px;height:640px;right:-160px;top:-200px}.gp{width:560px;height:560px;left:-200px;bottom:-220px}
.w{position:absolute;left:84px;right:84px;top:80px}
.eyebrow{font-size:22px}.h{font-size:84px;margin-top:24px}
.row{display:flex;align-items:stretch;gap:28px;margin-top:40px}
.card{padding:28px 32px}
.c1{width:400px}.c2{flex:1;border-color:${A}}
.lab{font-size:18px}
.v{font-family:'Archivo';font-weight:900;font-size:52px;letter-spacing:-.03em;line-height:1;margin-top:10px}
.sep{height:1.5px;background:${C.line};margin:20px 0}
.num{font-size:190px;color:${A};margin-top:6px}
.cap{font-family:'Inter';font-weight:600;font-size:24px;color:${C.text};margin-top:8px}
.body{font-size:26px;margin-top:34px}
.tag{position:absolute;right:84px;top:88px;font-family:'JetBrains Mono';font-weight:700;font-size:16px;letter-spacing:.14em;color:${C.muted};border:1.5px solid ${C.line};border-radius:999px;padding:8px 14px}
.foot{height:132px;padding:0 84px}.url{font-size:20px}.cta{font-size:24px;padding:18px 28px}
`) + `<div class="gm"></div><div class="gp"></div><span class="tag">ILLUSTRATION</span>
<div class="w"><div class="eyebrow">— Crypto data · Open interest</div>
<div class="h">OI can drop with<br>nobody <span class="m">leaving</span></div>
<div class="row"><div class="card c1"><div class="lab">100 BTC open at $61,000</div><div class="v">$6.1M</div><div class="sep"></div><div class="lab">Same 100 BTC at $41,000</div><div class="v">$4.1M</div></div>
<div class="card c2"><div class="lab">Open interest in dollars</div><div class="num">−33%</div><div class="cap">Positions closed: zero</div></div></div>
<p class="body">Open interest is usually quoted in dollars, so it falls when price falls. <b>Check it in coin terms before you decide traders left.</b></p></div>
<div class="foot"><div class="fl">${logo(48)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// TikTok 1080x1920 — DAY SHEET: four scenario rows slide in from the left one by one (horizontal staggered reveal).
// Safe zone x130-950, y250-1480; lower half (y>960) left of x850.
const TT = (t) => {
  const a = (s, d = 0.45) => Math.max(0, Math.min(1, (t - s) / d));
  const sl = (s) => { const p = a(s), e = 1 - Math.pow(1 - p, 3); return `opacity:${p};transform:translateX(${(1 - e) * -90}px)`; };
  const bar = (s) => `transform:scaleX(${1 - Math.pow(1 - a(s, 0.6), 3)});transform-origin:left`;
  return base(1080, 1920, ACSS + `
.gm{width:820px;height:820px;right:-240px;top:-200px}.gp{width:760px;height:760px;left:-260px;bottom:-160px}
.s{position:absolute;left:130px;top:270px;width:800px}
.eyebrow{font-size:26px}.h{font-size:96px;margin-top:24px}
.rows{margin-top:44px;width:700px}
.row{display:flex;align-items:center;gap:24px;padding:22px 0;border-top:1.5px solid ${C.line}}
.ab{width:6px;align-self:stretch;background:${A};border-radius:3px}
.pp{display:block;font-family:'JetBrains Mono';font-weight:700;font-size:20px;letter-spacing:.12em;color:${C.text};line-height:1.6}
.t{font-family:'Inter';font-weight:600;font-size:32px;line-height:1.2;color:${C.text}}
.lab{font-size:22px;margin-top:6px;text-transform:none;letter-spacing:.02em;font-family:'Inter';font-weight:400}
.k{width:150px;flex:none}
.cta{display:inline-block;font-size:30px;padding:20px 30px;margin-top:40px}
.fl{margin-top:30px}.url{font-size:24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="s"><div class="eyebrow" style="${sl(0)}">— Crypto data, explained</div>
<div class="h" style="${sl(0.3)}">Same chart,<br><span class="m">four stories</span></div>
<div class="rows">${CASES.map(([p,o,tt,d], i) => `<div class="row" style="${sl(1.6 + i * 1.0)}"><div class="ab" style="${bar(1.7 + i * 1.0)}"></div><div class="k"><span class="pp">PRICE ${arr(p, 20)}</span><span class="pp">OI&nbsp;&nbsp;&nbsp; ${arr(o, 20)}</span></div><div><div class="t">${tt}</div><div class="lab">${d}</div></div></div>`).join('')}</div>
<div style="${sl(6.0)};width:700px"><span class="cta">Join the free Discord</span><div class="fl">${logo(44)}<span class="url">MINTSCRIPT.IO</span></div></div></div></body></html>`;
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
