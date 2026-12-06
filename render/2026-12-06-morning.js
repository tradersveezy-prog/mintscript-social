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


// 2026-12-06 morning — trading education (category h): RSI, overbought isn't a sell signal. Format: thread / long read.
// Lead accent PURPLE (#A98EFA); CTA stays mint. No prices, no coin calls. Chart is a labelled illustration, not market data.
// Layouts: X = chart (illustrative price + RSI panels), IG = colour block (full purple panel, dark text),
// TikTok = quote card (word-by-word headline + staggered reveal).
// Sources: StockCharts ChartSchool (Wilder 1978, 14, 70/30, can stay overbought in strong trends, divergence misleading in strong trends),
// TradingView (Wilder 1978, 14 default, 70/30, divergence definitions), Fidelity (70/30, extended overbought in strong trends, divergence).
const A = '#A98EFA';
const SRC = 'Sources: StockCharts, TradingView, Fidelity';
const FOOT = (h, fs, pad, cs, cp) => `<div class="foot" style="height:${h}px;padding:0 ${pad}px"><div class="fl">${logo(fs)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta" style="font-size:${cs}px;padding:${cp}">Join the free Discord</span></div>`;
const ACC = `.eyebrow{color:${A}}.h .m{color:${A}}.gp{background:rgba(169,142,250,.16)}`;

// Illustrative chart: price panel (y 0-140) and RSI panel (y 170-330, y = 330 - 1.6*RSI).
const PRICE = [[0,130],[30,118],[60,100],[90,85],[120,70],[150,58],[180,45],[200,40],[230,72],[260,60],[290,48],[320,30],[345,24],[375,45],[410,58]];
const RSIV = [50,62,74,78,80,77,79,80,48,58,63,67,68,52,45];
const ry = (v) => 330 - 1.6 * v;
const lpath = (pts) => pts.map((p, i) => `${i ? 'L' : 'M'}${p[0]},${p[1].toFixed(1)}`).join(' ');
const CHART = (draw = 1) => {
  const n = Math.max(2, Math.ceil(PRICE.length * draw));
  const pp = PRICE.slice(0, n), rp = PRICE.slice(0, n).map((p, i) => [p[0], ry(RSIV[i])]);
  return `<svg viewBox="-6 -6 422 344" width="100%" style="display:block;overflow:visible">
<rect x="0" y="170" width="410" height="${ry(70)-170}" fill="rgba(169,142,250,.12)"/>
<line x1="0" x2="410" y1="${ry(70)}" y2="${ry(70)}" stroke="${A}" stroke-width="1.5" stroke-dasharray="5 5"/>
<line x1="0" x2="410" y1="${ry(30)}" y2="${ry(30)}" stroke="${C.muted}" stroke-width="1.5" stroke-dasharray="5 5" opacity=".7"/>
<line x1="0" x2="410" y1="152" y2="152" stroke="${C.line}" stroke-width="1.5"/>
<text x="0" y="-0" fill="${C.muted}" font-family="JetBrains Mono" font-size="12" letter-spacing="1.5">PRICE</text>
<text x="0" y="186" fill="${C.muted}" font-family="JetBrains Mono" font-size="12" letter-spacing="1.5">RSI (14)</text>
<text x="410" y="${ry(70)-6}" text-anchor="end" fill="${A}" font-family="JetBrains Mono" font-size="12" font-weight="700">70</text>
<text x="410" y="${ry(30)-6}" text-anchor="end" fill="${C.muted}" font-family="JetBrains Mono" font-size="12" font-weight="700">30</text>
<path d="${lpath(pp)}" fill="none" stroke="${C.text}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="${lpath(rp)}" fill="none" stroke="${A}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
${draw >= 1 ? `<line x1="200" y1="32" x2="345" y2="16" stroke="${A}" stroke-width="2" stroke-dasharray="3 5"/>
<line x1="200" y1="${ry(80)-8}" x2="345" y2="${ry(68)-8}" stroke="${A}" stroke-width="2" stroke-dasharray="3 5"/>
<circle cx="200" cy="40" r="5" fill="${C.text}"/><circle cx="345" cy="24" r="5" fill="${C.text}"/>
<circle cx="200" cy="${ry(80)}" r="5" fill="${A}"/><circle cx="345" cy="${ry(68)}" r="5" fill="${A}"/>
<text x="268" y="104" text-anchor="middle" fill="${C.text}" font-family="JetBrains Mono" font-size="12" font-weight="700">HIGHER HIGH</text>
<text x="268" y="308" text-anchor="middle" fill="${A}" font-family="JetBrains Mono" font-size="12" font-weight="700">LOWER HIGH = DIVERGENCE</text>
<text x="140" y="192" text-anchor="middle" fill="${A}" font-family="JetBrains Mono" font-size="11" font-weight="700" opacity=".9">STAYS ABOVE 70</text>` : ''}
</svg>`;
};

