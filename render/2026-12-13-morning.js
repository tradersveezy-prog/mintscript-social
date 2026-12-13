// MintScript renderer (2026-12-13 morning). Usage: node render.js OUTDIR [LOGO_PNG_ALREADY_KEYED]. Outputs final files (X 2400x1350, IG 1080, TikTok mp4).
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

// 2026-12-13 morning — ETH spotlight (category c): recovery math after a 70% drawdown. Format: short and useful.
// Lead accent AMBER (#F4A823); CTA stays mint. No sources on graphics.
// Facts (two+ sources behind the scenes): ETH record high ~$4,950 in Aug 2025 (Coinbase monthly high 4,955.90; 4,946.05 on 24 Aug 2025 in press);
// ETH ~$1,488 on 13 Dec 2026 (Binance 1,488.26 / Coinbase 1,487.37) => ~70% below. Recovery math: 1/(1-d)-1 (20%->25%, 50%->100%, 70%->233%, 90%->900%).
// Layouts: X = colour block, IG = classic, TikTok = big number (word-by-word headline + count-up + staggered reveal).
// Last 2 sets used big number/day sheet/split (12 Dec PM) and quote card/steps/chart (12 Dec AM): only colour block and classic
// were unused, so TikTok repeats big number (X layout of 12 Dec PM) in a vertical count-up form.
const A = '#F4A823';
const ACSS = `.eyebrow{color:${A}}.h .m{color:${A}}.num{color:${A}}.gm{background:rgba(244,168,35,.15)}.gp{background:rgba(169,142,250,.10)}`;

