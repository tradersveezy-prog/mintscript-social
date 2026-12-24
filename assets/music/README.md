# MintScript music beds

Background music for the TikTok videos. Every track here must be cleared for commercial use on a brand account with no attribution (captions can't carry credits).

| File | Mood | Use for |
|---|---|---|
| holiday_warm.m4a | warm, gentle, festive (72 bpm, epiano + bells) | holiday and seasonal posts |
| focus_lofi.m4a | calm, focused lo-fi (80 bpm, soft drums) | trading education, explainers |
| reflective_pad.m4a | steady, thoughtful (90 bpm, pads + sparse piano) | market data, weekly outlook/recap, news, calendar |
| drive_promo.m4a | confident, forward (108 bpm, plucked arps, four-on-floor) | promo sets, product posts |

The four tracks above are original, composed in code by `compose.py` (MintScript owns them; no licence or attribution needed). Rebuild with `python3 compose.py OUTDIR`, then encode to AAC 192k.

Adding tracks: drop an audio file here and add a row to the table with its mood, what it suits and its licence. Only add tracks you've confirmed are free for commercial use with no attribution and are NOT marked "Content ID registered" (those get claimed or muted on TikTok). Many Pixabay tracks are Content ID registered, and Pixabay downloads sit behind a browser check the scheduled runs can't pass, so Pixabay tracks have to be downloaded by hand.

Mixing (scheduled tasks): pick the track whose mood fits the post, don't use the same track as the previous TikTok when another one fits, and mix it as the video's only audio:
ffmpeg -i silent.mp4 -i TRACK -map 0:v -map 1:a -c:v copy -af "loudnorm=I=-16:TP=-1.5:LRA=11,afade=t=in:d=0.3,afade=t=out:st=<duration-0.9>:d=0.9" -c:a aac -b:a 192k -ar 44100 -t <duration> -movflags +faststart tiktok_1080x1920.mp4
