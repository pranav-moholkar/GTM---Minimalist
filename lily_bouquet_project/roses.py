#!/usr/bin/env python3
"""Lily + chrysanthemum + rose bouquet, 360-degree turntable."""
import os, sys, glob, subprocess, math
import numpy as np
import cv2
import spin_base as L
import chrysanthemum_animation as C
import combined_animation as K
import spin_bouquet as S
from generate_lily_animation import build_basis_from_dir, WIDTH, HEIGHT, FPS, DURATION, TOTAL_FRAMES
from chrysanthemum_animation import chrys_ray, chrys_disk

ROSE_PALETTES = {
    "red":   ((0.62, 0.03, 0.09), (0.92, 0.14, 0.20), (0.40, 0.02, 0.06)),
    "blush": ((0.90, 0.45, 0.52), (1.00, 0.78, 0.80), (0.70, 0.22, 0.30)),
}


def rose_head(center, basis, scale, palette, w0, w1, s0, s1):
    c_out, c_in, c_core = palette
    els = []
    # Outer, middle, inner whorls: wide cupped petals, tilting upward toward the centre
    rings = [
        (7, 0.95, 0.70, 0.36, 0.10, 0.18),
        (6, 0.55, 0.52, 0.30, 0.05, 0.14),
        (5, 0.22, 0.36, 0.24, 0.00, 0.10),
    ]
    k = 0
    for ring_i, (n, tilt, length, width, curl, r0f) in enumerate(rings):
        for j in range(n):
            az = (j + 0.5 * ring_i) * (2.0 * math.pi / n)
            dly = 0.04 * k
            k += 1
            mid = tuple((a + b) / 2 for a, b in zip(c_out, c_in))
            cols = c_out if ring_i == 0 else (c_in if ring_i == 2 else mid)
            els.append(chrys_ray(
                center, basis, az, tilt, r0f * scale, length * scale, width * scale, curl,
                tuple(cols), tuple(c_in), w0 + dly + 0.12 * ring_i, w1 + dly * 0.5 + 0.12 * ring_i,
                s0 + dly + 0.12 * ring_i, s1 + dly * 0.5 + 0.12 * ring_i))
    els.append(chrys_disk(center, basis, scale * 0.6, c_core, w0, w1, s0, s1))
    return els


ROSE_HEADS = [
    # center, dir, scale, palette
    (np.array([0.44, -0.52, 0.38], np.float32), np.array([0.30, 0.60, 0.72], np.float32), 0.55, "red"),
    (np.array([-0.22, -0.02, -0.58], np.float32), np.array([-0.10, 0.70, -0.70], np.float32), 0.52, "blush"),
    (np.array([0.04, 1.46, -0.36], np.float32), np.array([0.00, 0.90, -0.40], np.float32), 0.50, "red"),
]


def build_scene():
    elements = S.build_scene()
    for center, direction, scale, pal in ROSE_HEADS:
        basis = build_basis_from_dir(direction)
        elements.extend(rose_head(center, basis, scale, ROSE_PALETTES[pal], 4.6, 6.6, 6.0, 8.8))
    return elements


if __name__ == "__main__":
    here = os.path.dirname(os.path.abspath(__file__))
    L.draw_botanical_hud = K.draw_hud
    L.SCENE_ELEMENTS = build_scene()
    if "--preview" in sys.argv:
        for sec in [5.5, 8.0, 11.5]:
            f = int(round((sec / DURATION) * (TOTAL_FRAMES - 1)))
            cv2.imwrite(os.path.join(here, f"rose_preview_{sec:.1f}s.png"), L.render_frame(f, TOTAL_FRAMES))
            print("preview", sec)
    elif "--render" in sys.argv:
        i = sys.argv.index("--render")
        start, end = int(sys.argv[i + 1]), int(sys.argv[i + 2])
        with open(os.path.join(here, f"rose_chunk_{start:04d}.bgr"), "wb") as fh:
            for f in range(start, min(end, TOTAL_FRAMES)):
                fh.write(L.render_frame(f, TOTAL_FRAMES).tobytes())
        print("rendered", start, end)
    elif "--mux" in sys.argv:
        chunks = sorted(glob.glob(os.path.join(here, "rose_chunk_*.bgr")))
        out = os.path.join(here, "lily_chrysanthemum_rose_360.mp4")
        cmd = ["ffmpeg", "-y", "-f", "rawvideo", "-vcodec", "rawvideo", "-s", f"{WIDTH}x{HEIGHT}",
               "-pix_fmt", "bgr24", "-r", str(FPS), "-i", "-", "-c:v", "libx264", "-preset", "medium",
               "-crf", "17", "-pix_fmt", "yuv420p", "-movflags", "+faststart", out]
        p = subprocess.Popen(cmd, stdin=subprocess.PIPE, stderr=subprocess.PIPE)
        for c in chunks:
            with open(c, "rb") as fh:
                p.stdin.write(fh.read())
        p.stdin.close(); p.wait()
        print("wrote", out)
