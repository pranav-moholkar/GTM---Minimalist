#!/usr/bin/env python3
"""
Chrysanthemum Bouquet — procedural 3D animation built on generate_lily_animation.py.
Keeps the stems, leaves and buds from the lily scene, replaces the lily blooms with
layered chrysanthemum heads (rings of spoon-shaped ray florets around a dense button disk).
Usage:  python3 chrysanthemum_animation.py --preview
        python3 chrysanthemum_animation.py --render START END   (writes raw frames to chunk file)
        python3 chrysanthemum_animation.py --mux                 (joins chunks into the MP4)
"""
import os, sys, math, time, subprocess, glob
import numpy as np
import cv2
import generate_lily_animation as L
from generate_lily_animation import (BotanicalElement, build_basis_from_dir, smoothstep,
                                     smootherstep, WIDTH, HEIGHT, FPS, DURATION, TOTAL_FRAMES)

FLOWER_PARTS = {"petal", "pistil", "filament", "anther"}


def chrys_ray(center, basis, az, tilt, r0, length, width, curl,
              c_base, c_tip, w0, w1, s0, s1):
    """One spoon-shaped ray floret: a narrow curved blade that rises, then recurves outward."""
    Nu, Nv = 36, 11
    u = np.linspace(0.0, 1.0, Nu, dtype=np.float32)
    v = np.linspace(-1.0, 1.0, Nv, dtype=np.float32)
    U, V = np.meshgrid(u, v, indexing='ij')

    ang = tilt + curl * (u ** 1.6)
    ds = length / (Nu - 1)
    r = np.zeros(Nu, dtype=np.float32)
    y = np.zeros(Nu, dtype=np.float32)
    r[0], y[0] = r0, 0.0
    for i in range(1, Nu):
        a = 0.5 * (ang[i - 1] + ang[i])
        r[i] = r[i - 1] + ds * math.sin(a)
        y[i] = y[i - 1] + ds * math.cos(a)

    # Spoon-shaped blade: narrow at the base, widest near 60%, rounded tip
    w = width * (np.maximum(0.0, np.sin(math.pi * np.clip(U, 0, 1) ** 0.75)) ** 0.8) * (1.0 - 0.25 * U) + 0.012 * width
    cup = 0.45 * w * (V ** 2)  # edges curl toward the viewer side

    R = r[:, None] + cup * np.cos(ang[:, None])
    Y = y[:, None] - cup * np.sin(ang[:, None])
    X = w * V

    ca, sa = math.cos(az), math.sin(az)
    rad = np.array([ca, 0.0, sa], dtype=np.float32)
    across = np.array([-sa, 0.0, ca], dtype=np.float32)
    up = np.array([0.0, 1.0, 0.0], dtype=np.float32)
    P_local = R[..., None] * rad + Y[..., None] * up + X[..., None] * across
    P_world = center + P_local @ basis.T

    m = smoothstep(0.15, 1.0, U)[..., None]
    C = (1.0 - m) * np.array(c_base, np.float32) + m * np.array(c_tip, np.float32)
    vein = np.exp(-((V / 0.14) ** 2))[..., None]
    C = C * (1.0 - 0.10 * vein) + 0.10 * vein * np.array([1, 1, 1], np.float32)

    return BotanicalElement(
        kind="petal_ray", P=P_world, C=C, u_grid=U, v_grid=V,
        wire_t0=w0, wire_t1=w1, surf_t0=s0, surf_t1=s1,
        sss_strength=0.42, spec_strength=0.30, shininess=20.0,
        wire_color=tuple(c_tip), wire_stride_u=9, wire_stride_v=5,
        is_petal=False
    )


