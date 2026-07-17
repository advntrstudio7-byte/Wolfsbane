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
    
    // Replace the justification in the capabilities modal
    const searchString = 'color: "var(--fg-mute)", fontSize: "15px", lineHeight: 1.7, margin: 0, textAlign: "justify"';
    const replaceString = 'color: "var(--fg-mute)", fontSize: "15px", lineHeight: 1.7, margin: 0, textAlign: "left"';
    
    text = text.replace(searchString, replaceString);
    
    fs.writeFileSync(file, text, 'utf8');
    console.log('Fixed', file);
}
