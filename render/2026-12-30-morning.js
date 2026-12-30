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

// 2026-12-30 morning — market data deep-dive (d): BTC below its realized price (short and useful). Lead accent AMBER.
// Layouts: X = classic (headline, body, card, sticker), IG = day sheet (fact sheet rows),
// TikTok = chart (schematic "Illustration": price line draws in from t=0.05 and crosses below a dashed realized-price line; count-up; staggered rows; word-by-word payoff). Hook headline static from frame 1.
const AM = C.amber;
const glow = `.gm{background:rgba(244,168,35,.15)}.gp{background:rgba(244,168,35,.07)}.eyebrow{color:${AM}}.h .m{color:${AM}}.num{color:${AM}}`;

// X 1200x675 — CLASSIC
const X = base(1200, 675, glow + `
.gm{width:520px;height:520px;right:-120px;top:-160px}.gp{width:460px;height:460px;left:-160px;bottom:-200px}
.l{position:absolute;left:64px;top:60px;width:610px}
.eyebrow{font-size:17px}.h{font-size:64px;margin-top:20px}
.body{font-size:21px;margin-top:24px;width:580px}
.card{position:absolute;right:64px;top:60px;width:396px;padding:30px 34px}
.pill{font-size:14px;padding:7px 14px;color:${AM};position:absolute;right:28px;top:26px}
.lab{font-size:15px}.v{font-family:'Archivo';font-weight:900;font-size:68px;letter-spacing:-.04em;line-height:1;margin-top:12px;color:${AM}}
.row{border-top:1.5px solid ${C.line};margin-top:22px;padding-top:18px}
.t{font-size:22px;font-weight:600;color:${C.text};margin-top:6px}
.sticker{position:absolute;right:76px;top:440px;font-size:15px;padding:11px 16px}
.foot{height:100px;padding:0 64px}.url{font-size:16px}.cta{font-size:19px;padding:14px 24px}
`) + `<div class="gm"></div><div class="gp"></div>
<span class="sticker">No good setup = no message</span>
<div class="l"><div class="eyebrow">— Crypto on-chain data</div>
<div class="h">Bitcoin is below<br>its <span class="m">average cost</span></div>
<p class="body">Realized price values every coin at the price it last moved on-chain. With price under it, <b>the average holder is at a loss.</b></p>
<p class="body" style="margin-top:14px">Context, not a bottom signal: <b>past bear markets stayed below it for months.</b></p></div>
<div class="card"><span class="pill">This week</span><div class="lab">Realized price</div><div class="v">~$49.5K</div>
<div class="row"><div class="lab">BTC price</div><div class="t">Trading below it</div></div></div>
<div class="foot"><div class="fl">${logo(38)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// IG 1080x1080 — DAY SHEET (fact sheet)
const IG = base(1080, 1080, glow + `
.gm{width:640px;height:640px;right:-160px;top:-200px}.gp{width:560px;height:560px;left:-200px;bottom:-220px}
.w{position:absolute;left:84px;right:84px;top:76px}
.eyebrow{font-size:21px}.h{font-size:104px;margin-top:24px}
.card{margin-top:44px;padding:12px 38px}
.row{display:flex;justify-content:space-between;align-items:center;padding:25px 0;border-bottom:1.5px solid ${C.line}}
.row:last-child{border-bottom:none}
.lab{font-size:21px}.t{font-family:'Archivo';font-weight:900;font-size:44px;text-transform:uppercase;letter-spacing:-.01em}
.t.a{color:${AM}}
.body{font-size:29px;margin-top:36px}
.foot{height:124px;padding:0 84px}.url{font-size:20px}.cta{font-size:24px;padding:18px 28px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="w"><div class="eyebrow">— Crypto on-chain data · Realized price</div>
<div class="h">Context, <span class="m">not a timer</span></div>
<div class="card">
<div class="row"><span class="lab">Realized price</span><span class="t a">~$49.5K</span></div>
<div class="row"><span class="lab">BTC this week</span><span class="t">Below it</span></div>
<div class="row"><span class="lab">Average holder</span><span class="t">At a loss</span></div>
<div class="row"><span class="lab">Past bear markets</span><span class="t a">Months below</span></div></div>
<p class="body">A read on the mood. <b>Not a reason to buy or sell on its own.</b></p></div>
<div class="foot"><div class="fl">${logo(46)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// TikTok 1080x1920 — CHART draw-in. Safe zone x130-950, y250-1480; lower half (y>960) left of x850.
const PTS = [[0,70],[60,58],[120,80],[180,52],[240,66],[300,96],[360,88],[420,128],[480,150],[540,138],[600,176],[660,198]];
const TT = (t) => {
  const a = (s, d=0.5) => Math.max(0, Math.min(1, (t - s) / d));
  const ease = (p) => 1 - Math.pow(1 - p, 3);
  const up = (s) => { const p = a(s, 0.4); return `opacity:${p};transform:translateY(${(1-ease(p))*30}px)`; };
  const draw = ease(a(0.05, 2.2));
  const len = 900;
  const n = (ease(a(0.1, 1.6)) * 49.5).toFixed(1);
  const words = 'Past bear markets stayed below it for months.'.split(' ');
  const payoff = words.map((w, i) => `<span style="opacity:${a(4.0 + i*0.15, 0.25)}">${w}</span>`).join(' ');
  const path = 'M' + PTS.map(p => p.join(',')).join(' L');
  return base(1080, 1920, glow + `
.gm{width:820px;height:820px;right:-240px;top:-200px}.gp{width:760px;height:760px;left:-260px;bottom:-160px}
.s{position:absolute;left:130px;top:262px;width:820px}
.eyebrow{font-size:25px}.h{font-size:92px;margin-top:20px}
.card{width:720px;padding:22px 30px 18px;margin-top:30px}
.ct{display:flex;justify-content:space-between;align-items:center}
.lab{font-size:21px}
.pill{font-size:17px;padding:7px 14px;color:${C.muted}}
.rl{font-family:'JetBrains Mono';font-weight:700;font-size:20px;letter-spacing:.1em;fill:${AM}}
.body{font-size:32px;margin-top:22px;width:700px}
.pay{font-size:34px;margin-top:18px;width:700px;color:${C.text};font-weight:600;line-height:1.35}
.bot{display:flex;align-items:center;gap:26px;margin-top:26px;width:700px}
.cta{display:inline-block;font-size:27px;padding:17px 24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="s"><div class="eyebrow">— Crypto on-chain data</div>
<div class="h">The average<br>bitcoin is<br><span class="m">now at a loss</span></div>
<div class="card"><div class="ct"><span class="lab">Realized price · ~$${n}K</span><span class="pill">Illustration</span></div>
<svg width="660" height="230" viewBox="-10 30 680 200" style="display:block;margin-top:8px">
<line x1="0" y1="110" x2="660" y2="110" stroke="${AM}" stroke-width="3" stroke-dasharray="12 10" opacity="${a(0.05,0.3)}"/>
<text x="0" y="142" class="rl" opacity="${a(0.05,0.3)}">AVERAGE COST</text>
<path d="${path}" fill="none" stroke="${C.text}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="${len}" stroke-dashoffset="${len*(1-draw)}"/>
<text x="400" y="222" class="rl" style="fill:${C.muted}" opacity="${a(2.0,0.4)}">PRICE BELOW IT</text>
</svg></div>
<p class="body" style="${up(2.4)}">Realized price = what every coin cost, at the price it last moved. <b>Price under it: the average holder is down.</b></p>
<p class="pay">${payoff}</p>
<div class="bot" style="${up(5.7)}"><span class="cta">Join the free Discord</span>${logo(42)}</div></div></body></html>`;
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
