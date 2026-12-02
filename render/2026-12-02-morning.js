// MintScript renderer. Usage: node render.js OUTDIR [LOGO_PNG_ALREADY_KEYED]. Outputs final files (X 2400x1350, IG 1080, TikTok mp4).
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const F = path.join(__dirname, 'node_modules/@fontsource');
const ff = (fam, dir, w) => `@font-face{font-family:'${fam}';font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(`${F}/${dir}/files/${dir}-latin-${w}-normal.woff2`).toString('base64')}) format('woff2');}`;
const FONTS = ff('Archivo','archivo',900)+ff('Inter','inter',400)+ff('Inter','inter',600)+ff('JetBrains Mono','jetbrains-mono',500)+ff('JetBrains Mono','jetbrains-mono',700);
const out = process.argv[2], logoPath = process.argv[3] || path.join(__dirname, '../assets/mintscript-logo-keyed.png');
const LOGO = logoPath && fs.existsSync(logoPath) ? `data:image/png;base64,${fs.readFileSync(logoPath).toString('base64')}` : null;
const logo = (h) => LOGO ? `<img src="${LOGO}" style="height:${h}px;display:block">` : '';

// 2026-12-02 MORNING — Market data deep-dive: US spot BTC ETF flows, November 2026.
// Lead accent AMBER (#F4A823); CTA stays mint. Layouts: X = chart, IG = quote card, TikTok = day sheet (staggered reveal + count-up).
// Sources: SoSoValue (via KuCoin, Decrypt/Yahoo, The Block), TFTC daily table, TokenPost, Bloomberg/financialcontent (Feb 2025).
const C = { bg:'#0B0C12', card:'#14151D', card2:'#191A23', line:'#282A33', text:'#F3F2F7', muted:'#8E93A4', mint:'#2FD98A', amber:'#F4A823', purple:'#A98EFA' };
const A = C.amber;
const base = (w, h, css) => `<!doctype html><html><head><meta charset="utf-8"><style>${FONTS}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:${w}px;height:${h}px;background:${C.bg};overflow:hidden;color:${C.text};font-family:'Inter',sans-serif;position:relative}
.lines{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.028) 1px,transparent 1px);background-size:100% 80px}
.gm,.gp{position:absolute;border-radius:50%;filter:blur(90px)}
.gm{background:rgba(244,168,35,.15)}.gp{background:rgba(244,168,35,.07)}
.eyebrow{font-family:'JetBrains Mono';font-weight:700;text-transform:uppercase;letter-spacing:.16em;color:${A}}
.h{font-family:'Archivo';font-weight:900;text-transform:uppercase;line-height:.92;letter-spacing:-.01em}
.h .m{color:${A}}
.num{font-family:'Archivo';font-weight:900;letter-spacing:-.04em;line-height:.9;color:${A}}
.body{color:${C.muted};line-height:1.5;font-weight:400}.body b{color:${C.text};font-weight:600}
.lab{font-family:'JetBrains Mono';font-weight:500;text-transform:uppercase;letter-spacing:.12em;color:${C.muted}}
.card{background:${C.card};border:1.5px solid ${C.line};border-radius:26px;box-shadow:0 30px 80px rgba(0,0,0,.55)}
.pill{display:inline-block;font-family:'JetBrains Mono';font-weight:700;text-transform:uppercase;letter-spacing:.12em;border-radius:999px;border:1.5px solid currentColor}
.cta{font-family:'Inter';font-weight:600;background:${C.mint};color:${C.bg};border-radius:14px;white-space:nowrap}
.url{font-family:'JetBrains Mono';font-weight:500;color:${C.muted};letter-spacing:.1em}
.foot{position:absolute;left:0;right:0;bottom:0;border-top:1.5px solid ${C.line};display:flex;align-items:center;justify-content:space-between}
.fl{display:flex;align-items:center;gap:22px}
${css}</style></head><body><div class="lines"></div>`;

