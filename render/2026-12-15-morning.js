// MintScript renderer (2026-12-15 morning). Usage: node render.js OUTDIR [LOGO_PNG_ALREADY_KEYED]. Outputs final files (X 2400x1350, IG 1080, TikTok mp4).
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

// 2026-12-15 morning — MARKET DATA DEEP-DIVE (category d): BTC dominance has a stablecoin blind spot. Stablecoins sit in the total and hold $1 in a
// sell-off, so their share rises and BTC dominance can fall with no rotation into altcoins. Live stat: stablecoins ~15% of total crypto market cap.
// Format: short guide. Lead accent BLUE (#5C98F9); CTA stays mint. No sources on graphics.
// Layouts: X = chart (stacked bars, illustrative example), IG = quote card (~15%), TikTok = split comparison (word-by-word headline + staggered reveal + count-up).
const A = '#5C98F9';
const ACSS = `.eyebrow{color:${A}}.h .m{color:${A}}.num{color:${A}}.gm{background:rgba(92,152,249,.17)}.gp{background:rgba(92,152,249,.08)}`;
const ST = '#C9CCD6', AL = '#3A3D4A';

// X 1200x675 — CHART (stacked bars, illustrative example)
const bar = (label, total, segs, h) => `<div class="col"><div class="tot">$${total}</div><div class="stack" style="height:${h}px">${segs.map(([c, v, p, dark]) => `<div class="seg" style="flex:${v};background:${c};color:${dark ? C.bg : C.text}">${p}</div>`).join('')}</div><div class="lab bl">${label}</div></div>`;
const X = base(1200, 675, ACSS + `
.gm{width:520px;height:520px;right:-140px;top:-200px}.gp{width:440px;height:440px;left:-180px;bottom:-240px}
.w{position:absolute;left:64px;top:58px;width:540px}
.eyebrow{font-size:16px}.h{font-size:64px;margin-top:18px}
.body{font-size:21px;margin-top:22px}
.card{position:absolute;right:64px;top:50px;width:480px;height:470px;padding:24px 30px}
.lab{font-size:13px}
.chart{display:flex;justify-content:space-around;align-items:flex-end;margin-top:30px}
.col{display:flex;flex-direction:column;align-items:center;width:150px}
.tot{font-family:'JetBrains Mono';font-weight:700;font-size:16px;color:${C.muted};margin-bottom:8px}
.stack{width:130px;display:flex;flex-direction:column;border-radius:10px;overflow:hidden}
.seg{display:flex;align-items:center;justify-content:center;font-family:'JetBrains Mono';font-weight:700;font-size:16px}
.bl{margin-top:10px;font-size:13px;text-align:center}
.key{display:flex;gap:18px;margin-top:26px;justify-content:center}
.k{font-family:'JetBrains Mono';font-weight:500;font-size:13px;color:${C.muted};text-transform:uppercase;letter-spacing:.1em;display:flex;align-items:center;gap:7px}
.k i{width:12px;height:12px;border-radius:3px;display:inline-block}
.foot{height:104px;padding:0 64px}.url{font-size:16px}.cta{font-size:19px;padding:14px 24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="w"><div class="eyebrow">— Market data · BTC dominance</div>
<div class="h">Dominance down,<br><span class="m">alts not up</span></div>
<p class="body">Stablecoins count in the total and <b>hold $1 when the market falls.</b> Their share grows, so Bitcoin's share shrinks, <b>even if no money moves into altcoins.</b></p></div>
<div class="card"><div class="lab">Example · all but stablecoins fall 20%</div>
<div class="chart">${bar('Before', 100, [[AL, 30, 'Alts 30%'], [ST, 10, 'Stables 10%', 1], [A, 60, 'BTC 60%', 1]], 260)}${bar('After', 82, [[AL, 24, 'Alts 29%'], [ST, 10, 'Stables 12%', 1], [A, 48, 'BTC 58.5%', 1]], 213)}</div>
<div class="key"><span class="k"><i style="background:${A}"></i>BTC</span><span class="k"><i style="background:${ST}"></i>Stablecoins</span><span class="k"><i style="background:${AL}"></i>Altcoins</span></div></div>
<div class="foot"><div class="fl">${logo(40)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// IG 1080x1080 — QUOTE CARD
const IG = base(1080, 1080, ACSS + `
.gm{width:640px;height:640px;right:-160px;top:-200px}.gp{width:560px;height:560px;left:-200px;bottom:-220px}
.w{position:absolute;left:84px;right:84px;top:80px}
.eyebrow{font-size:22px}.h{font-size:84px;margin-top:22px}
.card{margin-top:40px;padding:40px 48px 44px;border-color:rgba(92,152,249,.45)}
.num{font-size:230px}.num small{font-size:120px;color:${C.muted};margin-right:6px;letter-spacing:0}
.lab{font-size:20px;margin-top:14px}
.body{font-size:27px;margin-top:22px}
.foot{height:132px;padding:0 84px}.url{font-size:20px}.cta{font-size:24px;padding:18px 28px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="w"><div class="eyebrow">— Market data · BTC dominance</div>
<div class="h">Dominance has a<br><span class="m">stablecoin blind spot</span></div>
<div class="card"><div class="num"><small>~</small>15%</div><div class="lab">Stablecoins' share of the whole crypto market</div>
<p class="body">They hold $1 when everything else falls, so <b>their share rises and Bitcoin's dominance drops</b>, with no altcoin rotation needed.</p></div></div>
<div class="foot"><div class="fl">${logo(48)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// TikTok 1080x1920 — SPLIT COMPARISON, animated. Safe zone x130-950, y250-1480; lower half (y>960) left of x850.
const TT = (t) => {
  const a = (s, d=0.5) => Math.max(0, Math.min(1, (t - s) / d));
  const st = (s) => { const p = a(s), e = 1 - Math.pow(1 - p, 3); return `opacity:${p};transform:translateY(${(1-e)*40}px)`; };
  const words = ['Dominance', 'down', '≠'], wordsM = ['altseason'];
  const w = (txt, i) => `<span style="display:inline-block;opacity:${a(0.3 + i * 0.28, 0.3)};transform:translateY(${(1 - a(0.3 + i * 0.28, 0.3)) * 24}px)">${txt}</span>`;
  const n = Math.round(15 * (1 - Math.pow(1 - Math.min(1, a(4.4, 1.3)), 3)));
  return base(1080, 1920, ACSS + `
.gm{width:820px;height:820px;right:-240px;top:-200px}.gp{width:760px;height:760px;left:-260px;bottom:-160px}
.s{position:absolute;left:130px;top:270px;width:820px}
.eyebrow{font-size:26px}.h{font-size:104px;margin-top:24px}
.split{display:flex;gap:20px;margin-top:44px}
.half{flex:1;padding:28px 26px;border-radius:26px}
.half.l{background:${C.card};border:1.5px solid ${C.line}}
.half.r{background:${A};color:${C.bg}}
.half .lab{font-size:19px}.half.r .lab{color:${C.bg};opacity:.75}
.half .t{font-family:'Archivo';font-weight:900;text-transform:uppercase;font-size:40px;line-height:.98;margin-top:14px}
.lower{width:700px;margin-top:40px}
.lab{font-size:22px}.num{font-size:200px;display:block;width:max-content}
.body{font-size:30px}
.cta{display:inline-block;font-size:30px;padding:20px 30px;margin-top:30px}
.fl{margin-top:30px}.url{font-size:24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="s"><div style="${st(0)}" class="eyebrow">— Crypto basics</div>
<div class="h">${words.map(w).join(' ')}<br><span class="m">${wordsM.map((x, i) => w(x, i + 3)).join(' ')}</span></div>
<div class="split"><div class="half l" style="${st(1.9)}"><div class="lab">What people read</div><div class="t">Money moving into alts</div></div>
<div class="half r" style="${st(2.8)}"><div class="lab">What can also happen</div><div class="t">Stablecoins hold $1 while crypto falls</div></div></div>
<div class="lower"><div style="${st(4.2)}"><span class="lab">Stablecoins' share of the crypto market</span><div class="num">~${n}%</div></div>
<p class="body" style="${st(5.8)}">Before calling a rotation, <b>check if altcoin share is actually rising.</b></p>
<div style="${st(6.8)}"><span class="cta">Join the free Discord</span><div class="fl">${logo(44)}<span class="url">MINTSCRIPT.IO</span></div></div></div></div></body></html>`;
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
