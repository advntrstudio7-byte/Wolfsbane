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
    
    // 1. Shift number left
    text = text.replace(/translate\(-65px, -50%\)/g, 'translate(-85px, -50%)');
    
    // 2. Glassmorphic outline
    text = text.replace(/border: '1px solid rgba\(220,165,110,0\.5\)', boxShadow: '0 0 15px rgba\(220,165,110,0\.2\)'/g, "border: '1px solid rgba(255, 255, 255, 0.15)', borderRadius: '4px', overflow: 'hidden', boxShadow: '0 4px 15px rgba(0,0,0,0.4)', background: 'rgba(255, 255, 255, 0.02)'");
    
    fs.writeFileSync(file, text, 'utf8');
    console.log('Fixed', file);
}
