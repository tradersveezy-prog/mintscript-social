// MintScript renderer (2026-12-13 evening). Usage: node render.js OUTDIR [LOGO_PNG_ALREADY_KEYED]. Outputs final files (X 2400x1350, IG 1080, TikTok mp4).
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

// 2026-12-13 evening — WEEKLY RECAP (category b, Sunday default) with a teaching angle: volatility clusters; a quiet week after a crash isn't a signal.
// Format: thread / long read. Lead accent BLUE (#5C98F9); CTA stays mint. No sources on graphics.
// Facts (Binance BTCUSDT + Coinbase BTCUSD daily/weekly bars, agree within ~0.1%): week of 30 Nov high 61.5k / low 40.8k (range ~20.7k),
// weekly close 6 Dec ~46.4k; week of 7 Dec (to 13 Dec ~16:00 UTC) high 51.1k (9 Dec) / low 45.6k (11 Dec), range ~5.5k, price ~47.9k.
// Layouts: X = chart (daily high-low bars), IG = explainer steps, TikTok = quote card (chart draw-in + count-down + staggered reveal).
// Last 2 sets used colour block/classic/big number (13 Dec AM) and big number/day sheet/split comparison (12 Dec PM).
const A = '#5C98F9';
const ACSS = `.eyebrow{color:${A}}.h .m{color:${A}}.num{color:${A}}.gm{background:rgba(92,152,249,.16)}.gp{background:rgba(169,142,250,.10)}`;
// Daily [high, low] in $k, Binance BTCUSDT, 30 Nov .. 13 Dec
const D = [[60.65,57.87],[61.5,59.27],[60.75,58.8],[59.64,50.86],[53.64,42.0],[45.94,40.83],[47.31,42.94],[48.77,45.87],[48.17,46.19],[51.1,46.83],[50.43,46.69],[47.44,45.65],[48.29,46.94],[48.75,47.51]];
const LBL = ['30','1','2','3','4','5','6','7','8','9','10','11','12','13'];
// chart svg: w,h, progress p (0..1 draw-in), labels
const chart = (w, h, p = 1, labels = true) => {
  const top = 62, bot = 40, padB = labels ? 34 : 6, ph = h - padB;
  const y = v => ph - (v - bot) / (top - bot) * ph;
  const gw = w / 14, bw = Math.min(26, gw * 0.42);
  let s = '';
  if (labels) for (const g of [45, 50, 55, 60]) s += `<line x1="0" x2="${w}" y1="${y(g)}" y2="${y(g)}" stroke="${C.line}" stroke-width="1.5" stroke-dasharray="4 6"/><text x="${w}" y="${y(g)-8}" text-anchor="end" font-family="JetBrains Mono" font-size="14" fill="${C.muted}">$${g}K</text>`;
  D.forEach(([hi, lo], i) => {
    const q = Math.max(0, Math.min(1, p * 14 - i)), mid = (hi + lo) / 2;
    const h1 = mid + (hi - mid) * q, l1 = mid - (mid - lo) * q;
    const x = gw * i + (gw - bw) / 2, col = i >= 7 ? A : '#3A3D4A';
    if (q > 0) s += `<rect x="${x}" y="${y(h1)}" width="${bw}" height="${Math.max(2, y(l1) - y(h1))}" rx="${bw/2.6}" fill="${col}"/>`;
    if (labels) s += `<text x="${x + bw/2}" y="${h - 6}" text-anchor="middle" font-family="JetBrains Mono" font-size="14" fill="${i>=7?C.text:C.muted}">${LBL[i]}</text>`;
  });
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="display:block">${s}</svg>`;
};

// X 1200x675 — CHART
const X = base(1200, 675, ACSS + `
.gm{width:520px;height:520px;right:-140px;top:-200px}.gp{width:440px;height:440px;left:-180px;bottom:-240px}
.l{position:absolute;left:64px;top:60px;width:430px}
.eyebrow{font-size:16px}.h{font-size:62px;margin-top:20px}
.body{font-size:20px;margin-top:22px}
.card{position:absolute;left:540px;right:64px;top:56px;height:452px;padding:26px 30px 22px}
.lab{font-size:14px}
.leg{display:flex;justify-content:space-between;margin-bottom:14px}
.t{font-family:'JetBrains Mono';font-weight:700;font-size:15px;letter-spacing:.1em;text-transform:uppercase}
.foot{height:104px;padding:0 64px}.url{font-size:16px}.cta{font-size:19px;padding:14px 24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="l"><div class="eyebrow">— Crypto weekly recap · BTC</div>
<div class="h">Calm after<br>a crash <span class="m">isn't a signal</span></div>
<p class="body">BTC's weekly range shrank from <b>about $20.7K to about $5.5K.</b> Volatility clusters: big moves bunch together, then the range narrows while both sides wait.</p></div>
<div class="card"><div class="leg"><span class="lab">BTC daily high–low · Nov 30 – Dec 13</span></div>
<div class="leg"><span class="t" style="color:${C.muted}">Last week · $20.7K range</span><span class="t" style="color:${A}">This week · $5.5K</span></div>
${chart(526, 330)}</div>
<div class="foot"><div class="fl">${logo(40)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// IG 1080x1080 — EXPLAINER STEPS
const step = (n, t, d) => `<div class="row"><span class="n1">${n}</span><div><div class="t">${t}</div><div class="d">${d}</div></div></div>`;
const IG = base(1080, 1080, ACSS + `
.gm{width:640px;height:640px;right:-160px;top:-200px}.gp{width:560px;height:560px;left:-200px;bottom:-220px}
.w{position:absolute;left:84px;right:84px;top:76px}
.eyebrow{font-size:21px}.h{font-size:80px;margin-top:22px}
.strip{margin-top:30px;display:flex;align-items:baseline;gap:20px;padding:18px 0;border-top:1.5px solid ${C.line};border-bottom:1.5px solid ${C.line}}
.strip .lab{font-size:18px}.strip .v{font-family:'Archivo';font-weight:900;font-size:40px;letter-spacing:-.03em}
.row{display:flex;gap:26px;align-items:flex-start;margin-top:22px}
.n1{font-family:'Archivo';font-weight:900;font-size:40px;color:${A};letter-spacing:-.03em;width:62px;flex-shrink:0;line-height:1.05}
.t{font-family:'Inter';font-weight:600;font-size:29px;color:${C.text};line-height:1.25}
.d{font-size:23px;color:${C.muted};line-height:1.4;margin-top:3px}
.foot{height:132px;padding:0 84px}.url{font-size:20px}.cta{font-size:24px;padding:18px 28px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="w"><div class="eyebrow">— Weekly recap · How to read it</div>
<div class="h">A quiet week<br><span class="m">after a crash</span></div>
<div class="strip"><span class="lab">BTC weekly range</span><span class="v" style="color:${C.muted}">$20.7K</span><span class="lab">→</span><span class="v" style="color:${A}">$5.5K</span></div>
${step('01','Volatility clusters','Big moves bunch together. So do quiet ones.')}
${step('02',"Calm isn't a bottom signal",'A narrower range means both sides are waiting, not that selling is done.')}
${step('03','The edges matter most','This week ran from $45.6K to $51.1K. A move out of a tight range says more than moves inside it.')}
${step('04','Wait for the close','The weekly candle locks in at 00:00 UTC tonight.')}</div>
<div class="foot"><div class="fl">${logo(48)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// TikTok 1080x1920 — QUOTE CARD, animated (staggered reveal, chart draw-in, count-down). Safe zone x130-950, y250-1480; lower half left of x850.
const TT = (t) => {
  const a = (s, d=0.5) => Math.max(0, Math.min(1, (t - s) / d));
  const st = (s) => { const p = a(s), e = 1 - Math.pow(1 - p, 3); return `opacity:${p};transform:translateY(${(1-e)*40}px)`; };
  const cp = a(3.0, 1.4), ce = 1 - Math.pow(1 - cp, 3);
  const n = (20.7 - (20.7 - 5.5) * ce).toFixed(1);
  const dp = a(1.4, 1.8);
  return base(1080, 1920, ACSS + `
.gm{width:820px;height:820px;right:-240px;top:-200px}.gp{width:760px;height:760px;left:-260px;bottom:-160px}
.s{position:absolute;left:130px;top:270px;width:810px}
.eyebrow{font-size:26px}.h{font-size:80px;margin-top:20px}
.card{margin-top:30px;padding:26px 32px 22px;width:720px}
.lab{font-size:22px}
.num{font-size:110px;margin-top:6px;display:block;width:max-content}
.cap{font-size:24px;color:${C.muted};margin-top:6px;font-family:'JetBrains Mono';letter-spacing:.08em;text-transform:uppercase}
.low{position:absolute;left:130px;top:1128px;width:700px}
.body{font-size:32px}
.cta{display:inline-block;font-size:30px;padding:20px 30px;margin-top:24px}
.fl{margin-top:22px}.url{font-size:24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="s"><div style="${st(0)}" class="eyebrow">— Crypto weekly recap</div>
<div class="h"><span style="${st(0.3)};display:inline-block">Crypto went</span><br><span style="${st(0.6)};display:inline-block">quiet.</span> <span class="m" style="${st(0.9)};display:inline-block">Not a bottom signal.</span></div>
<div class="card" style="${st(1.2)}"><span class="lab">BTC weekly range</span>
<div style="margin-top:14px">${chart(652, 190, dp, false)}</div>
<span class="num" style="opacity:${a(2.9,0.3)}">$${n}K</span><div class="cap" style="opacity:${a(4.4,0.4)}">Down from $20.7K last week</div></div></div>
<div class="low"><p class="body" style="${st(5.2)}">Volatility clusters. <b>Big moves bunch together,</b> then the range narrows while both sides wait.</p>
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
