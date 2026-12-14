// MintScript renderer (2026-12-14 evening). Usage: node render.js OUTDIR [LOGO_PNG_ALREADY_KEYED]. Outputs final files (X 2400x1350, IG 1080, TikTok mp4).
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

// 2026-12-14 evening — TRADING EDUCATION (category h): risk/reward is half the math; breakeven win rate = risk / (risk + reward).
// Format: thread / long read. Lead accent PURPLE (#A98EFA); CTA stays mint. No sources on graphics. Pure arithmetic, no market numbers.
// 2026-12-14 evening — EXPLAINER (category e): what funding rates show; positive funding is the default, read it against the 0.01%/8h baseline, not zero.
// Format: short and useful. Lead accent AMBER (#F4A823); CTA stays mint. No sources on graphics. Textbook exchange mechanics only, no market numbers.
// Layouts: X = classic (headline + card + sticker), IG = big number (0.01%), TikTok = explainer steps (word-by-word headline + staggered step reveal + count-up).
const A = '#F4A823';
const ACSS = `.eyebrow{color:${A}}.h .m{color:${A}}.num{color:${A}}.gm{background:rgba(244,168,35,.15)}.gp{background:rgba(244,168,35,.08)}`;

// X 1200x675 — CLASSIC
const X = base(1200, 675, ACSS + `
.gm{width:520px;height:520px;right:-140px;top:-200px}.gp{width:440px;height:440px;left:-180px;bottom:-240px}
.w{position:absolute;left:64px;top:54px;width:560px}
.eyebrow{font-size:16px}.h{font-size:66px;margin-top:18px}
.body{font-size:21px;margin-top:22px}
.card{position:absolute;right:64px;top:84px;width:470px;padding:28px 32px}
.r{display:flex;justify-content:space-between;align-items:baseline;padding:16px 0;border-bottom:1.5px solid ${C.line}}
.r:last-child{border-bottom:none}
.lab{font-size:14px}.v{font-family:'JetBrains Mono';font-weight:700;font-size:22px;color:${C.text}}
.v.a{color:${A}}
.sticker{position:absolute;right:84px;top:436px;font-size:15px;padding:10px 16px}
.foot{height:104px;padding:0 64px}.url{font-size:16px}.cta{font-size:19px;padding:14px 24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="w"><div class="eyebrow">— Crypto basics · Funding rates</div>
<div class="h">Positive funding<br>is <span class="m">the default</span></div>
<p class="body">On many big exchanges, funding sits at <b>0.01% every 8 hours</b> when the market is calm. Slightly positive is normal, <b>not a crowded trade.</b></p></div>
<div class="card"><div class="lab" style="padding-bottom:6px">How to read it</div>
<div class="r"><span class="lab">Positive</span><span class="v">Longs pay shorts</span></div>
<div class="r"><span class="lab">Negative</span><span class="v">Shorts pay longs</span></div>
<div class="r"><span class="lab">At baseline</span><span class="v">Normal</span></div>
<div class="r"><span class="lab">Extreme for days</span><span class="v a">Worth noticing</span></div></div>
<span class="sticker">No good setup = no message</span>
<div class="foot"><div class="fl">${logo(40)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// IG 1080x1080 — BIG NUMBER
const IG = base(1080, 1080, ACSS + `
.gm{width:700px;height:700px;right:-180px;top:-220px}.gp{width:560px;height:560px;left:-200px;bottom:-220px}
.w{position:absolute;left:84px;right:84px;top:80px}
.eyebrow{font-size:21px}.h{font-size:76px;margin-top:22px}
.num{font-size:250px;margin-top:40px;display:block}
.lab{font-size:20px;margin-top:14px;display:block;color:${C.text}}
.body{font-size:26px;margin-top:30px;max-width:880px}
.foot{height:132px;padding:0 84px}.url{font-size:20px}.cta{font-size:24px;padding:18px 28px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="w"><div class="eyebrow">— Crypto basics · Funding rates</div>
<div class="h">Read funding against<br><span class="m">the baseline</span></div>
<span class="num">0.01%</span>
<span class="lab">Default funding every 8 hours on many big exchanges</span>
<p class="body">So mildly positive funding is the normal state. <b>Funding far above it, or deeply negative, for days</b> is what shows a crowded trade.</p></div>
<div class="foot"><div class="fl">${logo(48)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// TikTok 1080x1920 — EXPLAINER STEPS, animated. Safe zone x130-950, y250-1480; lower half left of x850.
const TT = (t) => {
  const a = (s, d=0.5) => Math.max(0, Math.min(1, (t - s) / d));
  const st = (s) => { const p = a(s), e = 1 - Math.pow(1 - p, 3); return `opacity:${p};transform:translateX(${(1-e)*-50}px)`; };
  const wd = (s) => { const p = a(s, 0.3); return `opacity:${p};display:inline-block;transform:scale(${0.85+0.15*p})`; };
  const w1 = ['Positive','crypto'], w2 = ['funding','isn\'t'], w3 = ['a','warning'];
  const ww = (arr, s0, cls='') => arr.map((w,i)=>`<span class="${cls}" style="${wd(s0+i*0.2)}">${w}</span>`).join(' ');
  const cp = a(3.6, 1.0), n = (Math.round((1 - Math.pow(1 - cp, 3)) * 100) / 10000).toFixed(2);
  const S = [['01','Positive funding means','longs pay shorts.',2.2],['02','Many big exchanges default to',`<span class="ac">${n}%</span> every 8 hours.`,3.3],['03','So slightly positive is','normal.',4.6],['04','The signal is extremes','that last for days.',5.6]];
  return base(1080, 1920, ACSS + `
.gm{width:820px;height:820px;right:-240px;top:-200px}.gp{width:760px;height:760px;left:-260px;bottom:-160px}
.w{position:absolute;left:130px;top:280px;width:800px}
.eyebrow{font-size:24px}.h{font-size:96px;margin-top:22px}
.steps{position:absolute;left:130px;top:770px;width:700px}
.t{display:flex;gap:26px;padding:20px 0;border-bottom:1.5px solid ${C.line}}
.t:last-child{border-bottom:none}
.n1{font-family:'JetBrains Mono';font-weight:700;font-size:26px;color:${A};padding-top:6px}
.n2{font-size:31px;line-height:1.35;color:${C.muted}}.n2 b{color:${C.text};font-weight:600;display:block}
.ac{color:${A};font-family:'Archivo';font-weight:900;font-size:44px;letter-spacing:-.02em}
.cta{display:inline-block;font-size:30px;padding:20px 30px}
.bot{position:absolute;left:130px;top:1300px}
.fl{margin-top:20px}.url{font-size:24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="w"><div class="eyebrow" style="opacity:${a(0,0.4)}">— Crypto basics · Funding rates</div>
<div class="h">${ww(w1,0.3)}<br>${ww(w2,0.8)}<br>${ww(w3,1.3,'m')}</div></div>
<div class="steps">${S.map(([k,l1,l2,s])=>`<div class="t" style="${st(s)}"><span class="n1">${k}</span><span class="n2">${l1}<b>${l2}</b></span></div>`).join('')}</div>
<div class="bot" style="${st(6.8)}"><span class="cta">Join the free Discord</span><div class="fl">${logo(44)}<span class="url">MINTSCRIPT.IO</span></div></div></body></html>`;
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
