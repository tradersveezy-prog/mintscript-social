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

// 2026-12-28 evening — trading education (h): position sizing and drawdown math (short guide). Lead accent AMBER.
// Layouts: X = classic (headline, body, drawdown card), IG = big number (+100%), TikTok = day sheet adapted as a drawdown sheet
// (hook headline static from frame 1; rows slide in from t=0.1 with count-up, staggered reveal, payoff by ~5s).
const AM = C.amber;
const glow = `.gm{background:rgba(244,168,35,.15)}.gp{background:rgba(244,168,35,.07)}.eyebrow{color:${AM}}.h .m{color:${AM}}.num{color:${AM}}`;
const ROWS = [['Down 10%','+11%',11],['Down 25%','+33%',33],['Down 50%','+100%',100],['Down 75%','+300%',300]];

// X 1200x675 — CLASSIC
const X = base(1200, 675, glow + `
.gm{width:560px;height:560px;right:-140px;top:-200px}.gp{width:460px;height:460px;left:-160px;bottom:-200px}
.w{position:absolute;left:64px;right:64px;top:54px}
.eyebrow{font-size:17px}.h{font-size:72px;margin-top:20px}
.row2{display:flex;gap:40px;margin-top:32px;align-items:flex-start}
.body{font-size:22px;width:540px}
.card{width:490px;padding:14px 30px}
.lab{font-size:14px}
.row{display:flex;justify-content:space-between;align-items:center;padding:11px 0;border-bottom:1.5px solid ${C.line}}
.row:last-child{border-bottom:none}
.t{font-family:'Inter';font-weight:600;font-size:22px}.n2{font-family:'Archivo';font-weight:900;font-size:30px;color:${AM};letter-spacing:-.02em}
.foot{height:104px;padding:0 64px}.url{font-size:16px}.cta{font-size:19px;padding:14px 24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="w"><div class="eyebrow">— Crypto education · Position sizing</div>
<div class="h">Size by the loss,<br><span class="m">not the feeling.</span></div>
<div class="row2"><p class="body">Losses and gains aren't symmetric. The deeper the drawdown, the bigger the gain you need just to get back. <b>So decide what a stop-out costs before you pick the size.</b></p>
<div class="card"><div class="row"><span class="lab">If you're</span><span class="lab">You need</span></div>
${ROWS.slice(0,3).map(r=>`<div class="row"><span class="t">${r[0]}</span><span class="n2">${r[1]}</span></div>`).join('')}</div></div></div>
<div class="foot"><div class="fl">${logo(40)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// IG 1080x1080 — BIG NUMBER
const IG = base(1080, 1080, glow + `
.gm{width:640px;height:640px;right:-160px;top:-200px}.gp{width:560px;height:560px;left:-200px;bottom:-220px}
.w{position:absolute;left:84px;right:84px;top:76px}
.eyebrow{font-size:22px}
.big{margin-top:22px}
.num{font-size:250px}
.cap{font-size:30px;color:${C.muted};line-height:1.35;margin-top:14px}.cap b{color:${C.text};font-weight:600}
.h{font-size:80px;margin-top:34px}
.body{font-size:26px;margin-top:24px}
.foot{height:132px;padding:0 84px}.url{font-size:20px}.cta{font-size:24px;padding:18px 28px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="w"><div class="eyebrow">— Crypto education · Risk math</div>
<div class="big"><div class="num">+100%</div><div class="cap">The gain it takes to recover <b>from a 50% loss.</b></div></div>
<div class="h">Losses compound<br><span class="m">against you.</span></div>
<p class="body">That's why size comes first. <b>Pick what a stop-out may cost, then size the position to fit.</b></p></div>
<div class="foot"><div class="fl">${logo(48)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// TikTok 1080x1920 — DAY SHEET (drawdown sheet). Safe zone x130-950, y250-1480; lower half left of x850.
// Hook headline and eyebrow are fully visible at t=0; motion starts at t=0.1 on the rows.
const TT = (t) => {
  const a = (s, d=0.5) => Math.max(0, Math.min(1, (t - s) / d));
  const ez = (p) => 1 - Math.pow(1 - p, 3);
  const st = (s) => { const p = a(s); return `opacity:${p};transform:translateY(${(1-ez(p))*36}px)`; };
  const slide = (s) => { const p = a(s, 0.4); return `opacity:${p};transform:translateX(${(1-ez(p))*-80}px)`; };
  const rows = ROWS.map((r,i)=>{ const s = 0.1 + i*0.75; const v = Math.round(r[2]*ez(a(s+0.15, 0.6)));
    return `<div class="row" style="${slide(s)}"><span class="t">${r[0]}</span><span class="arr">→</span><span class="n2">+${v}%</span></div>`; }).join('');
  return base(1080, 1920, glow + `
.gm{width:820px;height:820px;right:-240px;top:-200px}.gp{width:760px;height:760px;left:-260px;bottom:-160px}
.s{position:absolute;left:130px;top:280px;width:720px}
.eyebrow{font-size:26px}.h{font-size:118px;margin-top:24px}
.card{margin-top:40px;padding:8px 34px;width:720px}
.hdr{display:flex;justify-content:space-between;padding:20px 0 12px;border-bottom:1.5px solid ${C.line}}
.lab{font-size:19px}
.row{display:flex;justify-content:space-between;align-items:center;padding:20px 0;border-bottom:1.5px solid ${C.line}}
.row:last-child{border-bottom:none}
.t{font-family:'Inter';font-weight:600;font-size:34px;width:260px}.arr{color:${C.muted};font-size:34px}
.n2{font-family:'Archivo';font-weight:900;font-size:56px;color:${AM};letter-spacing:-.03em;width:230px;text-align:right}
.body{font-size:32px;margin-top:30px}
.cta{display:inline-block;font-size:28px;padding:18px 28px;margin-top:24px}
.fl{margin-top:22px}.url{font-size:22px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="s"><div class="eyebrow">— Crypto risk math</div>
<div class="h">Lose 50%?<br><span class="m">Need +100%.</span></div>
<div class="card"><div class="hdr"><span class="lab">If you're</span><span class="lab">To get back</span></div>${rows}</div>
<p class="body" style="${st(3.6)}">Losses compound against you. <b>Size every trade by what a stop-out costs.</b></p>
<div style="${st(4.6)}"><span class="cta">Join the free Discord</span><div class="fl">${logo(42)}<span class="url">MINTSCRIPT.IO</span></div></div></div></body></html>`;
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
