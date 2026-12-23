"""Generates the dithered pixel backgrounds used behind project screenshots.

Usage: python scripts/build-pixel-art.py
Each entry is (seed, palette from dark to light). Output is a tiny indexed PNG
that CSS scales up with `image-rendering: pixelated`.
"""
from pathlib import Path

import numpy as np
from PIL import Image

OUT = Path(__file__).resolve().parent.parent / "public" / "projects" / "pixels"
W, H = 260, 160

ART = {
    "brand": (5, ["#a3141b", "#e21b23", "#f5868a", "#ffe6e7"]),
    "ink": (17, ["#0b0b0d", "#2a2a30", "#6d6d78", "#c9c9d1"]),
    "paper": (29, ["#d8d2c6", "#e6e1d7", "#f1ede5", "#fbf9f5"]),
    "commit-kingdom": (3, ["#0f4a45", "#1f7a6d", "#5fb39a", "#d9ecd0"]),
    "tudi-daily": (8, ["#d9695a", "#ef9480", "#f7bda9", "#fde6d8"]),
    "neta": (12, ["#8f1a22", "#c93640", "#e8787c", "#f8d3d0"]),
    "ohhike": (21, ["#0f7a5c", "#2fb68c", "#86dcbf", "#dcf6ea"]),
    "ataturk-chronology": (34, ["#7d1f1f", "#b4483d", "#dba08a", "#f3e2d3"]),
    "targiz-app": (41, ["#b4551a", "#e58338", "#f5b67f", "#fce5cd"]),
    "ostim-web-portal": (52, ["#22343f", "#4b6472", "#93a9b3", "#dde5e8"]),
    "ostim-employment": (63, ["#1d63a8", "#4b97d9", "#9accf2", "#e0f0fb"]),
    "ostim-foreign-trade": (74, ["#1c2f66", "#3d58a6", "#8b9fd6", "#dde3f5"]),
    "bowl-bar": (85, ["#c25a06", "#f08a1c", "#f9b765", "#fde8c6"]),
    "arc-foreign-trade": (96, ["#1f5d3f", "#4b936c", "#9cc9ad", "#e2f0e5"]),
    "shortcut-injector": (107, ["#0d5866", "#2592a3", "#84c8d2", "#ddf0f2"]),
    "tab-audio-relay": (118, ["#34386b", "#666db3", "#abb0de", "#e6e8f7"]),
    "mockup-factory": (129, ["#1b4fae", "#4a86e4", "#9dbff4", "#e2ecfc"]),
    "hsd-website": (140, ["#3a0a10", "#7f1622", "#c44a50", "#f0b9b5"]),
    "restaurant-menu": (151, ["#3d4a2a", "#71844d", "#b1c088", "#e9eed6"]),
    "my-akademi-portfolio": (162, ["#260a0c", "#5e1418", "#a92a2f", "#e88a85"]),
}

BAYER = np.array([[0, 2], [3, 1]])
for _ in range(2):
    BAYER = np.block([[4 * BAYER, 4 * BAYER + 2], [4 * BAYER + 3, 4 * BAYER + 1]])
BAYER = (BAYER + 0.5) / 64


def noise(rng, cells_x, cells_y):
    grid = Image.fromarray(rng.random((cells_y, cells_x)).astype("float32"))
    return np.asarray(grid.resize((W, H), Image.Resampling.BICUBIC))


def clouds(seed):
    rng = np.random.default_rng(seed)
    # Wider than tall cells keep the shapes reading as drifting clouds.
    value = sum(
        weight * noise(rng, x, y)
        for weight, x, y in ((0.52, 5, 5), (0.26, 10, 11), (0.14, 22, 24), (0.08, 48, 52))
    )
    value = (value - value.min()) / (value.max() - value.min())
    value = np.clip((value - 0.5) * 1.35 + 0.5, 0, 1)
    sky = np.linspace(0.05, 0.95, H)[:, None]
    return np.clip(0.62 * value + 0.38 * sky, 0, 1)


def render(seed, palette):
    levels = len(palette) - 1
    threshold = np.tile(BAYER, (H // 8 + 1, W // 8 + 1))[:H, :W]
    index = np.clip(np.floor(clouds(seed) * levels + threshold), 0, levels).astype("uint8")
    image = Image.fromarray(index, mode="P")
    image.putpalette([int(c[i : i + 2], 16) for c in palette for i in (1, 3, 5)])
    return image


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    for name, (seed, palette) in ART.items():
        render(seed, palette).save(OUT / f"{name}.png", optimize=True)
    print(f"{len(ART)} backgrounds written to {OUT}")
