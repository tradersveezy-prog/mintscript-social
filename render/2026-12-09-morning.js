// MintScript renderer (2026-12-09 morning).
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

// 2026-12-09 morning — Macro calendar (category g): FOMC decision day. Format: short guide.
// Lead accent PURPLE (#A98EFA); CTA stays mint. No sources on graphics.
// Facts (two sources each, behind the scenes): FOMC decision Wed 9 Dec 2026, 2:00pm ET = 20:00 Berlin;
// press conference 2:30pm ET = 20:30 Berlin; December meeting releases new projections (dot plot) with the statement.
// Layouts: X = colour block (purple panel right, dark text), IG = quote card, TikTok = big number (20:00) with timeline draw-in.
// Last 2 sets used classic/day sheet/split (8 Dec AM) and steps/chart/classic (8 Dec PM).
const A = '#A98EFA';
const ACSS = `.eyebrow{color:${A}}.h .m{color:${A}}.num{color:${A}}.gm{background:rgba(169,142,250,.17)}.gp{background:rgba(169,142,250,.10)}`;

// X 1200x675 — COLOUR BLOCK
const X = base(1200, 675, ACSS + `
.gm{width:520px;height:520px;left:200px;top:-260px}.gp{width:420px;height:420px;left:-160px;bottom:-220px}
.w{position:absolute;left:64px;top:62px;width:600px}
.eyebrow{font-size:17px}.h{font-size:70px;margin-top:18px}
.body{font-size:22px;margin-top:26px}
.blk{position:absolute;right:0;top:0;width:470px;height:575px;background:${A};color:${C.bg};padding:52px 46px}
.bl{font-family:'JetBrains Mono';font-weight:700;font-size:16px;letter-spacing:.16em;text-transform:uppercase}
.bt{font-family:'Archivo';font-weight:900;font-size:92px;letter-spacing:-.04em;line-height:.9;margin-top:30px}
.bc{font-family:'Inter';font-weight:600;font-size:22px;margin-top:10px;line-height:1.35}
.hr{height:2px;background:rgba(11,12,18,.25);margin:30px 0 0}
.foot{height:100px;padding:0 64px}.url{font-size:16px}.cta{font-size:19px;padding:14px 24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="w"><div class="eyebrow">— Crypto · Fed decision day</div>
<div class="h">The rate is<br>rarely <span class="m">the<br>surprise.</span></div>
<p class="body">Markets price the decision in long before it lands. <b>What moves crypto is the gap between what was expected and what the Fed says.</b></p></div>
<div class="blk"><div class="bl">Tonight · Berlin time</div>
<div class="bt">20:00</div><div class="bc">Decision, statement and new projections (dot plot)</div>
<div class="hr"></div>
<div class="bt">20:30</div><div class="bc">Press conference. Tone can change the first read.</div></div>
<div class="foot"><div class="fl">${logo(38)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// IG 1080x1080 — QUOTE CARD
const IG = base(1080, 1080, ACSS + `
.gm{width:640px;height:640px;right:-160px;top:-220px}.gp{width:560px;height:560px;left:-200px;bottom:-220px}
.w{position:absolute;left:84px;right:84px;top:72px}
.eyebrow{font-size:21px}
.card{margin-top:30px;padding:54px 56px 50px;border-left:8px solid ${A}}
.h{font-size:104px}
.q{font-family:'Inter';font-weight:600;font-size:30px;line-height:1.4;margin-top:34px;color:${C.text}}
.lab{font-size:19px;margin-top:30px}
.body{font-size:26px;margin-top:30px}
.foot{height:128px;padding:0 84px}.url{font-size:20px}.cta{font-size:24px;padding:18px 28px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="w"><div class="eyebrow">— Crypto on Fed day</div>
<div class="card"><div class="h">Fed day has<br><span class="m">two moments.</span></div>
<p class="q">20:00 the decision and dot plot.<br>20:30 the press conference.</p>
<div class="lab">Times in Berlin · 9 Dec</div></div>
<p class="body">Spreads widen and wicks run long around both. <b>Trading smaller or waiting it out are both real plans.</b></p></div>
<div class="foot"><div class="fl">${logo(48)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// TikTok 1080x1920 — BIG NUMBER with timeline draw-in + pop-in beats. Safe zone x130-950, y250-1480; lower half left of x850.
const TT = (t) => {
  const a = (s, d = 0.5) => Math.max(0, Math.min(1, (t - s) / d));
  const ease = (p) => 1 - Math.pow(1 - p, 3);
  const pop = (s) => { const p = a(s, 0.45); return `opacity:${p};transform:scale(${0.86 + 0.14 * ease(p)});transform-origin:left center`; };
  const line = (ease(a(1.4, 2.6)) * 100).toFixed(1);
  return base(1080, 1920, ACSS + `
.gm{width:820px;height:820px;right:-240px;top:-200px}.gp{width:760px;height:760px;left:-260px;bottom:-160px}
.s{position:absolute;left:130px;top:270px;width:800px}
.eyebrow{font-size:28px}
.num{font-size:250px;margin-top:10px}
.sub{font-family:'Inter';font-weight:600;font-size:34px;color:${C.text};margin-top:8px}
.tl{position:relative;margin-top:44px;padding-left:46px;width:700px}
.rail{position:absolute;left:10px;top:12px;width:4px;background:${A};border-radius:2px}
.dot{position:absolute;left:0;width:24px;height:24px;border-radius:50%;background:${A}}
.it{position:relative;margin-bottom:34px}
.tm{font-family:'JetBrains Mono';font-weight:700;font-size:30px;color:${A};letter-spacing:.08em}
.tx{font-family:'Inter';font-weight:600;font-size:34px;line-height:1.3;color:${C.text};margin-top:4px}
.h{font-size:70px;width:700px}
.cta{display:inline-block;font-size:30px;padding:20px 30px;margin-top:30px}
.fl{margin-top:26px}.url{font-size:24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="s"><div class="eyebrow" style="${pop(0)}">— Crypto on Fed day · Berlin</div>
<div class="num" style="${pop(0.4)}">20:00</div>
<div class="tl"><div class="rail" style="height:${line}%"></div>
<div class="it" style="${pop(1.6)}"><div class="dot" style="left:-46px;top:6px"></div><div class="tm">20:00</div><div class="tx">Decision + dot plot</div></div>
<div class="it" style="${pop(2.8)}"><div class="dot" style="left:-46px;top:6px"></div><div class="tm">20:30</div><div class="tx">Press conference</div></div></div>
<div class="h" style="${pop(4.4)}">Price reacts to<br><span class="m">the surprise.</span></div>
<div style="${pop(6.2)}"><span class="cta">Join the free Discord</span><div class="fl">${logo(44)}<span class="url">MINTSCRIPT.IO</span></div></div></div></body></html>`;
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
