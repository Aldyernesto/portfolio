"""Render 1200×630 previews with a central, text-free WhatsApp square crop.
Usage: uv run --with pillow python scripts/render-social-preview.py
Only portfolio footage is used; source videos are never modified.
"""
from io import BytesIO
from pathlib import Path
import subprocess
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "images"
SIZE = (1200, 630)
SQUARE = (285, 0, 915, 630)  # WhatsApp's central square thumbnail at 1200×630

for video, second, filename in (
    ("Zam Phone Prototype 2.mp4", "12", "share-home-v2.jpg"),
    ("Zam Phone Prototype 2.mp4", "12", "share-work-v2.jpg"),
):
    frame = subprocess.run(
        ["ffmpeg", "-hide_banner", "-loglevel", "error", "-ss", second,
         "-i", str(ROOT / "public" / "video" / video), "-frames:v", "1",
         "-f", "image2pipe", "-vcodec", "mjpeg", "-"],
        check=True, capture_output=True,
    ).stdout
    source = Image.open(BytesIO(frame)).convert("RGB")
    canvas = ImageOps.fit(source, SIZE, method=Image.Resampling.LANCZOS,
                          centering=(0.5, 0.5))
    # Keep the product centered. No typography is baked into the image:
    # WhatsApp's square crop stays legible instead of slicing words.
    path = OUT / filename
    canvas.save(path, "JPEG", quality=88, optimize=True, progressive=False)
    thumb = canvas.crop(SQUARE).resize((92, 92), Image.Resampling.LANCZOS)
    thumb.save(OUT / filename.replace(".jpg", "-square-check.jpg"), quality=90)
    print(filename, path.stat().st_size, canvas.size)
