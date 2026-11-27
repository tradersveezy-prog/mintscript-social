"""Colour-to-alpha for the MintScript logo (GIMP-style), per claude/brand-guide.md.

Usage: python3 c2a.py IN_IMAGE OUT_PNG [hex_bg=0F1014]
Removes the background colour without thresholding, then crops transparent padding.
"""
import sys
import numpy as np
from PIL import Image

src, dst = sys.argv[1], sys.argv[2]
hexbg = sys.argv[3] if len(sys.argv) > 3 else "0F1014"
b = np.array([int(hexbg[i:i + 2], 16) for i in (0, 2, 4)], float)

im = np.asarray(Image.open(src).convert("RGB")).astype(float)
a = np.where(im > b, (im - b) / (255 - b), np.where(im < b, (b - im) / b, 0)).max(axis=2)
a = np.clip(a, 0, 1)
safe = np.where(a[..., None] > 0, a[..., None], 1)
rgb = np.clip((im - b) / safe + b, 0, 255)
out = Image.fromarray(np.dstack([rgb, a * 255]).astype(np.uint8), "RGBA")
bbox = out.split()[3].point(lambda v: 255 if v > 12 else 0).getbbox()
out.crop(bbox).save(dst)
print("saved", dst, out.crop(bbox).size)
