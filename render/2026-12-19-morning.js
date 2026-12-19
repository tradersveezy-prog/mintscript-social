// MintScript renderer (2026-12-19 morning). Usage: node render.js OUTDIR [LOGO_PNG_ALREADY_KEYED]. Outputs final files (X 2400x1350, IG 1080, TikTok mp4).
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

// 2026-12-19 morning — WEEKLY RECAP (category b): BTC is about 1% below Monday's weekly open (~$47.6K) but fell ~11% to ~$42.5K
// on Wed 16 Dec, then climbed ~11% back to ~$47.1K. Lesson: a weekly % change compares two prices and hides the range. Format: short and useful.
// Lead accent PURPLE (#A98EFA); CTA stays mint. No sources on graphics.
// Layouts: X = chart (daily closes + Wednesday wick), IG = split comparison, TikTok = quote card (word-by-word headline + count-up).
const P = '#A98EFA';

// X 1200x675 — CHART
const pts = [['OPEN',47.57],['MON',45.69],['TUE',44.24],['WED',43.98],['THU',44.77],['FRI',45.70],['NOW',47.12]];
const chart = (W, H, pad, prog = 1) => {
  const lo = 42.0, hi = 48.2, xs = (i) => pad + i * (W - 2 * pad) / (pts.length - 1), ys = (v) => 20 + (hi - v) / (hi - lo) * (H - 70);
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${xs(i).toFixed(1)},${ys(p[1]).toFixed(1)}`).join(' ');
  const wx = xs(3), wl = ys(42.45);
  return `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="display:block;overflow:visible">
<line x1="${pad}" x2="${W - pad}" y1="${ys(47.57)}" y2="${ys(47.57)}" stroke="#8E93A4" stroke-opacity=".5" stroke-dasharray="6 8" stroke-width="2"/>
<line x1="${wx}" x2="${wx}" y1="${ys(43.98)}" y2="${wl}" stroke="${P}" stroke-width="3" stroke-dasharray="4 5" opacity="${prog > .5 ? 1 : 0}"/>
<circle cx="${wx}" cy="${wl}" r="8" fill="${P}" opacity="${prog > .5 ? 1 : 0}"/>
<path d="${d}" fill="none" stroke="${P}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${1 - prog}"/>
${pts.map((p, i) => `<circle cx="${xs(i)}" cy="${ys(p[1])}" r="6" fill="#0B0C12" stroke="${P}" stroke-width="3" opacity="${prog >= i / (pts.length - 1) ? 1 : 0}"/>`).join('')}
${pts.map((p, i) => `<text x="${xs(i)}" y="${H - 8}" text-anchor="middle" font-family="JetBrains Mono" font-weight="500" font-size="${Math.round(W / 34)}" fill="#8E93A4" letter-spacing="1">${p[0]}</text>`).join('')}
</svg>`;
};
const X = base(1200, 675, `
.gm{width:520px;height:520px;right:-120px;top:-160px;background:rgba(169,142,250,.14)}.gp{width:460px;height:460px;left:-160px;bottom:-200px}
.l{position:absolute;left:64px;top:60px;width:470px}
.eyebrow{font-size:17px;color:${P}}.h{font-size:66px;margin-top:20px}.h .m{color:${P}}
.body{font-size:21px;margin-top:22px}
.card{position:absolute;right:56px;top:56px;width:560px;height:450px;padding:26px 28px}
.lab{font-size:15px}.row{display:flex;justify-content:space-between;align-items:baseline}
.v{font-family:'Archivo';font-weight:900;font-size:34px;letter-spacing:-.03em;color:${P}}
.foot{height:104px;padding:0 64px}.url{font-size:16px}.cta{font-size:19px;padding:14px 24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="l"><div class="eyebrow">— BTC this week</div>
<div class="h">Down 1%.<br><span class="m">Not a quiet week.</span></div>
<p class="body">Price fell about <b>11%</b> from Monday's open to Wednesday's low, then climbed about <b>11%</b> back. <b>The weekly % change only compares two prices.</b></p></div>
<div class="card"><div class="row"><span class="lab">Daily closes · $K</span><span class="lab" style="color:${P}">Wed low ~$42.5K</span></div>
<div style="margin-top:14px">${chart(504, 330, 22)}</div>
<div class="row" style="margin-top:6px"><span class="lab">- - Week open ~$47.6K</span><span class="lab">Now ~$47.1K</span></div></div>
<div class="foot"><div class="fl">${logo(40)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// IG 1080x1080 — SPLIT COMPARISON
const IG = base(1080, 1080, `
.gm{width:640px;height:640px;right:-160px;top:-200px;background:rgba(169,142,250,.14)}.gp{width:560px;height:560px;left:-200px;bottom:-220px}
.w{position:absolute;left:84px;right:84px;top:80px}
.eyebrow{font-size:22px;color:${P}}.h{font-size:96px;margin-top:24px}.h .m{color:${P}}
.split{display:flex;gap:24px;margin-top:44px}
.card{flex:1;padding:30px 32px;height:360px;position:relative}
.card.b{border-color:${P}}
.lab{font-size:19px}.n1{font-family:'Archivo';font-weight:900;font-size:120px;letter-spacing:-.04em;line-height:1;margin-top:26px;color:${C.muted}}
.n2{font-family:'Archivo';font-weight:900;font-size:76px;letter-spacing:-.04em;line-height:1.02;margin-top:26px;color:${P}}
.t{font-size:23px;color:${C.muted};line-height:1.4;position:absolute;left:32px;right:32px;bottom:28px}
.t b{color:${C.text};font-weight:600}
.foot{height:132px;padding:0 84px}.url{font-size:20px}.cta{font-size:24px;padding:18px 28px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="w"><div class="eyebrow">— Crypto weekly recap</div>
<div class="h">One number.<br><span class="m">Two stories.</span></div>
<div class="split">
<div class="card"><div class="lab">What the % says</div><div class="n1">−1%</div><p class="t">BTC vs Monday's open. <b>Looks like nothing happened.</b></p></div>
<div class="card b"><div class="lab" style="color:${P}">What the week did</div><div class="n2">−11%<br>+11%</div><p class="t">Down to about $42.5K on Wednesday, <b>then all the way back.</b></p></div>
</div></div>
<div class="foot"><div class="fl">${logo(48)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// TikTok 1080x1920 — QUOTE CARD, word-by-word headline + count-up. Safe zone x130-950, y250-1480; lower half (y>960) left of x850.
const TT = (t) => {
  const a = (s, d = 0.45) => Math.max(0, Math.min(1, (t - s) / d));
  const st = (s) => { const p = a(s), e = 1 - Math.pow(1 - p, 3); return `opacity:${p};transform:translateY(${(1 - e) * 36}px)`; };
  const words = ['A', 'flat', 'week', 'can', 'hide', '<span class="m">a big', 'move</span>'];
  const hw = (i, w) => `<span style="opacity:${a(0.4 + i * 0.22, 0.25)}">${w}</span>`;
  const head = `${hw(0, 'A')} ${hw(1, 'flat')} ${hw(2, 'week')}<br>${hw(3, 'can')} ${hw(4, 'hide')}<br><span class="m">${hw(5, 'a big')} ${hw(6, 'move')}</span>`;
  const n = Math.round(Math.min(1, a(2.6, 1.3)) * 11);
  return base(1080, 1920, `
.gm{width:820px;height:820px;right:-240px;top:-200px;background:rgba(169,142,250,.15)}.gp{width:760px;height:760px;left:-260px;bottom:-160px}
.s{position:absolute;left:130px;top:270px;width:820px}
.eyebrow{font-size:26px;color:${P}}.h{font-size:110px;margin-top:26px}.h .m{color:${P}}
.card{margin-top:50px;width:700px;padding:38px 40px;border-color:${P}}
.lab{font-size:23px}.num{font-size:210px;margin-top:8px;color:${P}}
.body{font-size:32px}
.cta{display:inline-block;font-size:30px;padding:20px 30px;margin-top:34px}
.fl{margin-top:30px}.url{font-size:24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="s"><div style="${st(0)}" class="eyebrow">— Crypto weekly lesson</div>
<div class="h">${head}</div>
<div class="card" style="${st(2.2)}"><div class="lab">BTC, Monday to Wednesday</div><div class="num">−${n}%</div>
<p class="body" style="${st(4.0)}">Then <b>+11% back</b>. Weekly change: <b>about −1%.</b></p></div>
<div style="width:700px;margin-top:34px"><p class="body" style="${st(5.2)}">Check the range, not just the close.</p>
<div style="${st(6.2)}"><span class="cta">Join the free Discord</span><div class="fl">${logo(44)}<span class="url">MINTSCRIPT.IO</span></div></div></div></div></body></html>`;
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
