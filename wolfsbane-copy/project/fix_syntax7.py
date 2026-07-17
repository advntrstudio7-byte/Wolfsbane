
import os

files = [
    "c:/Users/advnt/OneDrive/Desktop/Technovrid/wolfsbane-copy/project/Option-1/index.html",
    "c:/Users/advnt/OneDrive/Desktop/Technovrid/wolfsbane-copy/project/Option-2/index.html",
    "c:/Users/advnt/OneDrive/Desktop/Technovrid/wolfsbane-copy/project/index-option-1.html",
    "c:/Users/advnt/OneDrive/Desktop/Technovrid/wolfsbane-copy/project/index-option-2.html"
]

for file in files:
    if not os.path.exists(file):
        continue
    with open(file, "r", encoding="utf-8") as f:
        lines = f.readlines()
    
    fixed = False
    for i, line in enumerate(lines):
        if "alt={cap.title}" in line and "ssets/cap" in line:
            lines[i] = "     <img src={`assets/cap-${idx + 1}.png`} alt={cap.title} style={{ width: \"100%\", height: \"100%\", objectFit: \"cover\" }} />\n"
            fixed = True
            
    if fixed:
        with open(file, "w", encoding="utf-8") as f:
            f.writelines(lines)
        print("Fixed " + file)

