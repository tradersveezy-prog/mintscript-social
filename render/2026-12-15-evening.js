// MintScript renderer (2026-12-15 evening). Usage: node render.js OUTDIR [LOGO_PNG_ALREADY_KEYED]. Outputs final files (X 2400x1350, IG 1080, TikTok mp4).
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

// 2026-12-15 evening — PRODUCT (category f): quiet alerts are a feature. A feed that always says something trains you to always do something;
// our alerts follow "no good setup = no message". No results, no method, no numbers. Format: short and useful.
// Lead accent PURPLE (#A98EFA); CTA stays mint. No sources on graphics.
// Layouts: X = colour block (purple panel, dark text), IG = day sheet (rule sheet), TikTok = classic (word-by-word headline + staggered reveal; no sticker).
const A = '#A98EFA';
const ACSS = `.eyebrow{color:${A}}.h .m{color:${A}}.num{color:${A}}.gm{background:rgba(169,142,250,.15)}.gp{background:rgba(169,142,250,.10)}`;

// X 1200x675 — COLOUR BLOCK
const X = base(1200, 675, ACSS + `
.gm{width:420px;height:420px;right:-160px;top:-180px}.gp{display:none}
.blk{position:absolute;left:0;top:0;width:640px;height:571px;background:${A};padding:58px 56px}
.blk .eyebrow{color:${C.bg};font-size:16px}
.blk .h{color:${C.bg};font-size:70px;margin-top:22px}
.blk .h .m{color:${C.text};-webkit-text-stroke:0}
.r{position:absolute;left:700px;top:70px;width:440px}
.body{font-size:22px}
.rule{margin-top:34px;border-left:4px solid ${A};padding:6px 0 6px 20px}
.rule .lab{font-size:14px}.rule .t{font-family:'JetBrains Mono';font-weight:700;font-size:21px;color:${A};text-transform:uppercase;letter-spacing:.08em;margin-top:8px}
.foot{height:104px;padding:0 64px}.url{font-size:16px}.cta{font-size:19px;padding:14px 24px}
`) + `<div class="gm"></div>
<div class="blk"><div class="eyebrow">— Free crypto Discord</div>
<div class="h">Doing nothing<br>is a position<br><span class="m">too</span></div></div>
<div class="r"><p class="body">A feed that always says something <b>trains you to always do something.</b> That's how overtrading starts.</p>
<div class="rule"><div class="lab">Our alert rule</div><div class="t">No good setup = no message</div></div>
<p class="body" style="margin-top:30px">Quiet days stay quiet. <b>That's on purpose.</b></p></div>
<div class="foot"><div class="fl">${logo(46)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// IG 1080x1080 — DAY SHEET (rule sheet)
const rows = [['Market moves','Market update','posted'],['Something worth a look','Alert','sent'],['Nothing worth a look','Silence','on purpose']];
const IG = base(1080, 1080, ACSS + `
.gm{width:620px;height:620px;right:-200px;top:-240px}.gp{width:560px;height:560px;left:-220px;bottom:-200px}
.w{position:absolute;left:84px;top:84px;width:912px}
.eyebrow{font-size:22px}.h{font-size:92px;margin-top:22px}
.sheet{margin-top:44px;padding:8px 34px}
.row{display:flex;align-items:center;justify-content:space-between;padding:26px 0;border-bottom:1.5px solid ${C.line}}
.row:last-child{border-bottom:0}
.row .lab{font-size:17px;width:330px}
.row .t{font-family:'Inter';font-weight:600;font-size:30px;color:${C.text};flex:1}
.pill{font-size:16px;padding:8px 16px;color:${A}}
.body{font-size:24px;margin-top:34px}
.foot{height:132px;padding:0 84px}.url{font-size:18px}.cta{font-size:24px;padding:18px 28px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="w"><div class="eyebrow">— Crypto · Inside the free Discord</div>
<div class="h">Silence is<br><span class="m">a signal too</span></div>
<div class="card sheet">${rows.map(([a,b,c]) => `<div class="row"><span class="lab">${a}</span><span class="t">${b}</span><span class="pill">${c}</span></div>`).join('')}</div>
<p class="body">Overtrading rarely feels like a mistake in the moment. <b>A quiet feed makes it easier to skip.</b></p></div>
<div class="foot"><div class="fl">${logo(50)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// TikTok 1080x1920 — CLASSIC, word-by-word headline + staggered reveal. Safe zone x130-950, y250-1480; lower half left of x850.
const TT = (t) => {
  const a = (s, d=0.45) => Math.max(0, Math.min(1, (t - s) / d));
  const st = (s) => { const p = a(s), e = 1 - Math.pow(1 - p, 3); return `opacity:${p};transform:translateY(${(1-e)*36}px)`; };
  const ws = (s) => { const p = a(s, .3); return `opacity:${p};display:inline-block;transform:scale(${0.85 + 0.15*p})`; };
  const words = [['Quiet',0],['days',0],['are',0],['a',1],['feature',1]];
  return base(1080, 1920, ACSS + `
.gm{width:820px;height:820px;right:-240px;top:-200px}.gp{width:760px;height:760px;left:-260px;bottom:-160px}
.s{position:absolute;left:130px;top:280px;width:800px}
.eyebrow{font-size:26px}.h{font-size:120px;margin-top:28px}
.card{margin-top:52px;padding:34px 38px;width:700px}
.card .lab{font-size:22px}.card .t{font-family:'JetBrains Mono';font-weight:700;font-size:34px;color:${A};text-transform:uppercase;letter-spacing:.06em;margin-top:14px;line-height:1.3}
.body{font-size:36px;margin-top:44px;width:700px}
.cta{display:inline-block;font-size:30px;padding:20px 30px;margin-top:44px}
.fl{margin-top:34px}.url{font-size:24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="s"><div style="${st(0)}" class="eyebrow">— Free crypto Discord</div>
<div class="h">${words.map(([w,m],i)=>`<span class="${m?'m':''}" style="${ws(0.5+i*0.35)}">${w}</span>`).reduce((acc,x,i)=>acc+(i===3?'<br>':' ')+x,'')}</div>
<div class="card" style="${st(2.9)}"><div class="lab">Our crypto alert rule</div><div class="t">No good setup<br>= no message</div></div>
<p class="body" style="${st(4.4)}">A feed that pings you all day <b>trains you to trade all day.</b></p>
<div style="${st(5.9)}"><span class="cta">Join the free Discord</span><div class="fl">${logo(44)}<span class="url">MINTSCRIPT.IO</span></div></div></div></body></html>`;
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
