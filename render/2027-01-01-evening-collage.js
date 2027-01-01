// Usage: node 2027-01-01-evening-collage.js OUTDIR ORIGINALS_DIR (alert.png, member1-journal.png, member2-spot.jpg)
// 2027-01-01 evening — collage of the shared ZEC cards (alert + two members' PNL), with labelled PRIVATE bars over
// what may not be posted: USDT profit, member name/photo, grades (alert B vs card A), "on Auto"/apply CTA,
// method lines (4H close, 48h hold, 1% risk) and "AI-powered". Outputs X 2400x1350 and IG 1080 (rendered 2x, Lanczos).
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const F = path.join(__dirname, 'node_modules/@fontsource');
const ff = (fam, dir, w) => `@font-face{font-family:'${fam}';font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(`${F}/${dir}/files/${dir}-latin-${w}-normal.woff2`).toString('base64')}) format('woff2');}`;
const FONTS = ff('Archivo','archivo',900)+ff('Inter','inter',400)+ff('Inter','inter',600)+ff('JetBrains Mono','jetbrains-mono',500)+ff('JetBrains Mono','jetbrains-mono',700);
const out = process.argv[2];
// Originals are NOT kept in this repo (they show member name/photo and USDT profit). Pass their folder as argv[3].
const T = process.argv[3];
const img = (f) => `data:image/${f.endsWith('jpg') ? 'jpeg' : 'png'};base64,${fs.readFileSync(`${T}/${f}`).toString('base64')}`;
const LOGO = `data:image/png;base64,${fs.readFileSync(path.join(__dirname, '../assets/mintscript-logo-keyed.png')).toString('base64')}`;
const PU = '#A98EFA';
// [file, w, h, label, boxes in source pixels [x1,y1,x2,y2]]
const cards = {
  alert: ['alert.png', 2160, 2160, 'The alert · Dec 30', [[570,265,790,355],[95,390,1230,460],[1825,245,2070,485],[150,760,660,822],[140,1212,1050,1280],[95,2028,780,2085]]],
  m1: ['member1-journal.png', 2160, 2700, 'Member 1 · perp, 1×', [[1410,120,2040,350],[120,1065,870,1185],[465,605,745,710],[120,2385,820,2475],[1560,2355,2040,2500]]],
  m2: ['member2-spot.jpg', 1320, 1565, 'Member 2 · spot', []],
};
const card = (k, w) => { const [f, sw, sh, lab, boxes] = cards[k]; const h = w * sh / sw;
  return `<div class="c" style="width:${w}px"><div class="lab">${lab}</div><div class="im" style="width:${w}px;height:${h}px"><img src="${img(f)}">${boxes.map(([x1,y1,x2,y2]) => `<div class="rd" style="left:${x1/sw*100}%;top:${y1/sh*100}%;width:${(x2-x1)/sw*100}%;height:${(y2-y1)/sh*100}%"><span style="font-size:${Math.max(5, w/50)}px">PRIVATE</span></div>`).join('')}</div></div>`; };
