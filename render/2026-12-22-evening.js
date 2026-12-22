// MintScript renderer (2026-12-22 evening). Usage: node render.js OUTDIR [LOGO_PNG_ALREADY_KEYED]. Outputs final files (X 2400x1350, IG 1080, TikTok mp4).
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



// 2026-12-22 evening — Explainer (category e): what crypto funding rates actually show. Format: short guide.
// Layouts: X = split comparison (positive vs negative funding), IG = colour block (full-bleed purple panel),
// TikTok = classic, wipe reveal (clip-path panels slide in). Lead accent: PURPLE (#A98EFA); CTA stays mint. No sources on graphics.
const A = '#A98EFA';
const pCss = `.eyebrow{color:${A}}.h .m{color:${A}}.num{color:${A}}
.gm{background:rgba(169,142,250,.16)}.gp{background:rgba(169,142,250,.08)}`;

// X 1200x675 — SPLIT COMPARISON layout
const X = base(1200, 675, pCss + `
.gm{width:560px;height:560px;right:-160px;top:-240px}.gp{width:460px;height:460px;left:-160px;bottom:-220px}
.top{position:absolute;left:64px;right:64px;top:46px}
.eyebrow{font-size:17px}.h{font-size:54px;margin-top:16px}
.split{position:absolute;left:64px;right:64px;top:232px;height:300px;display:flex;gap:22px}
.half{flex:1;padding:30px 34px}
.half.p{border-color:${A}}
.lab{font-size:15px}.half.p .lab{color:${A}}
.v{font-family:'Archivo';font-weight:900;text-transform:uppercase;font-size:44px;line-height:.95;margin-top:16px}
.half.p .v span{color:${A}}
.body{font-size:20px;margin-top:16px}
.foot{height:104px;padding:0 64px}.url{font-size:16px}.cta{font-size:19px;padding:14px 24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="top"><div class="eyebrow">— Crypto basics · Funding rates</div>
<div class="h">Funding shows the crowd,<br><span class="m">not the timing</span></div></div>
<div class="split">
<div class="card half p"><div class="lab">Positive funding</div><div class="v">Longs pay<br><span>shorts</span></div><p class="body">Traders are paying extra to stay long. <b>The long side is crowded.</b></p></div>
<div class="card half"><div class="lab">Negative funding</div><div class="v">Shorts pay<br>longs</div><p class="body">Traders are paying to stay short. <b>The short side is crowded.</b></p></div>
</div>
<div class="foot"><div class="fl">${logo(40)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// IG 1080x1080 — COLOUR BLOCK layout (full-bleed purple panel, dark text)
const IG = base(1080, 1080, pCss + `
.gm{width:600px;height:600px;right:-200px;bottom:-260px}.gp{display:none}
.blk{position:absolute;left:0;right:0;top:0;height:640px;background:${A};padding:70px 80px}
.blk .eyebrow{color:${C.bg};font-size:22px}
.blk .h{color:${C.bg};font-size:96px;margin-top:30px}
.blk .bt{color:${C.bg};font-size:30px;line-height:1.45;margin-top:34px;font-weight:400;width:860px}
.blk .bt b{font-weight:600}
.lo{position:absolute;left:80px;right:80px;top:690px}
.body{font-size:28px}
.foot{height:130px;padding:0 80px}.url{font-size:20px}.cta{font-size:24px;padding:18px 30px}
`) + `<div class="gm"></div>
<div class="blk"><div class="eyebrow">— Crypto basics · Funding rates</div>
<div class="h">High funding isn't<br>a sell signal</div>
<p class="bt">It means longs are paying to stay in. <b>That tells you the trade is crowded, not when it unwinds.</b></p></div>
<div class="lo"><p class="body">The useful part: <b>a crowded side plus a move against it.</b> That's when forced selling or buying can make the move bigger.</p></div>
<div class="foot"><div class="fl">${logo(48)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// TikTok 1080x1920 — CLASSIC layout, wipe reveal (clip-path). Safe zone x130-950, y250-1480; lower half (y>960) left of x850.
const TT = (t) => {
  const a = (s, d=0.5) => Math.max(0, Math.min(1, (t - s) / d));
  const e3 = (p) => 1 - Math.pow(1 - p, 3);
  const wipe = (s, d=0.55) => { const p = e3(a(s, d)); return `clip-path:inset(0 ${100 - p*100}% 0 0);opacity:${p>0?1:0}`; };
  const bar = (s) => e3(a(s, 0.6)) * 100;
  return base(1080, 1920, pCss + `
.gm{width:820px;height:820px;right:-240px;top:-200px}.gp{width:760px;height:760px;left:-260px;bottom:-160px}
.s{position:absolute;left:130px;top:270px;width:800px}
.eyebrow{font-size:26px}.h{font-size:100px;margin-top:24px}
.card{padding:26px 32px;margin-top:26px;position:relative;overflow:hidden}
.card .acc{position:absolute;left:0;top:0;bottom:0;width:8px;background:${A}}
.lab{font-size:22px}
.v{font-family:'Archivo';font-weight:900;text-transform:uppercase;font-size:54px;line-height:.95;margin-top:10px}
.v span{color:${A}}
.lower{width:700px}
.body{font-size:34px}
.cta{display:inline-block;font-size:30px;padding:20px 30px;margin-top:28px}
.fl{margin-top:26px}.url{font-size:24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="s"><div class="eyebrow" style="${wipe(0.2)}">— Crypto basics</div>
<div class="h" style="${wipe(0.5,0.7)}">What funding<br><span class="m">really shows</span></div>
<div class="lower">
<div class="card" style="${wipe(2.0)}"><div class="acc" style="height:${bar(2.2)}%"></div><div class="lab">Positive</div><div class="v">Longs pay <span>shorts</span></div></div>
<div class="card" style="${wipe(3.2)}"><div class="acc" style="height:${bar(3.4)}%"></div><div class="lab">Negative</div><div class="v">Shorts pay <span>longs</span></div></div>
<p class="body" style="${wipe(4.6,0.7)};margin-top:30px">It shows how crowded a trade is. <b>Not when it unwinds.</b></p>
<div style="${wipe(6.2)}"><span class="cta">Join the free Discord</span><div class="fl">${logo(44)}<span class="url">MINTSCRIPT.IO</span></div></div></div></div></body></html>`;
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
