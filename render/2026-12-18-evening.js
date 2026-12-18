// MintScript renderer (2026-12-18 evening). Usage: node render.js OUTDIR [LOGO_PNG_ALREADY_KEYED]. Outputs final files (X 2400x1350, IG 1080, TikTok mp4).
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

// 2026-12-18 evening — EXPLAINER (category e): why crypto weekends trade thinner. Format: short guide. No numbers.
// Lead accent BLUE (#5C98F9); CTA stays mint. No sources on graphics.
// Layouts: X = explainer steps, IG = classic (headline + card, no sticker), TikTok = colour block (panel wipe-in + word-by-word headline + staggered reveal).
const A = '#5C98F9';
const ACSS = `.eyebrow{color:${A}}.h .m{color:${A}}.num{color:${A}}.gm{background:rgba(92,152,249,.17)}.gp{background:rgba(92,152,249,.08)}`;
const FOOT = (h) => `<div class="foot"><div class="fl">${logo(h)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div>`;

// X 1200x675 — EXPLAINER STEPS
const X = base(1200, 675, ACSS + `
.gm{width:520px;height:520px;right:-140px;top:-180px}.gp{width:460px;height:460px;left:-160px;bottom:-200px}
.l{position:absolute;left:64px;top:62px;width:500px}
.eyebrow{font-size:17px}.h{font-size:70px;margin-top:22px}
.body{font-size:20px;margin-top:24px;width:480px}
.steps{position:absolute;right:64px;top:62px;width:520px;display:flex;flex-direction:column;gap:14px}
.row{display:flex;gap:22px;align-items:flex-start;padding:20px 24px}
.n1{font-family:'Archivo';font-weight:900;font-size:44px;color:${A};line-height:1;letter-spacing:-.02em;width:58px;flex:none}
.t{font-family:'Inter';font-weight:600;font-size:21px;color:${C.text};line-height:1.25}
.t span{display:block;font-weight:400;font-size:17px;color:${C.muted};margin-top:5px;line-height:1.4}
.foot{height:100px;padding:0 64px}.url{font-size:16px}.cta{font-size:19px;padding:14px 24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="l"><div class="eyebrow">— Crypto explainer</div>
<div class="h">Crypto never<br>closes. <span class="m">The<br>liquidity does.</span></div>
<p class="body">Weekends are when the market is at its thinnest. <b>Read weekend moves with that in mind.</b></p></div>
<div class="steps">
<div class="card row"><div class="n1">01</div><div class="t">Part of the market goes home<span>Spot ETFs and many big desks only trade on weekdays.</span></div></div>
<div class="card row"><div class="n1">02</div><div class="t">The order book gets thinner<span>Fewer orders at each price, so one order moves price further.</span></div></div>
<div class="card row"><div class="n1">03</div><div class="t">Low-volume moves prove less<span>Give them less weight until weekday volume returns.</span></div></div>
</div>
${FOOT(38)}</body></html>`;

// IG 1080x1080 — CLASSIC (headline + card), no sticker (would add a third accent)
const IG = base(1080, 1080, ACSS + `
.gm{width:640px;height:640px;right:-180px;top:-220px}.gp{width:560px;height:560px;left:-200px;bottom:-220px}
.w{position:absolute;left:84px;right:84px;top:80px}
.eyebrow{font-size:22px}.h{font-size:100px;margin-top:24px}
.card{margin-top:40px;padding:32px 36px;display:flex;gap:28px}
.col{flex:1}.col+.col{border-left:1.5px solid ${C.line};padding-left:28px}
.lab{font-size:19px}.v{font-family:'Archivo';font-weight:900;font-size:50px;text-transform:uppercase;letter-spacing:-.01em;line-height:1;margin-top:14px}
.cap{font-size:22px;color:${C.muted};margin-top:12px;line-height:1.4}
.body{font-size:27px;margin-top:36px}
.foot{height:132px;padding:0 84px}.url{font-size:20px}.cta{font-size:24px;padding:18px 28px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="w"><div class="eyebrow">— Crypto explainer</div>
<div class="h">Same order.<br><span class="m">Bigger move.</span></div>
<div class="card"><div class="col"><div class="lab">Weekday</div><div class="v">Deep book</div><div class="cap">More orders at each price soak up a big trade.</div></div>
<div class="col"><div class="lab">Weekend</div><div class="v" style="color:${A}">Thin book</div><div class="cap">Fewer orders, so the same trade pushes price further.</div></div></div>
<p class="body">Crypto trades 24/7, but not with the same depth. <b>A weekend move on low volume proves less.</b></p></div>
${FOOT(48)}</body></html>`;

// TikTok 1080x1920 — COLOUR BLOCK. Safe zone x130-950, y250-1480; lower half (y>960) left of x850.
const TT = (t) => {
  const a = (s, d=0.5) => Math.max(0, Math.min(1, (t - s) / d));
  const ez = (p) => 1 - Math.pow(1 - p, 3);
  const st = (s) => { const e = ez(a(s)); return `opacity:${a(s)};transform:translateX(${(1-e)*-50}px)`; };
  const w = (s) => `opacity:${a(s,0.25)};display:inline-block;transform:translateY(${(1-ez(a(s,0.25)))*30}px)`;
  const words1 = ['Crypto','never','closes.'], words2 = ['The','liquidity','does.'];
  const wipe = ez(a(0, 0.7));
  return base(1080, 1920, ACSS + `
.gm{width:820px;height:820px;right:-260px;top:-220px}.gp{width:760px;height:760px;left:-260px;bottom:-160px}
.panel{position:absolute;left:130px;top:270px;width:820px;height:620px;background:${A};border-radius:26px;clip-path:inset(0 ${(1-wipe)*100}% 0 0 round 26px)}
.pin{position:absolute;left:60px;top:56px;right:56px}
.pin .eyebrow{color:${C.bg};font-size:26px}
.pin .h{color:${C.bg};font-size:80px;margin-top:28px}
.pin .h .m{color:${C.bg};opacity:.62}
.s{position:absolute;left:130px;top:945px;width:700px}
.row{display:flex;gap:24px;align-items:baseline;margin-bottom:26px}
.n1{font-family:'Archivo';font-weight:900;font-size:56px;color:${A};width:76px;flex:none;line-height:1}
.t{font-family:'Inter';font-weight:600;font-size:38px;line-height:1.25;color:${C.text}}
.body{font-size:32px;margin-top:10px}
.cta{display:inline-block;font-size:30px;padding:20px 30px;margin-top:34px}
.fl{margin-top:30px}.url{font-size:24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="panel"><div class="pin"><div class="eyebrow" style="opacity:${a(0.5)}">— Crypto weekends</div>
<div class="h">${words1.map((x,i)=>`<span style="${w(0.8+i*0.22)}">${x}</span>`).join(' ')}<br><span class="m">${words2.map((x,i)=>`<span style="${w(1.6+i*0.22)}">${x}</span>`).join(' ')}</span></div></div></div>
<div class="s">
<div class="row" style="${st(2.9)}"><div class="n1">01</div><div class="t">ETFs and many desks are offline</div></div>
<div class="row" style="${st(3.6)}"><div class="n1">02</div><div class="t">Thinner order books</div></div>
<div class="row" style="${st(4.3)}"><div class="n1">03</div><div class="t">Same order, bigger move</div></div>
<p class="body" style="${st(5.3)}"><b>Give weekend moves less weight.</b></p>
<div style="${st(6.2)}"><span class="cta">Join the free Discord</span><div class="fl">${logo(44)}<span class="url">MINTSCRIPT.IO</span></div></div></div></body></html>`;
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
