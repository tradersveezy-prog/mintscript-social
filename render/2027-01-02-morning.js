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

// 2027-01-02 morning — trading education (h): RSI, "overbought isn't a sell signal" (thread / long read). Lead accent BLUE.
// Layouts: X = colour block (blue panel, dark text), IG = classic, TikTok = explainer steps (reused; only classic and colour block were unused in the last 2 sets).
// TikTok: hook static from frame 1; RSI meter counts up 0->78 from t=0.1; steps stagger in from 1.6s; word-by-word payoff from 4.6s; CTA 5.8s.
const BL = '#5C98F9';
const glow = `.gm{background:rgba(92,152,249,.16)}.gp{background:rgba(92,152,249,.07)}.eyebrow{color:${BL}}.h .m{color:${BL}}.num{color:${BL}}`;

// X 1200x675 — COLOUR BLOCK
const X = base(1200, 675, glow + `
.gm{width:520px;height:520px;right:-140px;top:-200px}.gp{width:420px;height:420px;right:200px;bottom:-260px}
.blk{position:absolute;left:0;top:0;bottom:100px;width:440px;background:${BL};color:${C.bg};padding:52px 52px}
.blk .k{font-family:'JetBrains Mono';font-weight:700;font-size:17px;letter-spacing:.16em;text-transform:uppercase}
.blk .n{font-family:'Archivo';font-weight:900;font-size:250px;letter-spacing:-.04em;line-height:.9;margin-top:34px}
.blk .s{font-family:'JetBrains Mono';font-weight:700;font-size:20px;letter-spacing:.1em;text-transform:uppercase;margin-top:22px;line-height:1.4}
.r{position:absolute;left:500px;top:62px;width:640px}
.eyebrow{font-size:17px}.h{font-size:72px;margin-top:18px}
.body{font-size:22px;margin-top:24px}
.li{font-size:21px;color:${C.muted};margin-top:14px;padding-left:22px;border-left:3px solid ${BL};line-height:1.45}.li b{color:${C.text};font-weight:600}
.foot{height:100px;padding:0 64px}.url{font-size:16px}.cta{font-size:19px;padding:14px 24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="blk"><div class="k">RSI · textbook line</div><div class="n">70</div><div class="s">"Overbought"<br>≠ sell button</div></div>
<div class="r"><div class="eyebrow">— Crypto · Trading education</div>
<div class="h">Overbought isn't<br><span class="m">a sell signal</span></div>
<p class="body">RSI is built from past closes. <b>It tells you momentum has been strong, not that it's done.</b></p>
<p class="li" style="margin-top:22px"><b>Strong trends can camp above 70</b> for a long time.</p>
<p class="li"><b>The useful part:</b> price makes a higher high, RSI doesn't.</p></div>
<div class="foot"><div class="fl">${logo(38)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// IG 1080x1080 — CLASSIC
const IG = base(1080, 1080, glow + `
.gm{width:640px;height:640px;right:-200px;top:-220px}.gp{width:560px;height:560px;left:-220px;bottom:-200px}
.w{position:absolute;left:84px;right:84px;top:80px}
.eyebrow{font-size:22px}.h{font-size:74px;margin-top:22px}
.body{font-size:27px;margin-top:28px;width:860px}
.card{margin-top:36px;padding:10px 36px}
.row{display:flex;gap:28px;align-items:baseline;padding:22px 0;border-bottom:1.5px solid ${C.line}}
.row:last-child{border:0}
.lab{font-size:19px;width:230px;flex:none}
.row .t{font-size:26px;color:${C.text};font-weight:600;line-height:1.35}
.row.hl .lab{color:${BL}}
.foot{height:132px;padding:0 84px}.url{font-size:20px}.cta{font-size:24px;padding:18px 28px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="w"><div class="eyebrow">— Crypto · RSI, properly</div>
<div class="h">Overbought can<br><span class="m">stay overbought</span></div>
<p class="body">RSI above 70 reads like "top is in". <b>It's a speed reading, not a sell button.</b></p>
<div class="card">
<div class="row"><span class="lab">What it measures</span><span class="t">Recent up closes vs down closes. Built from the past, so it lags.</span></div>
<div class="row"><span class="lab">The usual misread</span><span class="t">"It's at 70, time to short." Strong trends live up there.</span></div>
<div class="row hl"><span class="lab">More useful</span><span class="t">Divergence: price makes a higher high, RSI makes a lower one.</span></div>
</div></div>
<div class="foot"><div class="fl">${logo(48)}<span class="url">MINTSCRIPT.IO</span></div><span class="cta">Join the free Discord</span></div></body></html>`;

// TikTok 1080x1920 — EXPLAINER STEPS with RSI meter count-up. Safe zone x130-950, y250-1480; lower half left of x850.
const TT = (t) => {
  const a = (s, d=0.5) => Math.max(0, Math.min(1, (t - s) / d));
  const ease = (p) => 1 - Math.pow(1 - p, 3);
  const v = Math.round(78 * ease(a(0.1, 1.3)));
  const words = 'Watch divergence, not the 70 line.'.split(' ');
  const pay = words.map((w, i) => `<span style="opacity:${a(4.6 + i*0.15, 0.25)}">${w}</span>`).join(' ');
  const cta = a(5.8, 0.4);
  const steps = [['01','Above 70 = "overbought". Textbook stuff.'],['02','Built from past closes, so it lags.'],['03','Strong trends can stay up there for a long time.']]
    .map(([n, s], i) => { const p = ease(a(1.6 + i*0.8, 0.45)); return `<div class="st" style="opacity:${p};transform:translateX(${(1-p)*-60}px)"><span class="sn">${n}</span><span class="sx">${s}</span></div>`; }).join('');
  return base(1080, 1920, glow + `
.gm{width:820px;height:820px;right:-240px;top:-200px}.gp{width:760px;height:760px;left:-260px;bottom:-160px}
.s{position:absolute;left:130px;top:262px;width:820px}
.eyebrow{font-size:25px}.h{font-size:104px;margin-top:18px;width:820px}
.mt{display:flex;align-items:center;gap:26px;margin-top:40px;width:716px}
.num{font-size:120px;width:170px}
.bar{flex:1;height:26px;border-radius:999px;background:${C.card2};border:1.5px solid ${C.line};position:relative;overflow:hidden}
.fill{position:absolute;left:0;top:0;bottom:0;background:${BL};border-radius:999px}
.tick{position:absolute;top:-4px;bottom:-4px;width:3px;background:${C.text};opacity:.6}
.lab{font-size:21px;margin-top:12px;width:716px}
.st{display:flex;gap:24px;align-items:baseline;margin-top:24px;width:700px}
.sn{font-family:'JetBrains Mono';font-weight:700;font-size:26px;color:${BL};flex:none}
.sx{font-size:34px;color:${C.text};font-weight:600;line-height:1.3}
.pay{font-family:'Archivo';font-weight:900;text-transform:uppercase;font-size:54px;line-height:1;letter-spacing:-.01em;color:${BL};margin-top:34px;width:700px}
.bot{display:flex;align-items:center;gap:26px;margin-top:40px;width:700px}
.cta{display:inline-block;font-size:27px;padding:17px 24px}
`) + `<div class="gm"></div><div class="gp"></div>
<div class="s"><div class="eyebrow">— Crypto · RSI explained</div>
<div class="h">Overbought isn't<br><span class="m">a sell signal</span></div>
<div class="mt"><div class="num">${v}</div><div class="bar"><div class="fill" style="width:${v}%"></div><div class="tick" style="left:30%"></div><div class="tick" style="left:70%"></div></div></div>
<div class="lab" style="opacity:${a(0.05,0.25)}">RSI (14) · textbook lines at 30 and 70</div>
${steps}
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
    const r = await p.evaluate(([w,h,zone]) => [...document.querySelectorAll('.eyebrow,.h,.body,.num,.card,.pill,.cta,.url,.sticker,.v,.lab,img,.cap,.row,.st,.pay,.mt,.bot,.blk')].map(e => { const b = e.getBoundingClientRect(); const bad = b.right > w || b.bottom > h || b.left < 0 || e.scrollWidth > e.clientWidth + 1 || (zone && (b.left < 130 || b.right > 950 || b.top < 250 || b.bottom > 1480 || (b.bottom > 960 && b.right > 850))); return bad ? `${e.className||e.tagName} [${[b.left,b.top,b.right,b.bottom].map(Math.round)}]` : null; }).filter(Boolean), [w,h,zone]);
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
