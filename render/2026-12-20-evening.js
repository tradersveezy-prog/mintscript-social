// MintScript renderer (2026-12-20 evening). Usage: node render.js OUTDIR [LOGO_PNG_ALREADY_KEYED]. Outputs final files (X 2400x1350, IG 1080, TikTok mp4).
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

// Layouts: X = quote card (time chips), IG = chart (annotated candle illustration: wick vs close), TikTok = day sheet (word-by-word headline + staggered slide-in rows + sweep highlight).
// Lead accent: mint. Topic: explainer, the weekly close.
const X = base(1200, 675, `
.gm{width:560px;height:560px;right:-140px;top:-180px}.gp{width:460px;height:460px;left:-160px;bottom:-200px}
.eyebrow{font-size:17px;position:absolute;left:64px;top:54px}
.card{position:absolute;left:64px;right:64px;top:96px;padding:38px 48px}
.h{font-size:78px}
.chips{display:flex;gap:18px;margin-top:34px}
.t{flex:1;background:${C.card2};border:1.5px solid ${C.line};border-radius:18px;padding:16px 20px}
.lab{font-size:14px}.tv{font-family:'Archivo';font-weight:900;font-size:40px;letter-spacing:-.02em;margin-top:6px}
.t.k{border-color:${C.mint}}.t.k .tv{color:${C.mint}}
.body{font-size:21px;margin-top:28px}
.foot{height:104px;padding:0 64px}.url{font-size:16px}.cta{font-size:19px;padding:14px 24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="eyebrow">— Crypto basics · the weekly close</div>
<div class="card"><div class="h">The week ends at<br><span class="m">00:00 UTC Monday</span></div>
<div class="chips"><div class="t k"><div class="lab">UTC · Mon</div><div class="tv">00:00</div></div><div class="t"><div class="lab">Berlin · Mon</div><div class="tv">01:00</div></div><div class="t"><div class="lab">New York · Sun</div><div class="tv">19:00</div></div></div>
<p class="body">On most crypto charts. <b>A wick through a level mid-week isn't a break.</b> The weekly candle keeps where price closed.</p></div>
<div class="foot"><div class="fl">${logo(40)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

const IG = base(1080, 1080, `
.gm{width:640px;height:640px;right:-160px;top:-200px}.gp{width:560px;height:560px;left:-200px;bottom:-220px}
.w{position:absolute;left:84px;right:84px;top:76px}
.eyebrow{font-size:22px}.h{font-size:88px;margin-top:22px}
.card{margin-top:34px;height:440px;position:relative;overflow:hidden}
.lab{font-size:18px}
.body{font-size:26px;margin-top:28px}
.foot{height:132px;padding:0 84px}.url{font-size:20px}.cta{font-size:24px;padding:18px 28px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="w"><div class="eyebrow">— Crypto basics · weekly candles</div>
<div class="h">A wick is not<br><span class="m">a close</span></div>
<div class="card"><svg width="100%" height="437" viewBox="0 0 912 440" preserveAspectRatio="xMidYMid meet">
<line x1="40" y1="170" x2="872" y2="170" stroke="${C.muted}" stroke-width="3" stroke-dasharray="14 10"/>
<text x="44" y="156" font-family="JetBrains Mono" font-weight="700" font-size="17" letter-spacing="2" fill="${C.muted}">LEVEL</text>
<text x="868" y="40" text-anchor="end" font-family="JetBrains Mono" font-weight="500" font-size="15" letter-spacing="2" fill="${C.muted}">ILLUSTRATION</text>
<line x1="270" y1="70" x2="270" y2="360" stroke="${C.text}" stroke-width="5"/>
<rect x="230" y="215" width="80" height="120" rx="6" fill="${C.card2}" stroke="${C.text}" stroke-width="4"/>
<text x="270" y="402" text-anchor="middle" font-family="JetBrains Mono" font-weight="700" font-size="18" letter-spacing="2" fill="${C.muted}">WICK ABOVE, CLOSE BELOW</text>
<text x="270" y="428" text-anchor="middle" font-family="Inter" font-weight="600" font-size="20" fill="${C.text}">Rejected, not broken</text>
<line x1="640" y1="60" x2="640" y2="330" stroke="${C.mint}" stroke-width="5"/>
<rect x="600" y="90" width="80" height="200" rx="6" fill="${C.mint}"/>
<text x="640" y="402" text-anchor="middle" font-family="JetBrains Mono" font-weight="700" font-size="18" letter-spacing="2" fill="${C.mint}">CLOSES ABOVE</text>
<text x="640" y="428" text-anchor="middle" font-family="Inter" font-weight="600" font-size="20" fill="${C.text}">What the weekly chart keeps</text>
</svg></div>
<p class="body">Most crypto charts close the week at <b>00:00 UTC Monday</b>. Judge a level by the close, not the spike.</p></div>
<div class="foot"><div class="fl">${logo(48)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

const TT = (t) => {
  const a = (s, d=0.5) => Math.max(0, Math.min(1, (t - s) / d));
  const ez = (p) => 1 - Math.pow(1 - p, 3);
  const wd = (w, i, s0) => { const p = a(s0 + i * 0.22, 0.35); return `<span style="display:inline-block;opacity:${p};transform:scale(${0.85 + 0.15*ez(p)})">${w}</span>`; };
  const sl = (s) => { const p = a(s, 0.45); return `opacity:${p};transform:translateX(${(1-ez(p))*-80}px)`; };
  const fd = (s) => `opacity:${a(s)}`;
  const sweep = ez(a(4.0, 0.8));
  const rows = [['UTC','Mon','00:00',true],['Berlin','Mon','01:00'],['New York','Sun','19:00'],['Singapore','Mon','08:00']];
  return base(1080, 1920, `
.gm{width:820px;height:820px;right:-240px;top:-200px}.gp{width:760px;height:760px;left:-260px;bottom:-160px}
.s{position:absolute;left:130px;top:270px;width:820px}
.eyebrow{font-size:26px}.h{font-size:92px;margin-top:20px}
.rows{margin-top:34px;width:720px}
.row{position:relative;display:flex;justify-content:space-between;align-items:center;background:${C.card};border:1.5px solid ${C.line};border-radius:22px;padding:16px 28px;margin-bottom:12px;overflow:hidden}
.row .lab{font-size:24px}.row .tv{font-family:'Archivo';font-weight:900;font-size:48px;letter-spacing:-.02em}
.row.k{border-color:${C.mint}}.row.k .tv{color:${C.mint}}
.bar{position:absolute;left:0;top:0;bottom:0;background:rgba(47,217,138,.14)}
.lower{width:700px;margin-top:22px}
.body{font-size:30px}
.cta{display:inline-block;font-size:28px;padding:18px 28px;margin-top:24px}
.fl{margin-top:22px}.url{font-size:22px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="s"><div style="${fd(0)}" class="eyebrow">— Crypto basics</div>
<div class="h">${['When','does','the'].map((w,i)=>wd(w,i,0.2)).join(' ')}<br><span class="m">${['crypto','week','end?'].map((w,i)=>wd(w,i,0.9)).join(' ')}</span></div>
<div class="rows">${rows.map(([c,d,v,k],i)=>`<div class="row${k?' k':''}" style="${sl(2.0+i*0.35)}">${k?`<div class="bar" style="width:${sweep*100}%"></div>`:''}<span class="lab" style="position:relative">${c} · ${d}</span><span class="tv" style="position:relative">${v}</span></div>`).join('')}</div>
<div class="lower"><p class="body" style="${fd(4.8)}">The weekly candle closes at <b>00:00 UTC Monday</b> on most charts. A wick isn't a break. <b>Watch the close.</b></p>
<div style="${fd(6.2)}"><span class="cta">Join the free Discord</span><div class="fl">${logo(44)}<span class="url">MINTSCRIPT.IO</span></div></div></div></div></body></html>`;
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
