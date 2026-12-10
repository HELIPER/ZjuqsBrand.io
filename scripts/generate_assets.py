"""Generate the local editorial artwork used by the QINGSU showcase.

The hero and department photographs are supplied project photography and live
in assets/brand/ and assets/departments/. This script intentionally does not
overwrite them; it only rebuilds the poster, social, merch, inspiration and
brand-archive artwork.

To regenerate the old abstract department placeholders as well, call
hero() and department_cards() directly from a Python shell.
"""

from __future__ import annotations

import math
import random
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / "assets"

FONT_CN = "C:/Windows/Fonts/msyh.ttc"
FONT_CN_BOLD = "C:/Windows/Fonts/msyhbd.ttc"
FONT_SERIF = "C:/Windows/Fonts/simsun.ttc"
FONT_SERIF_EN = "C:/Windows/Fonts/georgia.ttf"
FONT_SANS = "C:/Windows/Fonts/arial.ttf"
FONT_SANS_BOLD = "C:/Windows/Fonts/arialbd.ttf"
FONT_COND = "C:/Windows/Fonts/bahnschrift.ttf"

INK = "#0a0d0c"
CREAM = "#eeeade"
LIME = "#d8ff63"
CORAL = "#f26a3d"
TEAL = "#8fd8cf"
BLUE = "#4b6bfb"


