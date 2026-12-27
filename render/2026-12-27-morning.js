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

// 2026-12-27 morning — explainer (e): why weekends and holidays trade thinner (short and useful). Lead accent AMBER.
// Layouts: X = classic (headline, body, fact card), IG = big number (5/7 days spot ETFs trade), TikTok = day sheet (Mon–Sun tiles) with line-by-line headline slide, staggered tile pop and row reveal.
const AM = C.amber;
const glow = `.gm{background:rgba(244,168,35,.15)}.gp{background:rgba(244,168,35,.07)}.eyebrow{color:${AM}}.h .m{color:${AM}}.num{color:${AM}}`;

// X 1200x675 — CLASSIC
const X = base(1200, 675, glow + `
.gm{width:560px;height:560px;right:-140px;top:-200px}.gp{width:460px;height:460px;left:-160px;bottom:-200px}
.w{position:absolute;left:64px;right:64px;top:58px}
.eyebrow{font-size:17px}.h{font-size:74px;margin-top:22px}
.row2{display:flex;gap:40px;margin-top:34px;align-items:flex-start}
.body{font-size:22px;width:560px}
.card{width:470px;padding:28px 32px}
.lab{font-size:15px}.v{font-family:'Inter';font-weight:600;font-size:27px;margin-top:12px;line-height:1.3}
.foot{height:104px;padding:0 64px}.url{font-size:16px}.cta{font-size:19px;padding:14px 24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="w"><div class="eyebrow">— Crypto education · Weekend liquidity</div>
<div class="h">Crypto trades 24/7.<br><span class="m">Liquidity doesn't.</span></div>
<div class="row2"><p class="body">On weekends and holidays, spot ETFs are shut and many trading desks are offline. <b>Thinner order books mean the same order moves price further.</b></p>
<div class="card"><div class="lab">A weekend or holiday move</div><div class="v">Treat it as a question. <span style="color:${AM}">Let weekday volume answer it.</span></div></div></div></div>
<div class="foot"><div class="fl">${logo(40)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// IG 1080x1080 — BIG NUMBER
const IG = base(1080, 1080, glow + `
.gm{width:640px;height:640px;right:-160px;top:-200px}.gp{width:560px;height:560px;left:-200px;bottom:-220px}
.w{position:absolute;left:84px;right:84px;top:76px}
.eyebrow{font-size:22px}
.big{display:flex;align-items:flex-end;gap:36px;margin-top:20px}
.num{font-size:330px}.num .s{color:${C.muted};font-size:150px;letter-spacing:-.02em}
.cap{font-size:30px;color:${C.muted};line-height:1.35;padding-bottom:36px;width:340px}.cap b{color:${C.text};font-weight:600}
.h{font-size:84px;margin-top:26px}
.body{font-size:26px;margin-top:24px}
.foot{height:132px;padding:0 84px}.url{font-size:20px}.cta{font-size:24px;padding:18px 28px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="w"><div class="eyebrow">— Crypto education · Weekends</div>
<div class="big"><div class="num">5<span class="s">/7</span></div><div class="cap">Days a week <b>spot ETFs trade.</b> Crypto trades all seven.</div></div>
<div class="h">The other two<br>trade <span class="m">thinner.</span></div>
<p class="body">Fewer desks, thinner books: the same order moves price further. <b>Let weekday volume confirm a weekend move.</b></p></div>
<div class="foot"><div class="fl">${logo(48)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// TikTok 1080x1920 — DAY SHEET. Safe zone x130-950, y250-1480; lower half left of x850.
const TT = (t) => {
  const a = (s, d=0.5) => Math.max(0, Math.min(1, (t - s) / d));
  const ez = (p) => 1 - Math.pow(1 - p, 3);
  const st = (s) => { const p = a(s); return `opacity:${p};transform:translateY(${(1-ez(p))*36}px)`; };
  const slide = (s) => { const p = a(s, 0.45); return `opacity:${p};transform:translateX(${(1-ez(p))*-70}px)`; };
  const pop = (s) => { const p = a(s, 0.3); return `opacity:${p};transform:scale(${0.6+0.4*ez(p)})`; };
  const lines = [['Crypto',''],['is 24/7.',''],['Liquidity','m'],["isn't.",'m']];
  const head = lines.map((l,i)=>`<div class="${l[1]}" style="${slide(0.4+i*0.35)}">${l[0]}</div>`).join('');
  const days = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  const thin = a(3.7, 0.4);
  const tiles = days.map((d,i)=>{ const we = i>4; const col = we ? `rgba(244,168,35,${0.12*thin})` : C.card; const bc = we && thin>0 ? AM : C.line;
    return `<div class="tile" style="${pop(2.0+i*0.2)};background:${col};border-color:${bc}"><div class="dn">${d}</div><div class="dt" style="color:${we?AM:C.muted};opacity:${we?thin:1}">${we?'THIN':'ETF'}</div></div>`; }).join('');
  return base(1080, 1920, glow + `
.gm{width:820px;height:820px;right:-240px;top:-200px}.gp{width:760px;height:760px;left:-260px;bottom:-160px}
.s{position:absolute;left:130px;top:280px;width:720px}
.eyebrow{font-size:26px}.h{font-size:100px;margin-top:26px}
.tiles{display:flex;gap:8px;margin-top:44px}
.tile{width:96px;height:124px;border:1.5px solid;border-radius:18px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px}
.dn{font-family:'Inter';font-weight:600;font-size:28px}.dt{font-family:'JetBrains Mono';font-weight:700;font-size:17px;letter-spacing:.1em}
.card{margin-top:30px;padding:6px 32px;width:720px}
.row{display:flex;justify-content:space-between;align-items:center;padding:20px 0;border-bottom:1.5px solid ${C.line}}
.row:last-child{border-bottom:none}
.t{font-family:'Inter';font-weight:600;font-size:30px}.pill{font-size:18px;padding:8px 16px}
.body{font-size:32px;margin-top:28px}
.cta{display:inline-block;font-size:28px;padding:18px 28px;margin-top:26px}
.fl{margin-top:24px}.url{font-size:22px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="s"><div style="${st(0)}" class="eyebrow">— Your crypto week</div>
<div class="h">${head}</div>
<div class="tiles">${tiles}</div>
<div class="card"><div class="row" style="${st(4.4)}"><span class="t">Weekdays</span><span class="pill" style="color:${C.muted}">ETFs open · deeper books</span></div>
<div class="row" style="${st(5.0)}"><span class="t">Weekends, holidays</span><span class="pill" style="color:${AM}">Thinner books</span></div></div>
<p class="body" style="${st(5.8)}">Same order, bigger move. <b>Let weekday volume confirm it.</b></p>
<div style="${st(6.6)}"><span class="cta">Join the free Discord</span><div class="fl">${logo(42)}<span class="url">MINTSCRIPT.IO</span></div></div></div></body></html>`;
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
