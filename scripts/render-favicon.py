"""Render Aldyernesto's favicon from the site's vector monogram.
Usage: uv run --with cairosvg --with pillow python scripts/render-favicon.py
"""
from pathlib import Path
from io import BytesIO
import cairosvg
from PIL import Image

root = Path(__file__).resolve().parents[1]
svg = root / "src" / "app" / "icon.svg"
source = svg.read_bytes()

sizes = (16, 32, 48)
images = [Image.open(BytesIO(cairosvg.svg2png(bytestring=source, output_width=size, output_height=size))).convert("RGBA") for size in sizes]
images[-1].save(root / "src" / "app" / "favicon.ico", format="ICO", sizes=[(size, size) for size in sizes], append_images=images[:-1])
Image.open(BytesIO(cairosvg.svg2png(bytestring=source, output_width=512, output_height=512))).save(root / "src" / "app" / "apple-icon.png", format="PNG", optimize=True)
Image.open(BytesIO(cairosvg.svg2png(bytestring=source, output_width=512, output_height=512))).save(root / "_bmad-output" / "favicon-preview.png", format="PNG")
print("Rendered favicon.ico, apple-icon.png, favicon-preview.png")
