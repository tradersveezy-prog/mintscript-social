# MintScript brand guide (for automations)

Source of truth for colours, fonts, logo and layout on every MintScript graphic. Matches mintscript.io and the render scripts in `claude/social-playbook.md`. The old palette (`#0a0e17`, `#38ff9c`, Space Grotesk) is retired. Never use it.

## Colours
| Token | Hex | Use |
|---|---|---|
| bg | #0B0C12 | Background; text on mint buttons |
| card | #14151D | Cards, panels |
| card2 | #191A23 | Layer on a card |
| line | #282A33 | Borders, dividers |
| text | #F3F2F7 | Headlines, main text |
| muted | #8E93A4 | Body copy, labels, URL |
| mint | #2FD98A | Primary brand colour: CTA button (always), wins, Live pills; one of the rotating lead accents |
| red | #E85A6B | Losses, negative numbers; lead accent only for down-move posts |
| amber | #F4A823 | Sticker, Today pills, warnings; rotating lead accent |
| purple | #A98EFA | Background glow; rotating lead accent |
| blue | #5C98F9 | Charts, educational assets; rotating lead accent |

### Lead accent rotation (added 1 Dec 2026)
Each post set picks ONE lead accent from mint / amber / blue / purple / red (red only for down moves). The lead accent drives the headline accent phrase, eyebrow, big numbers, chart lines, glows and colour blocks. The CTA button stays mint on every graphic. Don't reuse the lead accent of either of the last 2 post sets. Max two accent colours per graphic (lead + mint CTA, plus semantic red/mint for down/up numbers).
Background: horizontal lines every 80px (white 2.8%), mint glow top-right (16%), purple glow bottom-left (13%), blur 90px.

## Fonts
- Headlines + big numbers: Archivo 900, uppercase, line-height 0.92, letter-spacing -0.01em (numbers -0.04em). First line(s) text colour, last line(s) mint. One mint phrase per headline.
- Body + buttons: Inter 400 / 600, line-height 1.5. Body in muted, key phrase bold in text colour.
- Eyebrow, labels, pills, times, URL: JetBrains Mono 500/700, uppercase, letter-spacing 0.10–0.18em. Eyebrow is mint with a short dash before it.
- npm: @fontsource/archivo @fontsource/inter @fontsource/jetbrains-mono
- Min body 22px on a 1080-wide graphic; nothing important under ~40% opacity.

## Logo
- Full logo (default, footer of every graphic): project file `mintscript2048x475dark.png`. On graphics, remove its background with colour-to-alpha against #0F1014 (`c2a.py` in the playbook). Never threshold or blend-mode it.
- Mark (profile pictures / tight spaces only): project file `mintscripttwitterpfp1024.png`.
- Link-preview image: project file `ogimagev2.png`.
- Never redraw, recolour or approximate the logo. No other variants.

## Components
- Card: card bg, 1.5px line border, radius 26, deep soft shadow.
- Pill: JetBrains Mono 700 caps, radius 999, 1.5px border in its colour, no fill. mint = Live/win, amber = Today, muted = Done, red = loss.
- CTA button: mint fill, bg-coloured Inter 600 text, radius 14. Default label "Join the free Discord".
- Footer: full logo + "mintscript.io" (muted mono) left, CTA right, 1.5px line divider above.
- Sticker (classic layout only): amber fill, dark mono caps, rotated -2°, "No good setup = no message".
- Layouts: classic / day sheet / big number / chart (line or bar from sourced data) / split comparison (two halves, before vs after or coin vs coin) / explainer steps (numbered 1-2-3) / colour block (full-bleed lead-accent panel with dark text) / quote card (one big sourced stat or headline in a large card). Don't reuse a layout from the last 2 post sets, and give X, Instagram and TikTok different layouts within one set.
- TikTok motion: rotate count-up, staggered reveal, chart draw-in, word-by-word reveal of a secondary line; don't use the same fade-up every time.
- TikTok hook (added 28 Dec 2026): frame 1 already shows the full hook headline (8 words or fewer, a bold claim, surprising number or question), readable without sound. Never fade in or build the hook headline; start other motion within 0.3s.

## Sizes
| Platform | px | Format |
|---|---|---|
| X | 1200×675 layout, exported at 2× = 2400×1350 | PNG (x_2400x1350.png) |
| Instagram | 1080×1080 (rendered at 2×, Lanczos down to 1080) | PNG |
| TikTok | 1080×1920 (frames rendered at 2×, Lanczos down, x264 CRF 16) | MP4 ~9s 30fps, must say "crypto" on screen |
| X banner | 1500×500 | PNG |
TikTok safe zone: all text/logo/CTA inside x 130–950, y 250–1480; lower half stays left of x 850.

