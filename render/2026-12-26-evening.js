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
const base = (w, h, css) => `<!doctype html><html><head><meta charset="utf-8"><style>${FONTS}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:${w}px;height:${h}px;background:${C.bg};overflow:hidden;color:${C.text};font-family:'Inter',sans-serif;position:relative}
.lines{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.028) 1px,transparent 1px);background-size:100% 80px}
.gm,.gp{position:absolute;border-radius:50%;filter:blur(90px)}
.gm{background:rgba(92,152,249,.17)}.gp{background:rgba(92,152,249,.09)}
.eyebrow{font-family:'JetBrains Mono';font-weight:700;text-transform:uppercase;letter-spacing:.16em;color:${C.blue}}
.h{font-family:'Archivo';font-weight:900;text-transform:uppercase;line-height:.92;letter-spacing:-.01em}
.h .m{color:${C.blue}}
.num{font-family:'Archivo';font-weight:900;letter-spacing:-.04em;line-height:.9;color:${C.blue}}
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


const FOOT = (lh) => `<div class="foot"><div class="fl">${logo(lh)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div>`;
// X 1200x675 — SPLIT COMPARISON layout
const X = base(1200, 675, `
.gm{width:520px;height:520px;right:-140px;top:-180px}.gp{width:460px;height:460px;left:-160px;bottom:-220px}
.top{position:absolute;left:64px;top:54px;right:64px}
.eyebrow{font-size:17px}.h{font-size:64px;margin-top:16px}
.cols{position:absolute;left:64px;right:64px;top:234px;display:flex;gap:28px}
.card{flex:1;padding:30px 32px;height:262px}
.card.b{border-color:${C.blue};box-shadow:0 30px 80px rgba(0,0,0,.55),0 0 0 1px rgba(92,152,249,.25)}
.lab{font-size:15px}.card.b .lab{color:${C.blue}}
.row{font-size:22px;line-height:1.4;margin-top:18px;display:flex;gap:14px;color:${C.muted}}
.row i{font-style:normal;font-family:'JetBrains Mono';font-weight:700;width:22px;flex:none}
.card.b .row{color:${C.text}}.card.b .row i{color:${C.blue}}
.foot{height:104px;padding:0 64px}.url{font-size:16px}.cta{font-size:19px;padding:14px 24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="top"><div class="eyebrow">— A calmer crypto routine</div>
<div class="h">An alert is a prompt, <span class="m">not an order</span></div></div>
<div class="cols">
<div class="card"><div class="lab">Watching every candle</div>
<div class="row"><i>×</i><span>Every move feels like a decision</span></div>
<div class="row"><i>×</i><span>Choices made while price is moving</span></div>
<div class="row"><i>×</i><span>Hours on screen, little to show</span></div></div>
<div class="card b"><div class="lab">Alerts at planned levels</div>
<div class="row"><i>01</i><span>Levels marked while you're calm</span></div>
<div class="row"><i>02</i><span>Chart closed until one fires</span></div>
<div class="row"><i>03</i><span>Plan checked before you act</span></div></div>
</div>${FOOT(40)}</body></html>`;

// IG 1080x1080 — QUOTE CARD layout
const IG = base(1080, 1080, `
.gm{width:640px;height:640px;right:-180px;top:-220px}.gp{width:560px;height:560px;left:-200px;bottom:-240px}
.w{position:absolute;left:84px;right:84px;top:84px}
.eyebrow{font-size:22px}
.card{margin-top:34px;padding:50px 52px 46px;border-color:${C.blue}}
.h{font-size:88px}
.t{font-size:28px;color:${C.muted};line-height:1.45;margin-top:34px}.t b{color:${C.text};font-weight:600}
.body{font-size:28px;margin-top:40px}
.foot{height:132px;padding:0 84px}.url{font-size:20px}.cta{font-size:24px;padding:18px 28px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="w"><div class="eyebrow">— A calmer crypto routine</div>
<div class="card"><div class="h">Mark it calm.<br>Set the alert.<br><span class="m">Close the chart.</span></div>
<p class="t">When an alert fires, <b>open your plan before your order screen.</b></p></div>
<p class="body">An alert is a prompt to look, <b>not an instruction to trade.</b></p></div>
${FOOT(48)}</body></html>`;

// TikTok 1080x1920 — EXPLAINER STEPS, word-by-word headline + staggered slide-in steps.
const TT = (t) => {
  const a = (s, d=0.5) => Math.max(0, Math.min(1, (t - s) / d));
  const st = (s) => { const p = a(s), e = 1 - Math.pow(1 - p, 3); return `opacity:${p};transform:translateY(${(1-e)*40}px)`; };
  const sl = (s) => { const p = a(s, 0.55), e = 1 - Math.pow(1 - p, 3); return `opacity:${p};transform:translateX(${(1-e)*-70}px)`; };
  const words = ['Stop','watching','every','crypto','candle'];
  const hw = words.map((w, i) => `<span style="display:inline-block;opacity:${a(0.3 + i*0.22, 0.3)};transform:scale(${0.85 + 0.15*a(0.3 + i*0.22, 0.3)})"${i >= 3 ? ' class="m"' : ''}>${w}</span>`).join(' ');
  const steps = [['01','Mark levels while calm.'],['02','Set alerts. Close the chart.'],['03','Alert fires? Check your plan.']];
  return base(1080, 1920, `
.gm{width:820px;height:820px;right:-240px;top:-200px}.gp{width:760px;height:760px;left:-260px;bottom:-160px}
.s{position:absolute;left:130px;top:262px;width:820px}
.eyebrow{font-size:26px}.h{font-size:108px;margin-top:24px}
.row{display:flex;gap:26px;align-items:center;margin-top:20px;width:700px}
.card{padding:22px 30px;display:flex;gap:26px;align-items:center;width:700px}
.n1{font-family:'Archivo';font-weight:900;font-size:56px;color:${C.blue};letter-spacing:-.04em;flex:none}
.t{font-size:34px;line-height:1.3;font-weight:600}
.body{font-size:34px;width:700px}
.cta{display:inline-block;font-size:30px;padding:20px 30px;margin-top:24px}
.fl{margin-top:22px}.url{font-size:24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="s"><div style="${st(0)}" class="eyebrow">— A calmer crypto routine</div>
<div class="h">${hw}</div>
<div style="margin-top:40px">${steps.map(([n, s], i) => `<div class="row" style="${sl(2.0 + i*0.9)}"><div class="card"><span class="n1">${n}</span><span class="t">${s}</span></div></div>`).join('')}</div>
<p class="body" style="${st(5.0)};margin-top:26px">An alert is a prompt, <b>not an order.</b></p>
<div style="${st(6.0)}"><span class="cta">Join the free Discord</span><div class="fl">${logo(44)}<span class="url">MINTSCRIPT.IO</span></div></div></div></body></html>`;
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