def font(path: str, size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(path, size)


def vgrad(w: int, h: int, stops: list[tuple[float, str]]) -> Image.Image:
    ys = np.linspace(0, 1, h)
    positions = np.array([s[0] for s in stops], dtype=float)
    colors = np.array([hex_rgb(s[1]) for s in stops], dtype=float)
    out = np.zeros((h, 3), dtype=float)
    for c in range(3):
        out[:, c] = np.interp(ys, positions, colors[:, c])
    arr = np.repeat(out[:, None, :], w, axis=1).astype(np.uint8)
    return Image.fromarray(arr, "RGB")


def hgrad(w: int, h: int, stops: list[tuple[float, str]]) -> Image.Image:
    xs = np.linspace(0, 1, w)
    positions = np.array([s[0] for s in stops], dtype=float)
    colors = np.array([hex_rgb(s[1]) for s in stops], dtype=float)
    out = np.zeros((w, 3), dtype=float)
    for c in range(3):
        out[:, c] = np.interp(xs, positions, colors[:, c])
    arr = np.repeat(out[None, :, :], h, axis=0).astype(np.uint8)
    return Image.fromarray(arr, "RGB")


def hex_rgb(value: str) -> tuple[int, int, int]:
    value = value.lstrip("#")
    return tuple(int(value[i : i + 2], 16) for i in (0, 2, 4))


def glow(img: Image.Image, center: tuple[float, float], radius: float, color: str, opacity: float = 0.8, blur: int = 80) -> None:
    w, h = img.size
    layer = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    draw = ImageDraw.Draw(layer)
    cx, cy = center
    draw.ellipse((cx - radius, cy - radius, cx + radius, cy + radius), fill=(*hex_rgb(color), int(255 * opacity)))
    layer = layer.filter(ImageFilter.GaussianBlur(blur))
    img.alpha_composite(layer) if img.mode == "RGBA" else img.paste(Image.alpha_composite(img.convert("RGBA"), layer).convert("RGB"), (0, 0))


def grain(img: Image.Image, amount: int = 9) -> Image.Image:
    arr = np.asarray(img.convert("RGB")).astype(np.int16)
    rng = np.random.default_rng(7)
    noise = rng.normal(0, amount, arr.shape[:2])[:, :, None]
    arr = np.clip(arr + noise, 0, 255).astype(np.uint8)
    return Image.fromarray(arr, "RGB")


def noise_alpha(w: int, h: int, alpha: int = 34) -> Image.Image:
    rng = np.random.default_rng(11)
    arr = rng.integers(0, 256, (h, w, 4), dtype=np.uint8)
    arr[:, :, 3] = np.clip(arr[:, :, 3], 0, alpha)
    return Image.fromarray(arr, "RGBA")


def tracked(draw: ImageDraw.ImageDraw, xy: tuple[float, float], text: str, fnt: ImageFont.FreeTypeFont, fill: str, tracking: int = 6, anchor: str = "la") -> None:
    x, y = xy
    for ch in text:
        draw.text((x, y), ch, font=fnt, fill=fill, anchor=anchor)
        x += draw.textlength(ch, font=fnt) + tracking


def multiline(draw: ImageDraw.ImageDraw, xy: tuple[float, float], text: str, fnt: ImageFont.FreeTypeFont, fill: str, spacing: int = 18, anchor: str = "la") -> None:
    draw.multiline_text(xy, text, font=fnt, fill=fill, spacing=spacing, anchor=anchor)


def topo_lines(img: Image.Image, top: int, bottom: int, color: str, alpha: int = 32, step: int = 46) -> None:
    w, h = img.size
    layer = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    draw = ImageDraw.Draw(layer)
    rng = random.Random(4)
    for idx, y0 in enumerate(range(top, bottom, step)):
        pts = []
        amp = rng.randint(8, 24)
        phase = rng.random() * math.tau
        for x in range(-20, w + 21, 12):
            y = y0 + math.sin(x / rng.randint(95, 180) + phase) * amp
            pts.append((x, y))
        draw.line(pts, fill=(*hex_rgb(color), alpha), width=1)
    img.alpha_composite(layer) if img.mode == "RGBA" else img.paste(Image.alpha_composite(img.convert("RGBA"), layer).convert("RGB"), (0, 0))


def finish(img: Image.Image, path: Path, q: int = 84) -> None:
    img = grain(img.convert("RGB"), 7)
    path.parent.mkdir(parents=True, exist_ok=True)
    if path.suffix.lower() == ".webp":
        img.save(path, "WEBP", quality=q, method=6)
    else:
        img.save(path, "JPEG", quality=q, optimize=True, progressive=True)
    print(f"  {path.relative_to(ROOT)}")


def hero() -> None:
    w, h = 1920, 1280
    img = vgrad(w, h, [(0, "#122628"), (0.35, "#0d1b1d"), (0.7, "#091011"), (1, "#050807")]).convert("RGBA")
    glow(img, (w * 0.72, h * 0.18), 330, "#cfe9a1", 0.42, 130)
    glow(img, (w * 0.28, h * 0.55), 500, "#2d6f68", 0.20, 160)

    # Distant snow-lit ridges.
    layers = [
        (0.47, "#334a46", 95, 0.32),
        (0.55, "#263b38", 125, 0.46),
        (0.64, "#192b29", 155, 0.58),
        (0.74, "#101d1b", 175, 0.7),
    ]
    for idx, (base, color, amp, alpha) in enumerate(layers):
        poly = []
        seed = 14 + idx * 9
        rng = random.Random(seed)
        for x in range(-100, w + 160, 90):
            y = base * h - abs(math.sin(x / (230 + idx * 40) + idx)) * amp - rng.random() * 55
            poly.append((x, y))
        poly += [(w + 100, h), (-100, h)]
        layer = Image.new("RGBA", (w, h), (0, 0, 0, 0))
        ImageDraw.Draw(layer).polygon(poly, fill=(*hex_rgb(color), int(255 * alpha)))
        img.alpha_composite(layer)
        if idx == 0:
            # A thin pale crest.
            crest = poly[: len(poly) - 2]
            crest_layer = Image.new("RGBA", (w, h), (0, 0, 0, 0))
            ImageDraw.Draw(crest_layer).line(crest, fill=(214, 237, 227, 70), width=2)
            img.alpha_composite(crest_layer.filter(ImageFilter.GaussianBlur(1.2)))

    # Fog bands.
    for cy, alpha in ((h * 0.57, 80), (h * 0.69, 95), (h * 0.82, 70)):
        fog = Image.new("RGBA", (w, h), (0, 0, 0, 0))
        d = ImageDraw.Draw(fog)
        d.rectangle((-100, cy - 48, w + 100, cy + 42), fill=(190, 220, 210, alpha))
        img.alpha_composite(fog.filter(ImageFilter.GaussianBlur(55)))

    # Glacial river.
    river = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(river)
    left, right = [], []
    for y in range(int(h * 0.58), h + 30, 10):
        t = (y - h * 0.58) / (h * 0.47)
        cx = w * 0.55 + math.sin(t * 5.4 + 0.8) * 48 * t + t * 110
        width = 8 + 90 * (max(t, 0) ** 1.8)
        left.append((int(cx - width / 2), int(y)))
        right.append((int(cx + width / 2), int(y)))
    d.polygon(left + right[::-1], fill=(154, 217, 207, 166))
    d.line(left, fill=(215, 244, 234, 165), width=2)
    d.line(right, fill=(215, 244, 234, 110), width=2)
    img.alpha_composite(river.filter(ImageFilter.GaussianBlur(1.4)))

    topo_lines(img, int(h * 0.5), h, "#b8d6cb", 28, 42)
    img.alpha_composite(noise_alpha(w, h, 22))
    # Vignette.
    vig = Image.new("L", (w, h), 0)
    vd = ImageDraw.Draw(vig)
    vd.ellipse((-w * 0.2, -h * 0.25, w * 1.2, h * 1.2), fill=255)
    vig = vig.filter(ImageFilter.GaussianBlur(220))
    dark = Image.new("RGBA", (w, h), (0, 0, 0, 165))
    dark.putalpha(Image.eval(vig, lambda p: 165 - int(p * 0.65)))
    img.alpha_composite(dark)
    finish(img, ASSETS / "brand" / "hero.webp", 90)


def department_cards() -> None:
    w, h = 1100, 1375

    # 01 photography: aperture / lens abstraction.
    img = vgrad(w, h, [(0, "#18120c"), (0.48, "#3d2b16"), (1, "#0c0d0d")]).convert("RGBA")
    glow(img, (w * 0.58, h * 0.46), 300, "#e6a84d", 0.38, 170)
    d = ImageDraw.Draw(img)
    cx, cy = w * 0.55, h * 0.45
    for r, alpha in ((320, 55), (285, 85), (245, 130), (205, 70), (165, 220)):
        d.ellipse((cx - r, cy - r, cx + r, cy + r), outline=(*hex_rgb("#e9c78f"), alpha), width=3 if r > 200 else 2)
    # Aperture blades.
    for i in range(7):
        a1 = math.tau * i / 7
        a2 = a1 + math.tau / 7
        r = 150
        p1 = (cx + math.cos(a1) * r, cy + math.sin(a1) * r)
        p2 = (cx + math.cos(a2) * r, cy + math.sin(a2) * r)
        p3 = (cx + math.cos(a2) * r * 0.58, cy + math.sin(a2) * r * 0.58)
        p4 = (cx + math.cos(a1) * r * 0.58, cy + math.sin(a1) * r * 0.58)
        d.polygon([p1, p2, p3, p4], fill=(*hex_rgb("#0b1112"), 180), outline=(*hex_rgb("#d4a65c"), 85))
    d.ellipse((cx - 28, cy - 28, cx + 28, cy + 28), fill=(*hex_rgb("#d8ff63"), 210))
    # Film edge markings.
    d.rectangle((0, 0, w, 58), fill=(*hex_rgb("#090b0b"), 235))
    for x in range(20, w, 46):
        d.rectangle((x, 18, x + 22, 38), outline=(*hex_rgb("#8d7d62"), 120), width=1)
    tracked(d, (44, h - 90), "PHOTOGRAPHY", font(FONT_COND, 28), "#d8c9ac", 8)
    tracked(d, (44, h - 54), "LIGHT / MEMORY / FIELD", font(FONT_COND, 14), "#907e62", 5)
    d.text((w - 54, h - 92), "01", font=font(FONT_SERIF_EN, 100), fill=(*hex_rgb("#d8c9ac"), 60), anchor="ra")
    topo_lines(img, 650, h, "#d8c9ac", 20, 55)
    img.alpha_composite(noise_alpha(w, h, 26))
    finish(img, ASSETS / "departments" / "photography.webp")

    # 02 social: stacked feed cards / signal.
    img = vgrad(w, h, [(0, "#07182e"), (0.55, "#0b2b4c"), (1, "#07111d")]).convert("RGBA")
    glow(img, (w * 0.25, h * 0.2), 300, "#3b89ff", 0.35, 150)
    d = ImageDraw.Draw(img)
    d.text((w * 0.44, h * 0.34), "@", font=font(FONT_SERIF_EN, 820), fill=(*hex_rgb("#8fc8ff"), 24), anchor="mm")
    # Rotated card stack, layered manually.
    cards = [(-12, 180, 130, "#d8ff63", 245), (8, 250, 245, "#f0eee6", 235), (-4, 310, 360, "#0e1c2b", 245)]
    for angle, x, y, color, alpha in cards:
        card = Image.new("RGBA", (620, 370), (0, 0, 0, 0))
        cd = ImageDraw.Draw(card)
        cd.rounded_rectangle((0, 0, 620, 370), radius=34, fill=(*hex_rgb(color), alpha), outline=(255, 255, 255, 60), width=2)
        if color == "#0e1c2b":
            cd.rounded_rectangle((36, 34, 110, 108), radius=37, fill=(*hex_rgb("#f26a3d"), 220))
            cd.text((134, 42), "QINGSU / SIGNAL", font=font(FONT_COND, 32), fill="#f0eee6")
            cd.text((134, 82), "Field note 024", font=font(FONT_CN, 24), fill=(*hex_rgb("#9ab6cc"), 230))
            cd.text((36, 150), "把复杂的想法，\n说成一句让人停下来的话。", font=font(FONT_CN_BOLD, 44), fill="#f0eee6", spacing=18)
        elif color == "#d8ff63":
            cd.text((42, 38), "WEEK 49", font=font(FONT_COND, 30), fill="#0a0d0c")
            cd.text((42, 110), "03", font=font(FONT_SERIF_EN, 180), fill="#0a0d0c")
            cd.text((300, 150), "个值得\n被讨论的\n选题", font=font(FONT_CN_BOLD, 40), fill="#0a0d0c", spacing=10)
        else:
            cd.text((42, 34), "DRAFT / 03", font=font(FONT_COND, 28), fill="#0a0d0c")
            cd.line((42, 92, 578, 92), fill=(10, 13, 12, 80), width=2)
            cd.text((42, 128), "内容不是填充。\n它是一次注意力的邀请。", font=font(FONT_CN, 40), fill="#0a0d0c", spacing=16)
        card = card.rotate(angle, expand=True, resample=Image.Resampling.BICUBIC)
        img.alpha_composite(card, (x, y))
    tracked(d, (42, h - 96), "SOCIAL / EDITORIAL", font(FONT_COND, 26), "#b8d6ef", 7)
    d.text((w - 48, h - 98), "02", font=font(FONT_SERIF_EN, 100), fill=(*hex_rgb("#b8d6ef"), 60), anchor="ra")
    img.alpha_composite(noise_alpha(w, h, 24))
    finish(img, ASSETS / "departments" / "social.webp")

    # 03 poster: type collage.
    img = vgrad(w, h, [(0, "#a92f1a"), (0.55, "#df5a30"), (1, "#7d1d10")]).convert("RGBA")
    glow(img, (w * 0.3, h * 0.3), 350, "#ffb05c", 0.3, 160)
    d = ImageDraw.Draw(img)
    d.rectangle((0, 0, w, 64), fill=(*hex_rgb("#0b0d0c"), 240))
    d.text((w * 0.08, h * 0.16), "造", font=font(FONT_SERIF, 500), fill=(*hex_rgb("#f0eadb"), 235))
    d.text((w * 0.42, h * 0.28), "POSTER", font=font(FONT_COND, 150), fill=(*hex_rgb("#0b0d0c"), 230))
    d.rounded_rectangle((w * 0.08, h * 0.66, w * 0.74, h * 0.78), radius=6, fill=(*hex_rgb("#f0eadb"), 230))
    d.text((w * 0.11, h * 0.69), "一张海报，应该先于语言抵达。", font=font(FONT_CN_BOLD, 30), fill="#0b0d0c")
    # Halftone sun.
    for gy in range(12):
        for gx in range(12):
            r = 2 + (gx + gy) * 0.6
            x = w * 0.76 + gx * 18
            y = h * 0.12 + gy * 18
            d.ellipse((x - r, y - r, x + r, y + r), fill=(*hex_rgb("#0b0d0c"), 160))
    d.line((w * 0.85, h * 0.58, w * 1.02, h * 0.86), fill=(*hex_rgb("#d8ff63"), 220), width=20)
    tracked(d, (42, h - 92), "POSTER / TYPOGRAPHY", font(FONT_COND, 25), "#f0eadb", 7)
    d.text((w - 48, h - 100), "03", font=font(FONT_SERIF_EN, 100), fill=(*hex_rgb("#f0eadb"), 55), anchor="ra")
    img.alpha_composite(noise_alpha(w, h, 30))
    finish(img, ASSETS / "departments" / "poster.webp")

    # 04 internal: orbit / team constellation.
    img = vgrad(w, h, [(0, "#0b100c"), (0.5, "#1d2a1b"), (1, "#080b08")]).convert("RGBA")
    glow(img, (w * 0.55, h * 0.42), 360, "#b7d66a", 0.2, 190)
    d = ImageDraw.Draw(img)
    cx, cy = w * 0.52, h * 0.42
    for r, alpha, width in ((340, 38, 1), (270, 60, 2), (200, 85, 1), (135, 95, 2)):
        d.ellipse((cx - r, cy - r, cx + r, cy + r), outline=(*hex_rgb("#d8ff63"), alpha), width=width)
    # Orbiting team dots.
    rng = random.Random(8)
    for i in range(26):
        angle = rng.random() * math.tau
        radius = rng.choice([135, 200, 270, 340])
        x = cx + math.cos(angle) * radius
        y = cy + math.sin(angle) * radius * 0.68
        rr = rng.randint(3, 7)
        d.ellipse((x - rr, y - rr, x + rr, y + rr), fill=(*hex_rgb("#d8ff63"), rng.randint(120, 245)))
    d.ellipse((cx - 34, cy - 34, cx + 34, cy + 34), fill="#d8ff63")
    d.text((cx, cy + 2), "04", font=font(FONT_COND, 28), fill="#0a0d0c", anchor="mm")
    d.text((w * 0.08, h * 0.72), "内建", font=font(FONT_SERIF, 210), fill=(*hex_rgb("#eeeade"), 220))
    tracked(d, (44, h - 92), "INSIDE / CULTURE / CARE", font(FONT_COND, 24), "#c7d2b9", 6)
    d.text((w - 48, h - 100), "04", font=font(FONT_SERIF_EN, 100), fill=(*hex_rgb("#c7d2b9"), 50), anchor="ra")
    topo_lines(img, 0, h, "#d8ff63", 12, 65)
    img.alpha_composite(noise_alpha(w, h, 22))
    finish(img, ASSETS / "departments" / "internal.webp")


def poster_assets() -> None:
    w, h = 1200, 1600

    # 山海之间
    img = vgrad(w, h, [(0, "#0b2b2a"), (0.55, "#15433e"), (1, "#071615")]).convert("RGBA")
    topo_lines(img, 500, h, "#b9ddd1", 34, 38)
    glow(img, (850, 330), 250, "#d8ff63", 0.35, 120)
    d = ImageDraw.Draw(img)
    d.text((96, 180), "山海", font=font(FONT_SERIF, 280), fill="#eeeade")
    d.text((96, 470), "之间", font=font(FONT_SERIF, 280), fill="#eeeade")
    d.ellipse((930, 730, 1040, 840), fill="#d8ff63")
    d.line((96, 850, 1100, 850), fill=(238, 234, 222, 90), width=2)
    d.text((96, 900), "BETWEEN MOUNTAINS\nAND THE SEA", font=font(FONT_COND, 58), fill="#c9ded6", spacing=8)
    d.text((96, h - 160), "QINGSU BRAND CAMPAIGN / 2026", font=font(FONT_COND, 24), fill=(*hex_rgb("#eeeade"), 170))
    d.text((w - 96, h - 160), "01 / 06", font=font(FONT_COND, 24), fill=(*hex_rgb("#eeeade"), 170), anchor="ra")
    img.alpha_composite(noise_alpha(w, h, 28))
    finish(img, ASSETS / "materials" / "poster-mountains.webp")

    # NOISE
    img = hgrad(w, h, [(0, "#d8ff63"), (1, "#b9e53c")]).convert("RGBA")
    d = ImageDraw.Draw(img)
    d.rectangle((0, 0, w, 120), fill="#0a0d0c")
    tracked(d, (60, 42), "QINGSU TYPE SERIES / 2026", font(FONT_COND, 28), "#d8ff63", 8)
    d.text((60, 230), "NOISE", font=font(FONT_COND, 310), fill="#0a0d0c")
    d.text((60, 570), "噪\n音", font=font(FONT_SERIF, 280), fill="#0a0d0c", spacing=4)
    for gy in range(26):
        for gx in range(34):
            r = 1 + (gx * 0.17 + gy * 0.1)
            x = 70 + gx * 32
            y = 1060 + gy * 17
            d.ellipse((x - r, y - r, x + r, y + r), fill=(*hex_rgb("#0a0d0c"), 135))
    d.rectangle((0, h - 90, w, h), fill="#0a0d0c")
    d.text((60, h - 65), "SIGNAL OVER NOISE — VOL. 03", font=font(FONT_COND, 26), fill="#d8ff63")
    img.alpha_composite(noise_alpha(w, h, 32))
    finish(img, ASSETS / "materials" / "poster-noise.webp")

    # 留白
    img = Image.new("RGBA", (w, h), (*hex_rgb("#eeeade"), 255))
    d = ImageDraw.Draw(img)
    d.text((120, 150), "留\n白", font=font(FONT_SERIF, 380), fill="#111410", spacing=0)
    d.ellipse((900, 170, 1010, 280), fill="#e0482e")
    d.line((120, 1140, 1080, 1140), fill=(17, 20, 16, 85), width=2)
    d.line((120, 1180, 420, 1180), fill=(17, 20, 16, 85), width=2)
    d.text((120, 1225), "让没有被说出的部分，也成为内容。", font=font(FONT_CN, 42), fill="#313832")
    d.text((120, 1310), "EMPTY SPACE AS A FORM OF SPEECH", font=font(FONT_COND, 28), fill="#6e756a")
    d.text((120, h - 120), "QINGSU / POSTER 02", font=font(FONT_COND, 24), fill="#6e756a")
    d.text((w - 120, h - 120), "2026", font=font(FONT_SERIF_EN, 28), fill="#6e756a", anchor="ra")
    img.alpha_composite(noise_alpha(w, h, 24))
    finish(img, ASSETS / "materials" / "poster-space.webp")

    # 迁徙
    img = vgrad(w, h, [(0, "#c94d28"), (0.6, "#e37747"), (1, "#8a2d17")]).convert("RGBA")
    d = ImageDraw.Draw(img)
    for i in range(9):
        bbox = (-200 + i * 105, 220 + i * 18, 1500 - i * 20, 1180 - i * 26)
        d.arc(bbox, 200, 340, fill=(*hex_rgb("#f0e7d6"), 80), width=4)
    d.text((80, 470), "迁\n徙", font=font(FONT_SERIF, 290), fill="#f0e7d6")
    d.rectangle((0, 1260, w, 1410), fill="#111410")
    d.text((80, 1295), "MIGRATION IS A FORM OF ATTENTION", font=font(FONT_COND, 36), fill="#f0e7d6")
    d.text((80, 1352), "QINGSU FIELD STUDIES / 2025", font=font(FONT_COND, 22), fill="#a7b39f")
    d.text((w - 80, 1295), "04", font=font(FONT_SERIF_EN, 74), fill="#d8ff63", anchor="ra")
    img.alpha_composite(noise_alpha(w, h, 30))
    finish(img, ASSETS / "materials" / "poster-migration.webp")

    # 新声
    img = vgrad(w, h, [(0, "#0b1230"), (0.55, "#29144d"), (1, "#09101f")]).convert("RGBA")
    glow(img, (w * 0.3, h * 0.35), 360, "#ff5d8f", 0.36, 170)
    glow(img, (w * 0.75, h * 0.55), 300, "#57d6e8", 0.3, 160)
    d = ImageDraw.Draw(img)
    for i in range(70):
        y = 600 + i * 11
        d.arc((60 - i * 3, y - 300, w - 60 + i * 2, y + 380), 190, 350, fill=(*hex_rgb("#e7d9ff"), 22), width=2)
    d.text((80, 330), "新", font=font(FONT_SERIF, 360), fill="#f4efff")
    d.text((80, 690), "声", font=font(FONT_SERIF, 360), fill="#f4efff")
    d.text((80, 1180), "A NEW VOICE FOR A NEW SEASON", font=font(FONT_COND, 38), fill="#b9ace0")
    d.text((80, h - 130), "QINGSU / SOUND & IDENTITY", font=font(FONT_COND, 24), fill="#716796")
    d.text((w - 80, h - 140), "05", font=font(FONT_SERIF_EN, 100), fill=(*hex_rgb("#f4efff"), 45), anchor="ra")
    img.alpha_composite(noise_alpha(w, h, 30))
    finish(img, ASSETS / "materials" / "poster-voice.webp")

    # 日常史诗
    img = Image.new("RGBA", (w, h), (*hex_rgb("#e8e2d4"), 255))
    d = ImageDraw.Draw(img)
    d.text((76, 78), "日常", font=font(FONT_SERIF, 190), fill="#111410")
    d.text((76, 278), "史诗", font=font(FONT_SERIF, 190), fill="#111410")
    # Collage blocks.
    blocks = [
        (76, 590, 520, 930, "#1a3b37", "#8fd8cf"),
        (548, 590, 1124, 780, "#c6502b", "#f0e7d6"),
        (548, 804, 820, 1110, "#111410", "#d8ff63"),
        (844, 804, 1124, 1110, "#d8ff63", "#111410"),
    ]
    for x1, y1, x2, y2, bg, fg in blocks:
        d.rectangle((x1, y1, x2, y2), fill=bg)
        if bg == "#1a3b37":
            for i in range(8):
                d.arc((x1 + 20, y1 + 40 + i * 28, x2 - 20, y2 - 20 + i * 8), 180, 350, fill=(*hex_rgb(fg), 90), width=2)
        elif bg == "#c6502b":
            d.ellipse((x1 + 250, y1 + 55, x1 + 360, y1 + 165), fill=fg)
        elif bg == "#111410":
            d.text((x1 + 34, y1 + 36), "01", font=font(FONT_SERIF_EN, 120), fill=fg)
        else:
            d.text((x1 + 34, y1 + 34), "日\n常", font=font(FONT_SERIF, 100), fill=fg, spacing=0)
    d.text((76, h - 160), "AN EPIC MADE OF ORDINARY DAYS", font=font(FONT_COND, 32), fill="#5b6158")
    d.text((w - 76, h - 160), "QINGSU / 2024", font=font(FONT_COND, 24), fill="#5b6158", anchor="ra")
    img.alpha_composite(noise_alpha(w, h, 26))
    finish(img, ASSETS / "materials" / "poster-epic.webp")


def social_assets() -> None:
    # A square quote card.
    img = vgrad(1080, 1080, [(0, "#0b2b4c"), (1, "#071321")]).convert("RGBA")
    glow(img, (860, 180), 300, "#4b6bfb", 0.4, 130)
    d = ImageDraw.Draw(img)
    d.rounded_rectangle((70, 70, 1010, 1010), radius=36, outline=(255, 255, 255, 45), width=2)
    d.text((110, 150), "QINGSU / SIGNAL", font=font(FONT_COND, 30), fill="#9db9d3")
    d.text((110, 310), "“", font=font(FONT_SERIF_EN, 280), fill="#d8ff63")
    d.text((170, 430), "内容不是填充，\n是注意力的邀请。", font=font(FONT_CN_BOLD, 66), fill="#f0eee6", spacing=24)
    d.line((110, 810, 970, 810), fill=(255, 255, 255, 45), width=2)
    d.text((110, 858), "FIELD NOTE 024", font=font(FONT_COND, 26), fill="#9db9d3")
    d.text((970, 858), "2026.12.08", font=font(FONT_COND, 26), fill="#9db9d3", anchor="ra")
    img.alpha_composite(noise_alpha(1080, 1080, 24))
    finish(img, ASSETS / "materials" / "social-quote.webp")

    # Weekly slate.
    img = Image.new("RGBA", (1080, 1080), (*hex_rgb("#d8ff63"), 255))
    d = ImageDraw.Draw(img)
    d.text((70, 70), "WEEK 49 / 选题清单", font=font(FONT_CN_BOLD, 46), fill="#0a0d0c")
    d.line((70, 160, 1010, 160), fill=(10, 13, 12, 70), width=3)
    rows = [("01", "在边缘工作的人"), ("02", "一张海报的诞生"), ("03", "我们为什么记录")]
    for i, (num, title) in enumerate(rows):
        y = 245 + i * 210
        d.text((70, y), num, font=font(FONT_SERIF_EN, 72), fill="#0a0d0c")
        d.text((220, y + 10), title, font=font(FONT_CN, 50), fill="#0a0d0c")
        d.line((70, y + 130, 1010, y + 130), fill=(10, 13, 12, 40), width=2)
    d.text((70, 940), "每一周，为注意力重新选题。", font=font(FONT_CN, 32), fill="#31400d")
    d.text((1010, 946), "@QINGSU", font=font(FONT_COND, 30), fill="#0a0d0c", anchor="ra")
    img.alpha_composite(noise_alpha(1080, 1080, 20))
    finish(img, ASSETS / "materials" / "social-weekly.webp")

    # Editorial landscape post.
    img = vgrad(1080, 1080, [(0, "#183b36"), (0.5, "#0c1c1b"), (1, "#050909")]).convert("RGBA")
    glow(img, (760, 260), 280, "#cde7a4", 0.3, 140)
    d = ImageDraw.Draw(img)
    for i in range(5):
        pts = [(-50, 500 + i * 80)]
        for x in range(0, 1150, 80):
            pts.append((x, 500 + i * 80 - abs(math.sin(x / 190 + i)) * (100 - i * 12)))
        pts += [(1150, 1200), (-50, 1200)]
        d.polygon(pts, fill=(*hex_rgb(["#18342f", "#122621", "#0d1b18", "#091311", "#060c0a"][i]), 220))
    d.text((70, 80), "ON WORKING\nAT THE EDGE", font=font(FONT_COND, 64), fill="#f0eee6", spacing=4)
    d.line((70, 300, 1010, 300), fill=(216, 255, 99, 150), width=2)
    d.text((70, 920), "在边缘工作，意味着先看见，再命名。", font=font(FONT_CN, 34), fill="#d8ff63")
    d.text((70, 980), "QINGSU JOURNAL / 03", font=font(FONT_COND, 24), fill="#8ca69d")
    img.alpha_composite(noise_alpha(1080, 1080, 24))
    finish(img, ASSETS / "materials" / "social-edge.webp")


def merch_assets() -> None:
    # Tote bag.
    img = vgrad(1200, 1200, [(0, "#efdf9d"), (1, "#d8c272")]).convert("RGBA")
    d = ImageDraw.Draw(img)
    d.ellipse((160, 720, 1040, 1120), fill=(60, 54, 30, 50))
    d.polygon([(350, 430), (850, 430), (920, 980), (280, 980)], fill="#f4f0e5")
    d.arc((430, 250, 770, 620), 180, 360, fill="#f4f0e5", width=34)
    d.text((600, 620), "QINGSU", font=font(FONT_COND, 92), fill="#0a0d0c", anchor="mm")
    d.text((600, 700), "BRAND OPERATIONS", font=font(FONT_COND, 25), fill="#5d5a44", anchor="mm")
    d.text((600, 780), "把想法带走。", font=font(FONT_CN, 30), fill="#0a0d0c", anchor="mm")
    d.text((60, 70), "MERCH / 01", font=font(FONT_COND, 26), fill="#5d5a44")
    d.text((1140, 70), "TOTE", font=font(FONT_SERIF_EN, 34), fill="#5d5a44", anchor="ra")
    img.alpha_composite(noise_alpha(1200, 1200, 18))
    finish(img, ASSETS / "materials" / "merch-tote.webp")

    # Notebook.
    img = vgrad(1200, 1200, [(0, "#13241f"), (1, "#08100e")]).convert("RGBA")
    glow(img, (900, 250), 300, "#d8ff63", 0.16, 160)
    d = ImageDraw.Draw(img)
    d.rounded_rectangle((300, 190, 940, 1010), radius=26, fill="#e9e4d5")
    d.rectangle((300, 190, 350, 1010), fill="#1b3129")
    d.text((420, 320), "FIELD", font=font(FONT_COND, 112), fill="#0a0d0c")
    d.text((420, 430), "NOTES", font=font(FONT_COND, 112), fill="#0a0d0c")
    d.line((420, 590, 860, 590), fill=(10, 13, 12, 60), width=2)
    d.text((420, 650), "记录那些\n还没有名字的念头。", font=font(FONT_CN, 38), fill="#414a40", spacing=12)
    d.ellipse((790, 830, 858, 898), fill="#d8ff63")
    d.text((60, 70), "MERCH / 02", font=font(FONT_COND, 26), fill="#aebba9")
    d.text((1140, 70), "NOTEBOOK", font=font(FONT_COND, 26), fill="#aebba9", anchor="ra")
    img.alpha_composite(noise_alpha(1200, 1200, 20))
    finish(img, ASSETS / "materials" / "merch-notebook.webp")

    # Sticker sheet.
    img = Image.new("RGBA", (1200, 1200), (*hex_rgb("#e9e4d5"), 255))
    d = ImageDraw.Draw(img)
    d.text((60, 58), "STICKER SHEET / 2026", font=font(FONT_COND, 26), fill="#5d6159")
    for row in range(2):
        for col in range(3):
            x = 70 + col * 360
            y = 190 + row * 470
            shape = (row * 3 + col) % 3
            if shape == 0:
                d.ellipse((x, y, x + 300, y + 300), fill=["#d8ff63", "#f26a3d", "#0a0d0c"][(row + col) % 3])
                d.text((x + 150, y + 150), "H", font=font(FONT_SERIF_EN, 150), fill="#0a0d0c", anchor="mm")
            elif shape == 1:
                d.rounded_rectangle((x, y + 40, x + 300, y + 260), radius=130, fill="#1a3b37")
                d.text((x + 150, y + 150), "去远方", font=font(FONT_CN_BOLD, 46), fill="#d8ff63", anchor="mm")
            else:
                d.polygon([(x + 150, y), (x + 300, y + 250), (x, y + 250)], fill="#f26a3d")
                d.text((x + 150, y + 185), "LOOK", font=font(FONT_COND, 38), fill="#0a0d0c", anchor="mm")
    d.text((60, 1140), "PEEL / STICK / REPEAT", font=font(FONT_COND, 22), fill="#7b7f75")
    d.text((1140, 1140), "03", font=font(FONT_SERIF_EN, 28), fill="#7b7f75", anchor="ra")
    img.alpha_composite(noise_alpha(1200, 1200, 24))
    finish(img, ASSETS / "materials" / "merch-stickers.webp")


def inspiration_assets() -> None:
    # Fog / negative space.
    img = vgrad(1000, 1200, [(0, "#b9c5bb"), (0.5, "#7f948b"), (1, "#35483f")]).convert("RGBA")
    fog = Image.new("RGBA", (1000, 1200), (0, 0, 0, 0))
    fd = ImageDraw.Draw(fog)
    fd.rectangle((0, 640, 1000, 740), fill=(240, 244, 234, 160))
    img.alpha_composite(fog.filter(ImageFilter.GaussianBlur(70)))
    d = ImageDraw.Draw(img)
    d.line((120, 160, 880, 160), fill=(200, 50, 35, 190), width=3)
    d.text((120, 205), "留白是一种\n主动的设计。", font=font(FONT_CN, 54), fill="#16241e", spacing=10)
    d.text((120, 1080), "NOTE / 01", font=font(FONT_COND, 24), fill="#16241e")
    img.alpha_composite(noise_alpha(1000, 1200, 30))
    finish(img, ASSETS / "inspiration" / "space.webp")

    # Architectural rhythm.
    img = Image.new("RGBA", (1000, 1200), (*hex_rgb("#ded7c7"), 255))
    d = ImageDraw.Draw(img)
    for i in range(7):
        x = 50 + i * 132
        d.rectangle((x, 90, x + 84, 1110), fill=["#1b211d", "#c24b2d", "#ede9de"][i % 3])
    d.rectangle((0, 0, 1000, 70), fill="#1b211d")
    d.text((50, 1118), "RHYTHM / REPETITION / REST", font=font(FONT_COND, 24), fill="#5b5d53")
    d.text((950, 1118), "02", font=font(FONT_SERIF_EN, 26), fill="#5b5d53", anchor="ra")
    img.alpha_composite(noise_alpha(1000, 1200, 22))
    finish(img, ASSETS / "inspiration" / "rhythm.webp")

    # Colour study.
    img = Image.new("RGBA", (1000, 1200), (*hex_rgb("#f0ece2"), 255))
    d = ImageDraw.Draw(img)
    colors = ["#d8ff63", "#f26a3d", "#1a3b37", "#4b6bfb", "#e9c78f"]
    for i, c in enumerate(colors):
        d.rectangle((60, 90 + i * 176, 940, 90 + (i + 1) * 176 - 14), fill=c)
    d.text((60, 1030), "COLOUR IS A POINT OF VIEW.", font=font(FONT_COND, 32), fill="#1b211d")
    d.text((60, 1085), "色彩不是装饰，是立场。", font=font(FONT_CN, 30), fill="#5b5d53")
    img.alpha_composite(noise_alpha(1000, 1200, 24))
    finish(img, ASSETS / "inspiration" / "colour.webp")

    # Slow / type.
    img = vgrad(1000, 1200, [(0, "#1b231c"), (1, "#090c09")]).convert("RGBA")
    glow(img, (720, 240), 300, "#d8ff63", 0.17, 180)
    d = ImageDraw.Draw(img)
    d.text((80, 150), "慢", font=font(FONT_SERIF, 500), fill="#eeeade")
    d.text((80, 760), "SLOW IS A\nCREATIVE CHOICE", font=font(FONT_COND, 58), fill="#d8ff63", spacing=6)
    d.line((80, 940, 920, 940), fill=(238, 234, 222, 50), width=2)
    d.text((80, 980), "快是能力，慢是判断。", font=font(FONT_CN, 34), fill="#aebba9")
    d.text((80, 1090), "FIELD NOTE / 04", font=font(FONT_COND, 22), fill="#6e7f6c")
    img.alpha_composite(noise_alpha(1000, 1200, 28))
    finish(img, ASSETS / "inspiration" / "slow.webp")

    # Orbit diagram.
    img = Image.new("RGBA", (1000, 1200), (*hex_rgb("#101512"), 255))
    d = ImageDraw.Draw(img)
    cx, cy = 500, 540
    for r in (120, 220, 320, 420):
        d.ellipse((cx - r, cy - r, cx + r, cy + r), outline=(216, 255, 99, 60), width=1)
    rng = random.Random(5)
    for i in range(30):
        a = rng.random() * math.tau
        r = rng.choice([120, 220, 320, 420])
        x, y = cx + math.cos(a) * r, cy + math.sin(a) * r
        d.ellipse((x - 3, y - 3, x + 3, y + 3), fill=(216, 255, 99, 180))
    d.text((cx, cy), "灵感不是等待\n而是持续靠近", font=font(FONT_CN, 42), fill="#eeeade", anchor="mm", spacing=12)
    d.text((70, 1090), "RESEARCH / ORBIT", font=font(FONT_COND, 24), fill="#788a76")
    img.alpha_composite(noise_alpha(1000, 1200, 24))
    finish(img, ASSETS / "inspiration" / "orbit.webp")


def brand_assets() -> None:
    # 2026 RE:WILD
    img = vgrad(1400, 1000, [(0, "#183d32"), (0.55, "#0c211c"), (1, "#060b09")]).convert("RGBA")
    glow(img, (1060, 250), 300, "#d8ff63", 0.3, 150)
    d = ImageDraw.Draw(img)
    d.text((80, 100), "RE:WILD", font=font(FONT_COND, 220), fill="#eeeade")
    d.text((80, 380), "回到野性", font=font(FONT_SERIF, 170), fill="#d8ff63")
    d.line((80, 690, 1320, 690), fill=(238, 234, 222, 70), width=2)
    d.text((80, 730), "2026 / THE YEAR WE STOPPED POLISHING\nAND STARTED OBSERVING.", font=font(FONT_COND, 36), fill="#a9c3b7", spacing=8)
    d.text((1320, 900), "01", font=font(FONT_SERIF_EN, 84), fill=(238, 234, 222, 50), anchor="ra")
    img.alpha_composite(noise_alpha(1400, 1000, 28))
    finish(img, ASSETS / "brand" / "2026.webp")

    # 2025 SIGNAL
    img = Image.new("RGBA", (1400, 1000), (*hex_rgb("#4b6bfb"), 255))
    d = ImageDraw.Draw(img)
    d.rectangle((0, 0, 1400, 120), fill="#d8ff63")
    d.text((70, 34), "SIGNAL / 2025", font=font(FONT_COND, 42), fill="#0a0d0c")
    d.text((70, 210), "SIGNAL", font=font(FONT_COND, 300), fill="#eeeade")
    d.text((70, 550), "让信号穿过噪音。", font=font(FONT_SERIF, 130), fill="#0a0d0c")
    for i in range(22):
        d.line((70 + i * 58, 790, 70 + i * 58, 940), fill=(238, 234, 222, 45), width=3)
    d.text((1330, 930), "02", font=font(FONT_SERIF_EN, 70), fill=(238, 234, 222, 55), anchor="ra")
    img.alpha_composite(noise_alpha(1400, 1000, 26))
    finish(img, ASSETS / "brand" / "2025.webp")

    # 2024 COMMON GROUND
    img = vgrad(1400, 1000, [(0, "#d9c5a0"), (1, "#bca47b")]).convert("RGBA")
    d = ImageDraw.Draw(img)
    d.text((70, 90), "COMMON", font=font(FONT_COND, 220), fill="#111410")
    d.text((70, 330), "GROUND", font=font(FONT_COND, 220), fill="#111410")
    d.ellipse((960, 140, 1320, 500), fill="#c24b2d")
    d.text((80, 690), "共同的现场", font=font(FONT_SERIF, 140), fill="#111410")
    d.line((80, 870, 1320, 870), fill=(17, 20, 16, 80), width=2)
    d.text((80, 900), "FROM INDIVIDUAL VOICES TO A SHARED LANGUAGE.", font=font(FONT_COND, 28), fill="#4a4a3e")
    d.text((1320, 900), "03", font=font(FONT_SERIF_EN, 54), fill="#4a4a3e", anchor="ra")
    img.alpha_composite(noise_alpha(1400, 1000, 22))
    finish(img, ASSETS / "brand" / "2024.webp")

    # 2023 FIRST LIGHT
    img = vgrad(1400, 1000, [(0, "#e9b5a7"), (0.55, "#c46f6a"), (1, "#6d2f39")]).convert("RGBA")
    glow(img, (1080, 180), 350, "#ffe1b6", 0.5, 160)
    d = ImageDraw.Draw(img)
    d.text((70, 100), "FIRST", font=font(FONT_COND, 260), fill="#111410")
    d.text((70, 360), "LIGHT", font=font(FONT_COND, 260), fill="#111410")
    d.text((80, 700), "第一束光", font=font(FONT_SERIF, 160), fill="#f6e9dd")
    d.line((80, 900, 1320, 900), fill=(246, 233, 221, 100), width=2)
    d.text((80, 925), "THE FIRST YEAR WE LEARNED TO LOOK.", font=font(FONT_COND, 28), fill="#f6e9dd")
    d.text((1320, 925), "04", font=font(FONT_SERIF_EN, 50), fill="#f6e9dd", anchor="ra")
    img.alpha_composite(noise_alpha(1400, 1000, 26))
    finish(img, ASSETS / "brand" / "2023.webp")


def favicon() -> None:
    svg = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
<rect width="64" height="64" rx="16" fill="#0a0d0c"/>
<path fill="#d8ff63" fill-rule="evenodd" d="M10 43.2C5.3 37.4 6.9 25.5 15.7 19.1 23.4 13.4 36 12.9 44.3 18.2c7.7 4.9 10.3 14.7 5.9 22.7-4.7 8.7-15.4 12.6-25.2 11.4-6.2-.7-11.3-3.9-14.6-8.8ZM20.3 39.2l7-10.5 4.2 5.9 2.8-3.6 5.6 8.2z"/>
</svg>"""
    (ASSETS / "favicon.svg").write_text(svg, encoding="utf-8")
    print("  assets/favicon.svg")


def main() -> None:
    random.seed(7)
    for sub in ("brand", "departments", "materials", "inspiration"):
        (ASSETS / sub).mkdir(parents=True, exist_ok=True)
    print("Generating QINGSU editorial artwork…")
    # Hero and department photographs are supplied assets — never overwrite them.
    poster_assets()
    social_assets()
    merch_assets()
    inspiration_assets()
    brand_assets()
    favicon()
    print("Done.")


if __name__ == "__main__":
    main()
