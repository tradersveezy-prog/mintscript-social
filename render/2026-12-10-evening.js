// MintScript renderer (2026-12-10 evening). Usage: node render.js OUTDIR [LOGO_PNG_ALREADY_KEYED]. Outputs final files (X 2400x1350, IG 1080, TikTok mp4).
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

// 2026-12-10 evening — Market data deep-dive (category d): what the crypto Fear & Greed index actually measures. Format: thread / long read.
// Lead accent PURPLE (#A98EFA); CTA stays mint. No sources on graphics. No current index value is quoted.
// Facts (two sources each, behind the scenes): inputs and weights volatility 25%, momentum/volume 25%, social media 15%,
// surveys 15% (paused), dominance 10%, search trends 10%; scale 0-100; other sites run their own indexes with different inputs.
// Layouts: X = big number (50%), IG = quote card, TikTok = explainer steps (word-by-word headline + count-up + staggered steps).
// Last 2 sets used chart/classic/colour block (10 Dec AM) and split/day sheet/steps (9 Dec PM): only big number and quote card
// were unused, so TikTok reuses explainer steps (from the older set).
const A = '#A98EFA';
const ACSS = `.eyebrow{color:${A}}.h .m{color:${A}}.num{color:${A}}.gm{background:rgba(169,142,250,.17)}.gp{background:rgba(169,142,250,.09)}`;

// X 1200x675 — BIG NUMBER
const X = base(1200, 675, ACSS + `
.gm{width:560px;height:560px;right:-100px;top:-180px}.gp{width:460px;height:460px;left:-160px;bottom:-200px}
.l{position:absolute;left:64px;top:62px;width:560px}
.eyebrow{font-size:17px}.h{font-size:74px;margin-top:22px}
.body{font-size:21px;margin-top:26px}
.card{position:absolute;right:64px;top:62px;width:440px;height:444px;padding:34px 38px;border-top:6px solid ${A}}
.lab{font-size:15px}.num{font-size:172px;margin-top:30px}
.cap{font-size:20px;color:${C.muted};margin-top:20px;line-height:1.45}.cap b{color:${C.text};font-weight:600}
.foot{height:104px;padding:0 64px}.url{font-size:16px}.cta{font-size:19px;padding:14px 24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="l"><div class="eyebrow">— Crypto sentiment, explained</div>
<div class="h">Extreme fear<br>isn't <span class="m">a buy<br>signal</span></div>
<p class="body">The Fear &amp; Greed index leans on price itself. <b>A low score mostly tells you the market already fell,</b> not that the fall is over.</p></div>
<div class="card"><div class="lab">Fear &amp; Greed · weight from price</div><div class="num">50%</div>
<div class="cap"><b>Volatility 25%</b> + <b>momentum and volume 25%</b> of the index's listed weight.</div></div>
<div class="foot"><div class="fl">${logo(40)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// IG 1080x1080 — QUOTE CARD
const rows = [['Volatility','25%',1],['Momentum + volume','25%',1],['Social media','15%',0],['Bitcoin dominance','10%',0],['Search trends','10%',0],['Surveys (paused)','15%',2]];
const IG = base(1080, 1080, ACSS + `
.gm{width:640px;height:640px;right:-160px;top:-200px}.gp{width:560px;height:560px;left:-200px;bottom:-220px}
.eyebrow{position:absolute;left:84px;top:78px;font-size:22px}
.card{position:absolute;left:84px;right:84px;top:136px;height:774px;padding:46px 50px;border-left:8px solid ${A}}
.h{font-size:76px}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:14px 40px;margin-top:40px}
.row{display:flex;justify-content:space-between;align-items:baseline;border-bottom:1.5px solid ${C.line};padding-bottom:10px;font-size:23px;color:${C.muted}}
.row .v{font-family:'JetBrains Mono';font-weight:700;font-size:23px;color:${C.text}}
.row.p{color:${C.text}}.row.p .v{color:${A}}.row.z{opacity:.6}
.body{font-size:25px;margin-top:34px}
.foot{height:132px;padding:0 84px}.url{font-size:20px}.cta{font-size:24px;padding:18px 28px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="eyebrow">— Crypto Fear &amp; Greed, explained</div>
<div class="card"><div class="h">It shows how the market <span class="m">has moved.</span> Not where it goes next.</div>
<div class="grid">${rows.map(([k,v,t]) => `<div class="row ${t==1?'p':t==2?'z':''}"><span>${k}</span><span class="v">${v}</span></div>`).join('')}</div>
<p class="body">Half the weight comes from price action. <b>Use the score as context, not a trigger.</b></p></div>
<div class="foot"><div class="fl">${logo(48)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// TikTok 1080x1920 — EXPLAINER STEPS, animated (word-by-word headline, count-up, staggered steps). Safe zone x130-950, y250-1480; lower half left of x850.
const TT = (t) => {
  const a = (s, d=0.5) => Math.max(0, Math.min(1, (t - s) / d));
  const st = (s) => { const p = a(s), e = 1 - Math.pow(1 - p, 3); return `opacity:${p};transform:translateY(${(1-e)*40}px)`; };
  const words = ['Extreme', 'fear', "isn't", 'a', 'buy', 'signal'];
  const hw = words.map((w, i) => `<span class="${i>=3?'m':''}" style="opacity:${a(0.4 + i*0.22, 0.3)}">${w}</span>`).join(' ');
  const pc = Math.round(50 * (1 - Math.pow(1 - a(2.2, 1.2), 3)));
  return base(1080, 1920, ACSS + `
.gm{width:820px;height:820px;right:-240px;top:-200px}.gp{width:760px;height:760px;left:-260px;bottom:-160px}
.s{position:absolute;left:130px;top:276px;width:810px}
.eyebrow{font-size:26px}.h{font-size:110px;margin-top:26px}
.big{display:flex;align-items:baseline;gap:26px;margin-top:40px}
.num{font-size:190px}.big .lab{font-size:24px;line-height:1.4;width:380px}
.low{position:absolute;left:130px;top:1000px;width:700px}
.row{display:flex;gap:22px;align-items:baseline;margin-bottom:22px;font-size:33px;font-weight:600;line-height:1.3}
.row .n{font-family:'JetBrains Mono';font-weight:700;font-size:26px;letter-spacing:.1em;color:${A}}
.cta{display:inline-block;font-size:30px;padding:20px 30px;margin-top:22px}
.fl{margin-top:28px}.url{font-size:24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="s"><div style="${st(0)}" class="eyebrow">— Crypto Fear &amp; Greed index</div>
<div class="h">${hw}</div>
<div class="big" style="${st(2.0)}"><div class="num">${pc}%</div><div class="lab">of its weight comes from price moves</div></div></div>
<div class="low">
<div class="row" style="${st(4.0)}"><span class="n">01</span><span>It describes the drop you just had</span></div>
<div class="row" style="${st(4.8)}"><span class="n">02</span><span>Low scores can stay low as price falls</span></div>
<div class="row" style="${st(5.6)}"><span class="n">03</span><span>Use it as context, not a trigger</span></div>
<div style="${st(6.6)}"><span class="cta">Join the free Discord</span><div class="fl">${logo(44)}<span class="url">MINTSCRIPT.IO</span></div></div></div></body></html>`;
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