// X 1200x675 — CHART layout: illustrative price + RSI panels.
const X = base(1200, 675, ACC + `
.gm{width:520px;height:520px;right:-120px;top:-160px}.gp{width:460px;height:460px;left:-160px;bottom:-200px}
.l{position:absolute;left:64px;top:60px;width:560px}
.eyebrow{font-size:17px}.h{font-size:70px;margin-top:20px}
.body{font-size:21px;margin-top:22px;width:540px}
.card{position:absolute;right:64px;top:52px;width:468px;height:458px;padding:30px 28px 20px}
.lab{font-size:13px}
.foot{height:104px;padding:0 64px}.url{font-size:16px}.cta{font-size:19px;padding:14px 24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="l"><div class="eyebrow">— Trading basics · RSI</div>
<div class="h">Overbought<br>isn't a<br><span class="m">sell signal</span></div>
<p class="body">RSI is built from past closes. In a strong trend it can sit above 70 for a long time. <b>The more useful read is divergence.</b></p></div>
<div class="card">${CHART(1)}<div class="lab" style="margin-top:14px;line-height:1.6">Illustration, not real data<br>${SRC}</div></div>
${FOOT(104, 40, 64, 19, '14px 24px')}</body></html>`;

// IG 1080x1080 — COLOUR BLOCK: full-bleed purple panel with dark text, three short facts.
const IG = base(1080, 1080, ACC + `
.blk{position:absolute;left:0;right:0;top:0;height:948px;background:${A};color:${C.bg};padding:84px 84px 0}
.blk .lb{font-family:'JetBrains Mono';font-weight:700;text-transform:uppercase;letter-spacing:.16em;font-size:22px}
.blk .h{font-size:100px;margin-top:26px;color:${C.bg}}
.rows{margin-top:48px;border-top:2px solid rgba(11,12,18,.35)}
.row{display:flex;gap:28px;align-items:baseline;padding:22px 0;border-bottom:2px solid rgba(11,12,18,.35)}
.row .k{font-family:'JetBrains Mono';font-weight:700;font-size:20px;letter-spacing:.12em;text-transform:uppercase;width:210px;flex:none}
.row .t{font-family:'Inter';font-weight:600;font-size:27px;line-height:1.35}
.blk .src{font-family:'JetBrains Mono';font-weight:500;font-size:18px;letter-spacing:.1em;text-transform:uppercase;margin-top:26px;opacity:.75}
.foot{height:132px;padding:0 84px}.url{font-size:20px}.cta{font-size:24px;padding:18px 28px}
`) + `<div class="blk"><div class="lb">— Crypto trading basics · RSI</div>
<div class="h">RSI shows where<br>price has been</div>
<div class="rows">
<div class="row"><span class="k">What it is</span><span class="t">Average gains vs average losses, 14 periods by default</span></div>
<div class="row"><span class="k">The myth</span><span class="t">Above 70 means it has to fall</span></div>
<div class="row"><span class="k">The reality</span><span class="t">Strong trends can stay above 70 for a long time</span></div>
<div class="row"><span class="k">More useful</span><span class="t">Divergence: price makes a new high, RSI doesn't</span></div></div>
<div class="src">${SRC}</div></div>
${FOOT(132, 48, 84, 24, '18px 28px')}</body></html>`;

// TikTok 1080x1920 — QUOTE CARD: headline builds word by word inside a large card, then three beats stagger in.
// Safe zone x130-950, y250-1480; lower half (y>960) left of x850.
const TT = (t) => {
  const a = (s, d=0.45) => Math.max(0, Math.min(1, (t - s) / d));
  const e = (p) => 1 - Math.pow(1 - p, 3);
  const st = (s) => { const p = a(s); return `opacity:${p};transform:translateY(${(1-e(p))*30}px)`; };
  const words = [['Overbought',0,1],['is',0],['not',1,1],['a',1],['sell',1],['signal',1]];
  const H = words.map(([w, acc, br], i) => { const p = a(0.5 + i * 0.28, 0.3); return `<span style="display:inline-block;opacity:${p};transform:scale(${0.85+0.15*e(p)});transform-origin:left bottom;${acc ? `color:${A}` : ''}">${w}</span>${br ? '<br>' : ' '}`; }).join('');
  const bar = e(a(0.2, 0.6));
  return base(1080, 1920, ACC + `
.gm{width:820px;height:820px;right:-240px;top:-200px}.gp{width:760px;height:760px;left:-260px;bottom:-160px}
.eyebrow{position:absolute;left:130px;top:270px;font-size:26px}
.card{position:absolute;left:130px;top:334px;width:820px;height:490px;padding:52px 56px;overflow:hidden}
.card .acc{position:absolute;left:0;top:0;right:0;height:10px;background:${A}}
.card .wm{position:absolute;right:-10px;bottom:-78px;font-family:'Archivo';font-weight:900;font-size:280px;letter-spacing:-.04em;color:${A};opacity:.13;line-height:1}
.lab{font-size:22px}
.h{font-size:88px;margin-top:24px;line-height:.98}
.cap{font-family:'JetBrains Mono';font-weight:500;font-size:19px;letter-spacing:.1em;text-transform:uppercase;color:${C.muted};position:absolute;left:56px;bottom:44px}
.low{position:absolute;left:130px;top:880px;width:700px}
.body{font-size:31px;line-height:1.42;margin-bottom:22px}
.cta{display:inline-block;font-size:30px;padding:20px 30px;margin-top:6px}
.fl{margin-top:22px}.url{font-size:24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="eyebrow" style="${st(0)}">— Crypto trading basics</div>
<div class="card"><div class="acc" style="transform:scaleX(${bar});transform-origin:left"></div><div class="wm" style="opacity:${0.13*a(0.3,0.8)}">70</div>
<div class="lab" style="${st(0.2)}">RSI · above 70</div>
<div class="h">${H}</div>
<div class="cap" style="${st(2.4)}">${SRC}</div></div>
<div class="low">
<p class="body" style="${st(2.8)}">RSI is built from past closes. It tells you a move <b>was</b> strong, not that it's over.</p>
<p class="body" style="${st(4.0)}">In strong trends it can stay above 70 for a long time.</p>
<p class="body" style="${st(5.2)}"><b>More useful: divergence.</b> Price makes a new high, RSI doesn't.</p>
<div style="${st(6.4)}"><span class="cta">Join the free Discord</span><div class="fl">${logo(44)}<span class="url">MINTSCRIPT.IO</span></div></div></div></body></html>`;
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
