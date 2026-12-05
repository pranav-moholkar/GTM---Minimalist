#!/usr/bin/env python3
"""Lily + chrysanthemum bouquet with more flowers and a full 360-degree turntable."""
import os, sys, glob, subprocess
import numpy as np
import cv2
import spin_base as L
import chrysanthemum_animation as C
import combined_animation as K
from generate_lily_animation import build_basis_from_dir, WIDTH, HEIGHT, FPS, DURATION, TOTAL_FRAMES

EXTRA_HEADS = [
    # center, dir, scale, palette, wire0, wire1, surf0, surf1
    (np.array([0.10, -0.85, 0.45], np.float32), np.array([0.20, 0.50, 0.85], np.float32),
     0.55, "white", 3.0, 5.5, 5.0, 8.0),
    (np.array([0.58, 0.30, -0.42], np.float32), np.array([0.60, 0.50, -0.60], np.float32),
     0.56, "pink", 3.2, 5.7, 5.2, 8.2),
    (np.array([-0.58, -0.12, -0.36], np.float32), np.array([-0.50, 0.40, -0.70], np.float32),
     0.54, "gold", 3.4, 5.9, 5.4, 8.4),
]


def build_scene():
    elements = K.build_combined_scene()
    for center, direction, scale, pal, w0, w1, s0, s1 in EXTRA_HEADS:
        basis = build_basis_from_dir(direction)
        elements.extend(C.chrys_head(center, basis, scale, C.PALETTES[pal], w0, w1, s0, s1))
    return elements


if __name__ == "__main__":
    here = os.path.dirname(os.path.abspath(__file__))
    L.draw_botanical_hud = K.draw_hud
    L.SCENE_ELEMENTS = build_scene()
    if "--preview" in sys.argv:
        for sec in [1.8, 6.4, 11.5]:
            f = int(round((sec / DURATION) * (TOTAL_FRAMES - 1)))
            cv2.imwrite(os.path.join(here, f"spin_preview_{sec:.1f}s.png"), L.render_frame(f, TOTAL_FRAMES))
            print("preview", sec)
    elif "--render" in sys.argv:
        i = sys.argv.index("--render")
        start, end = int(sys.argv[i + 1]), int(sys.argv[i + 2])
        with open(os.path.join(here, f"spin_chunk_{start:04d}.bgr"), "wb") as fh:
            for f in range(start, min(end, TOTAL_FRAMES)):
                fh.write(L.render_frame(f, TOTAL_FRAMES).tobytes())
        print("rendered", start, end)
    elif "--mux" in sys.argv:
        chunks = sorted(glob.glob(os.path.join(here, "spin_chunk_*.bgr")))
        out = os.path.join(here, "lily_chrysanthemum_bouquet_360.mp4")
        cmd = ["ffmpeg", "-y", "-f", "rawvideo", "-vcodec", "rawvideo", "-s", f"{WIDTH}x{HEIGHT}",
               "-pix_fmt", "bgr24", "-r", str(FPS), "-i", "-", "-c:v", "libx264", "-preset", "medium",
               "-crf", "17", "-pix_fmt", "yuv420p", "-movflags", "+faststart", out]
        p = subprocess.Popen(cmd, stdin=subprocess.PIPE, stderr=subprocess.PIPE)
        for c in chunks:
            with open(c, "rb") as fh:
                p.stdin.write(fh.read())
        p.stdin.close(); p.wait()
        print("wrote", out)
