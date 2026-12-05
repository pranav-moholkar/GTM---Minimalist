import os, math, subprocess
import cv2, numpy as np
from generate_lily_animation import STUDIO_BG, WIDTH, HEIGHT, FPS, smoothstep, smootherstep

SRC = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'cat.jpeg')
img = cv2.imread(SRC)
# background = near-white region connected to the border
mask_bg = (img.min(axis=2) > 225).astype(np.uint8)
ff = mask_bg.copy()
h, w = ff.shape
fill = np.zeros((h + 2, w + 2), np.uint8)
cv2.floodFill(ff, fill, (0, 0), 2)
bg = (ff == 2)
alpha = np.where(bg, 0, 255).astype(np.uint8)
alpha = cv2.GaussianBlur(alpha, (0, 0), 1.2)
rgba = cv2.cvtColor(img, cv2.COLOR_BGR2BGRA)
rgba[..., 3] = alpha
# Crop to subject
ys, xs = np.where(alpha > 10)
rgba = rgba[ys.min():ys.max() + 1, xs.min():xs.max() + 1]

SIZE = 760
rgba = cv2.resize(rgba, (SIZE, int(SIZE * rgba.shape[0] / rgba.shape[1])), interpolation=cv2.INTER_AREA)
ch, cw = rgba.shape[:2]
edge = cv2.Canny(cv2.cvtColor(rgba[..., :3], cv2.COLOR_BGR2GRAY), 60, 140)
edge = cv2.dilate(edge, np.ones((3, 3), np.uint8)) * (rgba[..., 3] > 30).astype(np.uint8)
dist_src = cv2.distanceTransform((rgba[..., 3] > 30).astype(np.uint8), cv2.DIST_L2, 5)

DUR_FRAMES = int(3.0 * FPS)  # 3 s spawn
prev = None
last_frame = os.environ.get('LAST_FRAME')
prev = cv2.imread(last_frame) if last_frame else None

out_frames = []
cx, cy = WIDTH // 2, int(HEIGHT * 0.50)
for f in range(DUR_FRAMES):
    p = f / (DUR_FRAMES - 1)
    canvas = STUDIO_BG.copy()
    # spawn progress: wavefront sweeps bottom -> top like petals materialising
    grow = smootherstep(0.0, 0.75, p)
    scale = 0.55 + 0.45 * (1 - (1 - grow) ** 3) + 0.06 * math.sin(grow * math.pi)
    sw, sh = int(cw * scale), int(ch * scale)
    layer = cv2.resize(rgba, (sw, sh), interpolation=cv2.INTER_AREA).astype(np.float32)
    # reveal mask along y (bottom to top) with a glowing edge
    rise = np.linspace(1, 0, sh, dtype=np.float32)[:, None]  # 1 at bottom, 0 at top
    yy = rise
    front = 1.1 * smootherstep(0.05, 0.8, p)  # wavefront climbs from bottom to top
    reveal = np.clip((front - yy) / 0.08 + 0.5, 0, 1)
    layer[..., 3] *= reveal
    glow_band = np.exp(-((yy - front) / 0.02) ** 2) * (layer[..., 3] > 5)
    layer[..., :3] = layer[..., :3] + glow_band[..., None] * np.array([255, 230, 170], np.float32) * 0.8
    # wireframe-style outline drawn first, then fades as solid fills
    outline = cv2.resize(edge, (sw, sh)).astype(np.float32)[..., None] / 255.0
    line_a = outline * (1.0 - smootherstep(0.5, 0.95, p)) * reveal[..., None]
    layer[..., :3] = layer[..., :3] * (1 - line_a) + np.array([255, 220, 150], np.float32) * line_a

    x0, y0 = cx - sw // 2, cy - sh // 2
    x1, y1 = x0 + sw, y0 + sh
    cx0, cy0 = max(0, -x0), max(0, -y0)
    x0c, y0c = max(0, x0), max(0, y0)
    x1c, y1c = min(WIDTH, x1), min(HEIGHT, y1)
    sub = layer[cy0:cy0 + (y1c - y0c), cx0:cx0 + (x1c - x0c)]
    a = sub[..., 3:4] / 255.0
    roi = canvas[y0c:y1c, x0c:x1c].astype(np.float32)
    canvas[y0c:y1c, x0c:x1c] = np.clip(sub[..., :3] * a + roi * (1 - a), 0, 255).astype(np.uint8)

    # fade in from the bouquet's last frame during the first 0.6 s
    if prev is not None and f < int(0.6 * FPS):
        k = 1 - f / (0.6 * FPS)
        canvas = np.clip(prev.astype(np.float32) * k + canvas.astype(np.float32) * (1 - k), 0, 255).astype(np.uint8)
    out_frames.append(canvas)

with open('cat_chunk.bgr', 'wb') as fh:
    for fr in out_frames:
        fh.write(fr.tobytes())
print('frames', len(out_frames), 'cat size', cw, ch)
