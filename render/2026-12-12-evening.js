// MintScript renderer (2026-12-12 evening). Usage: node render.js OUTDIR [LOGO_PNG_ALREADY_KEYED]. Outputs final files (X 2400x1350, IG 1080, TikTok mp4).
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

// 2026-12-12 evening — Market data deep-dive (category d): US spot bitcoin ETF flows. Format: thread / long read.
// Lead accent PURPLE (#A98EFA); CTA stays mint. Two accents max: negatives shown in muted grey, not red. No sources on graphics.
// Facts (two sources each, behind the scenes): week to Fri 11 Dec net about +$571M (570.8 summed daily / 571.3 reported);
// daily Mon +213.9, Tue +418.1, Wed +177.1, Thu -41 (41.1 / 40.8), Fri -197.2; week to 4 Dec -$1.8B.
// Layouts: X = big number, IG = day sheet, TikTok = split comparison (word-by-word headline + count-up + staggered reveal).
// Last 2 sets used quote card/explainer steps/chart (12 Dec AM) and chart/colour block/classic (11 Dec PM).
const A = '#A98EFA';
const ACSS = `.eyebrow{color:${A}}.h .m{color:${A}}.num{color:${A}}.gm{background:rgba(169,142,250,.18)}.gp{background:rgba(169,142,250,.08)}`;

