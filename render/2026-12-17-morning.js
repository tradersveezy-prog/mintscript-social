// MintScript renderer (2026-12-17 morning). Usage: node render.js OUTDIR [LOGO_PNG_ALREADY_KEYED]. Outputs final files (X 2400x1350, IG 1080, TikTok mp4).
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

// 2026-12-17 morning — MARKET DATA DEEP-DIVE (category d): spot Bitcoin ETF flows, read properly.
// Week of Dec 7–11: +$571M, first inflow week after six outflow weeks (~$7.8B). Daily: +214, +418, +177, −41, −197 ($M).
// One fund (FBTC) took ~$606M, more than the group total. Net inflows since launch ~ $50B.
// Format: thread / long read. Lead accent BLUE (#5C98F9); CTA stays mint; red only for negative numbers. No sources on graphics.
// Layouts: X = chart (daily bars), IG = classic (headline + card, no sticker), TikTok = explainer steps (headline mask-wipe + timeline draw-in + step pop).
const A = '#5C98F9', RED = '#E85A6B';
const ACSS = `.eyebrow{color:${A}}.h .m{color:${A}}.num{color:${A}}.gm{background:rgba(92,152,249,.17)}.gp{background:rgba(92,152,249,.08)}`;

// X 1200x675 — CHART (daily net flows, $M)
const DAYS = [['Mon', 214], ['Tue', 418], ['Wed', 177], ['Thu', -41], ['Fri', -197]];
const bars = (scale) => DAYS.map(([d, v], i) => {
  const hgt = Math.abs(v) * scale, pos = v >= 0;
  return `<div class="col" style="left:${i * 20}%"><div class="t" style="${pos ? `bottom:calc(50% + ${hgt + 10}px)` : `top:calc(50% + ${hgt + 10}px)`};color:${pos ? A : RED}">${pos ? '+' : '−'}$${Math.abs(v)}M</div>
<i style="${pos ? 'bottom:50%' : 'top:50%'};height:${hgt}px;background:${pos ? A : RED}"></i><span class="dl">${d}</span></div>`;
}).join('');
const X = base(1200, 675, ACSS + `
.gm{width:520px;height:520px;right:-140px;top:-200px}.gp{width:440px;height:440px;left:-180px;bottom:-240px}
.w{position:absolute;left:64px;top:62px;width:470px}
.eyebrow{font-size:16px}.h{font-size:64px;margin-top:18px}
.body{font-size:21px;margin-top:24px}
.card{position:absolute;right:64px;top:62px;width:540px;height:440px;padding:26px 30px}
.lab{font-size:14px}
.tot{position:absolute;right:30px;top:20px;font-family:'Archivo';font-weight:900;font-size:34px;color:${A};letter-spacing:-.02em}
.plot{position:absolute;left:30px;right:30px;top:76px;bottom:48px}
.zero{position:absolute;left:0;right:0;top:50%;border-top:1.5px solid ${C.line}}
.col{position:absolute;top:0;bottom:0;width:20%}
.col i{position:absolute;left:22%;right:22%;border-radius:6px}
.t{position:absolute;left:-10px;right:-10px;text-align:center;font-family:'JetBrains Mono';font-weight:700;font-size:15px;letter-spacing:.02em}
.dl{position:absolute;left:0;right:0;bottom:-34px;text-align:center;font-family:'JetBrains Mono';font-weight:500;font-size:14px;color:${C.muted};letter-spacing:.12em;text-transform:uppercase}
.foot{height:104px;padding:0 64px}.url{font-size:16px}.cta{font-size:19px;padding:14px 24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="w"><div class="eyebrow">— Market data · Bitcoin ETF flows</div>
<div class="h">One green week,<br><span class="m">read properly</span></div>
<p class="body">The first inflow week after six weeks of outflows. <b>Three strong days, then two red ones.</b> The total hides that.</p></div>
<div class="card"><div class="lab">Daily net flows · Dec 7–11</div><div class="tot">+$571M</div>
<div class="plot"><div class="zero"></div>${bars(0.36)}</div></div>
<div class="foot"><div class="fl">${logo(40)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// IG 1080x1080 — CLASSIC (headline + comparison card + body)
const IG = base(1080, 1080, ACSS + `
.gm{width:640px;height:640px;right:-160px;top:-200px}.gp{width:560px;height:560px;left:-200px;bottom:-220px}
.w{position:absolute;left:84px;right:84px;top:80px}
.eyebrow{font-size:22px}.h{font-size:100px;margin-top:24px}
.card{margin-top:42px;padding:30px 36px;display:flex;justify-content:space-between;align-items:flex-end}
.lab{font-size:19px}.v{font-family:'Archivo';font-weight:900;font-size:76px;letter-spacing:-.04em;line-height:1;margin-top:12px}
.arrow{font-family:'JetBrains Mono';font-size:40px;color:${C.muted};padding-bottom:10px}
.body{font-size:32px;margin-top:44px}
.foot{height:132px;padding:0 84px}.url{font-size:20px}.cta{font-size:24px;padding:18px 28px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="w"><div class="eyebrow">— Market data · Bitcoin ETF flows</div>
<div class="h">One inflow week<br><span class="m">isn't a trend</span></div>
<div class="card"><div><div class="lab">6 outflow weeks</div><div class="v" style="color:${RED}">−$7.8B</div></div><div class="arrow">→</div><div style="text-align:right"><div class="lab">Then, last week</div><div class="v" style="color:${A}">+$571M</div></div></div>
<p class="body">One fund took in about <b>$606M on its own,</b> more than the whole group. <b>Check how broad the buying is.</b></p></div>
<div class="foot"><div class="fl">${logo(48)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// TikTok 1080x1920 — EXPLAINER STEPS, animated. Safe zone x130-950, y250-1480; lower half (y>960) left of x850.
// Motion: headline lines mask-wipe in from the left, a timeline line draws down, each step pops in as the line reaches it.
const STEPS = [
  ['Weekly beats daily', 'Last week: <b>+$214M, +$418M, +$177M,</b> then <b>−$41M, −$197M.</b>'],
  ["Check who's buying", 'One fund took <b>~$606M.</b> The whole group: <b>$571M.</b>'],
  ['Size it up', 'Six outflow weeks took <b>~$7.8B.</b> One inflow week is <b>under a tenth.</b>'],
];
const TT = (t) => {
  const a = (s, d=0.5) => Math.max(0, Math.min(1, (t - s) / d));
  const ease = (p) => 1 - Math.pow(1 - p, 3);
  const wipe = (s) => { const e = ease(a(s, 0.6)); return `clip-path:inset(0 ${(1-e)*100}% 0 0)`; };
  const pop = (s) => { const p = a(s, 0.45), e = ease(p); return `opacity:${p};transform:translateX(${(1-e)*-36}px)`; };
  const fade = (s) => `opacity:${a(s, 0.5)}`;
  const line = ease(a(1.8, 3.6)); // timeline draw-in 1.8s → 5.4s
  const dot = (i) => { const p = a(2.0 + i * 1.2, 0.3); return `transform:scale(${0.4 + 0.6*p});opacity:${p}`; };
  return base(1080, 1920, ACSS + `
.gm{width:820px;height:820px;right:-240px;top:-200px}.gp{width:760px;height:760px;left:-260px;bottom:-160px}
.s{position:absolute;left:130px;top:270px;width:720px}
.eyebrow{font-size:26px}.h{font-size:92px;margin-top:24px}.h span{display:inline-block}
.steps{position:relative;margin-top:56px;padding-left:96px}
.rail{position:absolute;left:30px;top:20px;width:4px;height:400px;background:${C.line};border-radius:2px}
.rail i{display:block;width:100%;background:${A};border-radius:2px}
.st{position:relative;height:200px}
.n1{position:absolute;left:-96px;top:0;width:64px;height:64px;border-radius:50%;background:${C.bg};border:3px solid ${A};color:${A};font-family:'JetBrains Mono';font-weight:700;font-size:24px;display:flex;align-items:center;justify-content:center}
.n2{font-family:'Archivo';font-weight:900;text-transform:uppercase;font-size:44px;letter-spacing:-.01em;line-height:1;padding-top:10px}
.body{font-size:30px;margin-top:14px}
.cta{display:inline-block;font-size:30px;padding:20px 30px}
.fl{margin-top:30px}.url{font-size:24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="s"><div style="${fade(0)}" class="eyebrow">— Crypto ETF flows</div>
<div class="h"><span style="${wipe(0.2)}">How to read</span><br><span class="m" style="${wipe(0.7)}">crypto ETF</span><br><span class="m" style="${wipe(1.2)}">flows</span></div>
<div class="steps"><div class="rail"><i style="height:${line*100}%"></i></div>
${STEPS.map(([h, b], i) => `<div class="st"><div class="n1" style="${dot(i)}">0${i+1}</div><div style="${pop(2.1 + i*1.2)}"><div class="n2">${h}</div><p class="body">${b}</p></div></div>`).join('')}
</div>
<div style="${pop(6.0)};margin-top:10px"><span class="cta">Join the free Discord</span><div class="fl">${logo(44)}<span class="url">MINTSCRIPT.IO</span></div></div></div></body></html>`;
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
