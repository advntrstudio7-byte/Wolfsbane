import os
import sys

try:
    from PIL import Image
except ImportError:
    import subprocess
    subprocess.check_call([sys.executable, "-m", "pip", "install", "Pillow"])
    from PIL import Image

webp_path = r"C:\Users\advnt\OneDrive\Desktop\Technovrid\assets\out3.webp"
out_dir = r"c:\Users\advnt\OneDrive\Desktop\Technovrid\wolfsbane-copy\project\assets\out3-sequence"
os.makedirs(out_dir, exist_ok=True)

try:
    img = Image.open(webp_path)
    frames = getattr(img, "n_frames", 1)
    print(f"Total frames to extract: {frames}")

    for i in range(frames):
        img.seek(i)
        # Convert to RGB to ensure clean pixel data
        frame = img.convert("RGB")
        frame_path = os.path.join(out_dir, f"frame_{i+1:04d}.webp")
        
        # Maximize quality entirely. Using lossless=True guarantees 100% pixel-perfect
        # extraction with zero compression artifacts.
        frame.save(frame_path, "WEBP", lossless=True, quality=100)
        
        if i % 50 == 0:
            print(f"Extracted {i} frames losslessly...")
    
    print(f"Successfully extracted {frames} lossless frames.")
except Exception as e:
    print(f"Error: {e}")
