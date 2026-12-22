// MintScript renderer (2026-12-22 morning). Usage: node render.js OUTDIR [LOGO_PNG_ALREADY_KEYED]. Outputs final files (X 2400x1350, IG 1080, TikTok mp4).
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


// 2026-12-22 morning — Market data deep-dive (category d): bitcoin's drawdown and the recovery math. Format: short and useful.
// Layouts: X = quote card (one big stat in a large card), IG = day sheet (drop -> gain-to-recover rows),
// TikTok = big number (word-by-word headline + count-up + staggered reveal).
// Lead accent: AMBER (#F4A823); CTA stays mint. Numbers: ATH ~$126K (Oct 2025), price ~$45.5K, -64%, +178% (math). No sources on graphics.
const A = '#F4A823';
const amberCss = `.eyebrow{color:${A}}.h .m{color:${A}}.num{color:${A}}
.gm{background:rgba(244,168,35,.15)}.gp{background:rgba(244,168,35,.07)}`;

// X 1200x675 — QUOTE CARD layout
const X = base(1200, 675, amberCss + `
.gm{width:560px;height:560px;right:-140px;top:-200px}.gp{width:460px;height:460px;left:-160px;bottom:-200px}
.card{position:absolute;left:64px;right:64px;top:56px;height:452px;padding:44px 52px;display:flex;gap:44px}
.cl{flex:0 0 520px}.cr{flex:1;display:flex;flex-direction:column;justify-content:flex-end;padding-bottom:10px}
.eyebrow{font-size:17px}
.h{font-size:52px;margin-top:26px}
.num{font-size:180px;margin-top:18px}
.body{font-size:21px}
.lab{font-size:15px;margin-top:22px}
.foot{height:104px;padding:0 64px}.url{font-size:16px}.cta{font-size:19px;padding:14px 24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="card"><div class="cl"><div class="eyebrow">— Crypto math · Bitcoin drawdown</div>
<div class="h">A 64% drop needs</div><div class="num">+178%</div></div>
<div class="cr"><p class="body">Bitcoin sits about <b>64% below its ~$126K peak</b> from October 2025. From ~$45.5K, getting back <b>takes about +178%.</b></p>
<p class="body" style="margin-top:18px">A loss shrinks the base you recover from.</p></div></div>
<div class="foot"><div class="fl">${logo(40)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// IG 1080x1080 — DAY SHEET layout (rows: drop -> gain needed to get back)
const rows = [['−10%','+11%'],['−25%','+33%'],['−50%','+100%'],['−64%','+178%',1],['−80%','+400%']];
const IG = base(1080, 1080, amberCss + `
.gm{width:640px;height:640px;right:-160px;top:-200px}.gp{width:560px;height:560px;left:-200px;bottom:-220px}
.w{position:absolute;left:84px;right:84px;top:76px}
.eyebrow{font-size:22px}.h{font-size:86px;margin-top:22px}
.card{margin-top:36px;padding:14px 34px}
.hd{display:flex;justify-content:space-between;padding:14px 0 12px;border-bottom:1.5px solid ${C.line}}
.lab{font-size:18px}
.row{display:flex;align-items:center;justify-content:space-between;padding:12px 0;border-bottom:1.5px solid ${C.line}}
.row:last-child{border-bottom:0}
.d,.g{font-family:'Archivo';font-weight:900;letter-spacing:-.03em;font-size:40px;line-height:1}
.d{color:${C.text};width:180px}.g{color:${C.muted};width:200px;text-align:right}
.row.hi .g{color:${A}}.row.hi .d{color:${A}}
.mid{flex:1;font-family:'JetBrains Mono';color:${C.line};font-size:26px;text-align:center}
.pill{font-size:16px;padding:6px 14px;color:${A}}
.body{font-size:25px;margin-top:22px}
.foot{height:128px;padding:0 84px}.url{font-size:20px}.cta{font-size:24px;padding:18px 28px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="w"><div class="eyebrow">— Crypto math · The way back</div>
<div class="h">The climb back is<br><span class="m">always steeper</span></div>
<div class="card"><div class="hd"><span class="lab">If price drops</span><span class="lab">Gain to get back</span></div>
${rows.map(r => `<div class="row${r[2]?' hi':''}"><span class="d">${r[0]}</span><span class="mid">${r[2]?'<span class="pill">Bitcoin now</span>':'→'}</span><span class="g">${r[1]}</span></div>`).join('')}</div>
<p class="body">A loss shrinks the base you recover from. <b>That's why protecting capital comes first.</b></p></div>
<div class="foot"><div class="fl">${logo(48)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// TikTok 1080x1920 — BIG NUMBER, word-by-word headline + count-up + staggered reveal. Safe zone x130-950, y250-1480; lower half (y>960) left of x850.
const TT = (t) => {
  const a = (s, d=0.5) => Math.max(0, Math.min(1, (t - s) / d));
  const st = (s) => { const p = a(s), e = 1 - Math.pow(1 - p, 3); return `opacity:${p};transform:translateY(${(1-e)*40}px)`; };
  const words = ['A', '64%', 'drop', 'needs'];
  const hw = words.map((w, i) => { const p = a(0.5 + i * 0.25, 0.3); return `<span style="display:inline-block;opacity:${p};transform:scale(${0.85 + 0.15 * p});margin-right:22px">${w}</span>`; }).join('');
  const cp = a(1.9, 1.6), ce = 1 - Math.pow(1 - cp, 3);
  const n = Math.round(178 * ce);
  return base(1080, 1920, amberCss + `
.gm{width:820px;height:820px;right:-240px;top:-200px}.gp{width:760px;height:760px;left:-260px;bottom:-160px}
.s{position:absolute;left:130px;top:270px;width:820px}
.eyebrow{font-size:26px}.h{font-size:110px;margin-top:26px}
.num{font-size:210px;margin-top:10px;display:block;width:max-content}
.lower{width:700px}
.row{display:flex;justify-content:space-between;font-family:'Archivo';font-weight:900;font-size:50px;letter-spacing:-.02em;padding:14px 0;border-bottom:1.5px solid ${C.line};width:520px}
.row .g{color:${A}}
.body{font-size:34px}
.cta{display:inline-block;font-size:30px;padding:20px 30px;margin-top:34px}
.fl{margin-top:30px}.url{font-size:24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="s"><div style="${st(0)}" class="eyebrow">— Crypto math most get wrong</div>
<div class="h">${hw}</div>
<div class="num" style="opacity:${a(1.8,0.3)}">+${n}%</div>
<div class="lower" style="margin-top:30px">
<div class="row" style="${st(4.0)}"><span>−50%</span><span class="g">+100%</span></div>
<div class="row" style="${st(4.4)}"><span>−80%</span><span class="g">+400%</span></div>
<p class="body" style="${st(5.4)};margin-top:30px">Small losses are easy to recover. <b>Big ones aren't.</b></p>
<div style="${st(6.6)}"><span class="cta">Join the free Discord</span><div class="fl">${logo(44)}<span class="url">MINTSCRIPT.IO</span></div></div></div></div></body></html>`;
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
