// MintScript renderer (2026-12-21 evening). Usage: node render.js OUTDIR [LOGO_PNG_ALREADY_KEYED]. Outputs final files (X 2400x1350, IG 1080, TikTok mp4).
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

// 2026-12-21 evening — Trading education (category h): volume as confirmation. Format: short guide.
// Layouts: X = big number (1:1, every trade has a buyer and a seller), IG = explainer steps (3 numbered cards),
// TikTok = chart (illustrative price + volume panels, chart draw-in, word-by-word headline, staggered rows).
// Lead accent: BLUE (#5C98F9); CTA stays mint. Illustrative chart only, no real data, no sources on graphics.
const B = '#5C98F9';
const blueCss = `.eyebrow{color:${B}}.h .m{color:${B}}.num{color:${B}}
.gm{background:rgba(92,152,249,.16)}.gp{background:rgba(92,152,249,.09)}`;

// X 1200x675 — BIG NUMBER layout
const X = base(1200, 675, blueCss + `
.gm{width:520px;height:520px;right:-120px;top:-160px}.gp{width:460px;height:460px;left:-160px;bottom:-200px}
.l{position:absolute;left:64px;top:64px;width:610px}
.eyebrow{font-size:17px}.h{font-size:74px;margin-top:22px}
.body{font-size:22px;margin-top:26px;width:580px}
.card{position:absolute;right:64px;top:64px;width:400px;height:440px;padding:34px 36px}
.lab{font-size:16px}.num{font-size:200px;margin-top:26px}
.cap{font-size:21px;color:${C.text};margin-top:18px;font-weight:600}
.t{font-size:19px;color:${C.muted};margin-top:10px;line-height:1.45}
.foot{height:104px;padding:0 64px}.url{font-size:16px}.cta{font-size:19px;padding:14px 24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="l"><div class="eyebrow">— Crypto trading basics · Volume</div>
<div class="h">High volume<br>isn't <span class="m">buying</span></div>
<p class="body">A big volume bar doesn't mean buyers won. <b>It shows how much changed hands, so read it as participation:</b> how many traders backed the move.</p></div>
<div class="card"><div class="lab">Every trade</div><div class="num">1:1</div><div class="cap">One buyer, one seller</div><div class="t">Volume counts both sides of the same trade.</div></div>
<div class="foot"><div class="fl">${logo(40)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// IG 1080x1080 — EXPLAINER STEPS layout
const IG = base(1080, 1080, blueCss + `
.gm{width:640px;height:640px;right:-160px;top:-200px}.gp{width:560px;height:560px;left:-200px;bottom:-220px}
.w{position:absolute;left:84px;right:84px;top:76px}
.eyebrow{font-size:22px}.h{font-size:96px;margin-top:22px;margin-bottom:16px}
.row{display:flex;gap:28px;align-items:center;padding:24px 30px;margin-top:18px}
.n1{font-family:'Archivo';font-weight:900;font-size:64px;letter-spacing:-.04em;color:${B};width:86px;flex:none;line-height:1}
.st{font-family:'Inter';font-weight:600;font-size:29px;color:${C.text};line-height:1.25}
.sd{font-size:23px;color:${C.muted};line-height:1.4;margin-top:4px}
.foot{height:124px;padding:0 84px}.url{font-size:20px}.cta{font-size:24px;padding:18px 28px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="w"><div class="eyebrow">— Crypto trading basics</div>
<div class="h">How to read<br><span class="m">volume</span></div>
<div class="row card"><div class="n1">01</div><div><div class="st">Confirm, don't predict</div><div class="sd">A breakout on heavy volume has more traders behind it.</div></div></div>
<div class="row card"><div class="n1">02</div><div><div class="st">Compare it to its own average</div><div class="sd">Heavy or light for that market beats the raw number.</div></div></div>
<div class="row card"><div class="n1">03</div><div><div class="st">Watch it fade</div><div class="sd">New highs on shrinking volume: fewer traders pushing.</div></div></div></div>
<div class="foot"><div class="fl">${logo(46)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// Illustrative chart (720 x 480): price panel y 0-280, volume panel y 300-480. Level at y=120.
const PTS = [[0,236],[40,224],[80,206],[120,184],[160,158],[200,132],[230,96],[260,126],[300,170],[340,188],[380,168],[420,146],[460,124],[490,82],[530,66],[570,90],[610,72],[650,52],[690,44],[720,40]];
const VOL = [70,64,72,60,66,58,54,48,62,58,66,70,76,150,168,120,96,92,84,80];
const chart = (p) => {
  const W = 720, xr = p * W;
  const path = PTS.map((q, i) => (i ? 'L' : 'M') + q[0] + ' ' + q[1]).join(' ');
  const bw = 26, bars = VOL.map((v, i) => { const x = 8 + i * 36, g = Math.max(0, Math.min(1, (xr - x) / 60)); const h = v * g; const hot = i === 13 || i === 14; return `<rect x="${x}" y="${480 - h}" width="${bw}" height="${h}" rx="4" fill="${hot ? B : '#3A3D4A'}"/>`; }).join('');
  const mk = (x, y, l, s) => s ? `<g opacity="${s}"><circle cx="${x}" cy="${y}" r="22" fill="${C.bg}" stroke="${l === 'B' ? B : C.muted}" stroke-width="3"/><text x="${x}" y="${y + 8}" text-anchor="middle" font-family="JetBrains Mono" font-weight="700" font-size="22" fill="${l === 'B' ? B : C.text}">${l}</text></g>` : '';
  const sA = Math.max(0, Math.min(1, (xr - 250) / 40)), sB = Math.max(0, Math.min(1, (xr - 520) / 40));
  return `<svg width="660" height="440" viewBox="0 0 720 480"><defs><clipPath id="c"><rect x="0" y="0" width="${xr}" height="290"/></clipPath></defs>
<line x1="0" y1="120" x2="720" y2="120" stroke="${C.muted}" stroke-width="2" stroke-dasharray="10 10" opacity=".7"/>
<text x="0" y="108" font-family="JetBrains Mono" font-weight="500" font-size="18" letter-spacing="2" fill="${C.muted}">LEVEL</text>
<path d="${path}" clip-path="url(#c)" fill="none" stroke="${B}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>
${mk(230, 54, 'A', sA)}${mk(490, 40, 'B', sB)}
<line x1="0" y1="300" x2="720" y2="300" stroke="${C.line}" stroke-width="2"/>
<text x="0" y="330" font-family="JetBrains Mono" font-weight="500" font-size="18" letter-spacing="2" fill="${C.muted}">VOLUME</text>
${bars}
<line x1="0" y1="${480 - 75}" x2="${xr}" y2="${480 - 75}" stroke="${C.text}" stroke-width="2" stroke-dasharray="6 8" opacity=".55"/>
<text x="720" y="${480 - 86}" text-anchor="end" font-family="JetBrains Mono" font-weight="500" font-size="16" letter-spacing="2" fill="${C.text}" opacity="${xr > 700 ? .7 : 0}">AVERAGE</text></svg>`;
};

// TikTok 1080x1920 — CHART layout, chart draw-in. Safe zone x130-950, y250-1480; lower half (y>960) left of x850.
const TT = (t) => {
  const a = (s, d = 0.5) => Math.max(0, Math.min(1, (t - s) / d));
  const st = (s) => { const p = a(s), e = 1 - Math.pow(1 - p, 3); return `opacity:${p};transform:translateX(${(1 - e) * -40}px)`; };
  const words = ['A', 'breakout', 'needs', '<span class="m">backers</span>'];
  const wd = words.map((w, i) => { const p = a(0.25 + i * 0.22, 0.3); return `<span style="display:inline-block;opacity:${p};transform:translateY(${(1 - p) * 30}px)">${w}</span>`; });
  const draw = Math.min(1, a(1.3, 3.0));
  const ease = 1 - Math.pow(1 - draw, 2);
  return base(1080, 1920, blueCss + `
.gm{width:820px;height:820px;right:-240px;top:-200px}.gp{width:760px;height:760px;left:-260px;bottom:-160px}
.s{position:absolute;left:130px;top:270px;width:720px}
.eyebrow{font-size:26px}.h{font-size:94px;margin-top:18px}
.t{margin-top:30px;width:720px;height:440px}
.row{display:flex;align-items:center;gap:20px;font-size:30px;color:${C.muted};margin-top:12px;width:720px}
.row b{color:${C.text};font-weight:600}
.k{font-family:'JetBrains Mono';font-weight:700;font-size:24px;width:44px;height:44px;border-radius:50%;border:3px solid;display:flex;align-items:center;justify-content:center;flex:none}
.body{font-size:32px;margin-top:24px;width:700px}
.cta{display:inline-block;font-size:30px;padding:20px 30px;margin-top:22px}
.fl{margin-top:18px}.url{font-size:24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="s"><div class="eyebrow" style="opacity:${a(0, 0.4)}">— Crypto trading basics</div>
<div class="h">${wd[0]} ${wd[1]}<br>${wd[2]} ${wd[3]}</div>
<div class="t">${chart(ease)}</div>
<div class="row" style="${st(2.6)};margin-top:26px"><span class="k" style="color:${C.muted}">A</span><span>Light volume: <b>slipped back</b></span></div>
<div class="row" style="${st(4.1)}"><span class="k" style="color:${B}">B</span><span>Heavy volume: <b>held</b></span></div>
<p class="body" style="${st(5.2)}">Volume shows how many traders backed a move. <b>Compare it to its own average.</b></p>
<div style="${st(6.2)}"><span class="cta">Join the free Discord</span><div class="fl">${logo(44)}<span class="url">MINTSCRIPT.IO</span></div></div></div></body></html>`;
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
