// MintScript renderer (2026-12-18 morning). Usage: node render.js OUTDIR [LOGO_PNG_ALREADY_KEYED]. Outputs final files (X 2400x1350, IG 1080, TikTok mp4).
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

// 2026-12-18 morning — TRADING EDUCATION (category h): stop placement. The chart picks the stop (where the idea is wrong),
// your risk picks the size. Worked arithmetic only ($100 risk / 2% stop = $5,000; / 4% stop = $2,500). No sourced statistics. Format: thread / long read.
// Lead accent AMBER (#F4A823); CTA stays mint. No sources on graphics.
// Layouts: X = quote card, IG = day sheet (numbered rows), TikTok = big number (count-up).
const A = C.amber;
const ACSS = `.eyebrow{color:${A}}.h .m{color:${A}}.num{color:${A}}.gm{background:rgba(244,168,35,.15)}.gp{background:rgba(244,168,35,.08)}`;

// X 1200x675 — QUOTE CARD
const X = base(1200, 675, ACSS + `
.gm{width:560px;height:560px;right:-180px;top:-240px}.gp{width:460px;height:460px;left:-200px;bottom:-160px}
.card{position:absolute;left:64px;right:64px;top:56px;height:452px;padding:44px 56px;border-top:6px solid ${A}}
.eyebrow{font-size:16px}.h{font-size:70px;margin-top:22px}
.xb{font-size:22px;margin-top:22px;max-width:900px}
.row{display:flex;gap:18px;margin-top:28px;padding-top:26px;border-top:1.5px solid ${C.line}}
.row .pill{font-size:15px;padding:10px 18px;color:${A}}
.row .pill.n{color:${C.muted}}
.foot{height:120px;padding:0 64px}.url{font-size:16px}.cta{font-size:19px;padding:14px 24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="card"><div class="eyebrow">— Crypto · Trading education</div>
<div class="h">Your stop goes where<br><span class="m">the idea is wrong.</span></div>
<p class="body xb">Not where the loss starts to hurt. <b>Find the price that proves you wrong, then size the trade from there.</b></p>
<div class="row"><span class="pill">The chart picks the stop</span><span class="pill">Your risk picks the size</span><span class="pill n">Not the other way round</span></div></div>
<div class="foot"><div class="fl">${logo(40)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// IG 1080x1080 — DAY SHEET (numbered rows, like a checklist sheet)
const rows = [
  ['01', 'Find where the idea fails', 'Chart'],
  ['02', 'Step past the obvious line', 'Room'],
  ['03', 'Check it against normal moves', 'Noise'],
  ['04', 'Size the trade from the distance', 'Size'],
];
const IG = base(1080, 1080, ACSS + `
.gm{width:620px;height:620px;right:-200px;top:-240px}.gp{width:520px;height:520px;left:-200px;bottom:-200px}
.w{position:absolute;left:84px;right:84px;top:72px}
.eyebrow{font-size:22px}.h{font-size:78px;margin-top:18px}
.sheet{position:absolute;left:84px;right:84px;top:330px}
.sh{display:flex;justify-content:space-between;padding:0 6px 14px;border-bottom:1.5px solid ${C.line}}
.lab{font-size:18px}
.row{display:flex;align-items:center;gap:26px;padding:24px 6px;border-bottom:1.5px solid ${C.line}}
.row .i{font-family:'JetBrains Mono';font-weight:700;font-size:24px;color:${A};width:44px}
.row .t{flex:1;font-family:'Inter';font-weight:600;font-size:31px;color:${C.text}}
.row .pill{font-size:16px;padding:8px 16px;color:${A}}
.body{position:absolute;left:84px;right:84px;top:772px;font-size:28px}
.foot{height:132px;padding:0 84px}.url{font-size:20px}.cta{font-size:24px;padding:18px 28px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="w"><div class="eyebrow">— Crypto · Trading education</div>
<div class="h">Placing a stop,<br><span class="m">in the right order.</span></div></div>
<div class="sheet"><div class="sh lab"><span>Stop-loss sheet</span><span>Step</span></div>
${rows.map(r => `<div class="row"><span class="i">${r[0]}</span><span class="t">${r[1]}</span><span class="pill">${r[2]}</span></div>`).join('')}</div>
<p class="body">The last rule: <b>once you're in, never move it further away.</b></p>
<div class="foot"><div class="fl">${logo(48)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// TikTok 1080x1920 — BIG NUMBER with count-up. Safe zone x130-950, y250-1480; lower half (y>960) left of x850.
const TT = (t) => {
  const a = (s, d=0.5) => Math.max(0, Math.min(1, (t - s) / d));
  const st = (s) => { const p = a(s), e = 1 - Math.pow(1 - p, 3); return `opacity:${p};transform:translateY(${(1-e)*40}px)`; };
  const e1 = 1 - Math.pow(1 - a(2.2, 1.4), 3), e2 = 1 - Math.pow(1 - a(4.0, 1.4), 3);
  const fmt = (v) => '$' + (Math.round(v / 50) * 50).toLocaleString('en-US');
  return base(1080, 1920, ACSS + `
.gm{width:820px;height:820px;right:-240px;top:-160px}.gp{width:760px;height:760px;left:-260px;bottom:-160px}
.s{position:absolute;left:130px;top:270px;width:800px}
.eyebrow{font-size:26px}.h{font-size:88px;margin-top:22px}
.lower{width:700px}
.lab{font-size:24px;font-weight:700}
.risk{margin-top:48px}.risk .lab{color:${A}}
.num{font-size:170px;display:block;width:max-content;margin-top:4px}
.n2{color:${C.text}}
.body{font-size:31px;margin-top:24px}
.cta{display:inline-block;font-size:28px;padding:18px 28px;margin-top:22px}
.fl{margin-top:22px}.url{font-size:22px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="s"><div style="${st(0)}" class="eyebrow">— Crypto · Trading education</div>
<div class="h" style="${st(0.3)}">Same $100 risk.<br><span class="m">Two positions.</span></div>
<div class="lower">
<div class="risk" style="${st(1.8)}"><div class="lab">Stop 2% away → position</div><span class="num">${fmt(5000 * e1)}</span></div>
<div class="risk" style="${st(3.6)}"><div class="lab">Stop 4% away → position</div><span class="num n2">${fmt(2500 * e2)}</span></div>
<p class="body" style="${st(5.6)}">The chart picks the stop.<br><b>Your risk picks the size.</b></p>
<div style="${st(6.6)}"><span class="cta">Join the free Discord</span><div class="fl">${logo(40)}<span class="url">MINTSCRIPT.IO</span></div></div></div></div></body></html>`;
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
    const r = await p.evaluate(([w,h,zone]) => [...document.querySelectorAll('.eyebrow,.h,.body,.num,.card,.pill,.cta,.url,.sticker,.v,.lab,img,.cap,.row,.t,.n1,.n2,.risk')].map(e => { const b = e.getBoundingClientRect(); const bad = b.right > w || b.bottom > h || b.left < 0 || e.scrollWidth > e.clientWidth + 1 || (zone && (b.left < 130 || b.right > 950 || b.top < 250 || b.bottom > 1480 || (b.bottom > 960 && b.right > 850))); return bad ? `${e.className||e.tagName} [${[b.left,b.top,b.right,b.bottom].map(Math.round)}]` : null; }).filter(Boolean), [w,h,zone]);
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
