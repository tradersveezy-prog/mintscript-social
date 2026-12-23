// MintScript renderer (2026-12-23 morning). Usage: node render.js OUTDIR [LOGO_PNG_ALREADY_KEYED]. Outputs final files (X 2400x1350, IG 1080, TikTok mp4).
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



// 2026-12-23 morning — Product (category f) with an education angle: let alerts do the watching. Format: short and useful.
// Layouts: X = explainer steps (01-02-03), IG = quote card (reused: every layout but chart/explainer steps was used in the last 2 sets),
// TikTok = chart (schematic line draw-in to an alert level, labelled illustration). Lead accent: BLUE (#5C98F9); CTA stays mint. No sources on graphics.
const A = '#5C98F9';
const pCss = `.eyebrow{color:${A}}.h .m{color:${A}}.num{color:${A}}
.gm{background:rgba(92,152,249,.16)}.gp{background:rgba(92,152,249,.08)}`;

// X 1200x675 — EXPLAINER STEPS
const X = base(1200, 675, pCss + `
.gm{width:560px;height:560px;right:-160px;top:-240px}.gp{width:460px;height:460px;left:-160px;bottom:-220px}
.top{position:absolute;left:64px;right:64px;top:46px}
.eyebrow{font-size:17px}.h{font-size:58px;margin-top:16px}
.steps{position:absolute;left:64px;right:64px;top:228px;height:300px;display:flex;gap:20px}
.st{flex:1;padding:28px 30px}
.n1{font-family:'Archivo';font-weight:900;font-size:64px;letter-spacing:-.04em;color:${A};line-height:1}
.t{font-family:'Archivo';font-weight:900;text-transform:uppercase;font-size:32px;line-height:.95;margin-top:16px}
.body{font-size:19px;margin-top:14px}
.foot{height:104px;padding:0 64px}.url{font-size:16px}.cta{font-size:19px;padding:14px 24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="top"><div class="eyebrow">— Crypto routine · Alerts</div>
<div class="h">Let the alert<br><span class="m">do the watching</span></div></div>
<div class="steps">
<div class="card st"><div class="n1">01</div><div class="t">Pick your levels</div><p class="body">Do it while the market is quiet, <b>before the move.</b></p></div>
<div class="card st"><div class="n1">02</div><div class="t">Set an alert</div><p class="body">Then <b>close the chart.</b> Price doesn't need you watching it.</p></div>
<div class="card st"><div class="n1">03</div><div class="t">Decide when it fires</div><p class="body">Check your plan, <b>not the latest candle.</b></p></div>
</div>
<div class="foot"><div class="fl">${logo(40)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// IG 1080x1080 — QUOTE CARD
const IG = base(1080, 1080, pCss + `
.gm{width:640px;height:640px;right:-220px;top:-260px}.gp{width:560px;height:560px;left:-220px;bottom:-200px}
.q{position:absolute;left:80px;right:80px;top:96px;padding:64px 64px 56px;border-color:${A}}
.qm{font-family:'Archivo';font-weight:900;font-size:150px;line-height:.6;color:${A};height:70px}
.eyebrow{font-size:21px}
.h{font-size:92px;margin-top:26px}
.body{font-size:30px;margin-top:32px}
.row{position:absolute;left:80px;right:80px;top:812px;display:flex;gap:14px}
.pill{font-size:19px;padding:10px 20px;color:${A}}
.foot{height:130px;padding:0 80px}.url{font-size:20px}.cta{font-size:24px;padding:18px 30px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="card q"><div class="eyebrow">— Crypto routine</div>
<div class="h">Watching every candle<br><span class="m">isn't a strategy</span></div>
<p class="body">More screen time usually means <b>more trades you didn't plan.</b> Set your levels, set an alert, step away.</p></div>
<div class="row"><span class="pill">Alerts</span><span class="pill">Mozzie</span><span class="pill">Market updates</span></div>
<div class="foot"><div class="fl">${logo(48)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// TikTok 1080x1920 — CHART layout, line draw-in. Safe zone x130-950, y250-1480; lower half (y>960) left of x850.
const PTS = [[0,300],[60,250],[110,280],[170,215],[230,240],[290,170],[350,200],[410,130],[470,150],[530,80],[590,40],[660,20]];
const LEVEL = 100; // alert level (y in svg coords), schematic only
const TT = (t) => {
  const a = (s, d=0.5) => Math.max(0, Math.min(1, (t - s) / d));
  const e3 = (p) => 1 - Math.pow(1 - p, 3);
  const words = ['Stop','watching','every','crypto','candle'];
  const wd = (i) => { const p = e3(a(0.2 + i*0.22, 0.35)); return `display:inline-block;opacity:${p};transform:translateY(${(1-p)*30}px)`; };
  const fade = (s, d=0.5) => { const p = e3(a(s, d)); return `opacity:${p};transform:translateY(${(1-p)*24}px)`; };
  const d = 'M' + PTS.map(p => p.join(',')).join(' L');
  const L = 1200, draw = e3(a(2.0, 2.2));
  const ping = a(3.75, 0.35), pulse = t > 3.75 ? (Math.sin((t-3.75)*5)+1)/2 : 0;
  return base(1080, 1920, pCss + `
.gm{width:820px;height:820px;right:-240px;top:-200px}.gp{width:760px;height:760px;left:-260px;bottom:-160px}
.s{position:absolute;left:130px;top:270px;width:800px}
.eyebrow{font-size:26px}.h{font-size:84px;margin-top:22px;white-space:nowrap}
.chart{margin-top:40px;padding:24px 26px 14px;width:700px}
.lab{font-size:20px}
.lower{width:700px}
.body{font-size:36px;margin-top:40px}
.cta{display:inline-block;font-size:30px;padding:20px 30px;margin-top:28px}
.fl{margin-top:24px}.url{font-size:24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="s"><div class="eyebrow" style="${fade(0)}">— Crypto routine</div>
<div class="h">${words.slice(0,2).map((w,i)=>`<span style="${wd(i)}">${w}</span>`).join(' ')}<br>${words.slice(2,4).map((w,i)=>`<span style="${wd(i+2)}">${w}</span>`).join(' ')}<br><span class="m" style="${wd(4)}">${words[4]}</span></div>
<div class="card chart" style="${fade(1.6)}"><div class="lab">Illustration</div>
<svg width="648" height="300" viewBox="-10 0 690 320" style="display:block;margin-top:10px">
<line x1="0" y1="${LEVEL}" x2="670" y2="${LEVEL}" stroke="${C.muted}" stroke-width="3" stroke-dasharray="12 10"/>
<text x="0" y="${LEVEL-14}" fill="${C.muted}" font-family="JetBrains Mono" font-weight="700" font-size="20" letter-spacing="2">YOUR LEVEL</text>
<path d="${d}" fill="none" stroke="${A}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="${L}" stroke-dashoffset="${L*(1-draw)}"/>
<circle cx="513" cy="${LEVEL}" r="${(14+pulse*10)*ping}" fill="none" stroke="${A}" stroke-width="3" opacity="${ping*(1-pulse*0.6)}"/>
<circle cx="513" cy="${LEVEL}" r="${10*ping}" fill="${A}"/>
<text x="490" y="${LEVEL-20}" text-anchor="end" fill="${C.text}" font-family="JetBrains Mono" font-weight="700" font-size="22" letter-spacing="2" opacity="${ping}">ALERT FIRES</text>
</svg></div>
<div class="lower">
<p class="body" style="${fade(4.6,0.6)}">Set the level. Close the app. <b>Look when the alert fires.</b></p>
<div style="${fade(6.2)}"><span class="cta">Join the free Discord</span><div class="fl">${logo(44)}<span class="url">MINTSCRIPT.IO</span></div></div></div></div></body></html>`;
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