def chrys_disk(center, basis, scale, c_disk, w0, w1, s0, s1):
    """Dense, slightly bumpy button-shaped disk of tiny florets at the flower heart."""
    Nu, Nv = 22, 22
    u = np.linspace(0.0, 1.0, Nu, dtype=np.float32)
    v = np.linspace(-1.0, 1.0, Nv, dtype=np.float32)
    U, V = np.meshgrid(u, v, indexing='ij')
    phi = math.pi * U
    theta = (V + 1.0) * math.pi
    R = 0.13 * scale * (1.0 + 0.05 * np.cos(9.0 * theta) * np.sin(phi))
    X = R * np.sin(phi) * np.cos(theta)
    Y = R * np.cos(phi) * 0.85 + 0.05 * scale
    Z = R * np.sin(phi) * np.sin(theta)
    P = center + np.stack([X, Y, Z], axis=-1) @ basis.T
    dots = 0.5 + 0.5 * np.cos(11.0 * phi) * np.cos(11.0 * theta)
    C = np.array(c_disk, np.float32)[None, None, :] * (0.78 + 0.22 * dots[..., None])
    return BotanicalElement(
        kind="disk", P=P, C=C, u_grid=U, v_grid=V,
        wire_t0=w0, wire_t1=w1, surf_t0=s0, surf_t1=s1,
        sss_strength=0.20, spec_strength=0.40, shininess=30.0,
        wire_color=(1.0, 0.90, 0.40), wire_stride_u=4, wire_stride_v=3
    )


def chrys_head(center, basis, scale, palette, t_wire0, t_wire1, t_surf0, t_surf1):
    els = []
    c_base, c_tip, c_disk = palette
    rings = [  # (count, tilt, length, width, curl, r0 fraction)
        (14, 1.05, 0.92, 0.100, 0.55, 0.10),
        (12, 0.60, 0.80, 0.100, 0.30, 0.09),
        (10, 0.22, 0.58, 0.095, 0.10, 0.08),
    ]
    k_total = 0
    for ring_i, (n, tilt, length, width, curl, r0f) in enumerate(rings):
        for k in range(n):
            az = (k + 0.5 * ring_i) * (2.0 * math.pi / n)
            dly = 0.05 * k_total / 4.0
            k_total += 1
            els.append(chrys_ray(
                center, basis, az, tilt, r0f * scale, length * scale, width * scale, curl,
                c_base, c_tip,
                t_wire0 + dly + 0.15 * ring_i, t_wire1 + dly * 0.5 + 0.15 * ring_i,
                t_surf0 + dly + 0.15 * ring_i, t_surf1 + dly * 0.5 + 0.15 * ring_i
            ))
    els.append(chrys_disk(center, basis, scale, c_disk,
                          t_wire0 + 0.1, t_wire1, t_surf0, t_surf1))
    return els


PALETTES = {
    "pink": ((0.86, 0.42, 0.66), (0.99, 0.80, 0.90), (0.92, 0.80, 0.30)),
    "gold": ((0.92, 0.58, 0.12), (1.00, 0.86, 0.36), (0.55, 0.38, 0.10)),
    "white": ((0.86, 0.86, 0.82), (1.00, 1.00, 0.97), (0.96, 0.84, 0.35)),
}


def build_chrysanthemum_scene():
    base = L.build_lily_bouquet_scene()
    elements = [e for e in base if e.kind not in FLOWER_PARTS]

    heads = [
        # center, dir, scale, palette, timings (wire0, wire1, surf0, surf1)
        (np.array([0.27, 0.36, 0.30], np.float32), np.array([0.22, 0.50, 0.84], np.float32),
         0.66, "pink", 2.0, 4.6, 4.0, 7.2),
        (np.array([-0.34, 0.90, 0.15], np.float32), np.array([-0.24, 0.58, 0.78], np.float32),
         0.62, "gold", 2.4, 5.0, 4.4, 7.6),
        (np.array([-0.38, -0.18, 0.18], np.float32), np.array([-0.30, 0.46, 0.83], np.float32),
         0.56, "white", 2.8, 5.3, 4.8, 7.9),
    ]
    for center, direction, scale, pal, w0, w1, s0, s1 in heads:
        basis = build_basis_from_dir(direction)
        elements.extend(chrys_head(center, basis, scale, PALETTES[pal], w0, w1, s0, s1))
    return elements


