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
    
    // Add keyframes if not exists
    if (!text.includes('@keyframes border-spin')) {
        text = text.replace('</style>', '@keyframes border-spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }\n</style>');
    }
    
    // Replace the cap-img-container
    const searchStr = /<div className="cap-img-container".*?<\/div>/s;
    const replaceStr = \<div className="cap-img-container" style={{ marginRight: "30px", flexShrink: 0, width: '180px', height: '100px', borderRadius: '4px', position: 'relative', overflow: 'hidden', padding: '1px', boxShadow: '0 4px 15px rgba(0,0,0,0.6)', backgroundColor: 'rgba(255, 255, 255, 0.15)' }}>
  <div style={{ position: 'absolute', top: '-50%', left: '-50%', width: '200%', height: '200%', background: 'conic-gradient(from 0deg, transparent 60%, var(--accent) 100%)', animation: 'border-spin 3s linear infinite', zIndex: 0 }} />
  <div style={{ position: 'relative', width: '100%', height: '100%', borderRadius: '3px', overflow: 'hidden', zIndex: 1, background: '#111' }}>
     <img src={\\\ssets/cap-\\\.png\\\} alt={cap.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
  </div>
</div>\;
    text = text.replace(searchStr, replaceStr);
    
    fs.writeFileSync(file, text, 'utf8');
    console.log('Fixed', file);
}
