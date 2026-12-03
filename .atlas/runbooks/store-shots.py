#!/usr/bin/env python3
"""Builds the App Store images from raw captures. Usage: python3 .atlas/runbooks/store-shots.py [mac|ipad|iphone ...]"""
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parents[1] / "knowledge"
SHOTS = ROOT / "store" / "screenshots"
LOGO = ROOT / "brand" / "commander-logo" / "png" / "ios-1024.png"
NAVY, NAVY_DEEP, GOLD, WHITE = (27, 58, 99), (15, 33, 60), (233, 190, 94), (255, 255, 255)
SIZES = {"mac": (2880, 1800), "ipad": (2064, 2752), "iphone": (1320, 2868)}
HUB = "hub"

ENTRIES = {
    "mac": [
        ("01-controls", "calm-light-theater-1.5x-controls.png", (0, 56, 5120, 2880), "Your controls, right in the player", "Speed, loop, Picture in Picture and screenshot, one click away"),
        ("02-speed-loop", "watch-dark-1.5x-loop.png", (0, 280, 3672, 2776), "Speed, loop and more", "Any speed from 0.07× to 16×, and it remembers your choice"),
        ("03-calmer-page", "calm-light-focus-no-controls.png", (0, 56, 5120, 2800), "A calmer page", "Hide related videos, comments, Shorts and end screens"),
        ("04-quick-setup", "settings-top-light-fullscreen.png", (1120, 168, 4000, 2880), "Set up in one tap", "Recommended, Focus or Data saver. Every switch can also be set on its own"),
        ("05-shortcuts", "settings-captions-theme-shortcuts-light.png", (1120, 168, 4000, 2880), "Every key, your way", "A keyboard shortcut for each action, plus themes and caption styles"),
    ],
    "ipad": [
        ("01-controls", "watch-light-1.5x-loop.png", (0, 378, 1392, 1777), "Your controls, right under the video", "Speed, Audio mode, Loop, Picture in Picture and Screenshot"),
        ("02-speed-loop", "watch-dark-1.5x-loop.png", (0, 378, 1392, 1777), "Speed, loop and more", "Any speed from 0.07× to 16×, in light or dark"),
        ("03-calmer-page", "calm-light-focus-no-controls.png", (0, 378, 1392, 1585), "A calmer page", "Hide related videos, comments, Shorts and end screens"),
        ("04-quick-setup", "settings-top-light.png", (0, 262, 2064, 2700), "Set up in one tap", "Recommended, Focus or Data saver. Every switch can also be set on its own"),
        ("05-clean-up", "hub-settings-shorts-cleanup-light.png", HUB, "Hide what you don't use", "Shorts, suggestions, end screens and more, each with its own switch"),
    ],
    "iphone": [
        ("01-controls", "watch-light-1.5x.png", None, "Your controls, right under the video", "Speed, Audio mode, Loop and Sleep timer"),
        ("02-keep-listening", "watch-dark-audio-mode-1.5x.png", None, "Keep listening", "Audio mode saves data, and sound carries on when you leave Safari"),
        ("03-calmer-page", "feed-compact-list-light.png", None, "A calmer page", "Compact list for feeds: more videos, less scrolling"),
        ("04-dark", "watch-dark-1.5x.png", None, "Any speed, light or dark", "From 0.07× to 16×, and it remembers your choice"),
        ("05-quick-setup", "settings-top-light.png", None, "Set up in one tap", "Recommended, Focus or Data saver, or set every switch yourself"),
        ("06-private", None, None, "Private by design", "No account. No tracking. No data collected."),
    ],
}


def font(size, weight="Bold"):
    f = ImageFont.truetype("/System/Library/Fonts/SFNS.ttf", size)
    f.set_variation_by_name(weight)
    return f


def background(size):
    w, h = size
    column = Image.new("RGB", (1, h))
    column.putdata([tuple(round(a + (b - a) * y / (h - 1)) for a, b in zip(NAVY, NAVY_DEEP)) for y in range(h)])
    return column.resize(size)


def hub_screen(img):
    """Finds the simulator screen inside a Mac capture of the Device Hub window: the area enclosed by the black bezel."""
    grey = img.convert("L")
    w, h = grey.size
    px = grey.load()
    dark = lambda x, y: px[x, y] < 24
    bezel_rows = [y for y in range(120, h, 2) if sum(dark(x, y) for x in range(0, w, 8)) > w / 8 * 0.18]
    top, bottom = bezel_rows[0], bezel_rows[-1]
    mid = (top + bottom) // 2
    cols = [x for x in range(w - 40) if all(dark(x + i, mid) for i in range(0, 40, 4))]
    left, right = cols[0], cols[-1] + 36

    def run(x, y, dx, dy):
        while dark(x, y):
            x, y = x + dx, y + dy
        return x, y

    x0 = run(left + 6, mid, 1, 0)[0]
    x1 = run(right - 6, mid, -1, 0)[0]
    cx = (x0 + x1) // 2
    y0 = run(cx, top + 6, 0, 1)[1]
    y1 = run(cx, bottom - 6, 0, -1)[1]
    return (x0 + 4, y0 + 4, x1 - 3, y1 - 3)


