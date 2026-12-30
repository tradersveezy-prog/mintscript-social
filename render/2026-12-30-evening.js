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

// 2026-12-30 evening — explainer (e): why holiday weeks trade thinner (short guide). Lead accent PURPLE.
// Layouts: X = split comparison (busy week vs holiday week order book), IG = colour block (purple panel + numbered points),
// TikTok = big number ("4" things change, static; order-book bars thin out from t=0.05; staggered points; word-by-word payoff). Hook headline static from frame 1.
const PU = C.purple;
const glow = `.gm{background:rgba(169,142,250,.15)}.gp{background:rgba(169,142,250,.07)}.eyebrow{color:${PU}}.h .m{color:${PU}}.num{color:${PU}}`;
const bars = (n, maxw, h, gap, col, scale = 1) => Array.from({ length: n }, (_, i) => {
  const w = Math.round(maxw * scale * (0.55 + 0.45 * Math.abs(Math.sin(i * 1.7 + 0.4))));
  return `<div style="height:${h}px;margin-top:${i ? gap : 0}px;width:${w}px;background:${col};border-radius:4px"></div>`;
}).join('');

// X 1200x675 — SPLIT COMPARISON
const X = base(1200, 675, glow + `
.gm{width:520px;height:520px;right:-140px;top:-180px}.gp{width:460px;height:460px;left:-160px;bottom:-220px}
.top{position:absolute;left:64px;top:52px;right:64px}
.eyebrow{font-size:17px}.h{font-size:58px;margin-top:16px}
.sp{position:absolute;left:64px;right:64px;top:228px;display:flex;gap:28px}
.card{flex:1;padding:24px 30px;height:320px}
.card.p{border-color:${PU}}
.lab{font-size:15px}.lab.p{color:${PU}}
.book{margin-top:16px;height:150px}
.t{font-size:21px;font-weight:600;color:${C.text};margin-top:14px;line-height:1.3}
.body{font-size:17px;margin-top:4px}
.foot{height:100px;padding:0 64px}.url{font-size:16px}.cta{font-size:19px;padding:14px 24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="top"><div class="eyebrow">— Crypto explainer · Holiday liquidity</div>
<div class="h">Same order, <span class="m">bigger move</span></div></div>
<div class="sp">
<div class="card"><div class="lab">Busy week · order book</div><div class="book">${bars(9, 420, 12, 5, '#3A3C48')}</div>
<div class="t">Lots of orders near price</div><p class="body">A trade gets absorbed. Price barely moves.</p></div>
<div class="card p"><div class="lab p">Holiday week · order book</div><div class="book">${bars(4, 300, 12, 5, PU, 0.6)}</div>
<div class="t">Fewer orders near price</div><p class="body">The same trade pushes further. Wicks get longer.</p></div>
</div>
<div class="foot"><div class="fl">${logo(38)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// IG 1080x1080 — COLOUR BLOCK
const IG = base(1080, 1080, `
.blk{position:absolute;left:0;right:0;top:0;height:500px;background:${PU};padding:64px 84px 0}
.blk .eb{font-family:'JetBrains Mono';font-weight:700;text-transform:uppercase;letter-spacing:.16em;font-size:21px;color:${C.bg};opacity:.75}
.blk .h{font-size:94px;color:${C.bg};margin-top:20px}
.blk .bd{font-size:29px;line-height:1.45;color:${C.bg};margin-top:30px;width:860px;font-weight:600;opacity:.85}
.w{position:absolute;left:84px;right:84px;top:548px}
.row{display:flex;gap:26px;align-items:baseline;padding:15px 0;border-bottom:1.5px solid ${C.line}}
.row:last-child{border-bottom:none}
.n{font-family:'JetBrains Mono';font-weight:700;font-size:24px;color:${PU};width:40px}
.t{font-size:31px;font-weight:600;color:${C.text}}.t span{color:${C.muted};font-weight:400}
.foot{height:124px;padding:0 84px}.url{font-size:20px}.cta{font-size:24px;padding:18px 28px}
`) + `<div class="blk"><div class="eb">Crypto explainer · Holiday weeks</div>
<div class="h">Fewer orders.<br>Bigger moves.</div>
<p class="bd">Between Christmas and New Year, many traders step away. The market stays open, but fewer orders sit near the price. Four things change:</p></div>
<div class="w">
<div class="row"><span class="n">01</span><span class="t">Thinner order books <span>near price</span></span></div>
<div class="row"><span class="n">02</span><span class="t">Same order, <span>bigger move</span></span></div>
<div class="row"><span class="n">03</span><span class="t">Longer wicks <span>through tight stops</span></span></div>
<div class="row"><span class="n">04</span><span class="t">Low-volume breakouts <span>carry less weight</span></span></div>
</div>
<div class="foot"><div class="fl">${logo(46)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// TikTok 1080x1920 — BIG NUMBER. Safe zone x130-950, y250-1480; lower half (y>960) left of x850.
const TT = (t) => {
  const a = (s, d=0.5) => Math.max(0, Math.min(1, (t - s) / d));
  const ease = (p) => 1 - Math.pow(1 - p, 3);
  const up = (s) => { const p = a(s, 0.4); return `opacity:${p};transform:translateX(${(1-ease(p))*-40}px)`; };
  const thin = 1 - 0.6 * ease(a(0.05, 1.8));
  const words = 'Size down. Judge moves again when volume returns.'.split(' ');
  const payoff = words.map((w, i) => `<span style="opacity:${a(4.2 + i*0.13, 0.25)}">${w}</span>`).join(' ');
  const pts = ['Thinner order books', 'Same order, bigger move', 'Longer wicks', 'Weaker breakouts'];
  return base(1080, 1920, glow + `
.gm{width:820px;height:820px;right:-240px;top:-200px}.gp{width:760px;height:760px;left:-260px;bottom:-160px}
.s{position:absolute;left:130px;top:262px;width:820px}
.eyebrow{font-size:25px}.h{font-size:100px;margin-top:18px}
.bn{display:flex;align-items:center;gap:30px;margin-top:34px}
.num{font-size:250px}
.bl{font-size:30px;color:${C.text};font-weight:600;line-height:1.3;width:300px}
.book{width:200px}
.pt{font-size:36px;font-weight:600;color:${C.text};margin-top:14px;display:flex;gap:20px;align-items:baseline}
.pt i{font-style:normal;font-family:'JetBrains Mono';font-weight:700;font-size:26px;color:${PU}}
.pay{font-size:34px;margin-top:26px;width:700px;color:${C.muted};font-weight:600;line-height:1.35}
.bot{display:flex;align-items:center;gap:26px;margin-top:26px;width:700px}
.cta{display:inline-block;font-size:27px;padding:17px 24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="s"><div class="eyebrow">— Crypto explainer</div>
<div class="h">Holiday crypto<br><span class="m">moves can lie</span></div>
<div class="bn"><div class="num">4</div><div class="bl">things change when the crowd logs off</div><div class="book">${bars(6, 200, 12, 6, PU, thin)}</div></div>
${pts.map((p, i) => `<div class="pt" style="${up(1.2 + i*0.55)}"><i>0${i+1}</i>${p}</div>`).join('')}
<p class="pay">${payoff}</p>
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