def draw_hud(canvas, t):
    hud_alpha = smootherstep(0.2, 0.9, t) * (1.0 - 0.35 * smootherstep(10.8, 12.2, t))
    if hud_alpha <= 0.02:
        return
    overlay = canvas.copy()
    c_main, c_accent, c_muted = (215, 225, 235), (175, 195, 235), (135, 150, 165)
    cv2.putText(overlay, "CHRYSANTHEMUM MORIFOLIUM", (68, 118),
                cv2.FONT_HERSHEY_SIMPLEX, 0.74, c_main, 2, cv2.LINE_AA)
    cv2.putText(overlay, "3D PARAMETRIC BOTANICAL RECONSTRUCTION  //  SPECIMEN NO. 05", (68, 152),
                cv2.FONT_HERSHEY_SIMPLEX, 0.42, c_muted, 1, cv2.LINE_AA)
    cv2.line(overlay, (68, 172), (380, 172), (90, 110, 130), 1, cv2.LINE_AA)
    if t < 2.3:
        stage, eq = "STAGE 01 // VASCULAR STEMS & LANCEOLATE FOLIAGE", "S(u,v) : Bezier Spline Transport + Parallel Venation"
    elif t < 4.6:
        stage, eq = "STAGE 02 // RAY FLORET ISOLINE BLUEPRINT", "r(u) = w * sin(pi * u^0.75)^0.8 + Recurve(u)"
    elif t < 7.8:
        stage, eq = "STAGE 03 // RADIAL WHORLS & PIGMENT GRADIENT", "3 Whorls x Spoon Florets + SSS Shader"
    else:
        stage, eq = "STAGE 04 // BUTTON DISK & COMPLETE SPECIMEN", "Dense Disk Florets + Full 3D Bouquet Turntable"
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
    L.SCENE_ELEMENTS = build_chrysanthemum_scene()

    if "--preview" in sys.argv:
        for sec in [1.8, 3.8, 6.4, 11.5]:
            f = int(round((sec / DURATION) * (TOTAL_FRAMES - 1)))
            t0 = time.time()
            img = L.render_frame(f, TOTAL_FRAMES)
            cv2.imwrite(os.path.join(here, f"chrys_preview_{sec:.1f}s.png"), img)
            print(f"preview {sec}s in {time.time() - t0:.2f}s")

    elif "--render" in sys.argv:
        i = sys.argv.index("--render")
        start, end = int(sys.argv[i + 1]), int(sys.argv[i + 2])
        with open(os.path.join(here, f"chunk_{start:04d}.bgr"), "wb") as fh:
            for f in range(start, min(end, TOTAL_FRAMES)):
                fh.write(L.render_frame(f, TOTAL_FRAMES).tobytes())
        print(f"rendered frames {start}-{end}")

    elif "--mux" in sys.argv:
        chunks = sorted(glob.glob(os.path.join(here, "chunk_*.bgr")))
        out = os.path.join(here, "chrysanthemum_3d_animation.mp4")
        cmd = ["ffmpeg", "-y", "-f", "rawvideo", "-vcodec", "rawvideo", "-s", f"{WIDTH}x{HEIGHT}",
               "-pix_fmt", "bgr24", "-r", str(FPS), "-i", "-", "-c:v", "libx264", "-preset", "medium",
               "-crf", "17", "-pix_fmt", "yuv420p", "-movflags", "+faststart", out]
        p = subprocess.Popen(cmd, stdin=subprocess.PIPE, stderr=subprocess.PIPE)
        for c in chunks:
            with open(c, "rb") as fh:
                p.stdin.write(fh.read())
        p.stdin.close()
        p.wait()
        print("wrote", out)
