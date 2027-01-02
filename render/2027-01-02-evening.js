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

// 2027-01-02 evening — explainer (e): why weekend crypto moves fake you out (thin weekend liquidity). Short and useful. Lead accent AMBER.
// Layouts: X = split comparison (weekdays vs weekend), IG = big number (24/7), TikTok = day sheet (Mon–Sun rows; reused, only big number, chart and split comparison were unused in the last 2 sets, and chart needs sourced data).
// TikTok: hook headline static from frame 1; day rows slide in from t=0.1 staggered; weekend rows light up amber at 2.3s; secondary line 3.2s; word-by-word payoff from 4.2s; CTA at 5.6s.
const AM = C.amber, MT = C.mint;
const glow = `.gm{background:rgba(244,168,35,.15)}.gp{background:rgba(244,168,35,.06)}.eyebrow{color:${AM}}.h .m{color:${AM}}.num{color:${AM}}`;

// X 1200x675 — SPLIT COMPARISON
const X = base(1200, 675, glow + `
.gm{width:560px;height:560px;right:-140px;top:-200px}.gp{width:460px;height:460px;left:-160px;bottom:-220px}
.w{position:absolute;left:64px;right:64px;top:50px}
.eyebrow{font-size:17px}.h{font-size:60px;margin-top:14px}
.sp{display:flex;gap:22px;margin-top:26px}
.card{flex:1;padding:22px 28px}
.card.r{border-color:${AM}}
.lab{font-size:16px}.card.r .lab{color:${AM}}
.row{font-family:'JetBrains Mono';font-weight:700;font-size:20px;color:${C.text};margin-top:12px}
.row i{font-style:normal;color:${C.muted};margin-right:10px}
.card.r .row i{color:${AM}}
.cap{font-size:19px;color:${C.muted};margin-top:14px;line-height:1.35}.cap b{color:${C.text}}
.foot{height:96px;padding:0 64px}.url{font-size:16px}.cta{font-size:19px;padding:14px 24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="w"><div class="eyebrow">— Crypto basics · Weekend liquidity</div>
<div class="h">Weekend moves run<br>on <span class="m">thin air</span></div>
<div class="sp"><div class="card"><div class="lab">Mon–Fri</div>
<div class="row"><i>+</i>Full trading desks</div><div class="row"><i>+</i>ETFs and stocks open</div><div class="row"><i>+</i>Deeper order books</div>
<p class="cap"><b>Big orders get absorbed.</b></p></div>
<div class="card r"><div class="lab">Sat–Sun</div>
<div class="row"><i>−</i>Skeleton crew</div><div class="row"><i>−</i>ETFs and stocks closed</div><div class="row"><i>−</i>Thinner order books</div>
<p class="cap"><b>Small orders move price further.</b> Volume: you and two bots.</p></div></div></div>
<div class="foot"><div class="fl">${logo(38)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// IG 1080x1080 — BIG NUMBER
const IG = base(1080, 1080, glow + `
.gm{width:640px;height:640px;right:-180px;top:-220px}.gp{width:560px;height:560px;left:-200px;bottom:-220px}
.w{position:absolute;left:84px;right:84px;top:76px}
.eyebrow{font-size:22px}
.num{font-size:330px;margin-top:10px;line-height:.95}
.h{font-size:76px;margin-top:10px}
.body{font-size:27px;margin-top:28px;width:860px}
.pill{font-size:20px;padding:10px 20px;color:${AM};margin-top:28px}
.foot{height:132px;padding:0 84px}.url{font-size:20px}.cta{font-size:24px;padding:18px 28px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="w"><div class="eyebrow">— Crypto basics · Weekends</div>
<div class="num">24/7</div>
<div class="h">The market never closes.<br><span class="m">The desks do.</span></div>
<p class="body">On weekends, fewer big players are online and order books thin out. <b>Smaller orders move price further, and weekday volume can undo it.</b></p>
<span class="pill">Weekend breakout = unconfirmed</span></div>
<div class="foot"><div class="fl">${logo(48)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// TikTok 1080x1920 — DAY SHEET. Safe zone x130-950, y250-1480; lower half (y>960) left of x850.
const days = [['Mon','Full desk'],['Tue','Full desk'],['Wed','Full desk'],['Thu','Full desk'],['Fri','Full desk'],['Sat','Skeleton crew'],['Sun','Skeleton crew']];
const TT = (t) => {
  const a = (s, d=0.5) => Math.max(0, Math.min(1, (t - s) / d));
  const ease = (p) => 1 - Math.pow(1 - p, 3);
  const words = 'Weekend breakout? Wait for Monday.'.split(' ');
  const pay = words.map((w, i) => `<span style="opacity:${a(4.2 + i*0.18, 0.25)}">${w}</span>`).join(' ');
  const hi = a(2.3, 0.4), cta = a(5.6, 0.4);
  const rows = days.map(([d, s], i) => { const p = ease(a(0.1 + i*0.22, 0.4)); const we = i >= 5;
    return `<div class="rw" style="opacity:${Math.min(1,a(0.1+i*0.22,0.2))};transform:translateX(${(1-p)*-60}px);${we && hi>0 ? `border-color:${AM};box-shadow:0 0 ${36*hi}px rgba(244,168,35,${0.45*hi})` : ''}"><span class="d">${d}</span><span class="st" style="color:${we ? (hi>0 ? AM : C.muted) : C.muted}">${s}</span></div>`; }).join('');
  return base(1080, 1920, glow + `
.gm{width:820px;height:820px;right:-240px;top:-200px}.gp{width:760px;height:760px;left:-260px;bottom:-160px}
.s{position:absolute;left:130px;top:262px;width:820px}
.eyebrow{font-size:25px}.h{font-size:86px;margin-top:16px;width:820px}
.g{margin-top:28px;width:700px;display:flex;flex-direction:column;gap:9px}
.rw{height:56px;background:${C.card};border:1.5px solid ${C.line};border-radius:14px;display:flex;align-items:center;justify-content:space-between;padding:0 26px}
.d{font-family:'JetBrains Mono';font-weight:700;font-size:26px;color:${C.text};text-transform:uppercase;letter-spacing:.1em}
.st{font-family:'JetBrains Mono';font-weight:500;font-size:22px;text-transform:uppercase;letter-spacing:.08em}
.body{font-size:33px;margin-top:20px;width:700px}
.pay{font-family:'Archivo';font-weight:900;text-transform:uppercase;font-size:54px;line-height:1;letter-spacing:-.01em;color:${C.text};margin-top:18px;width:700px}
.bot{display:flex;align-items:center;gap:26px;margin-top:24px;width:700px}
.cta{display:inline-block;font-size:27px;padding:17px 24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="s"><div class="eyebrow">— Crypto · Weekend trading</div>
<div class="h">Why weekend crypto<br>moves <span class="m">fake you out</span></div>
<div class="g">${rows}</div>
<p class="body" style="opacity:${a(3.2,0.4)}">Thin order books: <b>small orders move price further.</b></p>
<div class="pay">${pay}</div>
<div class="bot" style="opacity:${cta};transform:translateY(${(1-ease(cta))*30}px)"><span class="cta">Join the free Discord</span>${logo(42)}</div></div></body></html>`;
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
    const r = await p.evaluate(([w,h,zone]) => [...document.querySelectorAll('.eyebrow,.h,.body,.num,.card,.pill,.cta,.url,.sticker,.v,.lab,img,.cap,.row,.rw,.d,.st')].map(e => { const b = e.getBoundingClientRect(); const bad = b.right > w || b.bottom > h || b.left < 0 || e.scrollWidth > e.clientWidth + 1 || (zone && (b.left < 130 || b.right > 950 || b.top < 250 || b.bottom > 1480 || (b.bottom > 960 && b.right > 850))); return bad ? `${e.className||e.tagName} [${[b.left,b.top,b.right,b.bottom].map(Math.round)}]` : null; }).filter(Boolean), [w,h,zone]);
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
