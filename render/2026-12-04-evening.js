// MintScript renderer. Usage: node render.js OUTDIR [LOGO_PNG_ALREADY_KEYED]. Outputs final files (X 2400x1350, IG 1080, TikTok mp4).
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const F = path.join(__dirname, 'node_modules/@fontsource');
const ff = (fam, dir, w) => `@font-face{font-family:'${fam}';font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(`${F}/${dir}/files/${dir}-latin-${w}-normal.woff2`).toString('base64')}) format('woff2');}`;
const FONTS = ff('Archivo','archivo',900)+ff('Inter','inter',400)+ff('Inter','inter',600)+ff('JetBrains Mono','jetbrains-mono',500)+ff('JetBrains Mono','jetbrains-mono',700);
const out = process.argv[2], logoPath = process.argv[3] || path.join(__dirname, '../assets/mintscript-logo-keyed.png');
const LOGO = logoPath && fs.existsSync(logoPath) ? `data:image/png;base64,${fs.readFileSync(logoPath).toString('base64')}` : null;
const logo = (h) => LOGO ? `<img src="${LOGO}" style="height:${h}px;display:block">` : '';
// 2026-12-04 MORNING — Macro calendar: US November jobs report (Employment Situation) today, 13:30 UTC / 14:30 Berlin.
// 2026-12-04 EVENING — Market data deep-dive: Crypto Fear & Greed Index, 13 (Thu 3 Dec) -> 6 (Fri 4 Dec).
// Lead accent RED (#E85A6B, down-move topic); CTA stays mint. Layouts: X = split comparison, IG = chart (bars), TikTok = colour block (count-down).
// Sources: Crypto Briefing (4 Dec: 6, from 13), TokenPost (4 Dec: 6, from 13).
const C = { bg:'#0B0C12', card:'#14151D', card2:'#191A23', line:'#282A33', text:'#F3F2F7', muted:'#8E93A4', mint:'#2FD98A', red:'#E85A6B' };
const A = C.red;
const base = (w, h, css) => `<!doctype html><html><head><meta charset="utf-8"><style>${FONTS}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:${w}px;height:${h}px;background:${C.bg};overflow:hidden;color:${C.text};font-family:'Inter',sans-serif;position:relative}
.lines{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.028) 1px,transparent 1px);background-size:100% 80px}
.gm,.gp{position:absolute;border-radius:50%;filter:blur(90px)}
.gm{background:rgba(232,90,107,.16)}.gp{background:rgba(232,90,107,.07)}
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
${css}</style></head><body><div class="lines"></div>`;
const foot = (pad, lh, cs, cp, us) => `<div class="foot" style="padding:${pad}"><div class="fl">${logo(lh)}<span class="url" style="font-size:${us}px">MINTSCRIPT.IO</span></div><span class="cta" style="font-size:${cs}px;padding:${cp}">Join the free Discord</span></div>`;