const base = (w, h, s, body) => `<!doctype html><html><head><meta charset="utf-8"><style>${FONTS}
*{margin:0;padding:0;box-sizing:border-box}html,body{width:${w}px;height:${h}px;background:#0B0C12;color:#F3F2F7;font-family:'Inter';overflow:hidden;position:relative}
.lines{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.028) 1px,transparent 1px);background-size:100% 80px}
.gm{position:absolute;border-radius:50%;filter:blur(90px);background:rgba(169,142,250,.16);width:${w*.45}px;height:${w*.45}px;right:-${w*.12}px;top:-${w*.15}px}
.eyebrow{font-family:'JetBrains Mono';font-weight:700;text-transform:uppercase;letter-spacing:.16em;color:${PU};font-size:${17*s}px}
.h{font-family:'Archivo';font-weight:900;text-transform:uppercase;line-height:.92;letter-spacing:-.01em;font-size:${44*s}px;margin-top:${10*s}px}.h .m{color:${PU}}
.row{display:flex;gap:${18*s}px;align-items:flex-start}
.c .lab{font-family:'JetBrains Mono';font-weight:700;text-transform:uppercase;letter-spacing:.12em;color:#8E93A4;font-size:${12*s}px;margin-bottom:${8*s}px}
.im{position:relative;border:1.5px solid #282A33;border-radius:${14*s}px;overflow:hidden;box-shadow:0 20px 60px rgba(0,0,0,.55)}.im img{width:100%;height:100%;display:block}
.rd{position:absolute;background:#191A23;border:1.5px solid #282A33;border-radius:${4*s}px;display:flex;align-items:center;justify-content:center;overflow:hidden}
.rd span{font-family:'JetBrains Mono';font-weight:700;letter-spacing:.14em;color:#8E93A4;font-size:${7*s}px}
.cap{color:#8E93A4;font-size:${13*s}px;line-height:1.45}
.foot{position:absolute;left:0;right:0;bottom:0;border-top:1.5px solid #282A33;display:flex;align-items:center;justify-content:space-between}
.fl{display:flex;align-items:center;gap:${22*s}px}.url{font-family:'JetBrains Mono';font-weight:500;color:#8E93A4;letter-spacing:.1em}
.cta{font-family:'Inter';font-weight:600;background:#2FD98A;color:#0B0C12;border-radius:14px;white-space:nowrap}
</style></head><body><div class="lines"></div><div class="gm"></div>${body}</body></html>`;
const CAP = 'Two member trades on our Dec 30 ZEC alert, closed Jan 1. Fills differ by venue. Not a track record. Past results don\'t guarantee future results.';
// X 1200x675 (rendered at 2x = 2400x1350)
const X = base(1200, 675, 1, `<div style="position:absolute;left:64px;top:40px;right:64px">
<div class="eyebrow">— Crypto · Member trades</div><div class="h">Starting 2027 <span class="m">in the green</span></div>
<div class="row" style="margin-top:18px">${card('alert', 398)}${card('m1', 318)}${card('m2', 335)}</div>
<p class="cap" style="margin-top:10px;font-size:12px">${CAP}</p></div>
<div class="foot" style="height:74px;padding:0 64px"><div class="fl"><img src="${LOGO}" style="height:30px"><span class="url" style="font-size:14px">MINTSCRIPT.IO</span></div><span class="cta" style="font-size:16px;padding:11px 20px">Join the free Discord</span></div>`);
// IG 1080x1080
const IG = base(1080, 1080, 1.5, `<div style="position:absolute;left:64px;top:52px;right:64px">
<div class="eyebrow">— Crypto · Member trades</div><div class="h" style="font-size:52px;white-space:nowrap">Starting 2027 <span class="m">in the green</span></div>
<div class="row" style="margin-top:24px">${card('alert', 660)}<div>${card('m1', 257)}<div style="height:14px"></div>${card('m2', 257)}</div></div>
</div><p class="cap" style="position:absolute;left:64px;right:64px;bottom:122px;font-size:16px">${CAP} Crypto trading carries risk.</p>
<div class="foot" style="height:104px;padding:0 64px"><div class="fl"><img src="${LOGO}" style="height:40px"><span class="url" style="font-size:18px">MINTSCRIPT.IO</span></div><span class="cta" style="font-size:22px;padding:15px 26px">Join the free Discord</span></div>`);
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  for (const [html, w, h, f] of [[X,1200,675,'x_collage_2400x1350.png'],[IG,1080,1080,'ig_collage_2160.png']]) {
    const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 2 }); await p.setContent(html); await p.evaluate(() => document.fonts.ready);
    const over = await p.evaluate(([w,h]) => [...document.querySelectorAll('.c,.cap,.h,.foot')].filter(e => { const r = e.getBoundingClientRect(); return r.right > w + 0.5 || r.bottom > h + 0.5; }).length, [w,h]);
    console.log(f, over ? 'OVERFLOW' : 'ok'); await p.screenshot({ path: `${out}/${f}` }); await p.close(); }
  await b.close();
  execFileSync('ffmpeg', ['-loglevel','error','-y','-i',`${out}/ig_collage_2160.png`,'-vf','scale=1080:1080:flags=lanczos',`${out}/instagram_collage_1080x1080.png`]);
})();
