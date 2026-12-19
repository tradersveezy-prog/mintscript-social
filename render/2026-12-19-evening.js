// MintScript renderer (2026-12-19 evening). Usage: node render.js OUTDIR [LOGO_PNG_ALREADY_KEYED]. Outputs final files (X 2400x1350, IG 1080, TikTok mp4).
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

// 2026-12-19 evening — WEEKLY RECAP (category b): BTC is about 1% below Monday's weekly open (~$47.6K) but fell ~11% to ~$42.5K

// 2026-12-19 evening — MARKET DATA DEEP-DIVE (category d): total stablecoin supply ~ $280B (mid-Dec 2026).
// Lesson: stablecoin supply isn't all "sidelined cash"; watch the change and where it sits, not the level. Format: short guide.
// Lead accent AMBER (#F4A823); CTA stays mint. No sources on graphics.
// Layouts: X = big number, IG = explainer steps, TikTok = day sheet (word-by-word headline + count-up + staggered rows).
const A = '#F4A823';

// X 1200x675 — BIG NUMBER
const X = base(1200, 675, `
.gm{width:560px;height:560px;left:-140px;top:-180px;background:rgba(244,168,35,.13)}.gp{width:460px;height:460px;right:-160px;bottom:-200px}
.l{position:absolute;left:64px;top:62px;width:600px}
.eyebrow{font-size:17px;color:${A}}
.num{font-size:150px;color:${A};margin-top:84px}
.lab{font-size:17px;margin-top:22px}
.r{position:absolute;left:700px;top:118px;width:440px}
.h{font-size:58px}.h .m{color:${A}}
.body{font-size:21px;margin-top:26px}
.foot{height:104px;padding:0 64px}.url{font-size:16px}.cta{font-size:19px;padding:14px 24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="l"><div class="eyebrow">— Crypto market data · stablecoins</div>
<div class="num">~$280B</div><div class="lab">Total stablecoin supply, mid-December</div></div>
<div class="r"><div class="h">It's not all<br><span class="m">sidelined<br>cash.</span></div>
<p class="body">Much of it is already working as collateral, trading capital and dollar savings. <b>Watch the change and where it sits, not the size.</b></p></div>
<div class="foot"><div class="fl">${logo(40)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// IG 1080x1080 — EXPLAINER STEPS
const steps = [
  ['It\'s not all waiting to buy', 'Much of it already works as collateral, in DeFi and as dollar savings.'],
  ['Watch the change, not the level', 'Growing supply means new dollars coming in. Shrinking means dollars leaving.'],
  ['Check where it sits', 'Stablecoins moving onto exchanges are closer to being spent.'],
  ['Use it as context', 'It describes the backdrop. It doesn\'t time a move.'],
];
const IG = base(1080, 1080, `
.gm{width:640px;height:640px;right:-180px;top:-220px;background:rgba(244,168,35,.13)}.gp{width:560px;height:560px;left:-200px;bottom:-220px}
.w{position:absolute;left:84px;right:84px;top:76px}
.eyebrow{font-size:22px;color:${A}}.h{font-size:88px;margin-top:22px}.h .m{color:${A}}
.card{display:flex;align-items:center;gap:28px;padding:20px 30px;height:122px;margin-top:16px}
.card:first-of-type{margin-top:36px}
.n1{font-family:'Archivo';font-weight:900;font-size:56px;letter-spacing:-.04em;color:${A};width:76px;flex:none}
.t{font-size:22px;color:${C.muted};line-height:1.4}.t b{display:block;color:${C.text};font-weight:600;font-size:26px;margin-bottom:2px}
.foot{height:132px;padding:0 84px}.url{font-size:20px}.cta{font-size:24px;padding:18px 28px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="w"><div class="eyebrow">— Crypto market data · ~$280B in stablecoins</div>
<div class="h">How to read<br><span class="m">stablecoin supply</span></div>
${steps.map((s, i) => `<div class="card"><div class="n1">0${i + 1}</div><p class="t"><b>${s[0]}</b>${s[1]}</p></div>`).join('')}
</div>
<div class="foot"><div class="fl">${logo(48)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// TikTok 1080x1920 — DAY SHEET style, word-by-word headline + count-up + staggered rows. Safe zone x130-950, y250-1480; lower half left of x850.
const TT = (t) => {
  const a = (s, d = 0.45) => Math.max(0, Math.min(1, (t - s) / d));
  const st = (s) => { const p = a(s), e = 1 - Math.pow(1 - p, 3); return `opacity:${p};transform:translateX(${(1 - e) * -40}px)`; };
  const hw = (i, w) => `<span style="opacity:${a(0.3 + i * 0.2, 0.25)}">${w}</span>`;
  const head = `${hw(0, 'Not')} ${hw(1, 'all')} ${hw(2, 'of')} ${hw(3, 'it')}<br><span class="m">${hw(4, 'is')} ${hw(5, 'waiting')}<br>${hw(6, 'to')} ${hw(7, 'buy')}</span>`;
  const e = 1 - Math.pow(1 - a(1.9, 1.4), 3), n = Math.round(e * 280);
  const rows = [['Level', 'Tells you little alone'], ['Change', 'Dollars coming in or out'], ['Where', 'On exchanges = easier to spend']];
  return base(1080, 1920, `
.gm{width:820px;height:820px;right:-240px;top:-200px;background:rgba(244,168,35,.14)}.gp{width:760px;height:760px;left:-260px;bottom:-160px}
.s{position:absolute;left:130px;top:270px;width:720px}
.eyebrow{font-size:26px;color:${A}}.h{font-size:96px;margin-top:24px}.h .m{color:${A}}
.card{margin-top:34px;padding:24px 34px}
.lab{font-size:22px}.num{font-size:150px;margin-top:4px;color:${A}}
.row{display:flex;align-items:center;gap:22px;margin-top:14px;padding:16px 26px;background:${C.card};border:1.5px solid ${C.line};border-radius:18px}
.row:first-of-type{margin-top:26px}
.pill{font-size:20px;padding:6px 14px;color:${A};width:150px;text-align:center;flex:none}
.body{font-size:28px}.body b{color:${C.text}}
.cta{display:inline-block;font-size:28px;padding:18px 28px;margin-top:28px}
.fl{margin-top:24px}.url{font-size:22px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="s"><div style="opacity:${a(0)}" class="eyebrow">— Crypto stablecoins</div>
<div class="h">${head}</div>
<div class="card" style="${st(1.7)}"><div class="lab">Total stablecoin supply</div><div class="num">~$${n}B</div></div>
${rows.map((r, i) => `<div class="row" style="${st(3.8 + i * 0.6)}"><span class="pill">${r[0]}</span><p class="body"><b>${r[1]}</b></p></div>`).join('')}
<div style="${st(6.0)}"><span class="cta">Join the free Discord</span><div class="fl">${logo(42)}<span class="url">MINTSCRIPT.IO</span></div></div></div></body></html>`;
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
