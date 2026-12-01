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



// 2026-12-01 EVENING — Explainer: funding rates. Lead accent BLUE (#5C98F9); CTA stays mint.
const B = '#5C98F9';
const ACC = `
.gm{background:rgba(92,152,249,.18)}.gp{background:rgba(92,152,249,.10)}
.eyebrow{color:${B}}.h .m{color:${B}}.num{color:${B}}
.step{display:flex;gap:22px;align-items:flex-start}
.sn{font-family:'Archivo';font-weight:900;color:${B};letter-spacing:-.04em;line-height:.9}
.st{font-family:'Inter';font-weight:600;color:${C.text};line-height:1.3}
.sd{color:${C.muted};line-height:1.45}
`;

// X 1200x675 — EXPLAINER STEPS layout
const X = base(1200, 675, ACC + `
.gm{width:520px;height:520px;left:-160px;top:-220px}.gp{width:420px;height:420px;right:-140px;bottom:-160px}
.l{position:absolute;left:64px;top:60px;width:440px}
.eyebrow{font-size:17px}.h{font-size:64px;margin-top:20px}
.intro{font-size:20px;margin-top:22px}
.steps{position:absolute;left:560px;right:64px;top:60px;display:flex;flex-direction:column;gap:16px}
.step{background:${C.card};border:1.5px solid ${C.line};border-radius:22px;padding:20px 24px}
.sn{font-size:54px;width:44px}.st{font-size:22px}.sd{font-size:18px;margin-top:4px}
.foot{height:104px;padding:0 64px}.url{font-size:16px}.cta{font-size:19px;padding:14px 24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="l"><div class="eyebrow">— Crypto explainer</div>
<div class="h">How funding<br><span class="m">rates work</span></div>
<p class="body intro">A short guide to the payment that keeps <b>perpetual futures</b> close to spot.</p></div>
<div class="steps">
<div class="step"><div class="sn">1</div><div><div class="st">Perps never expire</div><div class="sd">So nothing forces their price back to spot on a set date.</div></div></div>
<div class="step"><div class="sn">2</div><div><div class="st">Funding fills that gap</div><div class="sd">At set intervals, one side pays the other.</div></div></div>
<div class="step"><div class="sn">3</div><div><div class="st">The sign shows who pays</div><div class="sd">Positive: longs pay shorts. Negative: shorts pay longs.</div></div></div>
</div>
<div class="foot"><div class="fl">${logo(40)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// IG 1080x1080 — SPLIT COMPARISON layout
const IG = base(1080, 1080, ACC + `
.gm{width:600px;height:600px;left:-200px;top:-220px}.gp{width:520px;height:520px;right:-200px;bottom:-200px}
.w{position:absolute;left:84px;right:84px;top:80px}
.eyebrow{font-size:22px}.h{font-size:88px;margin-top:24px}
.split{position:absolute;left:84px;right:84px;top:420px;height:390px;display:flex;border-radius:26px;overflow:hidden;border:1.5px solid ${C.line}}
.half{flex:1;padding:36px 34px}
.pos{background:${B};color:${C.bg}}.neg{background:${C.card}}
.sign{font-family:'Archivo';font-weight:900;font-size:130px;line-height:.85;letter-spacing:-.04em}
.neg .sign{color:${B}}
.hl{font-family:'JetBrains Mono';font-weight:700;font-size:20px;letter-spacing:.14em;text-transform:uppercase;margin-top:22px}
.ht{font-family:'Inter';font-weight:600;font-size:34px;line-height:1.2;margin-top:12px}
.hd{font-size:22px;line-height:1.4;margin-top:12px}
.pos .hd{color:rgba(11,12,18,.78)}.neg .hd{color:${C.muted}}
.note{position:absolute;left:84px;right:84px;top:836px;font-size:24px}
.foot{height:132px;padding:0 84px}.url{font-size:20px}.cta{font-size:24px;padding:18px 28px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="w"><div class="eyebrow">— Crypto explainer · Funding rates</div>
<div class="h">Who pays<br><span class="m">whom?</span></div></div>
<div class="split">
<div class="half pos"><div class="sign">+</div><div class="hl">Positive funding</div><div class="ht">Longs pay shorts</div><div class="hd">The perp trades above spot.</div></div>
<div class="half neg"><div class="sign">−</div><div class="hl">Negative funding</div><div class="ht">Shorts pay longs</div><div class="hd">The perp trades below spot.</div></div>
</div>
<p class="body note">Paid <b>trader to trader</b>, not to the exchange.</p>
<div class="foot"><div class="fl">${logo(48)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// TikTok 1080x1920 — COLOUR BLOCK layout, word-by-word headline + staggered reveal.
// Safe zone x130-950, y250-1480; lower half (y>960) left of x850.
const TT = (t) => {
  const a = (s, d=0.45) => Math.max(0, Math.min(1, (t - s) / d));
  const st = (s) => { const p = a(s), e = 1 - Math.pow(1 - p, 3); return `opacity:${p};transform:translateX(${(1-e)*-50}px)`; };
  const words = ['What', 'crypto', 'funding', 'rates', 'show'];
  const hw = words.map((w, i) => { const p = a(0.5 + i * 0.32, 0.25); return `<span style="display:inline-block;opacity:${p};transform:scale(${0.85 + 0.15*p});transform-origin:left bottom;margin-right:.22em">${w}</span>`; });
  const blockW = Math.round(820 * (1 - Math.pow(1 - a(0, 0.6), 3)));
  return base(1080, 1920, ACC + `
.gm{width:820px;height:820px;left:-260px;top:-240px}.gp{width:700px;height:700px;right:-240px;bottom:-140px}
.blk{position:absolute;left:130px;top:270px;height:560px;background:${B};border-radius:26px;overflow:hidden}
.bi{position:absolute;left:44px;top:40px;width:730px}
.blk .eyebrow{color:${C.bg};font-size:24px}
.blk .h{color:${C.bg};font-size:100px;margin-top:22px}
.rows{position:absolute;left:130px;top:880px;width:700px;display:flex;flex-direction:column;gap:22px}
.row{background:${C.card};border:1.5px solid ${C.line};border-radius:22px;padding:20px 28px}
.rk{font-family:'JetBrains Mono';font-weight:700;font-size:22px;letter-spacing:.14em;color:${B};text-transform:uppercase}
.rt{font-family:'Inter';font-weight:600;font-size:32px;line-height:1.25;margin-top:8px}
.cta{display:inline-block;font-size:30px;padding:20px 30px}
.end{position:absolute;left:130px;top:1296px;width:700px}
.fl{margin-top:26px}.url{font-size:24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="blk" style="width:${blockW}px"><div class="bi"><div class="eyebrow" style="opacity:${a(0.2)}">— Crypto explainer</div>
<div class="h">${hw.join('')}</div></div></div>
<div class="rows">
<div class="row" style="${st(2.4)}"><div class="rk">Positive</div><div class="rt">Longs pay shorts</div></div>
<div class="row" style="${st(3.3)}"><div class="rk">Negative</div><div class="rt">Shorts pay longs</div></div>
<div class="row" style="${st(4.2)}"><div class="rk">Why it exists</div><div class="rt">Keeps perps close to spot</div></div>
</div>
<div class="end" style="${st(5.6)}"><span class="cta">Join the free Discord</span><div class="fl">${logo(44)}<span class="url">MINTSCRIPT.IO</span></div></div></body></html>`;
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
    const r = await p.evaluate(([w,h,zone]) => [...document.querySelectorAll('.eyebrow,.h,.body,.num,.card,.pill,.cta,.url,.sticker,.v,.lab,img,.cap,.row,.step,.sn,.st,.sd,.sign,.ht,.hd,.note,.rk,.rt,.blk,.half,.split')].map(e => { const b = e.getBoundingClientRect(); const bad = b.right > w || b.bottom > h || b.left < 0 || e.scrollWidth > e.clientWidth + 1 || (zone && (b.left < 130 || b.right > 950 || b.top < 250 || b.bottom > 1480 || (b.bottom > 960 && b.right > 850))); return bad ? `${e.className||e.tagName} [${[b.left,b.top,b.right,b.bottom].map(Math.round)}]` : null; }).filter(Boolean), [w,h,zone]);
    console.log(name, r.length ? 'PROBLEMS: ' + r.join('; ') : 'ok'); await p.close();
  };
  await check(X, 1200, 675, 'X'); await check(IG, 1080, 1080, 'IG'); await check(TT(9), 1080, 1920, 'TT', true);
  for (const [html, w, h, f] of [[X,1200,675,'x_1200x675.png'],[IG,1080,1080,'ig_1080x1080.png'],[TT(9).replace('</body>', overlay+'</body>'),1080,1920,'tt_safezone_check.png']]) { const p = await page(html, w, h); await p.screenshot({ path: `${out}/${f}` }); await p.close(); }
  const p = await page(TT(0), 1080, 1920);
  for (let i = 0; i < 270; i++) { await p.setContent(TT(i / 30)); await p.screenshot({ path: `${out}/frames/f${String(i).padStart(4,'0')}.png` }); }
  await b.close();
})();