def rounded(img, radius, corners=(True, True, True, True)):
    mask = Image.new("L", img.size, 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, img.width - 1, img.height - 1), radius, fill=255, corners=corners)
    return mask


def place(canvas, shot, box, radius, bleed=False):
    bx, by, bw, bh = box
    scale = bw / shot.width if bleed else min(bw / shot.width, bh / shot.height)
    shot = shot.resize((round(shot.width * scale), round(shot.height * scale)), Image.LANCZOS)
    x, y = bx + (bw - shot.width) // 2, by if bleed else by + (bh - shot.height) // 2
    mask = rounded(shot, radius, (True, True, not bleed, not bleed))
    shadow = Image.new("RGBA", canvas.size, (0, 0, 0, 0))
    shadow.paste((0, 0, 0, 120), (x, y + radius // 3), mask)
    canvas.paste(Image.alpha_composite(canvas.convert("RGBA"), shadow.filter(ImageFilter.GaussianBlur(radius * 0.7))).convert("RGB"))
    canvas.paste(shot, (x, y), mask)


def wrap(draw, text, fnt, width):
    lines, line = [], ""
    for word in text.split():
        trial = f"{line} {word}".strip()
        if draw.textlength(trial, font=fnt) <= width or not line:
            line = trial
        else:
            lines.append(line)
            line = word
    return lines + [line]


def titles(canvas, head, sub, x, y, width, unit, center=True):
    draw = ImageDraw.Draw(canvas)
    for text, fnt, colour, gap in ((head, font(round(unit * 1.0)), WHITE, 0.32), (sub, font(round(unit * 0.44), "Medium"), GOLD, 0.2)):
        for line in wrap(draw, text, fnt, width):
            lw = draw.textlength(line, font=fnt)
            draw.text((x + (width - lw) / 2 if center else x, y), line, font=fnt, fill=colour)
            y += round(fnt.size * 1.16)
        y += round(unit * gap)
    return y


def build(device, name, source, crop, head, sub):
    W, H = SIZES[device]
    canvas = background((W, H))
    m = round(W * 0.055)
    shot = None
    if source:
        shot = Image.open(SHOTS / device / "raw" / source).convert("RGB")
        if crop == HUB:
            crop = hub_screen(shot)
        if crop:
            shot = shot.crop(crop)
    if device == "mac":
        if shot.width / shot.height > 1.3:
            y = titles(canvas, head, sub, m, round(H * 0.055), W - 2 * m, 112)
            place(canvas, shot, (m, y, W - 2 * m, H - y - round(H * 0.05)), 28)
        else:
            tw = round(W * 0.36)
            titles(canvas, head, sub, m, round(H * 0.36), tw, 112, center=False)
            place(canvas, shot, (m + tw + m // 2, round(H * 0.05), W - tw - 2 * m - m // 2, round(H * 0.9)), 28)
    elif device == "ipad":
        y = titles(canvas, head, sub, m, round(H * 0.07), W - 2 * m, 124)
        place(canvas, shot, (m, y + 40, W - 2 * m, H - y - 40 - round(H * 0.06)), 44)
    elif shot:
        y = titles(canvas, head, sub, m, round(H * 0.06), W - 2 * m, 104)
        place(canvas, shot, (round(W * 0.09), y + 50, round(W * 0.82), 0), 84, bleed=True)
    else:
        logo = Image.open(LOGO).convert("RGB").resize((420, 420), Image.LANCZOS)
        canvas.paste(logo, ((W - 420) // 2, round(H * 0.2)), rounded(logo, 94))
        y = titles(canvas, head, "", m, round(H * 0.2) + 540, W - 2 * m, 120)
        draw = ImageDraw.Draw(canvas)
        for line in sub.split(". "):
            line = line.rstrip(".") + "."
            fnt = font(72, "Semibold")
            draw.text(((W - draw.textlength(line, font=fnt)) / 2, y), line, font=fnt, fill=GOLD)
            y += 130
        fnt = font(46, "Regular")
        for line in ("Your settings stay on this device.", "Commander for YouTube"):
            y += 90
            draw.text(((W - draw.textlength(line, font=fnt)) / 2, y), line, font=fnt, fill=(200, 212, 230))
    assert canvas.size == (W, H) and canvas.mode == "RGB"
    out = SHOTS / device / f"{name}.png"
    canvas.save(out, optimize=True)
    return out


if __name__ == "__main__":
    for device in sys.argv[1:] or ENTRIES:
        for entry in ENTRIES[device]:
            print(build(device, *entry).relative_to(ROOT.parent))
