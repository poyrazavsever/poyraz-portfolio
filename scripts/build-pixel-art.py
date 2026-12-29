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
    "copy-any-ui": (173, ["#123c9c", "#1e6bf0", "#83aef8", "#dfeafe"]),
    "life-mentor-agent": (184, ["#2b3f73", "#4d69ad", "#9db1dc", "#e4eaf7"]),
    "brand-anything": (195, ["#a83a12", "#f0682f", "#f7b08f", "#fdebe1"]),
    "landing-kit": (206, ["#5c1512", "#a52f26", "#dc8b7c", "#f7e0d9"]),
    "yayvio": (217, ["#173a94", "#3c6be0", "#9cb7f3", "#e3ebfd"]),
    "commit-kingdom-tracker": (228, ["#8a5a1c", "#d29b45", "#edcb8f", "#fbf0da"]),
    "better-payment": (239, ["#2f239c", "#5b4ce6", "#aea6f4", "#e8e6fd"]),
    "drape-ui": (250, ["#0b3025", "#17795a", "#87d6a5", "#e6f8ea"]),
    "drape-switcher": (261, ["#0d3b36", "#1f8577", "#8ed3c5", "#e2f6f1"]),
    "drape-image": (272, ["#22401a", "#4f8a3a", "#a9d08f", "#ebf6e2"]),
    "opus-vs-astra": (283, ["#0b4a50", "#17909a", "#86ccd1", "#def3f4"]),
    "what-is-an-api": (294, ["#7a1016", "#d0252f", "#ee9095", "#fbe2e3"]),
    "supabase-youtube": (305, ["#0f5436", "#2f9c6a", "#92d6b5", "#e1f6ec"]),
    "cloudflare-video-demo": (316, ["#9a4408", "#ee7f22", "#f8bb85", "#fdecdb"]),
    "sunucu-nedir": (327, ["#1f3560", "#44659f", "#9db3d9", "#e4ebf6"]),
    "tek-sunucuda-kac-proje": (338, ["#3b2a63", "#6a51a6", "#b3a3da", "#ece7f7"]),
    "cicd-video-demo": (349, ["#14507a", "#2f86bf", "#94c4e2", "#e1f0f9"]),
    "supabase-notlar": (360, ["#17463d", "#3a8474", "#98cbbd", "#e3f3ef"]),
    "frontend-testing": (371, ["#54611a", "#8f9f37", "#cbd58c", "#f3f6dd"]),
    "edit-flow": (382, ["#6b1f4b", "#ab4480", "#dc9cbf", "#f8e5ef"]),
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
