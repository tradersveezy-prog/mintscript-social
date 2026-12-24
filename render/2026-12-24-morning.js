// MintScript renderer (2026-12-24 morning). Usage: node render.js OUTDIR [LOGO_PNG_ALREADY_KEYED]. Outputs final files (X 2400x1350, IG 1080, TikTok mp4).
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


// 2026-12-24 morning — Market data deep-dive (d): the Christmas-morning BTC options expiry. Format: short guide.
// Layouts: X = colour block (purple side panel), IG = classic, TikTok = explainer steps (word-by-word headline, staggered steps, count-up).
// Lead accent: PURPLE (#A98EFA); CTA stays mint. No sources on graphics.
const A = '#A98EFA';
const pCss = `.eyebrow{color:${A}}.h .m{color:${A}}.num{color:${A}}
.gm{background:rgba(169,142,250,.15)}.gp{background:rgba(169,142,250,.08)}`;

// X 1200x675 — COLOUR BLOCK layout (full-height purple side panel, dark text)
const X = base(1200, 675, pCss + `
.gm{width:520px;height:520px;right:-180px;top:-220px}.gp{display:none}
.blk{position:absolute;left:0;top:0;width:440px;height:571px;background:${A};padding:52px 48px;color:${C.bg}}
.blk .k{font-family:'JetBrains Mono';font-weight:700;text-transform:uppercase;letter-spacing:.16em;font-size:16px}
.blk .big{font-family:'Archivo';font-weight:900;font-size:122px;letter-spacing:-.04em;line-height:.88;margin-top:26px}
.blk .u{font-family:'Archivo';font-weight:900;font-size:58px;letter-spacing:-.01em;line-height:1;margin-top:6px}
.blk .s{font-family:'Inter';font-size:20px;line-height:1.45;margin-top:34px}
.blk .s b{font-weight:600}
.r{position:absolute;left:500px;right:60px;top:56px}
.eyebrow{font-size:16px}.h{font-size:58px;margin-top:20px}
.body{font-size:21px;margin-top:26px}
.foot{height:104px;padding:0 60px}.url{font-size:16px}.cta{font-size:19px;padding:14px 24px}
`) + `<div class="gm"></div>
<div class="blk"><div class="k">BTC options · Fri 25 Dec</div><div class="big">08:00</div><div class="u">UTC</div>
<p class="s">Settles on a <b>30-minute average</b> of the index, 07:30 to 08:00 UTC.</p></div>
<div class="r"><div class="eyebrow">— Crypto options · Expiry</div>
<div class="h">A big expiry<br>doesn't mean<br><span class="m">a big move</span></div>
<p class="body">One wick in the window doesn't decide it. <b>Max pain is a calculation, not a magnet.</b> Watch the days after.</p></div>
<div class="foot"><div class="fl">${logo(40)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// IG 1080x1080 — CLASSIC layout (headline, fact card, body)
const IG = base(1080, 1080, pCss + `
.gm{width:640px;height:640px;right:-180px;top:-220px}.gp{width:560px;height:560px;left:-220px;bottom:-240px}
.w{position:absolute;left:84px;right:84px;top:84px}
.eyebrow{font-size:22px}.h{font-size:112px;margin-top:26px}
.card{margin-top:46px;padding:30px 36px;display:flex;justify-content:space-between;align-items:flex-end}
.lab{font-size:20px}.v{font-family:'Archivo';font-weight:900;font-size:62px;letter-spacing:-.03em;line-height:1;margin-top:12px;text-transform:uppercase}
.arrow{font-family:'JetBrains Mono';font-size:40px;color:${C.muted};padding-bottom:6px}
.body{font-size:28px;margin-top:40px}
.foot{height:132px;padding:0 84px}.url{font-size:20px}.cta{font-size:24px;padding:18px 28px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="w"><div class="eyebrow">— Crypto options · Christmas expiry</div>
<div class="h">Max pain isn't<br><span class="m">a magnet</span></div>
<div class="card"><div><div class="lab">Expires · Fri 25 Dec</div><div class="v">08:00 UTC</div></div><div class="arrow">→</div><div style="text-align:right"><div class="lab">Settles on</div><div class="v" style="color:${A}">30-min avg</div></div></div>
<p class="body">Max pain is the price where option buyers would lose the most. <b>It's math on open interest, not a force on price.</b></p></div>
<div class="foot"><div class="fl">${logo(48)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// TikTok 1080x1920 — EXPLAINER STEPS, animated: word-by-word headline, staggered steps, count-up. Safe zone x130-950, y250-1480; lower half (y>960) left of x850.
const TT = (t) => {
  const a = (s, d=0.45) => Math.max(0, Math.min(1, (t - s) / d));
  const sl = (s) => { const p = a(s), e = 1 - Math.pow(1 - p, 3); return `opacity:${p};transform:translateX(${(1-e)*-60}px)`; };
  const words = [['A',0],['big',0],['crypto',0],['expiry',0],['isn\'t',0],['a',1],['big',1],['move',1]];
  let wi = 0; const hw = (w, m) => { const p = a(0.2 + 0.16 * wi++, 0.25); return `<span style="opacity:${p};display:inline-block;transform:scale(${0.85+0.15*p})"${m?' class="m"':''}>${w}</span>`; };
  const line1 = words.slice(0,4).map(([w,m])=>hw(w,m)).join(' '), line2 = words.slice(4,5).map(([w,m])=>hw(w,m)).join(' '), line3 = words.slice(5).map(([w,m])=>hw(w,m)).join(' ');
  const n = Math.round(30 * (1 - Math.pow(1 - a(2.3, 1.1), 2)));
  return base(1080, 1920, pCss + `
.gm{width:820px;height:820px;right:-260px;top:-200px}.gp{width:760px;height:760px;left:-260px;bottom:-160px}
.s{position:absolute;left:130px;top:270px;width:820px}
.eyebrow{font-size:26px}.h{font-size:96px;margin-top:24px}
.steps{width:700px;margin-top:46px}
.row{display:flex;gap:26px;align-items:center;padding:24px 28px;margin-top:18px}
.n1{font-family:'Archivo';font-weight:900;font-size:64px;letter-spacing:-.04em;color:${A};width:96px;flex:none;line-height:1}
.t{font-family:'Archivo';font-weight:900;text-transform:uppercase;font-size:40px;line-height:.95}
.t small{display:block;font-family:'Inter';font-weight:400;text-transform:none;font-size:26px;color:${C.muted};margin-top:10px;line-height:1.35}
.cta{display:inline-block;font-size:30px;padding:20px 30px;margin-top:40px}
.fl{margin-top:30px}.url{font-size:24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="s"><div class="eyebrow" style="opacity:${a(0)}">— Crypto options expiry</div>
<div class="h">${line1}<br>${line2}<br>${line3}</div>
<div class="steps">
<div class="card row" style="${sl(2.1)}"><div class="n1">${n}</div><div class="t">Minute average<small>Settles on 07:30–08:00 UTC, not one candle.</small></div></div>
<div class="card row" style="${sl(3.6)}"><div class="n1">02</div><div class="t">Max pain isn't a magnet<small>It's math on open interest.</small></div></div>
<div class="card row" style="${sl(4.9)}"><div class="n1">03</div><div class="t">Watch the days after<small>Hedges come off after settlement.</small></div></div>
</div>
<div style="${sl(6.2)}"><span class="cta">Join the free Discord</span><div class="fl">${logo(44)}<span class="url">MINTSCRIPT.IO</span></div></div></div></body></html>`;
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
