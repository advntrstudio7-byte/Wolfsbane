
const fs = require("fs");
const files = [
    "c:/Users/advnt/OneDrive/Desktop/Technovrid/wolfsbane-copy/project/Option-1/index.html",
    "c:/Users/advnt/OneDrive/Desktop/Technovrid/wolfsbane-copy/project/Option-2/index.html",
    "c:/Users/advnt/OneDrive/Desktop/Technovrid/wolfsbane-copy/project/index-option-1.html",
    "c:/Users/advnt/OneDrive/Desktop/Technovrid/wolfsbane-copy/project/index-option-2.html"
];
for (let file of files) {
    if (!fs.existsSync(file)) continue;
    let text = fs.readFileSync(file, "utf8");
    
    // Fix the corrupted src attribute
    text = text.replace(/<img src=\{ ssets\/cap-\.png\} /g, "<img src={`assets/cap-${idx + 1}.png`} ");
    
    fs.writeFileSync(file, text, "utf8");
    console.log("Fixed", file);
}