// X 1200x675 — COLOUR BLOCK
const xr = (d, g, hl='') => `<div class="row ${hl}"><span class="d">Down ${d}</span><span class="ar">→</span><span class="g">${g}</span></div>`;
const X = base(1200, 675, ACSS + `
.gm{width:520px;height:520px;right:-140px;top:-180px}.gp{width:440px;height:440px;left:420px;bottom:-240px}
.block{position:absolute;left:0;top:0;bottom:104px;width:600px;background:${A};padding:58px 56px}
.block .eyebrow{color:${C.bg};font-size:16px}
.block .h{color:${C.bg};font-size:78px;margin-top:22px}
.block .body{color:rgba(11,12,18,.78);font-size:21px;margin-top:26px;width:480px}.block .body b{color:${C.bg}}
.r{position:absolute;left:660px;right:64px;top:64px}
.r .lab{font-size:15px;margin-bottom:8px}
.row{display:flex;align-items:baseline;gap:24px;padding:18px 0;white-space:nowrap;border-bottom:1.5px solid ${C.line}}
.row:last-child{border-bottom:none}
.d{font-family:'JetBrains Mono';font-weight:700;font-size:20px;letter-spacing:.08em;color:${C.muted};width:160px;text-transform:uppercase}
.ar{font-family:'JetBrains Mono';font-size:22px;color:${C.muted}}
.g{font-family:'Archivo';font-weight:900;font-size:52px;letter-spacing:-.03em;color:${C.text}}
.row.hl .g{color:${A}}.row.hl .d{color:${C.text}}
.foot{height:104px;padding:0 64px}.url{font-size:16px}.cta{font-size:19px;padding:14px 24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="block"><div class="eyebrow">— Crypto basics · ETH</div>
<div class="h">Down 70%<br>needs +233%</div>
<p class="body">ETH sits about <b>70% below its August 2025 high.</b> The deeper the drop, the harder the climb back to even.</p></div>
<div class="r"><div class="lab">Gain needed to get back to even</div>
${xr('20%','+25%')}${xr('50%','+100%')}${xr('70%','+233%','hl')}${xr('90%','+900%')}</div>
<div class="foot"><div class="fl">${logo(40)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// IG 1080x1080 — CLASSIC (headline, card, sticker)
const IG = base(1080, 1080, ACSS + `
.gm{width:640px;height:640px;right:-160px;top:-200px}.gp{width:560px;height:560px;left:-200px;bottom:-220px}
.w{position:absolute;left:84px;right:84px;top:84px}
.eyebrow{font-size:22px}.h{font-size:96px;margin-top:26px}
.card{margin-top:44px;padding:30px 36px;display:flex;justify-content:space-between;align-items:flex-end}
.lab{font-size:20px}.v{font-family:'Archivo';font-weight:900;font-size:76px;letter-spacing:-.04em;line-height:1;margin-top:12px}
.arrow{font-family:'JetBrains Mono';font-size:40px;color:${C.muted};padding-bottom:10px}
.body{font-size:27px;margin-top:36px;width:640px}
.sticker{position:absolute;right:84px;top:872px;font-size:19px;padding:14px 20px}
.foot{height:132px;padding:0 84px}.url{font-size:20px}.cta{font-size:24px;padding:18px 28px}
`) + `<div class="gm"></div><div class="gp"></div>
<span class="sticker">No good setup = no message</span>
<div class="w"><div class="eyebrow">— Crypto basics · Recovery math</div>
<div class="h">Losses and gains<br><span class="m">aren't symmetric</span></div>
<div class="card"><div><div class="lab">ETH vs Aug 2025 high</div><div class="v">−70%</div></div><div class="arrow">→</div><div style="text-align:right"><div class="lab">Gain to get back</div><div class="v" style="color:${A}">+233%</div></div></div>
<p class="body">The deeper the drop, the harder the climb. <b>Sizing and stops matter more than finding the bottom.</b></p></div>
<div class="foot"><div class="fl">${logo(48)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// TikTok 1080x1920 — BIG NUMBER, animated (word-by-word headline, count-up, staggered rows). Safe zone x130-950, y250-1480; lower half left of x850.
const TT = (t) => {
  const a = (s, d=0.5) => Math.max(0, Math.min(1, (t - s) / d));
  const st = (s) => { const p = a(s), e = 1 - Math.pow(1 - p, 3); return `opacity:${p};transform:translateY(${(1-e)*40}px)`; };
  const words = ['Down', '70%?', 'You', 'need'];
  const hw = words.map((w, i) => `<span class="${i>=2?'m':''}" style="opacity:${a(0.3 + i*0.25, 0.3)}">${w}</span>`).join(' ');
  const cp = a(1.6, 1.6), ce = 1 - Math.pow(1 - cp, 3);
  const n = Math.round(233 * ce);
  return base(1080, 1920, ACSS + `
.gm{width:820px;height:820px;right:-240px;top:-200px}.gp{width:760px;height:760px;left:-260px;bottom:-160px}
.s{position:absolute;left:130px;top:276px;width:810px}
.eyebrow{font-size:26px}.h{font-size:116px;margin-top:26px}
.num{font-size:205px;margin-top:20px;display:block;width:max-content}
.lab{font-size:24px;display:block;margin-top:8px}
.low{position:absolute;left:130px;top:1000px;width:700px}
.row{display:flex;gap:22px;align-items:baseline;padding:16px 0;font-size:32px;font-weight:600;border-bottom:1.5px solid ${C.line}}
.row .n{font-family:'JetBrains Mono';font-weight:700;font-size:24px;letter-spacing:.08em;color:${C.muted};width:170px;text-transform:uppercase}
.row .g{color:${A}}
.body{font-size:31px;margin-top:24px}
.cta{display:inline-block;font-size:30px;padding:20px 30px;margin-top:24px}
.fl{margin-top:22px}.url{font-size:24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="s"><div style="${st(0)}" class="eyebrow">— Crypto recovery math</div>
<div class="h">${hw}</div>
<div style="opacity:${a(1.5,0.3)}"><span class="num">+${n}%</span><span class="lab">just to get back to even</span></div></div>
<div class="low">
<div class="row" style="${st(3.6)}"><span class="n">Down 20%</span><span>needs <span class="g">+25%</span></span></div>
<div class="row" style="${st(4.2)}"><span class="n">Down 50%</span><span>needs <span class="g">+100%</span></span></div>
<p class="body" style="${st(5.0)}">ETH sits about <b>70% below its 2025 high.</b></p>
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
