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
    
    // 1. Grid container
    text = text.replace(/display: "grid", flex: 1, overflow: "hidden", minHeight: 460 \}\}/g, 'display: "grid", flex: 1, overflow: "hidden", minHeight: 460, placeItems: "center" }}');
    
    // 2. vm-layer alignItems
    text = text.replace(/alignItems: "center", justifyContent: "center", padding: "var\(--vm-layer-padding, 0 212px\)", height: "var\(--vm-layer-height\)"/g, 'alignItems: "stretch", justifyContent: "center", padding: "var(--vm-layer-padding, 0 212px)", height: "var(--vm-layer-height)"');
    
    // 3. Cell justifyContent
    text = text.replace(/flexDirection: "column", justifyContent: "center" \}\}>/g, 'flexDirection: "column", justifyContent: "flex-start" }}>');
    
    // 4. CSS Variable
    text = text.replace(/--vm-cell-padding: 48px 48px;/g, '--vm-cell-padding: 80px 48px;');
    
    fs.writeFileSync(file, text, 'utf8');
    console.log('Fixed', file);
}
