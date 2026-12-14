// MintScript renderer (2026-12-14 morning). Usage: node render.js OUTDIR [LOGO_PNG_ALREADY_KEYED]. Outputs final files (X 2400x1350, IG 1080, TikTok mp4).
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

// 2026-12-14 morning — TRADING EDUCATION (category h): risk/reward is half the math; breakeven win rate = risk / (risk + reward).
// Format: thread / long read. Lead accent PURPLE (#A98EFA); CTA stays mint. No sources on graphics. Pure arithmetic, no market numbers.
// Layouts: X = split comparison, IG = day sheet (ratio table), TikTok = colour block (word-by-word headline + count-up + staggered reveal).
const A = '#A98EFA';
const ACSS = `.eyebrow{color:${A}}.h .m{color:${A}}.num{color:${A}}.gm{background:rgba(169,142,250,.17)}.gp{background:rgba(169,142,250,.10)}`;

// X 1200x675 — SPLIT COMPARISON
const X = base(1200, 675, ACSS + `
.gm{width:520px;height:520px;right:-140px;top:-200px}.gp{width:440px;height:440px;left:-180px;bottom:-240px}
.top{position:absolute;left:64px;top:52px;right:64px}
.eyebrow{font-size:16px}.h{font-size:60px;margin-top:16px}
.split{position:absolute;left:64px;right:64px;top:232px;height:300px;display:flex;gap:0}
.half{flex:1;padding:28px 34px;position:relative}
.half.l1{background:${C.card};border:1.5px solid ${C.line};border-radius:26px 0 0 26px;border-right:none}
.half.r1{background:${A};border-radius:0 26px 26px 0;color:${C.bg}}
.lab{font-size:15px}.r1 .lab{color:${C.bg};opacity:.75}
.big{font-family:'Archivo';font-weight:900;font-size:120px;letter-spacing:-.04em;line-height:.9;margin-top:14px}
.d{font-size:20px;line-height:1.4;margin-top:16px}
.l1 .d{color:${C.muted}}.r1 .d{color:${C.bg};font-weight:600}
.foot{height:104px;padding:0 64px}.url{font-size:16px}.cta{font-size:19px;padding:14px 24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="top"><div class="eyebrow">— Crypto trading basics · Risk/reward</div>
<div class="h">Risk/reward is<br><span class="m">half the math</span></div></div>
<div class="split"><div class="half l1"><div class="lab">What people look at</div><div class="big">3:1</div><div class="d">Risk $1 to make $3. Looks great on paper.</div></div>
<div class="half r1"><div class="lab">What it needs</div><div class="big">25%+</div><div class="d">Win rate just to break even, before fees. Is that realistic?</div></div></div>
<div class="foot"><div class="fl">${logo(40)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// IG 1080x1080 — DAY SHEET style table: ratio -> breakeven win rate
const R = [['1 : 1',50],['1.5 : 1',40],['2 : 1',33],['3 : 1',25],['5 : 1',17]];
const row = ([r, p], hl) => `<div class="row${hl?' hl':''}"><span class="rr">${r}</span><div class="bar"><div style="width:${p*1.6}%"></div></div><span class="pc">${p}%</span></div>`;
const IG = base(1080, 1080, ACSS + `
.gm{width:640px;height:640px;right:-160px;top:-200px}.gp{width:560px;height:560px;left:-200px;bottom:-220px}
.w{position:absolute;left:84px;right:84px;top:76px}
.eyebrow{font-size:21px}.h{font-size:84px;margin-top:22px}
.card{margin-top:34px;padding:22px 34px 14px}
.hd{display:flex;justify-content:space-between;padding-bottom:12px;border-bottom:1.5px solid ${C.line}}
.lab{font-size:17px}
.row{display:flex;align-items:center;gap:26px;padding:13px 0;border-bottom:1.5px solid ${C.line}}
.row:last-child{border-bottom:none}
.rr{font-family:'JetBrains Mono';font-weight:700;font-size:28px;color:${C.text};width:150px}
.bar{flex:1;height:14px;background:${C.card2};border-radius:7px;overflow:hidden}.bar div{height:100%;background:#3A3D4A;border-radius:7px}
.hl .bar div{background:${A}}.hl .rr{color:${A}}
.pc{font-family:'Archivo';font-weight:900;font-size:40px;letter-spacing:-.03em;width:96px;text-align:right}
.hl .pc{color:${A}}
.body{font-size:24px;margin-top:22px}
.foot{height:132px;padding:0 84px}.url{font-size:20px}.cta{font-size:24px;padding:18px 28px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="w"><div class="eyebrow">— Crypto trading basics · Cheat sheet</div>
<div class="h">The win rate<br>your <span class="m">ratio needs</span></div>
<div class="card"><div class="hd"><span class="lab">Reward : risk</span><span class="lab">Win rate to break even</span></div>
${R.map((x,i)=>row(x,i===3)).join('')}</div>
<p class="body"><b>Before fees and slippage.</b> Further targets get hit less often, so a bigger ratio isn't free.</p></div>
<div class="foot"><div class="fl">${logo(48)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// TikTok 1080x1920 — COLOUR BLOCK, animated (word-by-word headline, count-up, staggered reveal). Safe zone x130-950, y250-1480; lower half left of x850.
const TT = (t) => {
  const a = (s, d=0.5) => Math.max(0, Math.min(1, (t - s) / d));
  const st = (s) => { const p = a(s), e = 1 - Math.pow(1 - p, 3); return `opacity:${p};transform:translateY(${(1-e)*40}px)`; };
  const words = ['Crypto','traders','love','3:1.'], w2 = ['It\'s','half','the','math.'];
  const ww = (arr, s0) => arr.map((w,i)=>`<span style="${st(s0+i*0.18)};display:inline-block">${w}</span>`).join(' ');
  const cp = a(3.0, 1.3), ce = 1 - Math.pow(1 - cp, 3);
  const n = Math.round(ce * 25);
  const bw = a(0.0, 0.6);
  return base(1080, 1920, ACSS + `
.gm{width:820px;height:820px;right:-240px;top:-200px}.gp{width:760px;height:760px;left:-260px;bottom:-160px}
.blk{position:absolute;left:130px;top:270px;width:800px;background:${A};border-radius:26px;padding:40px 44px 44px;color:${C.bg};transform-origin:left center}
.blk .lab{color:${C.bg};opacity:.75;font-size:22px;font-weight:700}
.h{font-size:80px;margin-top:18px}
.s2{position:absolute;left:130px;top:790px;width:700px}
.lab{font-size:22px}
.num{font-size:200px;margin-top:6px;display:block;width:max-content}
.cap{font-size:30px;color:${C.text};font-weight:600;margin-top:6px}
.body{font-size:30px;margin-top:26px}
.cta{display:inline-block;font-size:30px;padding:20px 30px;margin-top:28px}
.fl{margin-top:22px}.url{font-size:24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="blk" style="opacity:${bw};transform:scaleX(${0.85+0.15*(1-Math.pow(1-bw,3))})"><div class="lab">— Crypto trading basics</div>
<div class="h">${ww(words,0.4)}<br>${ww(w2,1.3)}</div></div>
<div class="s2"><div style="${st(2.6)}"><span class="lab">Win rate a 3:1 needs to break even</span></div>
<span class="num" style="opacity:${a(2.9,0.3)}">${n}%</span>
<div class="cap" style="${st(4.3)}">Further targets get hit less often.</div>
<p class="body" style="${st(5.2)}">Set the stop where the idea is wrong, the target where price can reach. <b>Then check the win rate you'd need.</b></p>
<div style="${st(6.5)}"><span class="cta">Join the free Discord</span><div class="fl">${logo(44)}<span class="url">MINTSCRIPT.IO</span></div></div></div></body></html>`;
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
