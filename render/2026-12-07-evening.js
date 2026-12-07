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

// 2026-12-07 evening — Explainer (category e): BTC dominance is a share, not a price. Format: thread / long read.
// Lead accent PURPLE (#A98EFA); CTA stays mint. No sources on graphics. All $ figures are a labelled round-number example
// (a $100 market), not market data. Arithmetic: 54/86.5 = 62.4%; 48/82 = 58.5%.
// Layouts: X = colour block (full-height purple panel, dark text), IG = quote card (one big headline in a large card),
// TikTok = big number (count-up 60.0% -> 62.4% plus a share bar that re-fills; word-by-word headline).
// Note: colour block and quote card were the only layouts unused in the last 2 sets (7 Dec AM: split/steps/chart;
// 6 Dec PM: classic/big number/day sheet), so TikTok reuses "big number" in a different form: no card, a share bar and count-up.
const A = '#A98EFA';
const ACSS = `.eyebrow{color:${A}}.h .m{color:${A}}.num{color:${A}}.gm{background:rgba(169,142,250,.16)}`;

// X 1200x675 — COLOUR BLOCK: purple panel left with dark text, example maths on the right.
const X = base(1200, 675, ACSS + `
.gm{width:520px;height:520px;right:-140px;top:-200px}.gp{width:420px;height:420px;right:120px;bottom:-260px}
.blk{position:absolute;left:0;top:0;width:600px;height:571px;background:${A};padding:58px 56px 0 64px;color:${C.bg}}
.blk .eyebrow{color:${C.bg};font-size:17px}
.blk .h{font-size:70px;margin-top:22px;color:${C.bg}}
.blk .body{color:rgba(11,12,18,.78);font-size:20px;margin-top:26px;width:470px}.blk .body b{color:${C.bg}}
.rt{position:absolute;left:648px;top:56px;width:488px}
.lab{font-size:15px;letter-spacing:.14em}
.row{display:flex;justify-content:space-between;align-items:baseline;border-top:1.5px solid ${C.line};padding:16px 0}
.row .k{font-family:'Inter';font-weight:600;font-size:19px;color:${C.text}}
.row .k span{display:block;font-weight:400;font-size:16px;color:${C.muted};margin-top:2px}
.v{font-family:'Archivo';font-weight:900;font-size:44px;letter-spacing:-.03em;color:${C.text}}
.v.p{color:${A}}
.foot{height:104px;padding:0 64px}.url{font-size:16px}.cta{font-size:19px;padding:14px 24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="blk"><div class="eyebrow">— Crypto basics · BTC dominance</div>
<div class="h">Dominance up.<br>BTC down.</div>
<p class="body">Dominance is <b>BTC's share of the total crypto market.</b> A share can rise while the price falls, when other coins fall harder.</p></div>
<div class="rt"><div class="lab" style="margin-bottom:14px">Example · a $100 crypto market</div>
<div class="row"><div class="k">Before<span>BTC $60 of $100</span></div><div class="v">60.0%</div></div>
<div class="row"><div class="k">BTC price<span>Other coins −25%, stablecoins flat</span></div><div class="v">−10%</div></div>
<div class="row"><div class="k">After<span>BTC $54 of $86.50</span></div><div class="v p">62.4%</div></div></div>
<div class="foot"><div class="fl">${logo(40)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// IG 1080x1080 — QUOTE CARD: one big headline in a large purple-edged card, example underneath.
const IG = base(1080, 1080, ACSS + `
.gm{width:640px;height:640px;left:-200px;top:-240px}.gp{width:560px;height:560px;right:-220px;bottom:-200px}
.qc{position:absolute;left:72px;top:72px;right:72px;height:790px;padding:60px 64px;border-color:${A};background:linear-gradient(160deg,rgba(169,142,250,.14),${C.card} 55%)}
.qm{font-family:'Archivo';font-weight:900;font-size:150px;line-height:.6;color:${A};height:70px}
.eyebrow{font-size:21px}
.h{font-size:90px;margin-top:26px}
.mini{display:flex;gap:16px;margin-top:46px}
.ms{flex:1;border-top:1.5px solid ${C.line};padding-top:18px}
.lab{font-size:17px;letter-spacing:.12em}
.v{font-family:'Archivo';font-weight:900;font-size:50px;letter-spacing:-.03em;color:${C.text};margin-top:8px}
.v.p{color:${A}}
.body{font-size:24px;margin-top:30px}
.foot{height:132px;padding:0 80px}.url{font-size:20px}.cta{font-size:24px;padding:18px 30px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="qc card"><div class="eyebrow">— Crypto basics · BTC dominance</div>
<div class="h">Everything fell 20%.<br>Dominance <span class="m">still dropped</span></div>
<div class="mini">
<div class="ms"><div class="lab">BTC</div><div class="v">−20%</div></div>
<div class="ms"><div class="lab">Other coins</div><div class="v">−20%</div></div>
<div class="ms"><div class="lab">Stablecoins</div><div class="v">0%</div></div>
<div class="ms"><div class="lab">Dominance</div><div class="v p">58.5%</div></div></div>
<p class="body">Example, a $100 market starting at 60% dominance. <b>Stablecoins hold their value in a selloff, so their slice grows</b> and BTC's share shrinks.</p></div>
<div class="foot"><div class="fl">${logo(50)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// TikTok 1080x1920 — BIG NUMBER, animated: headline word by word, share bar re-fills, dominance counts up 60.0 -> 62.4.
// Safe zone x130-950, y250-1480; lower half (y>960) left of x850.
const TT = (t) => {
  const a = (s, d = 0.45) => Math.max(0, Math.min(1, (t - s) / d));
  const e3 = (p) => 1 - Math.pow(1 - p, 3);
  const up = (s) => { const p = a(s); return `opacity:${p};transform:translateY(${(1 - e3(p)) * 30}px)`; };
  const words = [['BTC',0],['fell',0],['10%.',0],['Dominance',1],['went',1],['up.',1]];
  const hw = words.map(([w, m], i) => { const p = a(0.3 + i * 0.22, 0.3); return `<span class="${m ? 'm' : ''}" style="display:inline-block;opacity:${p};transform:translateY(${(1 - e3(p)) * 24}px)">${w}</span>`; });
  const k = e3(a(2.2, 1.6));                       // count-up / bar re-fill progress
  const dom = (60 + 2.4 * k).toFixed(1);
  // share bar: before BTC 60 / other 30 / stables 10 of 100; after BTC 54 / other 22.5 / stables 10 of 86.5
  const b = 60 + (62.43 - 60) * k, s = 10 + (11.56 - 10) * k, o = 100 - b - s;
  return base(1080, 1920, ACSS + `
.gm{width:820px;height:820px;right:-240px;top:-200px}.gp{width:760px;height:760px;left:-260px;bottom:-160px}
.s{position:absolute;left:130px;top:280px;width:800px}
.eyebrow{font-size:26px}.h{font-size:92px;margin-top:24px;width:800px}
.h span{margin-right:24px}
.lab{font-size:22px;letter-spacing:.14em;margin-top:70px}
.num{font-size:210px;margin-top:14px;display:inline-block}
.bar{display:flex;height:34px;border-radius:10px;overflow:hidden;width:700px;margin-top:30px}
.bar div{height:100%}
.lg{display:flex;gap:26px;margin-top:16px;font-family:'JetBrains Mono';font-weight:500;font-size:19px;letter-spacing:.08em;color:${C.muted};text-transform:uppercase}
.lg i{display:inline-block;width:14px;height:14px;border-radius:3px;margin-right:8px;vertical-align:-1px}
.body{font-size:34px;margin-top:56px;width:700px}
.cta{display:inline-block;font-size:30px;padding:20px 30px;margin-top:34px}
.fl{margin-top:26px}.url{font-size:24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="s"><div class="eyebrow" style="${up(0)}">— Crypto basics · BTC dominance</div>
<div class="h">${hw.join('')}</div>
<div style="${up(1.8)}"><div class="lab">BTC dominance · example</div>
<div class="num">${dom}%</div>
<div class="bar"><div style="width:${b}%;background:${A}"></div><div style="width:${o}%;background:${C.line}"></div><div style="width:${s}%;background:${C.muted}"></div></div>
<div class="lg"><span><i style="background:${A}"></i>BTC</span><span><i style="background:${C.line}"></i>Other coins</span><span><i style="background:${C.muted}"></i>Stables</span></div></div>
<p class="body" style="${up(4.4)}">Other crypto fell harder, so BTC's slice grew. <b>Dominance is a share, not a price.</b></p>
<div style="${up(5.8)};width:700px"><span class="cta">Join the free Discord</span><div class="fl">${logo(44)}<span class="url">MINTSCRIPT.IO</span></div></div></div></body></html>`;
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
