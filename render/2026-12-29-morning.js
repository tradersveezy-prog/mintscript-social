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

// 2026-12-29 morning — explainer (e): funding rates, "0.01% sounds tiny, it's 11% a year" (thread / long read). Lead accent PURPLE.
// Layouts: X = split comparison (positive vs negative funding), IG = colour block (full-bleed purple panel),
// TikTok = big number (count-up 0 -> 11%, card slides in at t=0.05, staggered leverage rows, word-by-word payoff). Hook headline static from frame 1.
const PU = C.purple;
const glow = `.gm{background:rgba(169,142,250,.17)}.gp{background:rgba(169,142,250,.08)}.eyebrow{color:${PU}}.h .m{color:${PU}}.num{color:${PU}}`;

// X 1200x675 — SPLIT COMPARISON
const X = base(1200, 675, glow + `
.gm{width:520px;height:520px;right:-140px;top:-180px}.gp{width:460px;height:460px;left:-160px;bottom:-200px}
.top{position:absolute;left:64px;top:52px;right:64px}
.eyebrow{font-size:16px}.h{font-size:60px;margin-top:16px}
.split{position:absolute;left:64px;right:64px;top:232px;display:flex;gap:24px}
.card{flex:1;padding:26px 30px;height:308px}
.card.r{border-color:${PU}}
.pill{font-size:14px;padding:7px 14px;color:${C.muted}}.card.r .pill{color:${PU}}
.row{margin-top:16px}.lab{font-size:13px}
.t{font-size:21px;color:${C.text};font-weight:600;margin-top:4px;line-height:1.3}
.t.q{color:${C.muted};font-weight:400}
.foot{height:96px;padding:0 64px}.url{font-size:16px}.cta{font-size:19px;padding:14px 24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="top"><div class="eyebrow">— Crypto explainer · funding rates</div>
<div class="h">Funding shows positioning,<br><span class="m">not direction</span></div></div>
<div class="split">
<div class="card"><span class="pill">Positive funding</span>
<div class="row"><div class="lab">Who pays</div><div class="t">Longs pay shorts</div></div>
<div class="row"><div class="lab">Often read as</div><div class="t q">“Bullish, stay long”</div></div>
<div class="row"><div class="lab">What it shows</div><div class="t">Crowded longs. A dip can force them out together.</div></div></div>
<div class="card r"><span class="pill">Negative funding</span>
<div class="row"><div class="lab">Who pays</div><div class="t">Shorts pay longs</div></div>
<div class="row"><div class="lab">Often read as</div><div class="t q">“Bearish, time to short”</div></div>
<div class="row"><div class="lab">What it shows</div><div class="t">Crowded shorts. A pop can squeeze them out together.</div></div></div>
</div>
<div class="foot"><div class="fl">${logo(38)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// IG 1080x1080 — COLOUR BLOCK
const IG = base(1080, 1080, glow + `
.gm{width:640px;height:640px;right:-160px;top:-200px}.gp{width:560px;height:560px;left:-200px;bottom:-220px}
.blk{position:absolute;left:64px;right:64px;top:64px;height:520px;background:${PU};border-radius:26px;padding:48px 56px;color:${C.bg}}
.blk .eyebrow{color:${C.bg};font-size:21px}
.blk .num{color:${C.bg};font-size:190px;margin-top:26px}
.blk .lab{color:${C.bg};font-size:22px;font-weight:700;margin-top:14px;opacity:.85}
.blk .h{font-size:92px;margin-top:22px}
.w{position:absolute;left:84px;right:84px;top:624px}
.w .h{font-size:58px}
.body{font-size:26px;margin-top:20px}
.foot{height:124px;padding:0 84px}.url{font-size:20px}.cta{font-size:24px;padding:18px 28px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="blk"><div class="eyebrow">— Crypto explainer · funding rates</div>
<div class="num">0.01%</div><div class="lab">Every 8 hours, for a year =</div>
<div class="h">About 11% a year</div></div>
<div class="w"><div class="h">It's a bill, <span class="m">not just a signal</span></div>
<p class="body">Funding is charged on your <b>full position, not your margin.</b> At 5x leverage, that's about <b>55% of your margin a year.</b></p></div>
<div class="foot"><div class="fl">${logo(46)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// TikTok 1080x1920 — BIG NUMBER, animated. Safe zone x130-950, y250-1480; lower half (y>960) left of x850.
const TT = (t) => {
  const a = (s, d=0.5) => Math.max(0, Math.min(1, (t - s) / d));
  const ease = (p) => 1 - Math.pow(1 - p, 3);
  const slide = (s) => { const p = a(s, 0.45); return `opacity:${p};transform:translateX(${(1-ease(p))*-60}px)`; };
  const up = (s) => { const p = a(s, 0.4); return `opacity:${p};transform:translateY(${(1-ease(p))*30}px)`; };
  const n = Math.round(ease(a(0.1, 1.7)) * 11);
  const words = 'Funding is a bill, not just a signal.'.split(' ');
  const payoff = words.map((w, i) => `<span style="opacity:${a(4.3 + i*0.16, 0.25)}">${w}</span>`).join(' ');
  const rows = [['1x leverage','11%'],['5x leverage','55%'],['10x leverage','110%']];
  return base(1080, 1920, glow + `
.gm{width:820px;height:820px;right:-240px;top:-200px}.gp{width:760px;height:760px;left:-260px;bottom:-160px}
.s{position:absolute;left:130px;top:262px;width:820px}
.eyebrow{font-size:25px}.h{font-size:90px;margin-top:20px}
.card{width:720px;padding:24px 34px 26px;margin-top:34px}
.lab{font-size:22px}.num{font-size:170px;margin-top:6px}
.rows{width:720px;margin-top:22px}
.row{display:flex;justify-content:space-between;align-items:baseline;padding:13px 4px;border-bottom:1.5px solid ${C.line}}
.row .t{font-size:30px;color:${C.text};font-weight:600}.row .v{font-family:'Archivo';font-weight:900;font-size:44px;color:${PU};letter-spacing:-.02em}
.body{font-size:34px;margin-top:24px;width:720px;color:${C.text};font-weight:600}
.bot{display:flex;align-items:center;gap:26px;margin-top:24px;width:720px}
.cta{display:inline-block;font-size:27px;padding:17px 24px}
.url{display:none}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="s"><div class="eyebrow">— Crypto explainer · funding</div>
<div class="h">0.01% sounds<br>tiny. <span class="m">It's 11%<br>a year.</span></div>
<div class="card" style="${slide(0.05)}"><div class="lab">0.01% every 8 hours, for a year</div><div class="num">${n}%</div><div class="lab">Of your full position</div></div>
<div class="rows"><div class="lab" style="${up(1.9)};padding:0 4px 4px">On your margin, per year</div>
${rows.map((r, i) => `<div class="row" style="${up(2.2 + i*0.55)}"><span class="t">${r[0]}</span><span class="v">${r[1]}</span></div>`).join('')}</div>
<p class="body">${payoff}</p>
<div class="bot" style="${up(5.6)}"><span class="cta">Join the free Discord</span>${logo(42)}</div></div></body></html>`;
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
