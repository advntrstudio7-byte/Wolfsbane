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
    
    // 1. Reduce width of the text container to force 4 lines
    text = text.replace(/maxWidth: '400px'/g, "maxWidth: '280px'");
    
    // 2. Push image left by adding marginRight to the image container
    // Original: <div className="cap-img-container" style={{ flexShrink: 0, width: '180px', height: '100px', border: '1px solid rgba(255, 255, 255, 0.15)'
    text = text.replace(/className="cap-img-container" style=\{\{ flexShrink: 0/g, 'className="cap-img-container" style={{ marginRight: "30px", flexShrink: 0');
    
    fs.writeFileSync(file, text, 'utf8');
    console.log('Fixed', file);
}
