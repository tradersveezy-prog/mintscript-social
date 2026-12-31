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

// 2026-12-31 morning — trading education (h): liquidation cascades (thread / long read). Lead accent BLUE.
// Layouts: X = explainer steps (4-step cascade chain), IG = quote card, TikTok = chart (leverage ladder bars, reused: only explainer steps and quote card were unused in the last 2 sets).
// TikTok: hook headline static from frame 1; bars draw in from t=0.1 with count-up %, staggered; word-by-word secondary line; CTA by ~5.6s.
const BL = '#5C98F9';
const glow = `.gm{background:rgba(92,152,249,.16)}.gp{background:rgba(92,152,249,.07)}.eyebrow{color:${BL}}.h .m{color:${BL}}.num{color:${BL}}`;

// X 1200x675 — EXPLAINER STEPS
const steps = [
  ['Leverage stacks up', 'At 10x, a drop of under 10% wipes out the margin.'],
  ['First levels hit', 'The exchange closes those longs with market sells.'],
  ['Price falls further', 'Into the next group of liquidation levels.'],
  ['Repeat', 'Each wave feeds the next until the leverage is gone.'],
];
const X = base(1200, 675, glow + `
.gm{width:520px;height:520px;right:-140px;top:-180px}.gp{width:460px;height:460px;left:-160px;bottom:-220px}
.top{position:absolute;left:64px;top:52px;right:64px}
.eyebrow{font-size:17px}.h{font-size:60px;margin-top:16px}
.sp{position:absolute;left:64px;right:64px;top:232px;display:flex;gap:18px}
.card{flex:1;padding:24px 22px;height:290px;position:relative}
.card.last{border-color:${BL}}
.n1{font-family:'Archivo';font-weight:900;font-size:64px;letter-spacing:-.04em;color:${BL};line-height:1}
.t{font-size:22px;font-weight:600;color:${C.text};margin-top:18px;line-height:1.25}
.body{font-size:17px;margin-top:10px}
.ar{position:absolute;right:-17px;top:42px;width:16px;font-family:'JetBrains Mono';font-weight:700;color:${BL};font-size:18px;text-align:center}
.foot{height:100px;padding:0 64px}.url{font-size:16px}.cta{font-size:19px;padding:14px 24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="top"><div class="eyebrow">— Crypto trading education · Liquidations</div>
<div class="h">Liquidations <span class="m">extend the move</span></div></div>
<div class="sp">${steps.map((s, i) => `<div class="card${i === 3 ? ' last' : ''}"><div class="n1">0${i+1}</div><div class="t">${s[0]}</div><p class="body">${s[1]}</p>${i < 3 ? '<span class="ar">›</span>' : ''}</div>`).join('')}</div>
<div class="foot"><div class="fl">${logo(38)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// IG 1080x1080 — QUOTE CARD
const IG = base(1080, 1080, glow + `
.gm{width:640px;height:640px;right:-160px;top:-200px}.gp{width:560px;height:560px;left:-200px;bottom:-220px}
.w{position:absolute;left:84px;right:84px;top:78px}
.eyebrow{font-size:22px}
.card{margin-top:34px;padding:54px 56px 48px;border-color:${BL}}
.q{font-family:'Archivo';font-weight:900;font-size:68px;color:${BL};line-height:.6;height:40px}
.h{font-size:86px;margin-top:18px}
.body{font-size:28px;margin-top:34px}
.foot{height:132px;padding:0 84px}.url{font-size:20px}.cta{font-size:24px;padding:18px 28px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="w"><div class="eyebrow">— Crypto trading education</div>
<div class="card"><div class="q">“</div><div class="h">Liquidations don't start the move.<br><span class="m">They extend it.</span></div>
<p class="body">Forced sells push price into the next batch of liquidations. <b>A big liquidation total is a record of forced exits, not proof the move is over.</b></p></div></div>
<div class="foot"><div class="fl">${logo(48)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// TikTok 1080x1920 — CHART (leverage ladder). Safe zone x130-950, y250-1480; lower half (y>960) left of x850.
const TT = (t) => {
  const a = (s, d=0.5) => Math.max(0, Math.min(1, (t - s) / d));
  const ease = (p) => 1 - Math.pow(1 - p, 3);
  const words = 'Forced sells push price into the next liquidations. That\'s a cascade.'.split(' ');
  const sec = words.map((w, i) => `<span style="opacity:${a(3.5 + i*0.13, 0.25)}">${w}</span>`).join(' ');
  const rows = [['2x', 50], ['5x', 20], ['10x', 10], ['25x', 4], ['50x', 2]];
  const cta = a(5.4, 0.4);
  return base(1080, 1920, glow + `
.gm{width:820px;height:820px;right:-240px;top:-200px}.gp{width:760px;height:760px;left:-260px;bottom:-160px}
.s{position:absolute;left:130px;top:262px;width:820px}
.eyebrow{font-size:25px}.h{font-size:104px;margin-top:18px}
.lab{font-size:22px;margin-top:40px;width:700px;line-height:1.4}
.rw{display:flex;align-items:center;gap:22px;margin-top:20px;width:700px}
.lv{font-family:'JetBrains Mono';font-weight:700;font-size:30px;width:84px;color:${C.text}}
.tr{flex:1;height:44px;background:${C.card};border:1.5px solid ${C.line};border-radius:10px;overflow:hidden}
.br{height:100%;background:${BL};border-radius:8px}
.pc{font-family:'Archivo';font-weight:900;font-size:40px;width:120px;text-align:right;letter-spacing:-.02em}
.rw.hi .lv,.rw.hi .pc{color:${BL}}
.sec{font-size:34px;margin-top:34px;width:700px;color:${C.muted};font-weight:600;line-height:1.35}
.bot{display:flex;align-items:center;gap:26px;margin-top:30px;width:700px}
.cta{display:inline-block;font-size:27px;padding:17px 24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="s"><div class="eyebrow">— Crypto leverage</div>
<div class="h">At 10x, under 10%<br><span class="m">wipes you out</span></div>
<div class="lab" style="opacity:${a(0.05,0.25)}">Move against you that wipes the margin · exchanges liquidate a bit earlier</div>
${rows.map(([l, p], i) => { const pr = ease(a(0.1 + i*0.35, 0.8)); return `<div class="rw${l === '10x' ? ' hi' : ''}" style="opacity:${Math.min(1, a(0.1 + i*0.35, 0.2))}"><span class="lv">${l}</span><div class="tr"><div class="br" style="width:${p*2*pr}%"></div></div><span class="pc">~${Math.round(p*pr)}%</span></div>`; }).join('')}
<p class="sec">${sec}</p>
<div class="bot" style="opacity:${cta};transform:translateY(${(1-ease(cta))*30}px)"><span class="cta">Join the free Discord</span>${logo(42)}</div></div></body></html>`;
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
