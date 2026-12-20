// MintScript renderer (2026-12-20 morning). Usage: node render.js OUTDIR [LOGO_PNG_ALREADY_KEYED]. Outputs final files (X 2400x1350, IG 1080, TikTok mp4).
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

// 2026-12-20 morning — TRADING EDUCATION (category h): trend vs range. Most indicators only fit one market type;
// trend tools whipsaw in ranges, oscillators give early sells in trends. Read the market type first. Format: thread / long read.
// Lead accent BLUE (#5C98F9); CTA stays mint. No sources on graphics. No numbers that need sourcing.
// Layouts: X = colour block (blue panel, dark text), IG = classic (headline + card, no sticker), TikTok = split comparison (word-by-word headline + chart draw-in + staggered reveal).
C.blue = '#5C98F9';
const BLUE = `.eyebrow{color:${C.blue}}.h .m{color:${C.blue}}.gm{background:rgba(92,152,249,.16)}`;

// X 1200x675 — COLOUR BLOCK
const X = base(1200, 675, BLUE + `
.gm{width:520px;height:520px;right:-120px;top:-160px}.gp{width:460px;height:460px;left:-160px;bottom:-200px}
.panel{position:absolute;left:0;top:0;width:620px;height:571px;background:${C.blue};padding:60px 60px}
.panel .eyebrow{color:${C.bg};font-size:17px}
.panel .h{color:${C.bg};font-size:76px;margin-top:24px}
.panel .body{color:rgba(11,12,18,.82);font-size:22px;margin-top:26px;width:500px}.panel .body b{color:${C.bg}}
.r{position:absolute;left:668px;right:56px;top:60px}
.row{background:${C.card};border:1.5px solid ${C.line};border-radius:26px;padding:24px 28px;margin-bottom:20px;box-shadow:0 30px 80px rgba(0,0,0,.45)}
.row .lab{font-size:15px;color:${C.blue};font-weight:700}
.row .t{font-size:21px;color:${C.text};font-weight:600;margin-top:10px;line-height:1.35}
.row .body{font-size:18px;margin-top:6px}
.foot{height:104px;padding:0 64px;background:${C.bg}}.url{font-size:16px}.cta{font-size:19px;padding:14px 24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="panel"><div class="eyebrow">— Crypto trading education</div>
<div class="h">Right tool.<br>Wrong market.</div>
<p class="body">Most indicators only work in one kind of market. <b>Know if price is trending or ranging before you trust a signal.</b></p></div>
<div class="r">
<div class="row"><div class="lab">Trending</div><div class="t">New highs and lows</div><p class="body">Trend tools fit. "Overbought" can last for weeks.</p></div>
<div class="row"><div class="lab">Ranging</div><div class="t">Same zones, over and over</div><p class="body">Edge-of-range tools fit. Crossovers whipsaw.</p></div>
</div>
<div class="foot"><div class="fl">${logo(40)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// IG 1080x1080 — CLASSIC (headline + card, no sticker)
const IG = base(1080, 1080, BLUE + `
.gm{width:640px;height:640px;right:-160px;top:-200px}.gp{width:560px;height:560px;left:-200px;bottom:-220px}
.w{position:absolute;left:84px;right:84px;top:80px}
.eyebrow{font-size:22px}.h{font-size:96px;margin-top:24px}
.card{margin-top:40px;padding:12px 36px}
.row{display:flex;gap:26px;align-items:baseline;padding:22px 0;border-bottom:1.5px solid ${C.line}}.row:last-child{border-bottom:0}
.lab{font-size:20px;width:170px;flex:none;color:${C.blue};font-weight:700}
.t{font-size:26px;color:${C.muted};line-height:1.4}.t b{color:${C.text};font-weight:600}
.body{font-size:28px;margin-top:34px}
.foot{height:132px;padding:0 84px}.url{font-size:20px}.cta{font-size:24px;padding:18px 28px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="w"><div class="eyebrow">— Crypto trading education</div>
<div class="h">Every indicator<br><span class="m">has a home market</span></div>
<div class="card">
<div class="row"><div class="lab">Trend</div><div class="t"><b>Higher highs, higher lows.</b> Trend-following tools fit.</div></div>
<div class="row"><div class="lab">Range</div><div class="t"><b>Same zones, again and again.</b> Fading the edges fits.</div></div>
<div class="row"><div class="lab">Mismatch</div><div class="t"><b>Whipsaws in ranges,</b> early sells in trends.</div></div>
</div>
<p class="body"><b>Read the market type first.</b> Then pick the tool.</p></div>
<div class="foot"><div class="fl">${logo(48)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// TikTok 1080x1920 — SPLIT COMPARISON (top/bottom), word-by-word headline + chart draw-in + staggered reveal.
// Safe zone x130-950, y250-1480; everything kept inside x130-850.
const TREND = 'M20,190 L90,150 L140,170 L220,110 L270,130 L350,70 L400,90 L480,30 L540,45';
const RANGE = 'M20,140 L80,50 L140,150 L200,55 L260,145 L320,48 L380,150 L440,52 L500,140 L540,90';
const TT = (t) => {
  const a = (s, d=0.5) => Math.max(0, Math.min(1, (t - s) / d));
  const st = (s) => { const p = a(s), e = 1 - Math.pow(1 - p, 3); return `opacity:${p};transform:translateX(${(1-e)*-40}px)`; };
  const words = ['Trend', 'or', 'range?'], w2 = ['Pick', 'the', 'tool', 'after.'];
  const wd = (w, i, s, cls='') => `<span class="${cls}" style="opacity:${a(s + i*0.22, 0.3)}">${w}</span>`;
  const draw = (s) => 1 - Math.min(1, a(s, 1.4));
  return base(1080, 1920, BLUE + `
.gm{width:820px;height:820px;right:-240px;top:-200px}.gp{width:760px;height:760px;left:-260px;bottom:-160px}
.s{position:absolute;left:130px;top:268px;width:720px}
.eyebrow{font-size:26px}.h{font-size:86px;margin-top:20px}
.card{margin-top:22px;padding:22px 30px;height:250px;position:relative}
.card .lab{font-size:22px;color:${C.blue};font-weight:700}
.card .t{font-size:30px;font-weight:600;color:${C.text};margin-top:8px}
.card .body{font-size:24px;margin-top:2px}
svg{position:absolute;right:26px;bottom:18px;width:260px;height:104px;overflow:visible}
.lower{margin-top:22px}.body.big{font-size:32px}
.cta{display:inline-block;font-size:30px;padding:20px 30px;margin-top:20px}
.fl{margin-top:18px}.url{font-size:24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="s"><div class="eyebrow" style="opacity:${a(0,0.4)}">— Crypto trading education</div>
<div class="h">${words.map((w,i)=>wd(w,i,0.3)).join(' ')}<br><span class="m">${w2.map((w,i)=>wd(w,i,1.0)).join(' ')}</span></div>
<div class="card" style="${st(2.0)}"><div class="lab">Trending</div><div class="t">New highs, new lows</div><p class="body">Follow-the-trend tools fit</p>
<svg viewBox="0 0 560 220"><path d="${TREND}" fill="none" stroke="${C.blue}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${draw(2.4)}"/></svg></div>
<div class="card" style="${st(3.6)}"><div class="lab">Ranging</div><div class="t">Same zones, again</div><p class="body">Fading the edges fits</p>
<svg viewBox="0 0 560 220"><line x1="0" y1="45" x2="560" y2="45" stroke="${C.muted}" stroke-width="3" stroke-dasharray="12 10" opacity="${a(3.8)}"/><line x1="0" y1="155" x2="560" y2="155" stroke="${C.muted}" stroke-width="3" stroke-dasharray="12 10" opacity="${a(3.8)}"/><path d="${RANGE}" fill="none" stroke="${C.blue}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${draw(4.0)}"/></svg></div>
<div class="lower"><p class="body big" style="${st(5.6)}">Most crypto indicators only work in one of them. <b>Know which before you trust a signal.</b></p>
<div style="${st(6.6)}"><span class="cta">Join the free Discord</span><div class="fl">${logo(44)}<span class="url">MINTSCRIPT.IO</span></div></div></div></div></body></html>`;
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
