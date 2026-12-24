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

// 2026-12-24 evening — explainer (e): a wick isn't a breakout, judge it on the close. Lead accent BLUE.
// Layouts: X = quote card, IG = split comparison (reused; only chart and quote card were unused in the last 2 sets), TikTok = chart (candle draw-in + word-by-word headline).
C.blue = '#5C98F9';
const BL = C.blue;
const glow = `.gm{background:rgba(92,152,249,.16)}.gp{background:rgba(92,152,249,.10)}.eyebrow{color:${BL}}.h .m{color:${BL}}`;
// candle helper: x center, open, close, high, low (svg y coords), width, colour
const cdl = (x, o, c, hi, lo, w, col, op=1) => `<g opacity="${op}"><line x1="${x}" x2="${x}" y1="${hi}" y2="${lo}" stroke="${col}" stroke-width="${Math.max(3,w/8)}" stroke-linecap="round"/><rect x="${x-w/2}" y="${Math.min(o,c)}" width="${w}" height="${Math.max(4,Math.abs(o-c))}" rx="${w/10}" fill="${col}"/></g>`;

// X 1200x675 — QUOTE CARD
const X = base(1200, 675, glow + `
.gm{width:560px;height:560px;right:-140px;top:-180px}.gp{width:460px;height:460px;left:-160px;bottom:-200px}
.card{position:absolute;left:64px;right:64px;top:48px;height:470px;padding:40px 56px;overflow:hidden}
.bar{position:absolute;left:0;top:0;bottom:0;width:12px;background:${BL}}
.eyebrow{font-size:17px}.h{font-size:76px;margin-top:22px;width:820px}
.body{font-size:22px;margin-top:24px;width:720px}
.mini{position:absolute;right:56px;top:74px}
.lab{font-size:14px;text-align:center;margin-top:6px}
.foot{height:104px;padding:0 64px}.url{font-size:16px}.cta{font-size:19px;padding:14px 24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="card"><div class="bar"></div><div class="eyebrow">— Crypto education · Candles</div>
<div class="h">A wick is a test.<br><span class="m">The close is<br>the answer.</span></div>
<p class="body">Price poking through a level only shows it traded there for a moment. <b>Judge the break on the close.</b></p>
<div class="mini"><svg width="200" height="300" viewBox="0 0 200 300">
<line x1="0" x2="200" y1="110" y2="110" stroke="${BL}" stroke-width="3" stroke-dasharray="10 8"/>
${cdl(55,200,150,40,230,46,C.muted,.7)}${cdl(145,170,95,70,200,46,BL)}</svg>
<div style="display:flex;justify-content:space-around"><span class="lab">Wick</span><span class="lab" style="color:${BL}">Close</span></div></div></div>
<div class="foot"><div class="fl">${logo(40)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// IG 1080x1080 — SPLIT COMPARISON (wick vs close)
const IG = base(1080, 1080, glow + `
.gm{width:640px;height:640px;right:-160px;top:-200px}.gp{width:560px;height:560px;left:-200px;bottom:-220px}
.w{position:absolute;left:84px;right:84px;top:80px}
.eyebrow{font-size:22px}.h{font-size:92px;margin-top:24px}
.split{position:absolute;left:84px;right:84px;top:400px;height:500px;display:flex;gap:24px}
.half{flex:1;padding:30px 34px;position:relative}
.half.b{border-color:${BL}}
.t{font-family:'JetBrains Mono';font-weight:700;text-transform:uppercase;letter-spacing:.14em;font-size:22px;color:${C.muted}}
.half.b .t{color:${BL}}
.body{font-size:24px;position:absolute;left:34px;right:30px;bottom:30px}
.foot{height:132px;padding:0 84px}.url{font-size:20px}.cta{font-size:24px;padding:18px 28px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="w"><div class="eyebrow">— Crypto education · Candles</div>
<div class="h">A wick isn't<br><span class="m">a breakout</span></div></div>
<div class="split">
<div class="half card"><div class="t">The wick</div>
<svg width="360" height="230" viewBox="0 0 360 230" style="margin-top:14px"><line x1="0" x2="360" y1="80" y2="80" stroke="${C.muted}" stroke-width="3" stroke-dasharray="10 8"/>${cdl(180,170,125,14,205,64,C.muted)}</svg>
<p class="body">Price traded above the level <b>for a moment, then got pushed back.</b></p></div>
<div class="half card b"><div class="t">The close</div>
<svg width="360" height="230" viewBox="0 0 360 230" style="margin-top:14px"><line x1="0" x2="360" y1="120" y2="120" stroke="${BL}" stroke-width="3" stroke-dasharray="10 8"/>${cdl(180,180,60,30,205,64,BL)}</svg>
<p class="body">Where the period <b>actually settled.</b> That's the one to judge.</p></div>
</div>
<div class="foot"><div class="fl">${logo(48)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// TikTok 1080x1920 — CHART (candles draw in one by one, word-by-word headline). Safe zone x130-950, y250-1480; lower half left of x850.
const TT = (t) => {
  const a = (s, d=0.5) => Math.max(0, Math.min(1, (t - s) / d));
  const st = (s) => { const p = a(s), e = 1 - Math.pow(1 - p, 3); return `opacity:${p};transform:translateY(${(1-e)*40}px)`; };
  const words = ['A','wick',"isn't",'a','breakout'];
  const hw = words.map((w,i) => `<span style="opacity:${a(0.2+i*0.22,0.3)}${i>=3?`;color:${BL}`:''}">${w}</span>`);
  const head = `${hw[0]} ${hw[1]} ${hw[2]}<br>${hw[3]} ${hw[4]}`;
  // candles: [x, open, close, high, low]; level at y=200
  const cs = [[60,330,290,270,350],[150,295,250,230,315],[240,255,225,205,275],[330,228,240,95,262],[420,245,215,200,268],[510,218,150,135,230],[600,152,110,92,170],[690,112,80,62,130]];
  const svg = cs.map((c,i) => { const p = a(1.6+i*0.32,0.3); const col = (i===3||i===5)?BL:C.muted; return p>0?cdl(c[0],c[1],c[1]+(c[2]-c[1])*p,c[1]+(c[3]-c[1])*p,c[1]+(c[4]-c[1])*p,52,col,i===3||i===5?1:.75):''; }).join('');
  const lvl = a(1.2,0.6);
  return base(1080, 1920, glow + `
.gm{width:820px;height:820px;right:-240px;top:-200px}.gp{width:760px;height:760px;left:-260px;bottom:-160px}
.s{position:absolute;left:130px;top:270px;width:820px}
.eyebrow{font-size:26px}.h{font-size:110px;margin-top:24px}
.chart{margin-top:34px;position:relative;width:760px;height:400px}
.lab{font-size:22px;position:absolute}
.lower{width:700px;margin-top:20px}
.body{font-size:34px}
.cta{display:inline-block;font-size:30px;padding:20px 30px;margin-top:34px}
.fl{margin-top:30px}.url{font-size:24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="s"><div style="${st(0)}" class="eyebrow">— Crypto candles 101</div>
<div class="h">${head}</div>
<div class="chart"><svg width="760" height="400" viewBox="0 0 760 400">
<line x1="0" x2="${760*lvl}" y1="200" y2="200" stroke="${BL}" stroke-width="3" stroke-dasharray="12 10"/>${svg}</svg>
<span class="lab" style="left:260px;top:30px;${st(3.0)}">Wick: a test</span>
<span class="lab" style="left:450px;top:268px;color:${BL};${st(3.8)}">Close: the answer</span></div>
<div class="lower"><p class="body" style="${st(4.8)}">A candle isn't done until it closes. <b>Judge the break on the close, not the wick.</b></p>
<div style="${st(6.2)}"><span class="cta">Join the free Discord</span><div class="fl">${logo(44)}<span class="url">MINTSCRIPT.IO</span></div></div></div></div></body></html>`;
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
