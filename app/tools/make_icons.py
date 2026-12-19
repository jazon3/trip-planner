"""Draws the app icons: three stops along a line, in dawn, sky and dusk colours on twilight blue."""
import sys
from PIL import Image, ImageDraw

BAND = (28, 42, 61)  # twilight blue
HK, SZ, GZ = (243, 207, 169), (163, 200, 240), (212, 201, 246)  # dawn, sky, dusk

def draw(size, inset=1.0, rounded=False):
    S = 1024 * 4  # supersample for smooth edges
    im = Image.new('RGBA', (S, S), (0, 0, 0, 0) if rounded else BAND + (255,))
    d = ImageDraw.Draw(im)
    if rounded:
        d.rounded_rectangle([0, 0, S - 1, S - 1], radius=int(S * 0.22), fill=BAND + (255,))
    k = S / 1024 * inset
    cx = S / 2
    cy = S / 2 - 76 * k
    xs = [cx - 280 * k, cx, cx + 280 * k]
    cols = [HK, SZ, GZ]
    r, ring, th = 100 * k, 42 * k, 46 * k
    # gradient track between stations
    for a in range(2):
        x0, x1 = xs[a], xs[a + 1]
        c0, c1 = cols[a], cols[a + 1]
        for x in range(int(x0), int(x1) + 1):
            t = (x - x0) / (x1 - x0)
            c = tuple(round(c0[i] + (c1[i] - c0[i]) * t) for i in range(3))
            d.line([(x, cy - th / 2), (x, cy + th / 2)], fill=c + (255,))
    # stations: coloured ring, dark centre
    for x, c in zip(xs, cols):
        d.ellipse([x - r, cy - r, x + r, cy + r], fill=c + (255,))
        ri = r - ring
        d.ellipse([x - ri, cy - ri, x + ri, cy + ri], fill=BAND + (255,))
    # day ticks under the line: a little calendar row
    w, h, gap = 92 * k, 92 * k, 34 * k
    total = 3 * w + 2 * gap
    y0 = cy + 166 * k
    for i, c in enumerate(cols):
        x0 = cx - total / 2 + i * (w + gap)
        d.rounded_rectangle([x0, y0, x0 + w, y0 + h], radius=18 * k, outline=c + (255,), width=int(16 * k))
    return im.resize((size, size), Image.LANCZOS)

out = sys.argv[1]
draw(512).save(f'{out}/icon-512.png')
draw(192).save(f'{out}/icon-192.png')
draw(512, inset=0.78).save(f'{out}/maskable-512.png')          # content kept inside Android's safe circle
draw(180).convert('RGB').save(f'{out}/apple-touch-icon.png')     # iOS adds its own rounded corners
