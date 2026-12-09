// MintScript renderer (2026-12-09 evening).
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

// 2026-12-09 evening — Explainer (category e): last price vs mark price on crypto perps. Format: short and useful.
// Lead accent AMBER (#F4A823); CTA stays mint. No sources on graphics.
// Facts (checked against three exchange education pages, behind the scenes): last price = latest trade on that exchange;
// index = weighted spot average across major exchanges; mark price = fair-value estimate built mainly from the index;
// liquidation, margin and unrealized PnL use mark price; realized PnL uses last price; many platforms let you choose
// last/mark (some also index) as the stop trigger; a last-price stop set close to liquidation can be beaten by liquidation.
// Layouts: X = split comparison, IG = day sheet, TikTok = explainer steps (word-by-word headline + staggered steps).
// Last 2 sets used colour block/quote card/big number (9 Dec AM) and steps/chart/classic (8 Dec PM): only split and
// day sheet were unused, so TikTok reuses explainer steps in a vertical, animated form.
const A = '#F4A823';
const ACSS = `.eyebrow{color:${A}}.h .m{color:${A}}.num{color:${A}}.gm{background:rgba(244,168,35,.15)}.gp{background:rgba(244,168,35,.08)}`;

// X 1200x675 — SPLIT COMPARISON
const X = base(1200, 675, ACSS + `
.gm{width:520px;height:520px;right:-140px;top:-200px}.gp{width:420px;height:420px;left:-160px;bottom:-200px}
.top{position:absolute;left:60px;top:50px;right:60px}
.eyebrow{font-size:16px}.h{font-size:58px;margin-top:14px}
.half{position:absolute;top:246px;width:520px;height:292px;padding:30px 34px}
.L{left:60px}.R{right:60px;border-color:${A};background:linear-gradient(180deg,rgba(244,168,35,.10),rgba(244,168,35,.02)) ,${C.card}}
.lab{font-size:15px;letter-spacing:.16em;font-weight:700}.R .lab{color:${A}}
.t{font-family:'Archivo';font-weight:900;text-transform:uppercase;font-size:33px;line-height:.95;margin-top:10px}
.row{font-size:20px;color:${C.muted};line-height:1.4;margin-top:15px;padding-left:20px;position:relative}
.row:before{content:'';position:absolute;left:0;top:11px;width:8px;height:8px;border-radius:2px;background:${C.line}}
.R .row:before{background:${A}}.row b{color:${C.text};font-weight:600}
.vs{position:absolute;left:576px;top:368px;width:48px;height:48px;border-radius:50%;background:${C.bg};border:1.5px solid ${C.line};font-family:'JetBrains Mono';font-weight:700;font-size:14px;color:${C.muted};display:flex;align-items:center;justify-content:center;z-index:2}
.foot{height:96px;padding:0 60px}.url{font-size:16px}.cta{font-size:19px;padding:14px 24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="top"><div class="eyebrow">— Crypto futures basics</div>
<div class="h">Your chart isn't your<br><span class="m">liquidation price</span></div></div>
<div class="card half L"><div class="lab">Last price</div><div class="t">What your chart shows</div>
<div class="row">The <b>latest trade</b> on one exchange</div>
<div class="row">Can wick hard when the book is thin</div>
<div class="row">Sets realized PnL. <b>Can trigger your stop</b></div></div>
<div class="vs">VS</div>
<div class="card half R"><div class="lab">Mark price</div><div class="t">What liquidates you</div>
<div class="row"><b>Fair value</b> built from spot prices across major exchanges</div>
<div class="row">Smoother, harder for one trade to push</div>
<div class="row">Drives <b>liquidation</b> and unrealized PnL</div></div>
<div class="foot"><div class="fl">${logo(38)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// IG 1080x1080 — DAY SHEET (a reference sheet of the three prices on a perp)
const IG = base(1080, 1080, ACSS + `
.gm{width:620px;height:620px;right:-180px;top:-220px}.gp{width:520px;height:520px;left:-200px;bottom:-220px}
.w{position:absolute;left:76px;right:76px;top:72px}
.eyebrow{font-size:21px}.h{font-size:92px;margin-top:22px}
.card{margin-top:38px;padding:8px 0}
.row{display:grid;grid-template-columns:230px 1fr;gap:24px;padding:30px 34px;border-top:1.5px solid ${C.line};align-items:start}
.row:first-child{border-top:none}
.row.hl{background:rgba(244,168,35,.08);box-shadow:inset 5px 0 0 ${A}}
.v{font-family:'Archivo';font-weight:900;text-transform:uppercase;font-size:38px;line-height:1;letter-spacing:-.01em}
.hl .v{color:${A}}
.t{font-size:25px;line-height:1.4;color:${C.muted}}.t b{color:${C.text};font-weight:600}
.lab{font-size:15px;font-weight:700;letter-spacing:.14em;margin-top:6px}.hl .lab{color:${A}}
.body{font-size:27px;margin-top:36px}
.foot{height:124px;padding:0 76px}.url{font-size:19px}.cta{font-size:23px;padding:17px 26px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="w"><div class="eyebrow">— Crypto futures · price sheet</div>
<div class="h">Which price can<br><span class="m">liquidate you?</span></div>
<div class="card">
<div class="row"><div><div class="v">Last</div><div class="lab">On your chart</div></div><div class="t"><b>The latest trade</b> on your exchange. Sets realized PnL.</div></div>
<div class="row"><div><div class="v">Index</div><div class="lab">The reference</div></div><div class="t">A <b>weighted spot average</b> across major exchanges.</div></div>
<div class="row hl"><div><div class="v">Mark</div><div class="lab">Liquidates you</div></div><div class="t"><b>Fair value</b>, built mainly from the index. Drives liquidation, margin and unrealized PnL.</div></div>
</div>
<p class="body">Check which price triggers your stop, and <b>keep it well before your liquidation level.</b></p></div>
<div class="foot"><div class="fl">${logo(46)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// TikTok 1080x1920 — EXPLAINER STEPS: word-by-word headline, then staggered step reveal. Safe zone x130-950, y250-1480; lower half left of x850.
const TT = (t) => {
  const a = (s, d=0.45) => Math.max(0, Math.min(1, (t - s) / d));
  const sl = (s) => { const p = a(s), e = 1 - Math.pow(1 - p, 3); return `opacity:${p};transform:translateX(${(1-e)*-50}px)`; };
  const fu = (s) => { const p = a(s), e = 1 - Math.pow(1 - p, 3); return `opacity:${p};transform:translateY(${(1-e)*30}px)`; };
  const words = [["Your",0],["chart",0],["isn't",0],["what",1],["liquidates",1],["you",1]];
  const hw = (w, i, br) => { const p = a(0.35 + i*0.22, 0.25); return `<span class="${w[1]?'m':''}" style="display:inline-block;opacity:${p};transform:scale(${0.85+0.15*p})">${w[0]}</span>${br?'<br>':' '}`; };
  const head = words.map((w,i)=>hw(w,i,i===1||i===3||i===4)).join('');
  return base(1080, 1920, ACSS + `
.gm{width:820px;height:820px;right:-260px;top:-220px}.gp{width:720px;height:720px;left:-260px;bottom:-140px}
.s{position:absolute;left:130px;top:270px;width:820px}
.eyebrow{font-size:26px}.h{font-size:96px;margin-top:22px}
.steps{margin-top:44px;width:720px}
.card{display:flex;gap:26px;padding:26px 30px;margin-top:18px;align-items:flex-start}
.n1{font-family:'Archivo';font-weight:900;font-size:56px;line-height:.9;color:${A};letter-spacing:-.04em;min-width:60px}
.lab{font-size:20px;font-weight:700;letter-spacing:.14em}
.t{font-size:31px;line-height:1.35;color:${C.muted};margin-top:6px}.t b{color:${C.text};font-weight:600}
.card.hl{border-color:${A}}
.cta{display:inline-block;font-size:30px;padding:20px 30px}
.endrow{margin-top:36px;width:720px}
.fl{margin-top:30px}.url{font-size:24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="s"><div style="${fu(0)}" class="eyebrow">— Crypto futures basics</div>
<div class="h">${head}</div>
<div class="steps">
<div class="card" style="${sl(2.3)}"><div class="n1">1</div><div><div class="lab">Your chart</div><div class="t"><b>Last price.</b> The latest trade on one exchange.</div></div></div>
<div class="card hl" style="${sl(3.7)}"><div class="n1">2</div><div><div class="lab">Your liquidation</div><div class="t"><b>Mark price.</b> Fair value from spot across major exchanges.</div></div></div>
<div class="card" style="${sl(5.1)}"><div class="n1">3</div><div><div class="lab">So</div><div class="t">Keep your stop <b>well before</b> your liquidation level.</div></div></div>
</div>
<div class="endrow" style="${fu(6.6)}"><span class="cta">Join the free Discord</span><div class="fl">${logo(44)}<span class="url">MINTSCRIPT.IO</span></div></div></div></body></html>`;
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
