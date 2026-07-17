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
    
    // Replace the glassmorphic styling with the requested styling
    const searchString = "border: '1px solid rgba(255, 255, 255, 0.15)', borderRadius: '4px', overflow: 'hidden', boxShadow: '0 4px 15px rgba(0,0,0,0.4)', background: 'rgba(255, 255, 255, 0.02)'";
    const replaceString = "border: '1.5px solid var(--accent)', borderRadius: '12px', overflow: 'hidden', background: 'rgba(255, 255, 255, 0.02)'";
    
    text = text.replace(searchString, replaceString);
    
    fs.writeFileSync(file, text, 'utf8');
    console.log('Fixed', file);
}