// X 1200x675 — BIG NUMBER
const X = base(1200, 675, ACSS + `
.gm{width:560px;height:560px;right:-120px;top:-200px}.gp{width:460px;height:460px;left:-160px;bottom:-200px}
.l{position:absolute;left:64px;top:60px;width:600px}
.eyebrow{font-size:17px}.h{font-size:70px;margin-top:22px}
.body{font-size:21px;margin-top:26px;width:570px}
.card{position:absolute;right:64px;top:60px;width:420px;height:448px;padding:36px 38px;border-top:6px solid ${A}}
.lab{font-size:15px;line-height:1.6;width:250px}.num{font-size:86px;margin-top:58px;white-space:nowrap;letter-spacing:-.02em}
.pill{font-size:14px;padding:7px 14px;color:${A};position:absolute;right:30px;top:28px}
.cap{font-size:20px;color:${C.muted};margin-top:26px}.cap b{color:${C.text};font-weight:600}
.foot{height:104px;padding:0 64px}.url{font-size:16px}.cta{font-size:19px;padding:14px 24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="l"><div class="eyebrow">— Crypto data · Bitcoin ETF flows</div>
<div class="h">One green week<br><span class="m">isn't a trend</span></div>
<p class="body">US spot bitcoin ETFs took in money this week, after <b>$1.8B left the week before.</b> But Thursday and Friday both closed with outflows.</p></div>
<div class="card"><span class="pill">Weekly</span><div class="lab">Net flow<br>Week to Dec 11</div><div class="num">+$571M</div><div class="cap">Week before: <b>−$1.8B</b><br>Last two days: <b>outflows</b></div></div>
<div class="foot"><div class="fl">${logo(40)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// IG 1080x1080 — DAY SHEET (daily flows, Mon-Fri)
const DAYS = [['Mon','Dec 7',213.9,'+$214M'],['Tue','Dec 8',418.1,'+$418M'],['Wed','Dec 9',177.1,'+$177M'],['Thu','Dec 10',-41,'−$41M'],['Fri','Dec 11',-197.2,'−$197M']];
const row = ([d, dt, v, s]) => `<div class="row"><div class="t">${d}<span class="lab"> ${dt}</span></div><div class="track"><div class="bar" style="width:${Math.abs(v)/418.1*100}%;background:${v>0?A:'#3A3D4A'}"></div></div><div class="v" style="color:${v>0?C.text:C.muted}">${s}</div></div>`;
const IG = base(1080, 1080, ACSS + `
.gm{width:640px;height:640px;right:-160px;top:-200px}.gp{width:560px;height:560px;left:-200px;bottom:-220px}
.w{position:absolute;left:84px;right:84px;top:72px}
.eyebrow{font-size:22px}.h{font-size:88px;margin-top:22px}
.sheet{margin-top:34px}
.row{display:grid;grid-template-columns:200px 1fr 170px;gap:24px;align-items:center;padding:21px 0;border-top:1.5px solid ${C.line}}
.t{font-family:'Inter';font-weight:600;font-size:30px}.t .lab{font-size:18px}
.track{height:22px}.bar{height:22px;border-radius:6px}
.v{font-family:'JetBrains Mono';font-weight:700;font-size:26px;text-align:right}
.tot{display:flex;justify-content:space-between;align-items:baseline;border-top:1.5px solid ${C.line};padding-top:18px}
.tot .lab{font-size:20px}.num{font-size:56px}
.foot{height:132px;padding:0 84px}.url{font-size:20px}.cta{font-size:24px;padding:18px 28px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="w"><div class="eyebrow">— Bitcoin ETF flows · this week</div>
<div class="h">Read the shape,<br><span class="m">not the total</span></div>
<div class="sheet">${DAYS.map(row).join('')}
<div class="tot"><span class="lab">Week net · strong start, red finish</span><span class="num">+$571M</span></div></div></div>
<div class="foot"><div class="fl">${logo(48)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// TikTok 1080x1920 — SPLIT COMPARISON, animated. Safe zone x130-950, y250-1480; lower half (y>960) left of x850.
const TT = (t) => {
  const a = (s, d=0.5) => Math.max(0, Math.min(1, (t - s) / d));
  const st = (s) => { const p = a(s), e = 1 - Math.pow(1 - p, 3); return `opacity:${p};transform:translateY(${(1-e)*30}px)`; };
  const words = ['One', 'green', 'week', '<span class="m">isn\'t a</span>', '<span class="m">trend</span>'];
  const head = words.map((w, i) => `<span style="opacity:${a(0.3 + i*0.25, 0.3)}">${w}</span>`);
  const ease = (p) => 1 - Math.pow(1 - p, 3);
  const n1 = (ease(a(1.9, 1.2)) * 1.8).toFixed(1), n2 = Math.round(ease(a(2.9, 1.4)) * 571);
  return base(1080, 1920, ACSS + `
.gm{width:820px;height:820px;right:-240px;top:-200px}.gp{width:760px;height:760px;left:-260px;bottom:-160px}
.s{position:absolute;left:130px;top:270px;width:820px}
.eyebrow{font-size:26px}.h{font-size:100px;margin-top:24px}
.split{display:grid;grid-template-columns:1fr 1fr;margin-top:50px}
.half{min-width:0;padding:30px 28px 34px;border:1.5px solid ${C.line};background:${C.card}}
.half.a{border-radius:26px 0 0 26px}.half.b{border-radius:0 26px 26px 0;border-left:none;background:${C.card2};border-top:6px solid ${A}}
.lab{font-size:21px}.num{font-size:74px;margin-top:22px;display:block;white-space:nowrap}.num.g{color:${C.muted}}
.lower{width:700px;margin-top:46px}
.body{font-size:36px}
.cta{display:inline-block;font-size:30px;padding:20px 30px;margin-top:40px}
.fl{margin-top:34px}.url{font-size:24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="s"><div style="${st(0)}" class="eyebrow">— Crypto ETF flows</div>
<div class="h">${head.slice(0,3).join(' ')}<br>${head.slice(3).join(' ')}</div>
<div class="split" style="${st(1.6)}">
<div class="half a"><div class="lab">Last week</div><div class="num g">−$${n1}B</div></div>
<div class="half b"><div class="lab">This week</div><div class="num">+$${n2}M</div></div></div>
<div class="lower"><p class="body" style="${st(4.6)}">But Thursday and Friday <b>both closed with outflows.</b></p>
<p class="body" style="${st(6.0)};margin-top:22px"><b>Read the trend,</b> not one headline.</p>
<div style="${st(7.0)}"><span class="cta">Join the free Discord</span><div class="fl">${logo(44)}<span class="url">MINTSCRIPT.IO</span></div></div></div></div></body></html>`;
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
