#!/usr/bin/env python3
"""
Combined bouquet: Oriental lilies (from generate_lily_animation.py) plus two
chrysanthemum heads (from chrysanthemum_animation.py) placed where the lily buds were.
Usage: --preview | --render START END | --mux
"""
import os, sys, glob, subprocess
import numpy as np
import cv2
import generate_lily_animation as L
import chrysanthemum_animation as C
from generate_lily_animation import (build_basis_from_dir, smootherstep, WIDTH, HEIGHT,
                                     FPS, DURATION, TOTAL_FRAMES)


def build_combined_scene():
    base = L.build_lily_bouquet_scene()
    # Keep the three lily blooms and all stems/leaves; drop the two lily buds
    elements = [e for e in base if e.kind != "bud"]
    # Two chrysanthemum heads take the buds' places
    heads = [
        (np.array([0.66, 1.18, -0.10], np.float32), np.array([0.50, 0.80, 0.25], np.float32),
         0.62, "pink", 2.5, 4.8, 4.5, 7.5),
        (np.array([-0.70, 0.52, -0.12], np.float32), np.array([-0.55, 0.70, 0.30], np.float32),
         0.58, "gold", 2.7, 5.0, 4.7, 7.7),
    ]
    for center, direction, scale, pal, w0, w1, s0, s1 in heads:
        basis = build_basis_from_dir(direction)
        elements.extend(C.chrys_head(center, basis, scale, C.PALETTES[pal], w0, w1, s0, s1))
    return elements


def draw_hud(canvas, t):
    hud_alpha = smootherstep(0.2, 0.9, t) * (1.0 - 0.35 * smootherstep(10.8, 12.2, t))
    if hud_alpha <= 0.02:
        return
    overlay = canvas.copy()
    c_main, c_accent, c_muted = (215, 225, 235), (175, 195, 235), (135, 150, 165)
    cv2.putText(overlay, "LILIUM & CHRYSANTHEMUM", (68, 118),
                cv2.FONT_HERSHEY_SIMPLEX, 0.74, c_main, 2, cv2.LINE_AA)
    cv2.putText(overlay, "3D PARAMETRIC BOTANICAL RECONSTRUCTION  //  SPECIMEN NO. 06", (68, 152),
                cv2.FONT_HERSHEY_SIMPLEX, 0.42, c_muted, 1, cv2.LINE_AA)
    cv2.line(overlay, (68, 172), (380, 172), (90, 110, 130), 1, cv2.LINE_AA)
    if t < 2.3:
        stage, eq = "STAGE 01 // VASCULAR STEMS & LANCEOLATE FOLIAGE", "S(u,v) : Bezier Spline Transport + Parallel Venation"
    elif t < 4.6:
        stage, eq = "STAGE 02 // PETAL & RAY FLORET BLUEPRINTS", "W(u) = w_max * sin(pi * u^p) + Recurve(u)"
    elif t < 7.8:
        stage, eq = "STAGE 03 // PIGMENTATION, SSS & WHORLS", "SSS Shader + Layered Ray Florets + Papillae"
    elif t < 10.2:
        stage, eq = "STAGE 04 // ANTHERS, STIGMA & DISK FLORETS", "Versatile Anthers + Button Disk Florets"
    else:
        stage, eq = "STAGE 05 // COMPLETE BOTANICAL SPECIMEN REVEAL", "Full 3D Bouquet Turntable Showcase"
    y_bot = HEIGHT - 135
    cv2.putText(overlay, stage, (68, y_bot), cv2.FONT_HERSHEY_SIMPLEX, 0.48, c_accent, 1, cv2.LINE_AA)
    cv2.putText(overlay, eq, (68, y_bot + 28), cv2.FONT_HERSHEY_SIMPLEX, 0.40, c_muted, 1, cv2.LINE_AA)
    prog = min(1.0, t / DURATION)
    bar_w = WIDTH - 136
    cv2.rectangle(overlay, (68, y_bot + 46), (68 + bar_w, y_bot + 50), (55, 65, 75), -1)
    cv2.rectangle(overlay, (68, y_bot + 46), (68 + int(bar_w * prog), y_bot + 50), (165, 195, 240), -1)
    cv2.addWeighted(overlay, hud_alpha * 0.85, canvas, 1.0 - hud_alpha * 0.85, 0.0, dst=canvas)


if __name__ == "__main__":
    here = os.path.dirname(os.path.abspath(__file__))
    L.draw_botanical_hud = draw_hud
    L.SCENE_ELEMENTS = build_combined_scene()

    if "--preview" in sys.argv:
        for sec in [1.8, 3.8, 6.4, 11.5]:
            f = int(round((sec / DURATION) * (TOTAL_FRAMES - 1)))
            cv2.imwrite(os.path.join(here, f"combo_preview_{sec:.1f}s.png"), L.render_frame(f, TOTAL_FRAMES))
            print("preview", sec)
    elif "--render" in sys.argv:
        i = sys.argv.index("--render")
        start, end = int(sys.argv[i + 1]), int(sys.argv[i + 2])
        with open(os.path.join(here, f"combo_chunk_{start:04d}.bgr"), "wb") as fh:
            for f in range(start, min(end, TOTAL_FRAMES)):
                fh.write(L.render_frame(f, TOTAL_FRAMES).tobytes())
        print("rendered", start, end)
    elif "--mux" in sys.argv:
        chunks = sorted(glob.glob(os.path.join(here, "combo_chunk_*.bgr")))
        out = os.path.join(here, "lily_chrysanthemum_bouquet.mp4")
        cmd = ["ffmpeg", "-y", "-f", "rawvideo", "-vcodec", "rawvideo", "-s", f"{WIDTH}x{HEIGHT}",
               "-pix_fmt", "bgr24", "-r", str(FPS), "-i", "-", "-c:v", "libx264", "-preset", "medium",
               "-crf", "17", "-pix_fmt", "yuv420p", "-movflags", "+faststart", out]
        p = subprocess.Popen(cmd, stdin=subprocess.PIPE, stderr=subprocess.PIPE)
        for c in chunks:
            with open(c, "rb") as fh:
                p.stdin.write(fh.read())
        p.stdin.close(); p.wait()
        print("wrote", out)