// X 1200x675 — SPLIT COMPARISON: yesterday vs today, two halves.
const X = base(1200, 675, `
.gm{width:560px;height:560px;right:-60px;top:-160px}.gp{width:420px;height:420px;left:-160px;bottom:-200px}
.top{position:absolute;left:64px;top:54px;right:64px}
.eyebrow{font-size:15px}.h{font-size:54px;margin-top:14px}
.split{position:absolute;left:64px;right:64px;top:222px;height:300px;display:flex;gap:0}
.half{flex:1;padding:30px 40px;position:relative}
.half.l{border-radius:26px 0 0 26px;border-right:none}
.half.r{border-radius:0 26px 26px 0;background:rgba(232,90,107,.10);border-color:rgba(232,90,107,.55)}
.half .lab{font-size:16px}
.big{font-family:'Archivo';font-weight:900;letter-spacing:-.04em;line-height:.9;font-size:150px;margin-top:14px}
.half.l .big{color:${C.text}}
.half .pill{font-size:13px;padding:7px 14px;margin-top:16px;color:${A}}
.half.l .pill{color:${C.muted}}
.src{position:absolute;left:64px;top:538px;font-size:13px}
.foot{height:96px;padding:0 64px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="top"><div class="eyebrow">— Crypto sentiment · Fri 4 Dec</div>
<div class="h">Fear &amp; Greed Index <span class="m">drops to 6</span></div></div>
<div class="split"><div class="card half l"><div class="lab">Yesterday · Thu 3 Dec</div><div class="big">13</div><span class="pill">Extreme fear</span></div>
<div class="card half r"><div class="lab" style="color:${C.text}">Today · Fri 4 Dec</div><div class="big num">6</div><span class="pill">Extreme fear</span></div></div>
<div class="lab src">Scale 0 (extreme fear) to 100 (extreme greed) · Source: Crypto Briefing, TokenPost</div>
${foot('0 64px', 34, 17, '13px 20px', 13)}</body></html>`;

// IG 1080x1080 — CHART: horizontal bars on a 0-100 axis, plus what goes into the index.
const bars = [['Thu 3 Dec', 13, C.muted], ['Fri 4 Dec', 6, A]];
const IG = base(1080, 1080, `
.gm{width:620px;height:620px;right:-180px;top:-240px}.gp{width:540px;height:540px;left:-200px;bottom:-220px}
.top{position:absolute;left:84px;top:72px;right:84px}
.eyebrow{font-size:22px}.h{font-size:70px;margin-top:16px}
.chart{position:absolute;left:84px;right:84px;top:300px;padding:34px 40px 26px}
.row{display:flex;align-items:center;gap:22px;margin-bottom:22px}
.row .lab{width:150px;flex:none;font-size:18px}
.trk{flex:1;height:46px;background:${C.card2};border-radius:10px;position:relative;border:1.5px solid ${C.line}}
.bar{position:absolute;left:0;top:0;bottom:0;border-radius:10px}
.v{font-family:'Archivo';font-weight:900;font-size:54px;width:84px;text-align:right;letter-spacing:-.03em;flex:none}
.ax{display:flex;justify-content:space-between;margin-left:172px;margin-right:106px;font-size:16px}
.body{position:absolute;left:84px;right:84px;top:600px;font-size:25px}
.cap{position:absolute;left:84px;top:800px;font-size:17px}
.foot{height:132px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="top"><div class="eyebrow">— Crypto data · Fear &amp; Greed</div>
<div class="h">Sentiment index<br><span class="m">13 → 6 in a day</span></div></div>
<div class="card chart">${bars.map(([d,v,c]) => `<div class="row"><span class="lab">${d}</span><div class="trk"><div class="bar" style="width:${v}%;background:${c}"></div></div><span class="v" style="color:${c === A ? A : C.text}">${v}</span></div>`).join('')}
<div class="ax lab"><span>0 · Extreme fear</span><span>50</span><span>100 · Extreme greed</span></div></div>
<div class="body">The index condenses market mood into one number. It draws on <b>volatility, trading volume, social media and BTC dominance.</b> It describes the mood; it doesn't predict price.</div>
<div class="lab cap">Source: Crypto Briefing, TokenPost · 4 Dec 2026</div>
${foot('0 84px', 48, 24, '18px 28px', 20)}</body></html>`;

// TikTok 1080x1920 — COLOUR BLOCK: full red panel with dark text, number counts 13 -> 6. Safe zone x130-950, y250-1480; lower half left of x850.
const TT = (t) => {
  const a = (s, d=0.5) => Math.max(0, Math.min(1, (t - s) / d));
  const e = (p) => 1 - Math.pow(1 - p, 3);
  const sl = (s) => { const p = a(s, 0.45); return `opacity:${p};transform:translateX(${(1-e(p))*-60}px)`; };
  const panel = e(a(0, 0.7));
  const n = Math.round(13 - 7 * e(a(1.4, 2.2)));
  return base(1080, 1920, `
.gm{width:820px;height:820px;right:-240px;top:-160px}.gp{width:760px;height:760px;left:-260px;bottom:-160px}
.blk{position:absolute;left:130px;top:270px;width:820px;height:670px;background:${A};border-radius:26px;padding:48px 52px;color:${C.bg};transform-origin:left center}
.blk .lb{font-family:'JetBrains Mono';font-weight:700;text-transform:uppercase;letter-spacing:.16em;font-size:26px}
.blk .hh{font-family:'Archivo';font-weight:900;text-transform:uppercase;line-height:.92;font-size:74px;margin-top:22px}
.blk .bn{font-family:'Archivo';font-weight:900;letter-spacing:-.04em;line-height:.85;font-size:300px;margin-top:20px}
.blk .sm{font-family:'JetBrains Mono';font-weight:700;text-transform:uppercase;letter-spacing:.12em;font-size:24px;margin-top:8px}
.low{position:absolute;left:130px;top:1000px;width:700px}
.body{font-size:30px}
.src{font-size:19px;margin-top:16px}
.cta{display:inline-block;font-size:30px;padding:20px 30px;margin-top:30px}
.fl{margin-top:24px}.url{font-size:24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="blk" style="transform:scaleX(${0.6+0.4*panel});opacity:${panel}">
<div class="lb" style="${sl(0.5)}">— Crypto sentiment today</div>
<div class="hh" style="${sl(0.8)}">Fear &amp; Greed Index</div>
<div class="bn" style="opacity:${a(1.2,0.3)}">${n}</div>
<div class="sm" style="${sl(3.6)}">From 13 yesterday · scale 0–100</div></div>
<div class="low"><div class="body" style="${sl(4.4)}">0 means extreme fear, 100 extreme greed. <b>At 6, crypto sentiment sits in extreme fear.</b></div>
<div class="lab src" style="${sl(4.8)}">Source: Crypto Briefing, TokenPost · 4 Dec</div>
<div style="${sl(5.6)}"><span class="cta">Join the free Discord</span><div class="fl">${logo(44)}<span class="url">MINTSCRIPT.IO</span></div></div></div></body></html>`;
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

