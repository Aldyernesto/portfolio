"""Create lightweight service posters using frames from the owner's actual portfolio videos.

Usage: uv run --with pillow python scripts/create-portfolio-posters.py
Requires ffmpeg on PATH. This does not modify or remove any source videos.
"""
from pathlib import Path
import subprocess
from PIL import Image, ImageDraw, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "images"
OUT.mkdir(parents=True, exist_ok=True)
FONT_REG = Path("C:/Windows/Fonts/segoeui.ttf")
FONT_BOLD = Path("C:/Windows/Fonts/seguisb.ttf")
W, H = 1600, 720
PANEL = 570
PROJECTS = (
    ("Zam Phone Prototype 2.mp4", "poster-zam-product.webp", 12.0,
     "01 / BLENDER 3D", ("PRODUCT", "REVEAL"), "ZAM PHONE", "Modeling  /  Light  /  Motion"),
    ("Card Animation v1.mp4", "poster-card-motion.webp", 19.7,
     "02 / MOTION STUDY", ("CARD", "MOTION"), "CARD ANIMATION V1", "Materials  /  Timing  /  Detail"),
    ("Ayunta rev03.mp4", "poster-ayunta-brand.webp", 3.4,
     "03 / BRAND FILM", ("PRODUCT", "FILM"), "AYUNTA", "Composition  /  Light  /  Camera"),
)


def frame_at(video: Path, seconds: float) -> Image.Image:
    command = ["ffmpeg", "-hide_banner", "-loglevel", "error", "-ss", str(seconds),
               "-i", str(video), "-frames:v", "1", "-f", "image2pipe", "-vcodec", "mjpeg", "-"]
    result = subprocess.run(command, capture_output=True, check=True)
    from io import BytesIO
    return Image.open(BytesIO(result.stdout)).convert("RGB")


def create(spec):
    video, filename, time, eyebrow, title, credit, caption = spec
    image = frame_at(ROOT / "public" / "video" / video, time)
    image = ImageOps.fit(image, (W - PANEL, H), method=Image.Resampling.LANCZOS,
                         centering=(0.5, 0.48))
    canvas = Image.new("RGB", (W, H), "#0b0d11")
    canvas.paste(image, (PANEL, 0))
    draw = ImageDraw.Draw(canvas)
    draw.rectangle((PANEL, 0, PANEL + 1, H), fill="#31343a")
    draw.line((56, 72, 126, 72), fill="#c5ced6", width=3)
    font_small = ImageFont.truetype(str(FONT_REG), 24)
    font_title = ImageFont.truetype(str(FONT_BOLD), 91)
    font_credit = ImageFont.truetype(str(FONT_BOLD), 28)
    font_caption = ImageFont.truetype(str(FONT_REG), 23)
    draw.text((56, 97), eyebrow, font=font_small, fill="#a8b1bc")
    for idx, line in enumerate(title):
        draw.text((49, 242 + idx * 98), line, font=font_title, fill="#f3f5f6", stroke_width=0)
    draw.line((56, 561, PANEL - 56, 561), fill="#3c4149", width=1)
    draw.text((56, 588), credit, font=font_credit, fill="#f4f5f6")
    draw.text((56, 635), caption, font=font_caption, fill="#a8b1bc")
    path = OUT / filename
    canvas.save(path, "WEBP", quality=84, method=6)
    print(f"{path} | {path.stat().st_size} bytes | {canvas.width}x{canvas.height}")
    return canvas


if __name__ == "__main__":
    posters = [create(spec) for spec in PROJECTS]
    # Review-only contact sheet; does not ship with the site.
    review = Image.new("RGB", (960, 3 * 432 + 48), "#060608")
    for idx, poster in enumerate(posters):
        review.paste(poster.resize((960, 432), Image.Resampling.LANCZOS), (0, idx * 448))
    preview = ROOT / "_bmad-output" / "portfolio-posters-review.jpg"
    preview.parent.mkdir(parents=True, exist_ok=True)
    review.save(preview, quality=91)
    print(f"Review sheet: {preview}")
