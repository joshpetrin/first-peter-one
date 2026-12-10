"""Draw the app icon from the bundled serif font.

Run from the repo root: python3 scripts/make-icons.py
"""

from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "assets" / "images"
SERIF_BOLD = "/usr/share/fonts/truetype/noto/NotoSerif-Bold.ttf"
SERIF = "/usr/share/fonts/truetype/noto/NotoSerif-Regular.ttf"

INK = (63, 42, 38, 255)
CREAM = (244, 239, 230, 255)
CLEAR = (0, 0, 0, 0)


def tracked(draw: ImageDraw.ImageDraw, text: str, font: ImageFont.FreeTypeFont, center: tuple[float, float], fill, spacing: float) -> None:
    widths = [font.getlength(char) for char in text]
    total = sum(widths) + spacing * (len(text) - 1)
    x = center[0] - total / 2
    y = center[1]
    for char, width in zip(text, widths):
        draw.text((x, y), char, font=font, fill=fill, anchor="mm")
        x += width + spacing


def draw_mark(base: Image.Image, color, numeral: int, label: int, spacing: float) -> None:
    draw = ImageDraw.Draw(base)
    width, height = base.size
    numeral_font = ImageFont.truetype(SERIF_BOLD, numeral)
    label_font = ImageFont.truetype(SERIF, label)
    draw.text((width / 2, height / 2 - numeral * 0.22), "1", font=numeral_font, fill=color, anchor="mm")
    tracked(draw, "PETER", label_font, (width / 2, height / 2 + numeral * 0.42), color, spacing)


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)

    icon = Image.new("RGBA", (1024, 1024), INK)
    frame = ImageDraw.Draw(icon)
    frame.rounded_rectangle((78, 78, 946, 946), radius=88, outline=CREAM, width=12)
    draw_mark(icon, CREAM, 390, 64, 18)
    icon.save(OUT / "icon.png")

    splash = Image.new("RGBA", (512, 512), CLEAR)
    draw_mark(splash, INK, 210, 36, 10)
    splash.save(OUT / "splash-icon.png")

    foreground = Image.new("RGBA", (1024, 1024), CLEAR)
    draw_mark(foreground, CREAM, 280, 48, 14)
    foreground.save(OUT / "android-icon-foreground.png")

    background = Image.new("RGBA", (1024, 1024), INK)
    background.save(OUT / "android-icon-background.png")

    mono = Image.new("RGBA", (1024, 1024), CLEAR)
    draw_mark(mono, (255, 255, 255, 255), 280, 48, 14)
    mono.save(OUT / "android-icon-monochrome.png")

    icon.resize((48, 48), Image.Resampling.LANCZOS).save(OUT / "favicon.png")


if __name__ == "__main__":
    main()
