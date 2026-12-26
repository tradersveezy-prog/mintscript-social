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

// 2026-12-26 morning — trading education (h): moving averages and lag. Lead accent PURPLE.
// Layouts: X = colour block (right purple panel), IG = explainer steps, TikTok = chart (reused; only colour block and explainer steps were unused in the last 2 sets)
// with word-by-word headline, price + average draw-in, marker pop and staggered reveal.
const PU = C.purple;
const glow = `.gm{background:rgba(169,142,250,.16)}.gp{background:rgba(169,142,250,.10)}.eyebrow{color:${PU}}.h .m{color:${PU}}.num{color:${PU}}`;

// X 1200x675 — COLOUR BLOCK layout
const X = base(1200, 675, glow + `
.gm{width:520px;height:520px;left:300px;top:-260px}.gp{width:460px;height:460px;left:-160px;bottom:-200px}
.l{position:absolute;left:64px;top:62px;width:620px}
.eyebrow{font-size:17px}.h{font-size:64px;margin-top:22px}
.body{font-size:21px;margin-top:26px;width:600px}
.blk{position:absolute;right:0;top:0;bottom:104px;width:430px;background:${PU};color:${C.bg};padding:56px 48px}
.blk .lab{color:${C.bg};opacity:.75;font-size:16px;font-weight:700}
.blk .num{color:${C.bg};font-size:180px;margin-top:18px}
.blk .cap{font-size:21px;line-height:1.4;margin-top:16px;font-weight:600;color:${C.bg}}
.blk .t{font-size:18px;line-height:1.45;margin-top:14px;color:${C.bg};opacity:.8}
.foot{height:104px;padding:0 64px}.url{font-size:16px}.cta{font-size:19px;padding:14px 24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="l"><div class="eyebrow">— Crypto education · Moving averages</div>
<div class="h">A moving average<br>shows where price<br><span class="m">has been</span></div>
<p class="body">By the time two averages cross, the move behind it has already happened. <b>Use it for context, not timing.</b></p></div>
<div class="blk"><div class="lab">The 200-day average</div><div class="num">100</div><div class="cap">days back: about where its centre of gravity sits.</div><div class="t">Every one of the last 200 days counts equally.</div></div>
<div class="foot"><div class="fl">${logo(40)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// IG 1080x1080 — EXPLAINER STEPS layout
const steps = [
  ['It lags by design', 'A 200-day average weighs every day equally, so its centre sits about 100 days back.'],
  ['Crosses come late', 'When the 50-day crosses the 200-day, the move behind it has already happened.'],
  ['Use it for context', 'Is it rising or falling, and how far is price from it? That says more than any cross.'],
];
const IG = base(1080, 1080, glow + `
.gm{width:640px;height:640px;right:-160px;top:-200px}.gp{width:560px;height:560px;left:-200px;bottom:-220px}
.w{position:absolute;left:84px;right:84px;top:80px}
.eyebrow{font-size:21px}.h{font-size:86px;margin-top:24px}
.row{display:flex;gap:30px;align-items:center;padding:26px 32px;margin-top:18px}
.row:first-of-type{margin-top:40px}
.n1{font-family:'Archivo';font-weight:900;font-size:64px;letter-spacing:-.04em;color:${PU};width:92px;flex:none;line-height:1}
.t{font-family:'Inter';font-weight:600;font-size:29px;color:${C.text}}
.row .body{font-size:23px;margin-top:6px;line-height:1.4}
.foot{height:132px;padding:0 84px}.url{font-size:20px}.cta{font-size:24px;padding:18px 28px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="w"><div class="eyebrow">— Crypto education · Moving averages</div>
<div class="h">Moving averages<br>are <span class="m">always late</span></div>
${steps.map((s, i) => `<div class="card row"><div class="n1">0${i+1}</div><div><div class="t">${s[0]}</div><p class="body">${s[1]}</p></div></div>`).join('')}</div>
<div class="foot"><div class="fl">${logo(48)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// Illustrative series (not market data): flat, a sharp rise, then a plateau. The average is a real 30-period SMA of it.
const N = 120, WIN = 30;
const price = Array.from({ length: N }, (_, i) => {
  const trend = i < 42 ? 100 : i < 70 ? 100 + (i - 42) * (58 / 28) : 158;
  return trend + Math.sin(i * 0.9) * 2.6 + Math.sin(i * 0.37) * 3.2;
});
const ma = price.map((_, i) => { const s = price.slice(Math.max(0, i - WIN + 1), i + 1); return s.reduce((a, b) => a + b, 0) / s.length; });
const CW = 820, CH = 330, px = (i) => 24 + i * ((CW - 48) / (N - 1)), py = (v) => CH - 34 - (v - 92) * ((CH - 70) / 78);
const pathOf = (arr) => arr.map((v, i) => `${i ? 'L' : 'M'}${px(i).toFixed(1)},${py(v).toFixed(1)}`).join('');
const MK = 84; // where the average has finally turned up — after most of the move

// TikTok 1080x1920 — CHART layout, animated. Safe zone x130-950, y250-1480; lower half (y>960) left of x850.
const TT = (t) => {
  const a = (s, d=0.5) => Math.max(0, Math.min(1, (t - s) / d));
  const ease = (p) => 1 - Math.pow(1 - p, 3);
  const st = (s) => { const p = a(s), e = ease(p); return `opacity:${p};transform:translateY(${(1-e)*40}px)`; };
  const words = [['A', 'moving'], ['average', 'is'], ['always', '<span class="m">late</span>']];
  let k = 0;
  const head = words.map(line => line.map(w => { const s = 0.3 + (k++) * 0.16; const p = a(s, 0.35); return `<span style="display:inline-block;opacity:${p};transform:translateY(${(1-ease(p))*30}px)">${w}</span>`; }).join(' ')).join('<br>');
  const p1 = ease(a(1.8, 2.0)), p2 = ease(a(2.6, 2.4)), mk = a(4.9, 0.4);
  return base(1080, 1920, glow + `
.gm{width:820px;height:820px;right:-240px;top:-200px}.gp{width:760px;height:760px;left:-260px;bottom:-160px}
.s{position:absolute;left:130px;top:280px;width:820px}
.eyebrow{font-size:25px}.h{font-size:104px;margin-top:26px}
.chart{position:absolute;left:130px;top:700px;width:820px;height:280px}
.lower{position:absolute;left:130px;top:1015px;width:700px}
.body{font-size:36px}
.cta{display:inline-block;font-size:30px;padding:20px 30px;margin-top:44px}
.fl{margin-top:36px}.url{font-size:24px}
.lab{font-size:20px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="s"><div style="${st(0)}" class="eyebrow">— Crypto education</div>
<div class="h">${head}</div></div>
<div class="chart" style="opacity:${a(1.6, 0.4)}">
<svg width="820" height="330" viewBox="0 0 820 330" style="position:absolute;left:0;top:-50px;overflow:visible">
<path d="${pathOf(price)}" fill="none" stroke="${C.text}" stroke-opacity=".85" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${1 - p1}"/>
<path d="${pathOf(ma)}" fill="none" stroke="${PU}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${1 - p2}"/>
<g opacity="${mk}"><circle cx="${px(MK)}" cy="${py(ma[MK])}" r="${8 + 6 * mk}" fill="${PU}"/><circle cx="${px(MK)}" cy="${py(ma[MK])}" r="${20 + 10 * mk}" fill="none" stroke="${PU}" stroke-width="3" stroke-opacity="${0.6 * (1 - a(5.3, 0.8))}"/></g>
</svg>
<div class="lab" style="position:absolute;right:20px;top:-40px;color:${C.text};${st(3.6)}">Price</div>
<div class="lab" style="position:absolute;left:24px;top:236px;color:${PU};font-weight:700;${st(4.2)}">The average</div>
<div class="lab" style="position:absolute;left:590px;top:96px;color:${C.text};${st(5.1)}">&uarr; It catches up here</div>
</div>
<div class="lower"><p class="body" style="${st(5.8)}">It shows where crypto price <b>has been</b>, not where it's going.</p>
<div style="${st(6.8)}"><span class="cta">Join the free Discord</span><div class="fl">${logo(44)}<span class="url">MINTSCRIPT.IO</span></div></div></div></body></html>`;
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
