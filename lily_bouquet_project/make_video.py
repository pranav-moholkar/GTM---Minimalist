#!/usr/bin/env python3
"""
One-shot builder for the lily + chrysanthemum + rose bouquet video with the cat ending.

Steps:
  1. Render all 390 bouquet frames (roses.py) into a raw chunk file
  2. Encode the bouquet to MP4
  3. Render the 3-second cat spawn clip, starting from the bouquet's last frame
  4. Join bouquet + cat into the final MP4

Requires: Python 3.9+, numpy, opencv-python, and ffmpeg on your PATH.
Output:   lily_chrysanthemum_roses_360_cat.mp4 (next to this script)
"""
import os, sys, glob, subprocess

HERE = os.path.dirname(os.path.abspath(__file__))
os.chdir(HERE)
PY = sys.executable


def run(cmd, **kw):
    print("->", " ".join(cmd))
    subprocess.run(cmd, check=True, **kw)


def main():
    # Clear stale intermediate files
    for pattern in ["rose_chunk_*.bgr", "cat_chunk.bgr"]:
        for f in glob.glob(pattern):
            os.remove(f)

    print("Step 1/4: rendering bouquet frames (this takes a few minutes)...")
    run([PY, "roses.py", "--render", "0", "390"])

    print("Step 2/4: encoding bouquet video...")
    run([PY, "roses.py", "--mux"])
    bouquet = "lily_chrysanthemum_rose_360.mp4"

    print("Step 3/4: rendering cat spawn clip...")
    last = "last_frame.png"
    run(["ffmpeg", "-y", "-v", "error", "-sseof", "-0.1", "-i", bouquet, "-frames:v", "1", last])
    env = dict(os.environ, LAST_FRAME=last)
    subprocess.run([PY, "cat_outro.py"], check=True, env=env)
    run(["ffmpeg", "-y", "-v", "error", "-f", "rawvideo", "-pix_fmt", "bgr24", "-s", "1080x1920",
         "-r", "30", "-i", "cat_chunk.bgr", "-c:v", "libx264", "-preset", "medium", "-crf", "17",
         "-pix_fmt", "yuv420p", "cat_clip.mp4"])

    print("Step 4/4: joining bouquet and cat...")
    out = "lily_chrysanthemum_roses_360_cat.mp4"
    run(["ffmpeg", "-y", "-v", "error", "-i", bouquet, "-i", "cat_clip.mp4",
         "-filter_complex", "[0:v][1:v]concat=n=2:v=1:a=0[v]", "-map", "[v]",
         "-c:v", "libx264", "-preset", "medium", "-crf", "17", "-pix_fmt", "yuv420p",
         "-movflags", "+faststart", out])
    print("Done:", os.path.join(HERE, out))


if __name__ == "__main__":
    main()
