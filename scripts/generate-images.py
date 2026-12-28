"""Generate placeholder product photography for the Roqa demo catalogue.

Every image is drawn from scratch (no scraped photos): soft studio backdrop,
a stylised bottle/jar/tube/palette in the brand palette, and a printed label.
"""
import os, math
from PIL import Image, ImageDraw, ImageFilter, ImageFont

W, H = 1000, 1250
OUT = "public/products"
os.makedirs(OUT, exist_ok=True)

FONT_DIR = "/usr/share/fonts/truetype/dejavu"
def font(size, bold=False):
    path = os.path.join(FONT_DIR, "DejaVuSans-Bold.ttf" if bold else "DejaVuSans.ttf")
    return ImageFont.truetype(path, size)

def lerp(a, b, t): return tuple(int(a[i] + (b[i] - a[i]) * t) for i in range(3))

def backdrop(top, bottom, blob):
    img = Image.new("RGB", (W, H), top)
    d = ImageDraw.Draw(img)
    for y in range(H):
        d.line([(0, y), (W, y)], fill=lerp(top, bottom, y / H))
    overlay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    od = ImageDraw.Draw(overlay)
    od.ellipse([-260, 120, 760, 1140], fill=blob + (90,))
    od.ellipse([540, -180, 1300, 620], fill=(255, 255, 255, 60))
    overlay = overlay.filter(ImageFilter.GaussianBlur(120))
    img = Image.alpha_composite(img.convert("RGBA"), overlay).convert("RGB")
    return img

def shadow(img, box):
    layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    d.ellipse(box, fill=(90, 64, 52, 90))
    layer = layer.filter(ImageFilter.GaussianBlur(38))
    return Image.alpha_composite(img.convert("RGBA"), layer)

def label(draw, cx, cy, w, body, name, sub, ink=(60, 46, 40)):
    draw.text((cx, cy), "ROQA", font=font(52, True), fill=ink, anchor="mm")
    draw.line([(cx - w * 0.22, cy + 44), (cx + w * 0.22, cy + 44)], fill=ink + (0,), width=2)
    draw.text((cx, cy + 92), name, font=font(34), fill=ink, anchor="mm")
    draw.text((cx, cy + 140), sub, font=font(26), fill=(120, 96, 84), anchor="mm")

