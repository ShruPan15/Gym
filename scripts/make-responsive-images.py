"""Creates 480px-wide WebP variants for responsive srcset and writes the width manifest.

Run after adding or replacing images in public/images:  python3 scripts/make-responsive-images.py
"""
import json, os
from PIL import Image

ROOT = os.path.join(os.path.dirname(__file__), "..")
IMG = os.path.join(ROOT, "public", "images")
widths = {}
for name in sorted(os.listdir(IMG)):
    if not name.endswith(".webp") or name.endswith("-480.webp"):
        continue
    path = os.path.join(IMG, name)
    im = Image.open(path)
    widths[name] = im.width
    if im.width > 560:
        small = im.convert("RGB").resize((480, round(im.height * 480 / im.width)), Image.LANCZOS)
        small.save(path.replace(".webp", "-480.webp"), "WEBP", quality=78, method=6)
with open(os.path.join(ROOT, "src", "config", "imageWidths.json"), "w") as f:
    json.dump(widths, f, indent=0, sort_keys=True)
print(f"{len(widths)} images, {sum(1 for w in widths.values() if w > 560)} small variants")