## Export quality (added 2 Dec 2026)
X re-encodes uploads as JPEG and phones display at 2×, so a 1× render looks grainy and soft on X. Never screenshot at deviceScaleFactor 1 for final files. Use the export block at the bottom of `render/render.js` unchanged: X at 2400×1350, Instagram rendered at 2160 then Lanczos to 1080, TikTok frames at 2160×3840 then Lanczos to 1080×1920 and x264 CRF 16, preset medium.

## Coin names in copy
- X copy: write cashtags, `$BTC` and `$ETH`, never "Bitcoin" or "Ether". X turns cashtags into ticker tags. Cashtags are fine on X; the no-hashtags rule still applies.
- Never write "Ether" anywhere. Use ETH.

## No sources on posts (added 6 Dec 2026)
Never put source names, "Source:"/"Sources:" lines or attributions on any graphic, on-screen text, caption, thread item or alt text. MintScript writes the content in its own words. Numbers are still checked against two sources behind the scenes, but the sources are never published.

## Don'ts
No old palette, no more than two accent colours on one graphic, no gradient text on social, no emojis on graphics, max one accent phrase per headline, shorten copy before shrinking text.

## Tokens (JSON)
```json
{
  "colors": {
    "bg": "#0B0C12", "card": "#14151D", "card2": "#191A23", "line": "#282A33",
    "text": "#F3F2F7", "muted": "#8E93A4", "mint": "#2FD98A",
    "red": "#E85A6B", "amber": "#F4A823", "purple": "#A98EFA", "blue": "#5C98F9"
  },
  "effects": {
    "lines": "horizontal, every 80px, rgba(255,255,255,0.028)",
    "glowTopRight": "rgba(47,217,138,0.16), blur 90px",
    "glowBottomLeft": "rgba(169,142,250,0.13), blur 90px"
  },
  "fonts": {
    "headline": {"family": "Archivo", "weight": 900, "transform": "uppercase", "lineHeight": 0.92, "letterSpacing": "-0.01em"},
    "body": {"family": "Inter", "weights": [400, 600], "lineHeight": 1.5},
    "label": {"family": "JetBrains Mono", "weights": [500, 700], "transform": "uppercase", "letterSpacing": "0.10em-0.18em"}
  },
  "radius": {"card": 26, "button": 14, "pill": 999},
  "border": "1.5px solid #282A33",
  "cta": {"label": "Join the free Discord", "bg": "#2FD98A", "text": "#0B0C12", "font": "Inter 600"},
  "sizes": {
    "x": [1200, 675], "instagram": [1080, 1080], "tiktok": [1080, 1920], "xBanner": [1500, 500]
  },
  "tiktokSafeZone": {"x": [130, 950], "y": [250, 1480], "lowerHalfMaxX": 850}
}
```

## Files in this repo
- `assets/mintscript2048x475dark-original.jpg` — the full logo as supplied (dark background).
- `assets/mintscript-logo-keyed.png` — the same logo with its background removed via colour-to-alpha against #0F1014 and padding cropped. Use this one on graphics.
- `assets/c2a.py` — the colour-to-alpha script that made it.
- `render/render.js` — renders X, Instagram and TikTok frames to this guide (`npm i` in `render/`, then `node render.js OUTDIR`; encode frames with ffmpeg at 30fps). Edit the copy blocks for each post.

## Voice benchmark (added 1 Jan 2027)
Talk like a trader, not a textbook: short, terse, slangy. Tone examples (the tone to hit, not lines to reuse; write fresh ones each time): "ZEC longs ate." / "Longed it. Booked it." / "Closed green. Next." / "Alert hit. Trade closed." Too corny: explainer lines like "POV: you set the stop before the entry", "Two members, one alert", "Starting 2027 in the green". Results banners carry no dates on the graphic (the caption keeps the date range the change-log requires); the fine print stays: "Not a track record. Past results don't guarantee future results."

## PnL / results post template (approved 1 Jan 2027)
Only four things: one headline, the setup card (`call.png`) overlapping the result card (`outcome.png`), the CTA "Join the Discord to find out more", and one faint fine-print line. No pills, sublines, badges or labels. Headline format: short lines in trader voice, last segment a big gradient punchline (reference: "The trade idea came in. We took it. Profit." — tone, not a line to reuse). Render with `node render/pnl-template.js trade-cards/<folder> "Line|Line|Punch." OUTDIR` (X 2400×1350 + Instagram 1080). Results posts are always Buffer drafts for Sumant's OK.