def draw_bottle(img, body, cap, name, sub):
    d = ImageDraw.Draw(img, "RGBA")
    cx, top, bot, w = W // 2, 300, 1010, 300
    img = shadow(img, [cx - w * 0.75, bot - 40, cx + w * 0.75, bot + 60]); d = ImageDraw.Draw(img, "RGBA")
    d.rounded_rectangle([cx - w // 2, top, cx + w // 2, bot], radius=46, fill=body + (255,))
    d.rounded_rectangle([cx - w // 2 + 26, top + 30, cx - w // 2 + 78, bot - 40], radius=26, fill=(255, 255, 255, 70))
    d.rounded_rectangle([cx - 70, top - 110, cx + 70, top + 10], radius=22, fill=cap + (255,))
    d.rounded_rectangle([cx - 34, top - 170, cx + 34, top - 90], radius=14, fill=cap + (255,))
    label(d, cx, top + 300, w, body, name, sub)
    return img

def draw_jar(img, body, cap, name, sub):
    cx, top, bot, w = W // 2, 470, 960, 460
    img = shadow(img, [cx - w * 0.7, bot - 40, cx + w * 0.7, bot + 60]); d = ImageDraw.Draw(img, "RGBA")
    d.rounded_rectangle([cx - w // 2, top, cx + w // 2, bot], radius=60, fill=body + (255,))
    d.rounded_rectangle([cx - w // 2 - 16, top - 96, cx + w // 2 + 16, top + 26], radius=34, fill=cap + (255,))
    d.rounded_rectangle([cx - w // 2 + 34, top + 40, cx - w // 2 + 96, bot - 50], radius=30, fill=(255, 255, 255, 65))
    label(d, cx, top + 220, w, body, name, sub)
    return img

def draw_tube(img, body, cap, name, sub):
    cx, top, bot, w = W // 2, 330, 1000, 260
    img = shadow(img, [cx - w * 0.8, bot - 40, cx + w * 0.8, bot + 60]); d = ImageDraw.Draw(img, "RGBA")
    d.polygon([(cx - w // 2, top + 60), (cx + w // 2, top + 60), (cx + w // 2 - 10, bot), (cx - w // 2 + 10, bot)], fill=body + (255,))
    d.rounded_rectangle([cx - w // 2, top, cx + w // 2, top + 80], radius=18, fill=body + (255,))
    d.rounded_rectangle([cx - 58, top - 96, cx + 58, top + 16], radius=16, fill=cap + (255,))
    d.polygon([(cx - w // 2 + 22, top + 110), (cx - w // 2 + 62, top + 110), (cx - w // 2 + 52, bot - 40), (cx - w // 2 + 18, bot - 40)], fill=(255, 255, 255, 65))
    label(d, cx, top + 380, w, body, name, sub)
    return img

def draw_lipstick(img, body, cap, name, sub):
    cx = W // 2
    img = shadow(img, [cx - 240, 990, cx + 240, 1090]); d = ImageDraw.Draw(img, "RGBA")
    d.rounded_rectangle([cx - 70, 470, cx + 70, 1040], radius=18, fill=cap + (255,))
    d.rounded_rectangle([cx - 62, 330, cx + 62, 480], radius=12, fill=body + (255,))
    d.polygon([(cx - 62, 340), (cx + 62, 340), (cx + 62, 240), (cx - 10, 190)], fill=body + (255,))
    d.rounded_rectangle([cx - 60, 620, cx - 22, 1020], radius=18, fill=(255, 255, 255, 60))
    label(d, cx, 780, 200, body, name, sub)
    return img

def draw_palette(img, body, cap, name, sub):
    cx, top, w = W // 2, 430, 700
    img = shadow(img, [cx - w * 0.6, 930, cx + w * 0.6, 1030]); d = ImageDraw.Draw(img, "RGBA")
    d.rounded_rectangle([cx - w // 2, top, cx + w // 2, 960], radius=40, fill=(250, 246, 242, 255), outline=(220, 205, 195), width=4)
    shades = [(196, 140, 128), (168, 104, 92), (214, 172, 152), (140, 96, 88), (232, 198, 186), (120, 78, 70),
              (206, 158, 140), (176, 122, 110), (222, 186, 170), (152, 108, 98), (240, 214, 202), (108, 70, 62)]
    for i, colour in enumerate(shades):
        r, c = divmod(i, 4)
        x = cx - w // 2 + 110 + c * 160
        y = top + 120 + r * 160
        d.ellipse([x - 58, y - 58, x + 58, y + 58], fill=colour + (255,))
        d.ellipse([x - 58, y - 58, x + 58, y + 58], outline=(255, 255, 255, 120), width=3)
    d.text((cx, top + 34), "ROQA", font=font(30, True), fill=(90, 66, 58), anchor="mm")
    return img

SHAPES = {"bottle": draw_bottle, "jar": draw_jar, "tube": draw_tube, "lipstick": draw_lipstick, "palette": draw_palette}

BACKDROPS = [
    ((251, 246, 240), (243, 231, 218), (242, 220, 213)),
    ((246, 236, 231), (238, 216, 208), (233, 203, 194)),
    ((250, 248, 244), (232, 224, 214), (226, 210, 196)),
]

PRODUCTS = [
    ("vitamin-c-serum", "bottle", "Vitamin C Serum", "30 ML", (236, 190, 168), (150, 106, 92)),
    ("hydra-cream", "jar", "Hydra Cream", "50 ML", (247, 238, 232), (198, 150, 138)),
    ("rose-toner", "bottle", "Rose Toner", "200 ML", (244, 214, 216), (186, 124, 130)),
    ("clay-mask", "jar", "Pink Clay Mask", "75 ML", (226, 190, 178), (140, 96, 88)),
    ("sunscreen-spf50", "tube", "Daily SPF 50", "50 ML", (250, 244, 236), (196, 150, 96)),
    ("gentle-cleanser", "tube", "Gentle Cleanser", "150 ML", (240, 232, 226), (170, 128, 116)),
    ("matte-lipstick", "lipstick", "Matte Lipstick", "3.5 G", (188, 96, 88), (94, 62, 56)),
    ("lash-mascara", "tube", "Volume Mascara", "8 ML", (72, 62, 58), (52, 44, 40)),
    ("shadow-palette", "palette", "Eye Palette", "12 SHADES", (250, 246, 242), (198, 150, 138)),
    ("liquid-foundation", "bottle", "Liquid Foundation", "30 ML", (214, 172, 152), (120, 84, 74)),
    ("lip-balm", "lipstick", "Lip Balm", "4 G", (238, 208, 198), (188, 140, 130)),
    ("argan-hair-oil", "bottle", "Argan Hair Oil", "100 ML", (226, 186, 120), (120, 84, 52)),
    ("hair-mask", "jar", "Keratin Hair Mask", "250 ML", (238, 226, 214), (150, 112, 96)),
    ("eau-de-parfum", "bottle", "Eau de Parfum", "50 ML", (238, 214, 208), (108, 74, 70)),
    ("night-repair-oil", "bottle", "Night Repair Oil", "30 ML", (206, 160, 148), (112, 76, 70)),
]

def build(slug, shape, name, sub, body, cap, variant):
    top, bottom, blob = BACKDROPS[variant % len(BACKDROPS)]
    img = backdrop(top, bottom, blob)
    img = SHAPES[shape](img, body, cap, name, sub).convert("RGB")
    if variant == 1:
        img = img.resize((int(W * 1.12), int(H * 1.12)), Image.LANCZOS)
        left = (img.width - W) // 2
        top_crop = (img.height - H) // 3
        img = img.crop((left, top_crop, left + W, top_crop + H))
    elif variant == 2:
        img = img.rotate(-3, resample=Image.BICUBIC, fillcolor=top)
    img.save(os.path.join(OUT, f"{slug}-{variant + 1}.jpg"), quality=88, optimize=True)

for slug, shape, name, sub, body, cap in PRODUCTS:
    for variant in range(3):
        build(slug, shape, name, sub, body, cap, variant)

# Hero: three products composed on one wide backdrop (4:3 for the home banner)
def product_layer(shape, body, cap, name, sub):
    layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    return SHAPES[shape](layer, body, cap, name, sub)

HW, HH = 1600, 1200
hero = Image.new("RGB", (HW, HH), (251, 246, 240))
hd = ImageDraw.Draw(hero)
for y in range(HH):
    hd.line([(0, y), (HW, y)], fill=lerp((251, 246, 240), (240, 222, 214), y / HH))
glow = Image.new("RGBA", (HW, HH), (0, 0, 0, 0))
gd = ImageDraw.Draw(glow)
gd.ellipse([-300, -200, 900, 1000], fill=(242, 220, 213, 120))
gd.ellipse([700, 200, 1900, 1400], fill=(255, 255, 255, 70))
hero = Image.alpha_composite(hero.convert("RGBA"), glow.filter(ImageFilter.GaussianBlur(140))).convert("RGB")

compositions = [
    ("bottle", (236, 190, 168), (150, 106, 92), "Vitamin C", "30 ML", 330, 0.72, 150),
    ("jar", (247, 238, 232), (198, 150, 138), "Hydra Cream", "50 ML", 800, 0.60, 470),
    ("lipstick", (188, 96, 88), (94, 62, 56), "Matte Lipstick", "3.5 G", 1180, 0.62, 300),
]
for shape, body, cap, name, sub, cx, scale, yoff in compositions:
    layer = product_layer(shape, body, cap, name, sub)
    w2, h2 = int(W * scale), int(H * scale)
    layer = layer.resize((w2, h2), Image.LANCZOS)
    hero.paste(layer, (cx - w2 // 2, yoff + (HH - h2) - 40), layer)
hero.save(os.path.join(OUT, "hero.jpg"), quality=88, optimize=True)

print("images:", len(os.listdir(OUT)))
