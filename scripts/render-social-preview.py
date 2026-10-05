"""Build 1200×630 share cards from an actual Zam Phone portfolio frame.
Usage: uv run --with pillow python scripts/render-social-preview.py
Requires ffmpeg on PATH; writes only public images, never changes the source film.
"""
from io import BytesIO
from pathlib import Path
import subprocess
from PIL import Image, ImageDraw, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parents[1]
VIDEO = ROOT / "public" / "video" / "Zam Phone Prototype 2.mp4"
OUT = ROOT / "public" / "images"
FONT = Path("C:/Windows/Fonts/seguisb.ttf")
REGULAR = Path("C:/Windows/Fonts/segoeui.ttf")
SIZE = (1200, 630)

frame = subprocess.run(
    ["ffmpeg", "-hide_banner", "-loglevel", "error", "-ss", "12", "-i", str(VIDEO),
     "-frames:v", "1", "-f", "image2pipe", "-vcodec", "mjpeg", "-"],
    check=True, capture_output=True,
).stdout
product = Image.open(BytesIO(frame)).convert("RGB")

for filename, heading, subline in (
    ("share-home.jpg", ("PRODUCTS", "IN MOTION."), "3D product films  /  Card animation"),
    ("share-work.jpg", ("THE WORK.", "UP CLOSE."), "Product reveals  /  Motion studies"),
):
    canvas = Image.new("RGB", SIZE, "#0b0d11")
    photo = ImageOps.fit(product, (650, 630), method=Image.Resampling.LANCZOS, centering=(0.52, 0.5))
    canvas.paste(photo, (550, 0))
    draw = ImageDraw.Draw(canvas)
    draw.rectangle((549, 0, 551, 630), fill="#30343a")
    draw.rounded_rectangle((52, 48, 98, 94), radius=10, fill="#f3f4f6")
    draw.text((61, 51), "A", font=ImageFont.truetype(str(FONT), 34), fill="#0b0d11")
    draw.text((115, 55), "ALDYERNESTO", font=ImageFont.truetype(str(FONT), 28), fill="#f3f4f6")
    draw.text((52, 179), "MOTION DESIGN  /  BLENDER 3D", font=ImageFont.truetype(str(REGULAR), 20), fill="#afb7c1")
    title = ImageFont.truetype(str(FONT), 76)
    for index, line in enumerate(heading):
        draw.text((46, 243 + index * 91), line, font=title, fill="#f3f4f6")
    draw.line((52, 489, 498, 489), fill="#4a5059", width=2)
    draw.text((52, 515), subline, font=ImageFont.truetype(str(REGULAR), 20), fill="#d1d6dc")
    draw.text((52, 558), "aldyernesto.my.id", font=ImageFont.truetype(str(REGULAR), 19), fill="#afb7c1")
    canvas.save(OUT / filename, "JPEG", quality=88, optimize=True, progressive=False, subsampling=0)
    print(filename, (OUT / filename).stat().st_size, canvas.size)
