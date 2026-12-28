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

C.red='#E85A6B'; C.blue='#5C98F9';
const P = C.blue;
const accentCss = `.eyebrow{color:${P}}.h .m{color:${P}}.num{color:${P}}`;

// X 1200x675 — EXPLAINER STEPS layout (three numbered calendar steps for the week)
const X = base(1200, 675, accentCss + `
.gm{width:520px;height:520px;right:-120px;top:-180px}.gp{width:460px;height:460px;left:-160px;bottom:-200px}
.top{position:absolute;left:64px;right:64px;top:58px;display:flex;justify-content:space-between;align-items:flex-end}
.eyebrow{font-size:17px}.h{font-size:72px;margin-top:20px}
.lw{text-align:right}.lw .lab{font-size:14px}
.lw .row{font-family:'JetBrains Mono';font-weight:700;font-size:19px;letter-spacing:.06em;color:${C.text};margin-top:10px}
.lw .row span{color:${C.muted};font-weight:500}
.steps{position:absolute;left:64px;right:64px;top:300px;display:flex;gap:22px}
.card{flex:1;padding:24px 26px;height:230px;position:relative}
.n{font-family:'Archivo';font-weight:900;font-size:46px;color:${P};letter-spacing:-.03em;line-height:1}
.lab{font-size:14px}.card .lab{margin-top:14px;color:${P}}
.t{font-family:'Inter';font-weight:600;font-size:22px;color:${C.text};margin-top:10px;line-height:1.3}
.body{font-size:17px;margin-top:6px}
.foot{height:104px;padding:0 64px}.url{font-size:16px}.cta{font-size:19px;padding:14px 24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="top"><div><div class="eyebrow">— Crypto weekly outlook · Dec 28</div>
<div class="h">Short week.<br><span class="m">Big close.</span></div></div>
<div class="lw"><div class="lab">$BTC last week</div>
<div class="row"><span>High</span> $50.7K</div><div class="row"><span>Low</span> $44.4K</div><div class="row"><span>Close</span> $49.2K</div></div></div>
<div class="steps">
<div class="card"><div class="n">01</div><div class="lab">Wed Dec 30 · 14:00 ET</div><div class="t">Fed minutes</div><p class="body">Notes from the December meeting. No rate change, but details can move markets.</p></div>
<div class="card"><div class="n">02</div><div class="lab">Thu Dec 31 · 8:30 ET</div><div class="t">Jobless claims</div><p class="body">The last US data print of the year, on a thin holiday day.</p></div>
<div class="card" style="border-color:${P}"><div class="n">03</div><div class="lab">Jan 1 · 00:00 UTC</div><div class="t">Year-end close</div><p class="body">Monthly, quarterly and yearly candles close at once. US markets shut.</p></div>
</div>
<div class="foot"><div class="fl">${logo(40)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// IG 1080x1080 — QUOTE CARD layout (one big headline in a large card)
const IG = base(1080, 1080, accentCss + `
.gm{width:640px;height:640px;right:-200px;top:-220px}.gp{width:560px;height:560px;left:-220px;bottom:-200px}
.col{position:absolute;left:84px;right:84px;top:76px}
.card{padding:48px 56px 44px;border-color:${P};background:${C.card}}
.eyebrow{font-size:21px}
.h{font-size:96px;margin-top:26px}
.pills{display:flex;gap:16px;margin-top:34px}
.pill{font-size:20px;padding:12px 22px;color:${P}}
.lab{font-size:20px;margin-top:24px;color:${C.text}}
.body{font-size:27px;margin-top:34px}
.foot{height:132px;padding:0 84px}.url{font-size:20px}.cta{font-size:24px;padding:18px 28px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="col"><div class="card"><div class="eyebrow">— Crypto weekly outlook</div>
<div class="h">Three candles<br>close <span class="m">at once</span></div>
<div class="pills"><span class="pill">Monthly</span><span class="pill">Quarterly</span><span class="pill">Yearly</span></div>
<div class="lab">00:00 UTC · January 1</div></div>
<p class="body">BTC closed last week at <b>$49.2K</b>, inside a <b>$44.4K–$50.7K</b> range. A close is one snapshot on a thin holiday night. <b>The range tells you more.</b></p></div>
<div class="foot"><div class="fl">${logo(48)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// TikTok 1080x1920 — CHART layout (line of daily closes Dec 21–27) with word-by-word headline,
// chart draw-in, count-up close and staggered calendar rows. Safe zone x130-950, y250-1480; lower half left of x850.
const closes = [44996, 47976, 47003, 49181, 49873, 49304, 49249]; // daily closes Dec 21–27 (two exchanges agree within 0.1%)
const HI = 50681, LO = 44425, CW = 690, CH = 330, PAD = 24;
const yv = v => PAD + (HI - v) / (HI - LO) * (CH - 2*PAD);
const pts = closes.map((v,i) => [20 + i * (CW - 40) / 6, yv(v)]);
const TT = (t) => {
  const a = (s, d=0.5) => Math.max(0, Math.min(1, (t - s) / d));
  const st = (s) => { const p = a(s), e = 1 - Math.pow(1 - p, 3); return `opacity:${p};transform:translateY(${(1-e)*40}px)`; };
  const sx = (s) => { const p = a(s), e = 1 - Math.pow(1 - p, 3); return `opacity:${p};transform:translateX(${-(1-e)*60}px)`; };
  const words = ["Short","week,","big","close"];
  const hw = words.map((w,i)=>`<span style="opacity:${a(0.2+i*0.2,0.3)}${i>=2?`;color:${P}`:''}">${w}</span>`);
  const draw = 1 - Math.pow(1 - a(1.5, 1.6), 2);
  let len = 0; const segs = pts.slice(1).map((p,i)=>{const d=Math.hypot(p[0]-pts[i][0],p[1]-pts[i][1]); len+=d; return d;});
  const path = 'M' + pts.map(p=>p.map(v=>v.toFixed(1)).join(',')).join(' L');
  const cu = (v, s) => { const e = 1 - Math.pow(1 - a(s, 1.0), 3); return (v*e).toFixed(1); };
  const last = pts[6];
  return base(1080, 1920, accentCss + `
.gm{width:820px;height:820px;right:-240px;top:-200px}.gp{width:760px;height:760px;left:-260px;bottom:-160px}
.s{position:absolute;left:140px;top:270px;width:700px}
.eyebrow{font-size:25px}.h{font-size:100px;margin-top:22px}
.card{margin-top:40px;padding:22px 0 18px;position:relative}
.ch{position:relative;width:${CW}px;height:${CH}px;margin-top:10px}
.lab{font-size:20px;padding:0 24px}
.ln{position:absolute;left:0;right:0;border-top:1.5px dashed ${C.line}}
.tag{position:absolute;right:20px;font-family:'JetBrains Mono';font-weight:700;font-size:20px;color:${C.muted};letter-spacing:.06em}
.cl{display:flex;align-items:baseline;gap:16px;padding:6px 24px 0}
.cl .v{font-family:'Archivo';font-weight:900;font-size:64px;letter-spacing:-.04em;color:${P};line-height:1}
.rows{margin-top:34px}
.row{display:flex;gap:20px;align-items:baseline;font-family:'Inter';font-weight:600;font-size:31px;color:${C.text};margin-top:14px}
.row .d{font-family:'JetBrains Mono';font-weight:700;font-size:22px;color:${P};letter-spacing:.08em;width:210px;flex:none}
.cta{display:inline-block;font-size:29px;padding:18px 28px;margin-top:34px}
.fl{margin-top:26px}.url{font-size:23px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="s"><div style="${st(0)}" class="eyebrow">— Crypto weekly outlook</div>
<div class="h">${hw[0]} ${hw[1]}<br>${hw[2]} ${hw[3]}</div>
<div class="card" style="${st(1.2)}"><div class="lab">BTC daily closes · Dec 21–27</div>
<div class="ch">
<div class="ln" style="top:${PAD}px"></div><div class="tag" style="top:${PAD-30}px">HIGH $50.7K</div>
<div class="ln" style="top:${CH-PAD}px"></div><div class="tag" style="top:${CH-PAD+8}px">LOW $44.4K</div>
<svg width="${CW}" height="${CH}" style="position:absolute;left:0;top:0"><path d="${path}" fill="none" stroke="${P}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${len}" stroke-dashoffset="${len*(1-draw)}"/>
<circle cx="${last[0]}" cy="${last[1]}" r="11" fill="${P}" opacity="${a(3.0,0.3)}"/></svg></div>
<div class="cl" style="${st(3.0)}"><span class="lab" style="padding:0">Weekly close</span><span class="v">$${cu(49.2,3.0)}K</span></div></div>
<div class="rows">
<div class="row" style="${sx(4.4)}"><span class="d">WED DEC 30</span>Fed minutes</div>
<div class="row" style="${sx(4.9)}"><span class="d">THU DEC 31</span>Jobless claims</div>
<div class="row" style="${sx(5.4)}"><span class="d">JAN 1 UTC</span>The yearly close</div></div>
<div style="${st(6.6)}"><span class="cta">Join the free Discord</span><div class="fl">${logo(42)}<span class="url">MINTSCRIPT.IO</span></div></div></div></body></html>`;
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
