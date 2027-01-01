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

// 2027-01-01 evening — PROMO SET: one ZEC alert, one desk member's closed trade (1×), start to finish. Grade left off: alert says B, Journal card says A (from claude/promo-facts.md, 2027-01-01 line). Lead accent PURPLE; win numbers mint (semantic).
// Layouts: X = quote card (result card + plan rows), IG = explainer steps (entry / stop / close), TikTok = day sheet (trade rows; reused, only quote card and explainer steps were unused in the last 2 sets).
// TikTok: hook static from frame 1; rows slide in from t=0.15 staggered (real figures only, no count-up); result pops in at 2.6s; word-by-word line from 3.6s; disclaimer 4.8s; CTA 5.5s.
const PU = '#A98EFA', MT = C.mint;
const glow = `.gm{background:rgba(169,142,250,.16)}.gp{background:rgba(169,142,250,.07)}.eyebrow{color:${PU}}.h .m{color:${PU}}.num{color:${MT}}`;
const DISC = 'One desk member\'s trade on one alert, opened Dec 30, closed Jan 1. Not a track record. Past results don\'t guarantee future results.';

// X 1200x675 — QUOTE CARD
const X = base(1200, 675, glow + `
.gm{width:520px;height:520px;right:-140px;top:-180px}.gp{width:460px;height:460px;left:-160px;bottom:-220px}
.eyebrow{position:absolute;left:64px;top:50px;font-size:17px}
.card{position:absolute;left:64px;top:96px;width:520px;height:390px;padding:32px 36px;border-color:${PU}}
.pills{display:flex;gap:10px}.pill{font-size:15px;padding:7px 14px;color:${C.muted}}.pill.l{color:${MT}}.pill.g{color:${PU}}
.tk{font-family:'Archivo';font-weight:900;font-size:46px;margin-top:22px;letter-spacing:-.01em}
.num{font-size:112px;margin-top:14px}
.rr{font-family:'JetBrains Mono';font-weight:700;font-size:30px;color:${PU};margin-top:14px}
.rr span{font-size:16px;color:${C.muted};letter-spacing:.14em;margin-left:10px}
.r{position:absolute;left:630px;right:64px;top:96px}
.h{font-size:50px}
.row{display:flex;justify-content:space-between;align-items:baseline;border-bottom:1.5px solid ${C.line};padding:15px 0}
.row:first-of-type{margin-top:20px}
.lab{font-size:15px}.v{font-family:'Archivo';font-weight:900;font-size:32px;letter-spacing:-.02em}
.cap{font-size:14px;color:${C.muted};position:absolute;left:64px;right:64px;top:508px;line-height:1.45}
.foot{height:100px;padding:0 64px}.url{font-size:16px}.cta{font-size:19px;padding:14px 24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="eyebrow">— Crypto · One closed trade</div>
<div class="card"><div class="pills"><span class="pill l">Long</span><span class="pill">1×</span><span class="pill g">Member trade</span></div>
<div class="tk">ZEC · Perpetual</div><div class="num">+8.45%</div><div class="rr">+0.95R<span>REALIZED</span></div></div>
<div class="r"><div class="h">The plan came<br><span class="m">before the entry</span></div>
<div class="row"><span class="lab">Entry</span><span class="v">$946.54</span></div>
<div class="row"><span class="lab">Stop, set first</span><span class="v">$863.71</span></div>
<div class="row"><span class="lab">Closed</span><span class="v">$1,027</span></div></div>
<p class="cap">${DISC}</p>
<div class="foot"><div class="fl">${logo(38)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// IG 1080x1080 — EXPLAINER STEPS
const steps = [['Entry', '$946.54', 'Long ZEC at 1×, from the alert.'], ['Stop', '$863.71', 'Set before the entry: where the idea is wrong.'], ['Closed', '$1,027', '<b style="color:' + MT + '">+8.45%</b> · <b style="color:' + PU + '">+0.95R</b>']];
const IG = base(1080, 1080, glow + `
.gm{width:640px;height:640px;right:-160px;top:-200px}.gp{width:560px;height:560px;left:-200px;bottom:-220px}
.w{position:absolute;left:84px;right:84px;top:72px}
.eyebrow{font-size:22px}.h{font-size:80px;margin-top:18px}
.card{display:flex;align-items:center;gap:30px;padding:24px 32px;margin-top:20px}
.card:first-of-type{margin-top:34px}.card.last{border-color:${PU}}
.n1{font-family:'Archivo';font-weight:900;font-size:56px;letter-spacing:-.04em;color:${PU};width:80px}
.t{flex:1}.lab{font-size:19px}.body{font-size:23px;margin-top:4px}
.v{font-family:'Archivo';font-weight:900;font-size:50px;letter-spacing:-.02em}
.cap{font-size:19px;color:${C.muted};margin-top:24px;line-height:1.45}
.foot{height:132px;padding:0 84px}.url{font-size:20px}.cta{font-size:24px;padding:18px 28px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="w"><div class="eyebrow">— Crypto · One closed trade</div>
<div class="h">One ZEC trade,<br><span class="m">start to finish</span></div>
${steps.map((s, i) => `<div class="card${i === 2 ? ' last' : ''}"><div class="n1">0${i+1}</div><div class="t"><div class="lab">${s[0]}</div><p class="body">${s[2]}</p></div><div class="v">${s[1]}</div></div>`).join('')}
<p class="cap">${DISC} Crypto trading carries risk.</p></div>
<div class="foot"><div class="fl">${logo(48)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// TikTok 1080x1920 — DAY SHEET (trade rows). Safe zone x130-950, y250-1480; lower half (y>960) left of x850.
const TT = (t) => {
  const a = (s, d=0.5) => Math.max(0, Math.min(1, (t - s) / d));
  const ease = (p) => 1 - Math.pow(1 - p, 3);
  const fmt = (v, dp) => '$' + v.toLocaleString('en-US', { minimumFractionDigits: dp, maximumFractionDigits: dp });
  const rows = [['Entry · long', 946.54, 2], ['Stop · set first', 863.71, 2], ['Closed', 1027, 0]];
  const words = 'The stop was set before the entry.'.split(' ');
  const sec = words.map((w, i) => `<span style="opacity:${a(3.6 + i*0.14, 0.25)}">${w}</span>`).join(' ');
  const res = ease(a(2.6, 0.9)), cta = a(5.5, 0.4);
  return base(1080, 1920, glow + `
.gm{width:820px;height:820px;right:-240px;top:-200px}.gp{width:760px;height:760px;left:-260px;bottom:-160px}
.s{position:absolute;left:130px;top:262px;width:820px}
.eyebrow{font-size:24px}.h{font-size:82px;margin-top:18px;white-space:nowrap}
.rw{display:flex;justify-content:space-between;align-items:baseline;width:716px;border-bottom:1.5px solid ${C.line};padding:28px 0}
.rw:first-of-type{margin-top:40px}
.lab{font-size:25px}.v{font-family:'Archivo';font-weight:900;font-size:62px;letter-spacing:-.02em}
.res{display:flex;align-items:baseline;gap:28px;margin-top:26px;width:716px}
.num{font-size:112px}.rr{font-family:'JetBrains Mono';font-weight:700;font-size:44px;color:${PU}}
.sec{font-size:40px;font-weight:600;color:${C.text};margin-top:22px;width:700px;line-height:1.3}
.cap{font-size:24px;color:${C.muted};margin-top:24px;width:700px;line-height:1.45}
.bot{display:flex;align-items:center;gap:26px;margin-top:28px;width:700px}
.cta{display:inline-block;font-size:27px;padding:17px 24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="s"><div class="eyebrow">— Crypto · One closed trade · Dec 30 – Jan 1</div>
<div class="h">One ZEC trade:<br>+8.45%.<br><span class="m">Here's the plan.</span></div>
${rows.map(([l, v, dp], i) => { const p = ease(a(0.15 + i*0.6, 0.6)); return `<div class="rw" style="opacity:${Math.min(1, a(0.15 + i*0.6, 0.2))};transform:translateX(${(1-p)*-50}px)"><span class="lab">${l}</span><span class="v">${fmt(v, dp)}</span></div>`; }).join('')}
<div class="res" style="opacity:${Math.min(1, a(2.6, 0.2))};transform:scale(${0.8+0.2*res});transform-origin:left center"><span class="num">+8.45%</span><span class="rr" style="opacity:${a(3.0,0.3)}">+0.95R</span></div>
<p class="sec">${sec}</p>
<p class="cap" style="opacity:${a(4.8,0.4)}">One member's trade, not a track record. Past results don't guarantee future results. Crypto trading carries risk.</p>
<div class="bot" style="opacity:${cta};transform:translateY(${(1-ease(cta))*30}px)"><span class="cta">Join the free Discord</span>${logo(42)}</div></div></body></html>`;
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
