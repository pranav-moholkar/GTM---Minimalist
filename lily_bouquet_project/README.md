# Lily + Chrysanthemum + Rose Bouquet Animation

Procedurally built 3D botanical animation (1080×1920, 30 fps, 16 seconds):
lilies, chrysanthemums and roses in a 360° turntable, followed by the cat spawn.

## Setup in VS Code

1. Open this folder in VS Code (File → Open Folder).
2. Create a virtual environment (terminal in VS Code):
   - macOS/Linux: `python3 -m venv .venv && source .venv/bin/activate`
   - Windows: `python -m venv .venv` then `.venv\Scripts\activate`
3. Install dependencies: `pip install -r requirements.txt`
4. Install ffmpeg and make sure `ffmpeg -version` works in the terminal:
   - macOS: `brew install ffmpeg`
   - Windows: `winget install ffmpeg`
   - Linux: `sudo apt install ffmpeg`

## Run

    python make_video.py

Rendering takes several minutes. The final file is `lily_chrysanthemum_roses_360_cat.mp4`.

## Files

- `make_video.py` – runs the whole pipeline
- `generate_lily_animation.py` – lily geometry, camera, shading, HUD helpers (base engine)
- `spin_base.py` – same engine with a full 360° camera orbit
- `chrysanthemum_animation.py` – chrysanthemum head builder
- `combined_animation.py` – lilies + chrysanthemums scene and HUD
- `spin_bouquet.py` – adds extra chrysanthemums
- `roses.py` – adds roses and the final bouquet scene
- `cat_outro.py` – cat image spawn animation (uses `cat.jpeg`)

## Tips

- To preview single frames without rendering the full video, run `python roses.py --preview`.
- Change `DURATION` or `FPS` in `generate_lily_animation.py` to adjust length or frame rate.
