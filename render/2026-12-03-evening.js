// MintScript renderer. Usage: node render.js OUTDIR [LOGO_PNG_ALREADY_KEYED]. Outputs final files (X 2400x1350, IG 1080, TikTok mp4).
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const F = path.join(__dirname, 'node_modules/@fontsource');
const ff = (fam, dir, w) => `@font-face{font-family:'${fam}';font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(`${F}/${dir}/files/${dir}-latin-${w}-normal.woff2`).toString('base64')}) format('woff2');}`;
const FONTS = ff('Archivo','archivo',900)+ff('Inter','inter',400)+ff('Inter','inter',600)+ff('JetBrains Mono','jetbrains-mono',500)+ff('JetBrains Mono','jetbrains-mono',700);
const out = process.argv[2], logoPath = process.argv[3] || path.join(__dirname, '../assets/mintscript-logo-keyed.png');
const LOGO = logoPath && fs.existsSync(logoPath) ? `data:image/png;base64,${fs.readFileSync(logoPath).toString('base64')}` : null;
const logo = (h) => LOGO ? `<img src="${LOGO}" style="height:${h}px;display:block">` : '';
// 2026-12-03 EVENING — Explainer: what a weekly close is (crypto basics, no method, no results).
// Lead accent AMBER (#F4A823); CTA stays mint. Layouts: X = day sheet, IG = quote card, TikTok = explainer steps
// (staggered reveal, steps slide in from the left with an amber rule growing under each).
const C = { bg:'#0B0C12', card:'#14151D', card2:'#191A23', line:'#282A33', text:'#F3F2F7', muted:'#8E93A4', mint:'#2FD98A', amber:'#F4A823', purple:'#A98EFA' };
const A = C.amber;
const base = (w, h, css) => `<!doctype html><html><head><meta charset="utf-8"><style>${FONTS}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:${w}px;height:${h}px;background:${C.bg};overflow:hidden;color:${C.text};font-family:'Inter',sans-serif;position:relative}
.lines{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.028) 1px,transparent 1px);background-size:100% 80px}
.gm,.gp{position:absolute;border-radius:50%;filter:blur(90px)}
.gm{background:rgba(244,168,35,.15)}.gp{background:rgba(244,168,35,.07)}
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

// X 1200x675 — DAY SHEET layout: headline left, a 7-row sheet of one week's daily candles right.
const days = [['Day 1','First price of the week = weekly open',0],['Day 2',''],['Day 3','High and low can print any day',0],['Day 4',''],['Day 5',''],['Day 6',''],['Day 7','Last price = weekly close',1]];
const X = base(1200, 675, `
.gm{width:520px;height:520px;right:-120px;top:-180px}.gp{width:460px;height:460px;left:-160px;bottom:-200px}
.l{position:absolute;left:64px;top:62px;width:500px}
.eyebrow{font-size:15px}.h{font-size:66px;margin-top:18px}.body{font-size:20px;margin-top:22px}
.r{position:absolute;left:612px;top:52px;width:524px;padding:12px 28px}
.row{display:flex;align-items:center;gap:20px;height:56px;border-bottom:1.5px solid ${C.line}}.row:last-child{border-bottom:none}
.row .lab{font-size:14px;width:70px;flex:none}
.bar{flex:none;width:10px;height:30px;border-radius:3px;background:${C.line}}
.row .t{font-size:16px;color:${C.muted}}
.row.on .lab{color:${A}}.row.on .bar{background:${A}}.row.on .t{color:${C.text};font-weight:600}
.foot{height:100px;padding:0 64px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="l"><div class="eyebrow">— Crypto explainer</div>
<div class="h">What a<br><span class="m">weekly close</span><br>is</div>
<div class="body">Crypto trades around the clock, so charts need a cut-off. <b>The weekly close is the last price of the week’s candle.</b></div></div>
<div class="card r">${days.map(([d,t,on]) => `<div class="row${on?' on':''}"><span class="lab">${d}</span><span class="bar"></span><span class="t">${t||'·'}</span></div>`).join('')}</div>
${foot('0 64px', 36, 18, '14px 22px', 14)}</body></html>`;

// IG 1080x1080 — QUOTE CARD layout: one big statement in a large card.
const IG = base(1080, 1080, `
.gm{width:640px;height:640px;right:-160px;top:-220px}.gp{width:560px;height:560px;left:-200px;bottom:-220px}
.eyebrow{position:absolute;left:84px;top:84px;font-size:22px}
.q{position:absolute;left:84px;right:84px;top:150px;padding:58px 60px 50px}
.qm{font-family:'Archivo';font-weight:900;font-size:150px;line-height:.6;color:${A};height:70px}
.h{font-size:86px;margin-top:10px}
.sub{margin-top:36px;padding-top:30px;border-top:1.5px solid ${C.line};font-size:26px}
.lab{font-size:18px;margin-top:22px}
.foot{height:132px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="eyebrow">— Crypto basics</div>
<div class="card q"><div class="qm">“</div>
<div class="h">The weekly close is the <span class="m">last price</span> of the week’s candle.</div>
<p class="body sub">On UTC charts, <b>each day closes at 00:00 UTC</b> (01:00 in Berlin). The week ends with its last daily close.</p>
<div class="lab">Source: Gate, Coinranking</div></div>
${foot('0 84px', 48, 24, '18px 28px', 20)}</body></html>`;

// TikTok 1080x1920 — EXPLAINER STEPS, staggered reveal (slide in from left + amber rule grows). Safe zone x130-950, y250-1480; lower half left of x850.
const steps = [['01','Crypto trades 24/7, so charts need a cut-off.'],['02','On UTC charts, each day closes at 00:00 UTC.'],['03','The weekly close is the last price of the week’s candle.']];
const TT = (t) => {
  const a = (s, d=0.5) => Math.max(0, Math.min(1, (t - s) / d));
  const e = (p) => 1 - Math.pow(1 - p, 3);
  const sl = (s) => { const p = a(s, 0.6); return `opacity:${p};transform:translateX(${(1-e(p))*-60}px)`; };
  const sc = (s) => { const p = a(s, 0.5); return `opacity:${p};transform:scale(${0.9+0.1*e(p)});transform-origin:left center`; };
  return base(1080, 1920, `
.gm{width:820px;height:820px;right:-240px;top:-200px}.gp{width:760px;height:760px;left:-260px;bottom:-160px}
.s{position:absolute;left:130px;top:270px;width:810px}
.eyebrow{font-size:26px}.h{font-size:104px;margin-top:26px}
.st{margin-top:30px;width:700px}
.n1{font-family:'Archivo';font-weight:900;font-size:64px;color:${A};letter-spacing:-.02em;line-height:1}
.t{font-size:36px;line-height:1.35;color:${C.text};margin-top:10px;font-weight:600}
.rule{height:4px;background:${A};border-radius:2px;margin-top:20px}
.cta{display:inline-block;font-size:30px;padding:20px 30px;margin-top:36px}
.fl{margin-top:28px}.url{font-size:24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="s"><div class="eyebrow" style="${sl(0)}">— Crypto basics</div>
<div class="h" style="${sc(0.3)}">What’s a<br><span class="m">weekly close?</span></div>
${steps.map(([n, x], i) => { const s0 = 1.6 + i * 1.5; return `<div class="st" style="${sl(s0)}"><div class="n1">${n}</div><div class="t">${x}</div><div class="rule" style="width:${Math.round(e(a(s0+0.3,0.8))*160)}px"></div></div>`; }).join('')}
<div style="width:700px;${sl(6.4)}"><span class="cta">Join the free Discord</span><div class="fl">${logo(44)}<span class="url">MINTSCRIPT.IO</span></div></div></div></body></html>`;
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
