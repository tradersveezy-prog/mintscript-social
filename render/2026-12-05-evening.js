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
const A = C.blue;
const base = (w, h, css) => `<!doctype html><html><head><meta charset="utf-8"><style>${FONTS}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:${w}px;height:${h}px;background:${C.bg};overflow:hidden;color:${C.text};font-family:'Inter',sans-serif;position:relative}
.lines{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.028) 1px,transparent 1px);background-size:100% 80px}
.gm,.gp{position:absolute;border-radius:50%;filter:blur(90px)}
.gm{background:rgba(92,152,249,.18)}.gp{background:rgba(92,152,249,.08)}
.eyebrow{font-family:'JetBrains Mono';font-weight:700;text-transform:uppercase;letter-spacing:.16em;color:${A}}
.h{font-family:'Archivo';font-weight:900;text-transform:uppercase;line-height:.92;letter-spacing:-.01em}
.h .m{color:${A}}
.num{font-family:'Archivo';font-weight:900;letter-spacing:-.04em;line-height:.9;color:${A}}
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

// 2026-12-05 evening — explainer (category e): why crypto weekends trade thinner.
// Lead accent BLUE (#5C98F9); CTA stays mint. No price numbers.
// Layouts: X = explainer steps, IG = classic (no sticker: it would add a third accent), TikTok = split comparison (word-by-word headline + staggered reveal).

const FOOT = (h, fs, pad, cs, cp) => `<div class="foot" style="height:${h}px;padding:0 ${pad}px"><div class="fl">${logo(fs)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta" style="font-size:${cs}px;padding:${cp}">Join the free Discord</span></div>`;
const SRC = 'Sources: Kaiko via The Block, Bloomberg';

// X 1200x675 — EXPLAINER STEPS
const steps = [
  ['Crypto never closes', 'BTC and ETH trade every hour of every day, <b>Saturdays and Sundays included.</b>'],
  ['A lot of the market does', 'US spot BTC ETFs trade only while the US stock market is open, <b>Monday to Friday.</b>'],
  ['Fewer orders on the books', 'With less volume, <b>the same size order can move price further.</b>'],
];
const X = base(1200, 675, `
.gm{width:520px;height:520px;right:-140px;top:-180px}.gp{width:460px;height:460px;left:-160px;bottom:-220px}
.top{position:absolute;left:64px;top:56px;right:64px}
.eyebrow{font-size:16px}.h{font-size:62px;margin-top:16px}
.grid{position:absolute;left:64px;right:64px;top:232px;display:flex;gap:22px}
.card{flex:1;padding:26px 26px 24px;height:268px;position:relative;overflow:hidden}
.card:before{content:'';position:absolute;left:0;top:0;right:0;height:5px;background:${A}}
.n1{font-family:'Archivo';font-weight:900;font-size:58px;line-height:1;color:${A};letter-spacing:-.04em}
.t{font-family:'Inter';font-weight:600;font-size:22px;color:${C.text};margin-top:12px;line-height:1.25}
.body{font-size:18px;margin-top:10px}
.lab{position:absolute;right:64px;top:64px;font-size:13px}
.url{font-size:15px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="top"><div class="eyebrow">— Crypto explainer</div><div class="h">Why weekends<br><span class="m">trade thinner</span></div></div>
<div class="lab">${SRC}</div>
<div class="grid">${steps.map((s,i)=>`<div class="card"><div class="n1">0${i+1}</div><div class="t">${s[0]}</div><p class="body">${s[1]}</p></div>`).join('')}</div>
${FOOT(104, 38, 64, 19, '14px 24px')}</body></html>`;

// IG 1080x1080 — CLASSIC (headline, card, body)
const IG = base(1080, 1080, `
.gm{width:640px;height:640px;right:-180px;top:-220px}.gp{width:560px;height:560px;left:-200px;bottom:-240px}
.w{position:absolute;left:84px;right:84px;top:84px}
.eyebrow{font-size:22px}.h{font-size:92px;margin-top:24px}
.card{margin-top:44px;padding:30px 34px;display:flex;gap:28px}
.cell{flex:1}.cell+.cell{border-left:1.5px solid ${C.line};padding-left:28px}
.lab{font-size:18px}.v{font-family:'Archivo';font-weight:900;text-transform:uppercase;font-size:44px;letter-spacing:-.01em;line-height:1;margin-top:14px}
.body{font-size:27px;margin-top:38px}
.src{font-size:16px;margin-top:22px}
.url{font-size:20px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="w"><div class="eyebrow">— Crypto explainer</div>
<div class="h">Weekend volume<br>has been<br><span class="m">shrinking</span></div>
<div class="card"><div class="cell"><div class="lab">Crypto markets</div><div class="v">Open 7 days</div></div><div class="cell"><div class="lab">US spot BTC ETFs</div><div class="v" style="color:${A}">Mon to Fri</div></div></div>
<p class="body">Since spot ETFs arrived, <b>a smaller share of BTC volume trades on weekends</b>, research from Kaiko shows.</p>
<div class="lab src">${SRC}</div></div>
${FOOT(132, 48, 84, 24, '18px 28px')}</body></html>`;

// TikTok 1080x1920 — SPLIT COMPARISON. Safe zone x130-950, y250-1480; lower half (y>960) left of x850.
const TT = (t) => {
  const a = (s, d=0.5) => Math.max(0, Math.min(1, (t - s) / d));
  const st = (s, dx=0, dy=40) => { const p = a(s), e = 1 - Math.pow(1 - p, 3); return `opacity:${p};transform:translate(${(1-e)*dx}px,${(1-e)*dy}px)`; };
  const words = ['Why','crypto','trades','thinner','<span class="m">on</span>','<span class="m">weekends</span>'];
  const hw = words.map((w,i)=>`<span style="display:inline-block;${st(0.4+i*0.22,0,30)}">${w}</span>`);
  return base(1080, 1920, `
.gm{width:820px;height:820px;right:-260px;top:-220px}.gp{width:760px;height:760px;left:-280px;bottom:-180px}
.s{position:absolute;left:130px;top:270px;width:820px}
.eyebrow{font-size:26px}.h{font-size:76px;margin-top:24px;word-spacing:.08em}
.split{display:flex;gap:20px;margin-top:52px}
.card{flex:1;padding:28px 26px;height:236px}
.card.b{border-color:${A};box-shadow:0 0 0 1.5px ${A} inset,0 30px 80px rgba(0,0,0,.55)}
.lab{font-size:22px}.t{font-family:'Archivo';font-weight:900;text-transform:uppercase;font-size:44px;line-height:1;margin-top:20px}
.row{font-size:25px;color:${C.muted};margin-top:14px;line-height:1.35}.row b{color:${C.text};font-weight:600}
.lower{position:absolute;left:130px;top:1000px;width:700px}
.body{font-size:34px}
.cta{display:inline-block;font-size:30px;padding:20px 30px;margin-top:36px}
.fl{margin-top:32px}.url{font-size:24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="s"><div style="${st(0)}" class="eyebrow">— Crypto explainer</div>
<div class="h">${hw[0]} ${hw[1]}<br>${hw[2]} ${hw[3]}<br>${hw[4]} ${hw[5]}</div>
<div class="split"><div class="card" style="${st(2.4,-60,0)}"><div class="lab">Mon to Fri</div><div class="t">Weekdays</div><div class="row">Crypto trades.<br><b>US spot BTC ETFs trade.</b></div></div>
<div class="card b" style="${st(3.2,60,0)}"><div class="lab" style="color:${A}">Sat and Sun</div><div class="t" style="color:${A}">Weekends</div><div class="row">Crypto trades.<br><b>ETFs are closed.</b></div></div></div></div>
<div class="lower"><p class="body" style="${st(4.4)}">Less volume means fewer orders on the books, so <b>the same size order can move price further.</b></p>
<div style="${st(5.8)}"><span class="cta">Join the free Discord</span><div class="fl">${logo(44)}<span class="url">MINTSCRIPT.IO</span></div></div></div></body></html>`;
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
