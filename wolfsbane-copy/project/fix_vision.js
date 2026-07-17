const fs = require('fs');

const files = [
    'c:/Users/advnt/OneDrive/Desktop/Technovrid/wolfsbane-copy/project/Option-1/index.html',
    'c:/Users/advnt/OneDrive/Desktop/Technovrid/wolfsbane-copy/project/Option-2/index.html',
    'c:/Users/advnt/OneDrive/Desktop/Technovrid/wolfsbane-copy/project/index-option-1.html',
    'c:/Users/advnt/OneDrive/Desktop/Technovrid/wolfsbane-copy/project/index-option-2.html'
];

for (let file of files) {
    if (!fs.existsSync(file)) continue;
    let text = fs.readFileSync(file, 'utf8');

    // 1. Replace wrap height 560
    text = text.replace(/className="wrap" style=\{\{ position: "relative", zIndex: 2, display: "flex", flexDirection: "column", height: 560 \}\}/g, 'className="wrap" style={{ position: "relative", zIndex: 2, display: "flex", flexDirection: "column", minHeight: 560 }}');
    
    // 2. Change relative flex container to grid
    text = text.replace(/<div style=\{\{ position: "relative", flex: 1, overflow: "hidden", minHeight: 460 \}\}>/g, '<div style={{ display: "grid", flex: 1, overflow: "hidden", minHeight: 460 }}>');

    // 3. EN layer
    // First we check what exactly is there, my previous replace changed it to !showAr ? "relative" : "absolute", let's just target the whole string up to display: "flex"
    // Wait, let's just replace the style completely.
    text = text.replace(/style=\{\{ position: [^,]+, inset: 0, display: "flex", flexDirection: "var\(--vm-direction\)"/g, 'style={{ gridArea: "1 / 1", display: "flex", flexDirection: "var(--vm-direction)"');
    // For Option-2 which didn't get updated by my previous replace, it will have position: "absolute", inset: 0,
    text = text.replace(/style=\{\{ position: "absolute", inset: 0, display: "flex", flexDirection: "var\(--vm-direction\)"/g, 'style={{ gridArea: "1 / 1", display: "flex", flexDirection: "var(--vm-direction)"');

    fs.writeFileSync(file, text, 'utf8');
    console.log('Fixed', file);
}
