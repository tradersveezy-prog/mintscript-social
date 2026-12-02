// MintScript renderer. Usage: node render.js OUTDIR [LOGO_PNG_ALREADY_KEYED]. Outputs final files (X 2400x1350, IG 1080, TikTok mp4).
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const F = path.join(__dirname, 'node_modules/@fontsource');
const ff = (fam, dir, w) => `@font-face{font-family:'${fam}';font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(`${F}/${dir}/files/${dir}-latin-${w}-normal.woff2`).toString('base64')}) format('woff2');}`;
const FONTS = ff('Archivo','archivo',900)+ff('Inter','inter',400)+ff('Inter','inter',600)+ff('JetBrains Mono','jetbrains-mono',500)+ff('JetBrains Mono','jetbrains-mono',700);
const out = process.argv[2], logoPath = process.argv[3] || path.join(__dirname, '../assets/mintscript-logo-keyed.png');
const LOGO = logoPath && fs.existsSync(logoPath) ? `data:image/png;base64,${fs.readFileSync(logoPath).toString('base64')}` : null;
const logo = (h) => LOGO ? `<img src="${LOGO}" style="height:${h}px;display:block">` : '';


// 2026-12-02 EVENING — Product: what we post in the free Discord (no results, no method).
// Lead accent PURPLE (#A98EFA); CTA stays mint. Layouts: X = classic, IG = big number, TikTok = explainer steps
// (word-by-word headline + step line draw-in).
const C = { bg:'#0B0C12', card:'#14151D', card2:'#191A23', line:'#282A33', text:'#F3F2F7', muted:'#8E93A4', mint:'#2FD98A', amber:'#F4A823', purple:'#A98EFA' };
const A = C.purple;
const base = (w, h, css) => `<!doctype html><html><head><meta charset="utf-8"><style>${FONTS}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:${w}px;height:${h}px;background:${C.bg};overflow:hidden;color:${C.text};font-family:'Inter',sans-serif;position:relative}
.lines{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.028) 1px,transparent 1px);background-size:100% 80px}
.gm,.gp{position:absolute;border-radius:50%;filter:blur(90px)}
.gm{background:rgba(169,142,250,.18)}.gp{background:rgba(169,142,250,.08)}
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

const items = [
  ['Market updates', 'Moves, ETF flows and sentiment, posted as things happen.'],
  ['Alerts', 'A message when something is worth a look. Quiet days stay quiet.'],
  ['US calendar', 'The week’s data releases, with times in CET.'],
];
const foot = (pad, lh, cs, cp, us) => `<div class="foot" style="padding:${pad}"><div class="fl">${logo(lh)}<span class="url" style="font-size:${us}px">MINTSCRIPT.IO</span></div><span class="cta" style="font-size:${cs}px;padding:${cp}">Join the free Discord</span></div>`;

// X 1200x675 — CLASSIC layout: headline + body left, list card right.
const X = base(1200, 675, `
.gm{width:520px;height:520px;right:-120px;top:-180px}.gp{width:460px;height:460px;left:-160px;bottom:-200px}
.l{position:absolute;left:64px;top:62px;width:520px}
.eyebrow{font-size:15px}.h{font-size:64px;margin-top:18px}.body{font-size:20px;margin-top:22px}
.r{position:absolute;left:632px;top:62px;width:504px;padding:10px 30px}
.it{padding:20px 0;border-bottom:1.5px solid ${C.line}}.it:last-child{border-bottom:none}
.pill{font-size:13px;padding:6px 14px;color:${A}}
.it .t{font-size:18px;color:${C.text};margin-top:10px;line-height:1.45}
.foot{height:100px;padding:0 64px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="l"><div class="eyebrow">— Crypto · Inside the Discord</div>
<div class="h">What we post<br><span class="m">in our Discord</span></div>
<div class="body">One free server for <b>crypto market updates, alerts and the US calendar</b>. Open to anyone.</div></div>
<div class="card r">${items.map(([p, t]) => `<div class="it"><span class="pill">${p}</span><div class="t">${t}</div></div>`).join('')}</div>
${foot('0 64px', 36, 18, '14px 22px', 14)}</body></html>`;

// IG 1080x1080 — BIG NUMBER layout: a large "3" with three short lines.
const IG = base(1080, 1080, `
.gm{width:640px;height:640px;right:-160px;top:-200px}.gp{width:560px;height:560px;left:-200px;bottom:-180px}
.s{position:absolute;left:84px;top:84px;right:84px}
.eyebrow{font-size:20px}
.wrap{display:flex;align-items:flex-end;gap:36px;margin-top:20px}
.num{font-size:400px;line-height:.78}
.h{font-size:76px;padding-bottom:10px}
.list{margin-top:56px}
.li{display:flex;gap:26px;align-items:baseline;padding:20px 0;border-top:1.5px solid ${C.line}}
.li .lab{font-size:20px;color:${A};width:52px;flex:none}
.li .t{font-size:26px;color:${C.text};font-weight:600}.li .t span{color:${C.muted};font-weight:400}
.foot{height:132px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="s"><div class="eyebrow">— Crypto · Free Discord</div>
<div class="wrap"><div class="num">3</div><div class="h">Things<br>we post<br><span class="m">for free</span></div></div>
<div class="list">${[['Market updates','as things move'],['Alerts','only when there’s something to flag'],['US calendar','times in CET']].map(([a,b],i)=>`<div class="li"><span class="lab">0${i+1}</span><span class="t">${a} <span>· ${b}</span></span></div>`).join('')}</div></div>
${foot('0 84px', 46, 24, '18px 30px', 18)}</body></html>`;

// TikTok 1080x1920 — EXPLAINER STEPS layout, word-by-word headline + step line draw-in.
// Safe zone x130-950, y250-1480; lower half (y>960) left of x850.
const TT = (t) => {
  const a = (s, d=0.5) => Math.max(0, Math.min(1, (t - s) / d));
  const up = (s) => { const p = a(s), e = 1 - Math.pow(1 - p, 3); return `opacity:${p};transform:translateY(${(1-e)*30}px)`; };
  const words = [['What’s', 0], ['in', 0], ['the', 1], ['free', 1], ['crypto', 2], ['Discord', 2]];
  const hw = words.map(([w, l], i) => { const p = a(0.4 + i * 0.22, 0.3), e = 1 - Math.pow(1 - p, 3); return `<span style="display:inline-block;opacity:${p};transform:translateY(${(1-e)*40}px)${l===2?';color:'+A:''}">${w}</span>`; });
  const head = `${hw[0]} ${hw[1]}<br>${hw[2]} ${hw[3]}<br>${hw[4]} ${hw[5]}`;
  const lineH = 470 * (1 - Math.pow(1 - a(2.2, 3.2), 2));
  const steps = [['Market updates', 'Crypto moves, ETF flows and sentiment, as they happen.'], ['Alerts', 'Sent when something is worth a look. Quiet days stay quiet.'], ['US calendar', 'The week’s data releases, times in CET.']];
  return base(1080, 1920, `
.gm{width:820px;height:820px;right:-240px;top:-200px}.gp{width:760px;height:760px;left:-260px;bottom:-160px}
.s{position:absolute;left:130px;top:270px;width:700px}
.eyebrow{font-size:24px}.h{font-size:96px;margin-top:22px}
.steps{position:relative;margin-top:56px;padding-left:96px}
.rail{position:absolute;left:31px;top:20px;width:3px;background:${A};border-radius:2px}
.st{position:relative;padding-bottom:44px}
.dot{position:absolute;left:-96px;top:0;width:64px;height:64px;border-radius:50%;background:${C.bg};border:3px solid ${A};display:flex;align-items:center;justify-content:center;font-family:'JetBrains Mono';font-weight:700;font-size:22px;color:${A}}
.st .t1{font-family:'Archivo';font-weight:900;text-transform:uppercase;font-size:40px;letter-spacing:-.01em;padding-top:8px}
.st .t2{font-size:26px;color:${C.muted};line-height:1.45;margin-top:8px}
.cta{display:inline-block;font-size:28px;padding:18px 28px;margin-top:6px}
.fl{margin-top:30px}.url{font-size:22px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="s"><div style="${up(0)}" class="eyebrow">— MintScript · Free crypto Discord</div>
<div class="h">${head}</div>
<div class="steps"><div class="rail" style="height:${lineH}px"></div>${steps.map(([h, b], i) => `<div class="st" style="${up(2.4 + i * 1.0)}"><div class="dot">0${i+1}</div><div class="t1">${h}</div><div class="t2">${b}</div></div>`).join('')}</div>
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
