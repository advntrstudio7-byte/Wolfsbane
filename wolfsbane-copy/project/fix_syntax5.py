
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
        text = f.read()
    
    # Try different combinations of spaces, etc.
    text = text.replace("<img src={ ssets/cap-.png}", "<img src={`assets/cap-${idx + 1}.png`}")
    text = text.replace("src={ ssets/cap-.png}", "src={`assets/cap-${idx + 1}.png`}")
    
    with open(file, "w", encoding="utf-8") as f:
        f.write(text)
    print("Fixed " + file)

