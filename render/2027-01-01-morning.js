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

// 2027-01-01 morning — recap (b): 2026 yearly close, Bitcoin's first back-to-back red years; lesson: three examples make a story, not a rule (short and useful). Lead accent RED (down-move topic).
// Layouts: X = big number ("2" red years in a row), IG = split comparison (the pattern vs what happened), TikTok = chart (yearly result strip 2013–2026; reused, only big number and split comparison were unused in the last 2 sets).
// TikTok: hook headline static from frame 1; year tiles pop in from t=0.1 staggered; 2025+2026 highlight at 2.4s; secondary line at 3.2s; word-by-word payoff from 4.2s; CTA at 5.6s.
const RD = '#E85A6B', MT = C.mint;
const glow = `.gm{background:rgba(232,90,107,.15)}.gp{background:rgba(232,90,107,.06)}.eyebrow{color:${RD}}.h .m{color:${RD}}.num{color:${RD}}`;
const up = `<span style="color:${MT}">▲</span>`, dn = `<span style="color:${RD}">▼</span>`;

// X 1200x675 — BIG NUMBER
const X = base(1200, 675, glow + `
.gm{width:560px;height:560px;left:-120px;top:-160px}.gp{width:460px;height:460px;right:-160px;bottom:-220px}
.eyebrow{position:absolute;left:64px;top:52px;font-size:17px}
.big{position:absolute;left:48px;top:64px;display:flex;align-items:center;gap:26px}
.num{font-size:400px;line-height:1}
.h{font-size:64px}
.body{font-size:21px;margin-top:18px;width:330px}
.card{position:absolute;right:64px;top:110px;width:330px;padding:26px 28px}
.lab{font-size:15px}
.row{display:flex;justify-content:space-between;align-items:center;font-family:'JetBrains Mono';font-weight:700;font-size:22px;color:${C.text};margin-top:16px;padding-bottom:14px;border-bottom:1.5px solid ${C.line}}
.row.last{border:0;padding:0}
.row.red{color:${RD}}
.cap{font-size:18px;color:${C.muted};margin-top:18px;line-height:1.4}.cap b{color:${C.text}}
.foot{height:100px;padding:0 64px}.url{font-size:16px}.cta{font-size:19px;padding:14px 24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="eyebrow">— Crypto · 2026 yearly close</div>
<div class="big"><div class="num">2</div><div><div class="h">Red years<br><span class="m">in a row</span></div>
<p class="body">2025 closed down about 6%. 2026 fell more than 40%. <b>A first in Bitcoin's history.</b></p></div></div>
<div class="card"><div class="lab">Every red year before</div>
<div class="row"><span>2014 ${dn}</span><span>2015 ${up}</span></div>
<div class="row"><span>2018 ${dn}</span><span>2019 ${up}</span></div>
<div class="row"><span>2022 ${dn}</span><span>2023 ${up}</span></div>
<div class="row red last"><span>2025 ${dn}</span><span>2026 ${dn}</span></div>
<p class="cap"><b>3 for 3, then it broke.</b> Three cases make a story, not a rule.</p></div>
<div class="foot"><div class="fl">${logo(38)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// IG 1080x1080 — SPLIT COMPARISON
const IG = base(1080, 1080, glow + `
.gm{width:640px;height:640px;right:-180px;top:-220px}.gp{width:560px;height:560px;left:-200px;bottom:-220px}
.w{position:absolute;left:84px;right:84px;top:76px}
.eyebrow{font-size:22px}.h{font-size:84px;margin-top:20px}
.sp{display:flex;gap:24px;margin-top:40px}
.card{flex:1;padding:32px 34px;height:400px}
.card.r{border-color:${RD}}
.lab{font-size:20px}.card.r .lab{color:${RD}}
.row{display:flex;justify-content:space-between;font-family:'JetBrains Mono';font-weight:700;font-size:30px;color:${C.text};margin-top:22px}
.v{font-family:'Archivo';font-weight:900;font-size:60px;letter-spacing:-.03em;color:${RD};line-height:1}
.yr{font-family:'JetBrains Mono';font-weight:700;font-size:24px;color:${C.text};margin-top:22px;display:block}
.cap{font-size:23px;color:${C.muted};margin-top:26px;line-height:1.4}.cap b{color:${C.text}}
.body{font-size:26px;margin-top:30px}
.foot{height:132px;padding:0 84px}.url{font-size:20px}.cta{font-size:24px;padding:18px 28px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="w"><div class="eyebrow">— Crypto · What 2026 taught us</div>
<div class="h">Three examples<br><span class="m">aren't a rule</span></div>
<div class="sp"><div class="card"><div class="lab">The pattern</div>
<div class="row"><span>2014 ${dn}</span><span>2015 ${up}</span></div>
<div class="row"><span>2018 ${dn}</span><span>2019 ${up}</span></div>
<div class="row"><span>2022 ${dn}</span><span>2023 ${up}</span></div>
<p class="cap">Every red year, <b>then a green one.</b></p></div>
<div class="card r"><div class="lab">What happened</div>
<span class="yr">2025</span><div class="v">−6%</div>
<span class="yr">2026</span><div class="v">−40%+</div>
<p class="cap"><b>First back-to-back red years.</b></p></div></div>
<p class="body">Before you lean on a pattern, <b>count how many times it's been tested.</b></p></div>
<div class="foot"><div class="fl">${logo(48)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// TikTok 1080x1920 — CHART (yearly result strip). Safe zone x130-950, y250-1480; lower half (y>960) left of x850.
const years = [[2013,1],[2014,0],[2015,1],[2016,1],[2017,1],[2018,0],[2019,1],[2020,1],[2021,1],[2022,0],[2023,1],[2024,1],[2025,0],[2026,0]];
const TT = (t) => {
  const a = (s, d=0.5) => Math.max(0, Math.min(1, (t - s) / d));
  const ease = (p) => 1 - Math.pow(1 - p, 3);
  const words = 'Three examples make a story, not a rule.'.split(' ');
  const pay = words.map((w, i) => `<span style="opacity:${a(4.2 + i*0.15, 0.25)}">${w}</span>`).join(' ');
  const hi = a(2.4, 0.4), cta = a(5.6, 0.4);
  const tiles = years.map(([y, g], i) => { const p = ease(a(0.1 + i*0.12, 0.35)); const last = y >= 2025;
    return `<div class="t" style="opacity:${Math.min(1,a(0.1+i*0.12,0.15))};transform:scale(${0.6+0.4*p});${last ? `box-shadow:0 0 ${40*hi}px rgba(232,90,107,${0.7*hi});border-color:${hi > 0 ? RD : C.line}` : ''}"><span class="y">${y}</span><span class="ar" style="color:${g ? MT : RD}">${g ? '▲' : '▼'}</span></div>`; }).join('');
  return base(1080, 1920, glow + `
.gm{width:820px;height:820px;right:-240px;top:-200px}.gp{width:760px;height:760px;left:-260px;bottom:-160px}
.s{position:absolute;left:130px;top:262px;width:820px}
.eyebrow{font-size:25px}.h{font-size:100px;margin-top:18px;white-space:nowrap;width:820px}
.lab{font-size:22px;margin-top:40px;width:716px}
.g{display:grid;grid-template-columns:repeat(7,92px);gap:12px;margin-top:18px;width:716px}
.t{height:112px;background:${C.card};border:1.5px solid ${C.line};border-radius:14px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px}
.y{font-family:'JetBrains Mono';font-weight:700;font-size:22px;color:${C.text}}
.ar{font-size:36px;line-height:1}
.cap{font-family:'JetBrains Mono';font-weight:700;text-transform:uppercase;letter-spacing:.08em;font-size:26px;color:${RD};margin-top:22px;width:716px}
.body{font-size:34px;margin-top:30px;width:700px}
.pay{font-family:'Archivo';font-weight:900;text-transform:uppercase;font-size:52px;line-height:1;letter-spacing:-.01em;color:${C.text};margin-top:32px;width:700px}
.bot{display:flex;align-items:center;gap:26px;margin-top:44px;width:700px}
.cta{display:inline-block;font-size:27px;padding:17px 24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="s"><div class="eyebrow">— Crypto · Bitcoin yearly closes</div>
<div class="h">The red&#8209;year<br>rule <span class="m">just</span><br><span class="m">broke</span></div>
<div class="lab" style="opacity:${a(0.05,0.25)}">Bitcoin's result each year, 2013–2026</div>
<div class="g">${tiles}</div>
<div class="cap" style="opacity:${hi};transform:translateX(${(1-ease(hi))*-40}px)">2025 + 2026: two red years in a row</div>
<p class="body" style="opacity:${a(3.2,0.4)}">Before that, <b>every red year was followed by a green one.</b> 3 for 3.</p>
<div class="pay">${pay}</div>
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
