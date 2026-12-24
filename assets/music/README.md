# MintScript music beds

Background music for the TikTok videos. Every track here must be cleared for commercial use on a brand account with no attribution, because captions can't carry credits.

## How the scheduled runs pick a track
1. Work out the post's mood from its topic (table below).
2. Pick a track from that mood group. Don't use any track that ran under one of the last 3 TikToks (the music line in each recent copy.md says which), so the library rotates.
3. Mix it as the video's only audio with the command at the bottom. Name the track (file name) in copy.md.
4. Never put a track name or an artist name into a caption, title or on-screen text. Some file names mention artists ("… type"); those are just the library's titles.

## Tracks

### Calm / focused: trading education, explainers
| File | Notes |
|---|---|
| mixkit-beautiful-dream-493.m4a | soft, slow (~72 bpm) |
| mixkit-molly-hip-hop-beat-260.m4a | mellow hip-hop (~74 bpm) |
| mixkit-lord-knows-293.m4a | laid-back (~86 bpm) |
| mixkit-sweet-september-282.m4a | warm, half-time feel |
| mixkit-torey-304.m4a | chill, low-key |
| focus_lofi.m4a | original lo-fi (80 bpm) |

### Steady / thoughtful: market data, weekly outlook or recap, altcoin spotlight, news, calendar
| File | Notes |
|---|---|
| mixkit-hip-hop-02-738.m4a | steady hip-hop (~96 bpm) |
| mixkit-waka-floka-type-364.m4a | heavier beat (~86 bpm) |
| mixkit-g-eazy-nba-type-403.m4a | dark, steady |
| mixkit-cbpd-400.m4a | tense, driving |
| mixkit-deep-urban-623.m4a | deep house groove (~123 bpm) |
| reflective_pad.m4a | original pads + piano (90 bpm) |

### Confident / forward: promo sets, product posts
| File | Notes |
|---|---|
| mixkit-driving-ambition-32.m4a | uplifting, driving (~99 bpm) |
| mixkit-tech-house-vibes-130.m4a | tech house (~123 bpm) |
| mixkit-gimme-that-groove-872.m4a | funky groove (~112 bpm) |
| mixkit-cat-walk-371.m4a | stylish, upbeat (~129 bpm) |
| mixkit-need-for-speed-369.m4a | bright, fast |
| mixkit-basketball-training-349.m4a | bright, energetic |
| drive_promo.m4a | original plucked arps (108 bpm) |

### High energy: only for a big market move or breaking news; otherwise skip
| File | Notes |
|---|---|
| mixkit-trap-305.m4a | trap |
| mixkit-head-bang-357.m4a | hard-hitting |
| mixkit-arab-nights-460.m4a | dramatic, Middle Eastern scale |

### Seasonal
| File | Notes |
|---|---|
| holiday_warm.m4a | original, warm and festive (72 bpm) |

Moods for the Mixkit tracks were estimated from their titles, tempo and tone. Move any track to another group if it doesn't fit.

## Licences
- **mixkit-\*.m4a** (supplied by Sumant, 24 Dec 2026): Mixkit Free License. It allows commercial projects including social media marketing and online ads, with no attribution required. Items can't be resold or redistributed on their own. Each file here is a 40-second excerpt of the original, starting just before its fullest section; the full originals stay with Sumant.
- **holiday_warm, focus_lofi, reflective_pad, drive_promo**: original tracks composed in code by `compose.py`. MintScript owns them, so no licence or attribution is needed. Rebuild with `python3 compose.py OUTDIR`, then encode to AAC 192k.

## Adding tracks
Drop a file here and add a row to the right mood group, with a licence line above. Only add tracks you've confirmed are free for commercial use with no attribution, and that are NOT marked "Content ID registered" (those get claimed or muted on TikTok). Pixabay downloads sit behind a browser check the scheduled runs can't pass, so Pixabay tracks have to be downloaded by hand.

## Mixing command (scheduled tasks)
Start 1 second into the file. The excerpts are already cut to their fullest section, and the originals start at 0 anyway.

ffmpeg -i silent.mp4 -ss 1 -i TRACK -map 0:v -map 1:a -c:v copy -af "loudnorm=I=-16:TP=-1.5:LRA=11,afade=t=in:d=0.3,afade=t=out:st=<duration-0.9>:d=0.9" -c:a aac -b:a 192k -ar 44100 -t <duration> -movflags +faststart tiktok_1080x1920.mp4

Then check with ffprobe that the file has one video and one audio stream of the right duration.
