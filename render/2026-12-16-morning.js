// MintScript renderer (2026-12-16 morning). Usage: node render.js OUTDIR [LOGO_PNG_ALREADY_KEYED]. Outputs final files (X 2400x1350, IG 1080, TikTok mp4).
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

// 2026-12-16 morning — TRADING EDUCATION (category h): moving averages and lag. A simple moving average sits about half its length behind
// price (200-day ~ 100 days), so crosses come late and flat averages whipsaw in ranges. Use slope / side of price as context, not a trigger.
// Format: thread / long read. Lead accent MINT (#2FD98A); CTA stays mint. No sources on graphics.
// Layouts: X = day sheet (lag table), IG = explainer steps, TikTok = colour block (word-by-word headline + count-up + staggered reveal).
const A = C.mint;
const ACSS = `.eyebrow{color:${A}}.h .m{color:${A}}.num{color:${A}}.gm{background:rgba(47,217,138,.16)}.gp{background:rgba(47,217,138,.07)}`;

// X 1200x675 — DAY SHEET (lag table)
const row = (w, d, pct) => `<div class="row"><span class="rw">${w}</span><span class="track"><i style="width:${pct}%"></i></span><span class="rd">~${d} days</span></div>`;
const X = base(1200, 675, ACSS + `
.gm{width:520px;height:520px;right:-140px;top:-200px}.gp{width:440px;height:440px;left:-180px;bottom:-240px}
.w{position:absolute;left:64px;top:62px;width:500px}
.eyebrow{font-size:16px}.h{font-size:66px;margin-top:18px}
.body{font-size:21px;margin-top:24px}
.card{position:absolute;right:64px;top:62px;width:520px;padding:28px 32px 26px}
.lab{font-size:14px}
.row{display:flex;align-items:center;gap:16px;padding:22px 0;border-bottom:1.5px solid ${C.line}}
.row:last-of-type{border-bottom:0}
.rw{font-family:'JetBrains Mono';font-weight:700;font-size:18px;width:110px;letter-spacing:.06em}
.track{flex:1;height:14px;background:${C.card2};border-radius:7px;overflow:hidden}
.track i{display:block;height:100%;background:${A};border-radius:7px}
.rd{font-family:'Archivo';font-weight:900;font-size:30px;color:${A};width:150px;text-align:right;letter-spacing:-.02em}
.note{font-size:16px;color:${C.muted};margin-top:12px}
.foot{height:104px;padding:0 64px}.url{font-size:16px}.cta{font-size:19px;padding:14px 24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="w"><div class="eyebrow">— Trading basics · Moving averages</div>
<div class="h">Moving averages<br><span class="m">live in the past</span></div>
<p class="body">A simple moving average sits <b>about half its length behind price.</b> That's why crosses <b>arrive late by design.</b></p></div>
<div class="card"><div class="lab">Simple average · roughly how far behind price</div>
${row('20-day', 10, 10)}${row('50-day', 25, 25)}${row('200-day', 100, 100)}
<p class="body note">Shorter or exponential averages react faster, but get faked out more.</p></div>
<div class="foot"><div class="fl">${logo(40)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// IG 1080x1080 — EXPLAINER STEPS
const step = (n, t, d) => `<div class="stp"><span class="n1">${n}</span><div><div class="t">${t}</div><p class="body">${d}</p></div></div>`;
const IG = base(1080, 1080, ACSS + `
.gm{width:640px;height:640px;right:-160px;top:-200px}.gp{width:560px;height:560px;left:-200px;bottom:-220px}
.w{position:absolute;left:84px;right:84px;top:76px}
.eyebrow{font-size:22px}.h{font-size:80px;margin-top:20px}
.steps{margin-top:34px}
.stp{display:flex;gap:28px;align-items:flex-start;padding:18px 0;border-top:1.5px solid ${C.line}}
.n1{font-family:'Archivo';font-weight:900;font-size:46px;color:${A};width:70px;letter-spacing:-.04em;line-height:1}
.t{font-family:'Archivo';font-weight:900;text-transform:uppercase;font-size:31px;line-height:1}
.body{font-size:23px;margin-top:6px;line-height:1.4}
.foot{height:132px;padding:0 84px}.url{font-size:20px}.cta{font-size:24px;padding:18px 28px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="w"><div class="eyebrow">— Trading basics · Moving averages</div>
<div class="h">Read the average,<br><span class="m">don't obey it</span></div>
<div class="steps">
${step('01', 'It lags by design', 'A simple average sits about <b>half its length behind price.</b>')}
${step('02', 'Crosses come late', 'By the time two averages cross, <b>much of the move is often done.</b>')}
${step('03', 'Ranges cause whipsaws', 'A flat average gets crossed <b>again and again</b> without meaning much.')}
${step('04', 'Use it as context', 'Its slope and <b>which side price is on</b> say more than any single cross.')}
</div></div>
<div class="foot"><div class="fl">${logo(48)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// TikTok 1080x1920 — COLOUR BLOCK, animated. Safe zone x130-950, y250-1480; lower half (y>960) left of x850.
const TT = (t) => {
  const a = (s, d=0.5) => Math.max(0, Math.min(1, (t - s) / d));
  const st = (s) => { const p = a(s), e = 1 - Math.pow(1 - p, 3); return `opacity:${p};transform:translateY(${(1-e)*40}px)`; };
  const words = ['Your', '200-day', 'average'], wordsM = ['is', 'running', 'late'];
  const w = (txt, i) => `<span style="display:inline-block;opacity:${a(0.3 + i * 0.22, 0.3)};transform:translateY(${(1 - a(0.3 + i * 0.22, 0.3)) * 24}px)">${txt}</span>`;
  const n = Math.round(100 * (1 - Math.pow(1 - Math.min(1, a(2.6, 1.6)), 3)));
  return base(1080, 1920, ACSS + `
.gm{width:820px;height:820px;right:-240px;top:-200px}.gp{width:760px;height:760px;left:-260px;bottom:-160px}
.s{position:absolute;left:130px;top:270px;width:820px}
.eyebrow{font-size:26px}.h{font-size:100px;margin-top:24px}
.blk{width:720px;margin-top:44px;background:${A};color:${C.bg};border-radius:26px;padding:34px 40px 36px}
.blk .lab{color:${C.bg};opacity:.8;font-size:22px;font-weight:700}
.blk .num{color:${C.bg};font-size:210px;display:block;width:max-content;margin-top:6px}
.blk .t{font-family:'Archivo';font-weight:900;text-transform:uppercase;font-size:44px;line-height:1;margin-top:4px}
.lower{width:720px}
.body{font-size:31px;margin-top:36px}
.cta{display:inline-block;font-size:30px;padding:20px 30px;margin-top:30px}
.fl{margin-top:28px}.url{font-size:24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="s"><div style="${st(0)}" class="eyebrow">— Crypto trading basics</div>
<div class="h">${words.map(w).join(' ')}<br><span class="m">${wordsM.map((x, i) => w(x, i + 3)).join(' ')}</span></div>
<div class="blk" style="${st(2.2)}"><div class="lab">A simple 200-day average sits about</div><div class="num">${n}</div><div class="t">days behind price</div></div>
<div class="lower"><p class="body" style="${st(4.8)}">So crosses come late by design. <b>Use it as context, not as a trigger.</b></p>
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