// X 1200x675 — CHART layout: bar chart of record outflow months
const bars = [['Feb 2025', 3.56, '$3.6B'], ['Jun 2026', 4.51, '$4.5B'], ['Nov 2026', 6.2, '$6.2B']];
const X = base(1200, 675, `
.gm{width:520px;height:520px;right:-120px;top:-160px}.gp{width:460px;height:460px;left:-160px;bottom:-200px}
.l{position:absolute;left:64px;top:64px;width:500px}
.eyebrow{font-size:17px}.h{font-size:64px;margin-top:22px}
.body{font-size:21px;margin-top:24px;width:480px}
.card{position:absolute;right:64px;top:56px;width:500px;height:460px;padding:30px 34px}
.lab{font-size:14px}
.chart{position:absolute;left:34px;right:34px;bottom:30px;height:340px;display:flex;align-items:flex-end;justify-content:space-between;border-bottom:1.5px solid ${C.line}}
.col{width:118px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%}
.v{font-family:'Archivo';font-weight:900;font-size:34px;letter-spacing:-.03em;margin-bottom:10px}
.bar{width:100%;border-radius:10px 10px 0 0}
.t{position:absolute;bottom:-34px;font-family:'JetBrains Mono';font-weight:500;font-size:14px;letter-spacing:.1em;color:${C.muted};text-transform:uppercase;white-space:nowrap}
.col{position:relative}
.foot{height:104px;padding:0 64px}.url{font-size:16px}.cta{font-size:19px;padding:14px 24px}
.src{position:absolute;left:64px;bottom:118px;font-family:'JetBrains Mono';font-size:13px;letter-spacing:.1em;color:${C.muted};text-transform:uppercase}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="l"><div class="eyebrow">— Crypto data · ETF flows</div>
<div class="h">A record month<br><span class="m">of ETF outflows</span></div>
<p class="body">US spot bitcoin ETFs saw <b>$6.2B in net outflows</b> in November, the most in any month since they launched in January 2024.</p></div>
<div class="src">Source: SoSoValue, TFTC</div>
<div class="card"><div class="lab">Record outflow months, US spot BTC ETFs</div>
<div class="chart" style="bottom:62px;height:300px">${bars.map(([m, v, s], i) => `<div class="col"><div class="v" style="color:${i === 2 ? A : C.text}">${s}</div><div class="bar" style="height:${Math.round(v / 6.2 * 220)}px;background:${i === 2 ? A : 'rgba(244,168,35,.28)'}"></div><div class="t">${m}</div></div>`).join('')}</div></div>
<div class="foot"><div class="fl">${logo(40)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// IG 1080x1080 — QUOTE CARD layout: one big sourced stat in a large card
const IG = base(1080, 1080, `
.gm{width:640px;height:640px;right:-160px;top:-200px}.gp{width:560px;height:560px;left:-200px;bottom:-220px}
.w{position:absolute;left:84px;right:84px;top:84px}
.eyebrow{font-size:22px}
.card{margin-top:34px;padding:52px 56px 48px;border-left:8px solid ${A}}
.num{font-size:230px}
.h{font-size:60px;margin-top:22px}
.body{font-size:27px;margin-top:28px}
.src{margin-top:30px;font-family:'JetBrains Mono';font-size:17px;letter-spacing:.1em;color:${C.muted};text-transform:uppercase}
.foot{height:132px;padding:0 84px}.url{font-size:20px}.cta{font-size:24px;padding:18px 28px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="w"><div class="eyebrow">— Crypto data · November 2026</div>
<div class="card"><div class="num">$6.2B</div>
<div class="h">Net outflows from<br>US spot <span class="m">bitcoin ETFs</span></div>
<p class="body">The largest month since the funds launched in January 2024. <b>BlackRock's IBIT accounted for about $5.2B.</b></p></div>
<div class="src">Source: SoSoValue, TFTC, TokenPost</div></div>
<div class="foot"><div class="fl">${logo(48)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// TikTok 1080x1920 — DAY SHEET layout, staggered row reveal + count-up. Safe zone x130-950, y250-1480; lower half (y>960) left of x850.
const rows = [['Net flow, November', '-$6.2B', true], ['Largest single day · Nov 20', '-$669M'], ['Last 9 trading days', '-$3.86B'], ['BlackRock IBIT, November', '-$5.2B'], ['Previous record · June 2026', '-$4.5B']];
const TT = (t) => {
  const a = (s, d=0.5) => Math.max(0, Math.min(1, (t - s) / d));
  const sl = (s) => { const p = a(s, 0.45), e = 1 - Math.pow(1 - p, 3); return `opacity:${p};transform:translateX(${(1-e)*-60}px)`; };
  const up = (s) => { const p = a(s), e = 1 - Math.pow(1 - p, 3); return `opacity:${p};transform:translateY(${(1-e)*30}px)`; };
  const cnt = (6.2 * (1 - Math.pow(1 - Math.min(1, a(1.6, 1.4)), 3))).toFixed(1);
  return base(1080, 1920, `
.gm{width:820px;height:820px;right:-240px;top:-200px}.gp{width:760px;height:760px;left:-260px;bottom:-160px}
.s{position:absolute;left:130px;top:270px;width:700px}
.eyebrow{font-size:24px}.h{font-size:88px;margin-top:22px}
.sheet{margin-top:40px;padding:8px 32px}
.row{display:flex;justify-content:space-between;align-items:baseline;padding:22px 0;border-bottom:1.5px solid ${C.line}}
.row:last-child{border-bottom:none}
.lab{font-size:21px}
.n1{font-family:'Archivo';font-weight:900;font-size:62px;letter-spacing:-.03em;color:${A}}
.n2{font-family:'Archivo';font-weight:900;font-size:40px;letter-spacing:-.03em;color:${C.text}}
.cta{display:inline-block;font-size:28px;padding:18px 28px;margin-top:34px}
.fl{margin-top:30px}.url{font-size:22px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="s"><div style="${up(0)}" class="eyebrow">— Crypto ETF flows</div>
<div class="h" style="${up(0.3)}">November<br><span class="m">in numbers</span></div>
<div class="card sheet" style="${up(1.1)}">${rows.map(([l, v, big], i) => `<div class="row" style="${i === 0 ? '' : sl(3.0 + i * 0.55)}"><span class="lab">${l}</span><span class="${big ? 'n1' : 'n2'}">${big ? `-$${cnt}B` : v}</span></div>`).join('')}</div>
<div style="${up(5.8)}"><span class="cta">Join the free Discord</span><div class="fl">${logo(42)}<span class="url">MINTSCRIPT.IO</span></div></div></div></body></html>`;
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
