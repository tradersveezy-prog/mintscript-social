// MintScript brand guide v2 renderer. Usage: node render2.js OUTDIR [LOGO_PNG_ALREADY_KEYED]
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


const row = (time, name, note, pill, pc) => `<div class="row"><div class="t">${time}</div><div class="nm"><div class="n1">${name}</div><div class="n2">${note}</div></div><span class="pill" style="color:${pc}">${pill}</span></div>`;
// X 1200x675 — DAY SHEET layout
const X = base(1200, 675, `
.gm{width:520px;height:520px;right:-120px;top:-160px}.gp{width:460px;height:460px;left:-160px;bottom:-200px}
.l{position:absolute;left:64px;top:64px;width:500px}
.eyebrow{font-size:17px}.h{font-size:68px;margin-top:22px}
.body{font-size:21px;margin-top:24px;width:470px}
.card{position:absolute;right:64px;top:64px;width:520px;padding:26px 30px}
.lab{font-size:15px;margin-bottom:6px}
.row{display:flex;align-items:center;gap:20px;padding:18px 0;border-top:1.5px solid ${C.line}}
.row:first-of-type{border-top:none}
.t{font-family:'JetBrains Mono';font-weight:700;font-size:24px;color:${C.text};width:78px}
.nm{flex:1}.n1{font-size:21px;font-weight:600}.n2{font-size:16px;color:${C.muted};margin-top:3px}
.pill{font-size:13px;padding:6px 12px}
.foot{height:104px;padding:0 64px}.url{font-size:16px}.cta{font-size:19px;padding:14px 24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="l"><div class="eyebrow">— Crypto · US calendar</div>
<div class="h">US data day,<br><span class="m">16:00 CET</span></div>
<p class="body">BTC sits <b>near $60K</b> and ETH <b>near $1,700</b> going into today's releases.</p></div>
<div class="card"><div class="lab">Times in CET</div>
${row('16:00','ISM manufacturing PMI','November data · October: 55.5','Today',C.amber)}
${row('16:00','JOLTS job openings','US labour demand','Today',C.amber)}
${row('14:30','US jobs report','November payrolls','Fri 4 Dec',C.muted)}</div>
<div class="foot"><div class="fl">${logo(40)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// IG 1080x1080 — CLASSIC layout
const IG = base(1080, 1080, `
.gm{width:640px;height:640px;right:-160px;top:-200px}.gp{width:560px;height:560px;left:-200px;bottom:-220px}
.w{position:absolute;left:84px;right:84px;top:84px}
.eyebrow{font-size:22px}.h{font-size:100px;margin-top:26px}
.card{margin-top:44px;padding:30px 36px;display:flex;justify-content:space-between;align-items:flex-end}
.lab{font-size:20px}.v{font-family:'Archivo';font-weight:900;font-size:76px;letter-spacing:-.04em;line-height:1;margin-top:12px}
.arrow{font-family:'JetBrains Mono';font-size:40px;color:${C.muted};padding-bottom:10px}
.body{font-size:28px;margin-top:40px;width:620px}
.sticker{position:absolute;right:84px;top:800px;font-size:20px;padding:14px 20px}
.foot{height:132px;padding:0 84px}.url{font-size:20px}.cta{font-size:24px;padding:18px 28px}
`) + `<div class="gm"></div><div class="gp"></div>
<span class="sticker">No good setup = no message</span>
<div class="w"><div class="eyebrow">— Crypto · US manufacturing</div>
<div class="h">ISM PMI<br><span class="m">lands today</span></div>
<div class="card"><div><div class="lab">October reading</div><div class="v">55.5</div></div><div class="arrow">→</div><div style="text-align:right"><div class="lab">November · Today</div><div class="v" style="color:${C.mint}">16:00</div></div></div>
<p class="body">Times in CET. <b>JOLTS job openings</b> are out at the same time.</p></div>
<div class="foot"><div class="fl">${logo(48)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// TikTok 1080x1920 — DAY SHEET, animated. Safe zone x130-950, y250-1480; lower half (y>960) left of x850.
const TT = (t) => {
  const a = (s, d=0.5) => Math.max(0, Math.min(1, (t - s) / d));
  const st = (s) => { const p = a(s), e = 1 - Math.pow(1 - p, 3); return `opacity:${p};transform:translateY(${(1-e)*40}px)`; };
  return base(1080, 1920, `
.gm{width:820px;height:820px;right:-240px;top:-200px}.gp{width:760px;height:760px;left:-260px;bottom:-160px}
.s{position:absolute;left:130px;top:270px;width:820px}
.eyebrow{font-size:26px}.h{font-size:104px;margin-top:26px}
.card{margin-top:34px;padding:14px 32px;width:820px}
.lab{font-size:20px}
.row{display:flex;align-items:center;gap:22px;padding:18px 0;border-top:1.5px solid ${C.line}}
.row.f{border-top:none}
.t{font-family:'JetBrains Mono';font-weight:700;font-size:32px;width:108px}
.nm{flex:1}.n1{font-size:30px;font-weight:600}.n2{font-size:22px;color:${C.muted};margin-top:4px}
.pill{font-size:17px;padding:7px 14px}
.lower{width:700px}
.body{font-size:34px}
.cta{display:inline-block;font-size:30px;padding:20px 30px;margin-top:36px}
.fl{margin-top:32px}.url{font-size:24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="s"><div style="${st(0)}" class="eyebrow">— Crypto · US calendar</div>
<div class="h" style="${st(0.3)}">US data<br><span class="m">today</span></div>
<div class="card" style="${st(1.4)}"><div class="lab" style="padding-top:8px">Times in CET</div>
<div style="${st(2.0)}"><div class="row f"><div class="t">16:00</div><div class="nm"><div class="n1">ISM manufacturing</div><div class="n2">October: 55.5</div></div><span class="pill" style="color:${C.amber}">Today</span></div></div>
<div style="${st(2.6)}"><div class="row"><div class="t">16:00</div><div class="nm"><div class="n1">JOLTS job openings</div><div class="n2">US labour demand</div></div><span class="pill" style="color:${C.amber}">Today</span></div></div>
<div style="${st(3.2)}"><div class="row"><div class="t">14:30</div><div class="nm"><div class="n1">US jobs report</div><div class="n2">November payrolls</div></div><span class="pill" style="color:${C.muted}">Fri</span></div></div></div>
<div class="lower" style="margin-top:40px"><p class="body" style="${st(4.4)}">Crypto going in: <b>BTC near $60K, ETH near $1,700.</b></p>
<div style="${st(5.6)}"><span class="cta">Join the free Discord</span><div class="fl">${logo(44)}<span class="url">MINTSCRIPT.IO</span></div></div></div></div></body></html>`;
};
const overlay = `<div style="position:absolute;inset:0;pointer-events:none">
<div style="position:absolute;left:0;right:0;top:0;height:250px;background:rgba(255,0,0,.35)"></div>
<div style="position:absolute;left:0;right:0;top:1480px;bottom:0;background:rgba(255,0,0,.35)"></div>
<div style="position:absolute;left:0;top:250px;width:130px;height:1230px;background:rgba(255,0,0,.35)"></div>
<div style="position:absolute;left:950px;top:250px;right:0;height:710px;background:rgba(255,0,0,.35)"></div>
<div style="position:absolute;left:850px;top:960px;right:0;height:520px;background:rgba(255,0,0,.35)"></div></div>`;

(async () => {
  fs.mkdirSync(out + '/frames', { recursive: true });
  const b = await chromium.launch();
  const page = async (html, w, h) => { const p = await b.newPage({ viewport: { width: w, height: h } }); await p.setContent(html); await p.evaluate(() => document.fonts.ready); return p; };
  const check = async (html, w, h, name, zone) => {
    const p = await page(html, w, h);
    const r = await p.evaluate(([w,h,zone]) => [...document.querySelectorAll('.eyebrow,.h,.body,.num,.card,.pill,.cta,.url,.sticker,.v,.lab,img,.cap,.row,.t,.n1,.n2')].map(e => { const b = e.getBoundingClientRect(); const bad = b.right > w || b.bottom > h || b.left < 0 || e.scrollWidth > e.clientWidth + 1 || (zone && (b.left < 130 || b.right > 950 || b.top < 250 || b.bottom > 1480 || (b.bottom > 960 && b.right > 850))); return bad ? `${e.className||e.tagName} [${[b.left,b.top,b.right,b.bottom].map(Math.round)}]` : null; }).filter(Boolean), [w,h,zone]);
    console.log(name, r.length ? 'PROBLEMS: ' + r.join('; ') : 'ok'); await p.close();
  };
  await check(X, 1200, 675, 'X'); await check(IG, 1080, 1080, 'IG'); await check(TT(9), 1080, 1920, 'TT', true);
  for (const [html, w, h, f] of [[X,1200,675,'x_1200x675.png'],[IG,1080,1080,'ig_1080x1080.png'],[TT(9).replace('</body>', overlay+'</body>'),1080,1920,'tt_safezone_check.png']]) { const p = await page(html, w, h); await p.screenshot({ path: `${out}/${f}` }); await p.close(); }
  const p = await page(TT(0), 1080, 1920);
  for (let i = 0; i < 270; i++) { await p.setContent(TT(i / 30)); await p.screenshot({ path: `${out}/frames/f${String(i).padStart(4,'0')}.png` }); }
  await b.close();
})();
