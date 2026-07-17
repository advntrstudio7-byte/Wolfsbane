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
    
    // Change left back to justify
    text = text.replace(/textAlign: "left"/g, 'textAlign: "justify"');
    // Change right back to justify for Arabic
    text = text.replace(/textAlign: "right", fontFamily: "'Cairo'/g, 'textAlign: "justify", fontFamily: "\\'Cairo\\'');
    
    // Also the Arabic title has textAlign: "right", let's make sure we don't accidentally justify the h2.
    // Wait, the h2 has textAlign: "right". We only want to replace the p tags. Let's be precise.
    
    // Let's reload text
    text = fs.readFileSync(file, 'utf8');
    
    // Precise P tag replace for English
    text = text.replace(/<p style=\{\{ fontSize: "13\.5px", lineHeight: 1\.5, color: "var\(--fg-mute\)", margin: 0, textAlign: "left" \}\}>/g, '<p style={{ fontSize: "13.5px", lineHeight: 1.5, color: "var(--fg-mute)", margin: 0, textAlign: "justify" }}>');
    
    // Precise P tag replace for Arabic
    text = text.replace(/<p style=\{\{ fontSize: "13\.5px", lineHeight: 1\.7, color: "var\(--fg-mute\)", margin: 0, textAlign: "right", fontFamily: "'Cairo', sans-serif" \}\}>/g, '<p style={{ fontSize: "13.5px", lineHeight: 1.7, color: "var(--fg-mute)", margin: 0, textAlign: "justify", fontFamily: "\\'Cairo\\', sans-serif" }}>');
    
    // Fix the title alignment by changing justifyContent from "center" to "flex-start" in the Vision/Mission cell divs
    // The exact div string:
    // <div style={{ flex: 1, width: "var(--vm-cell-width)", height: "var(--vm-cell-height)", padding: "var(--vm-cell-padding, 0 50px)", boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "center" }}>
    text = text.replace(/justifyContent: "center" \}\}>\s*<h2 style=\{\{ fontFamily/g, 'justifyContent: "flex-start" }}>\n              <h2 style={{ fontFamily');
    
    fs.writeFileSync(file, text, 'utf8');
    console.log('Fixed', file);
}
