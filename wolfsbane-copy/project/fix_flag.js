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
    
    const searchString = \      {/* UAE Flag watermark background */}
      <div style={{
        position: "absolute",
        inset: 0,
        backgroundImage: "url('../assets/uae-flag.webp')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        opacity: 0.12, // Subtle watermark to keep text highly readable
        zIndex: 0,
        pointerEvents: "none"
      }} />\;

    const replaceString = \      {/* Abstract UI UAE Flag background */}
      <div style={{
        position: "absolute",
        inset: 0,
        background: \\\
          linear-gradient(90deg, rgba(200, 16, 46, 0.035) 0%, rgba(200, 16, 46, 0.035) 15%, transparent 15%),
          linear-gradient(180deg, rgba(0, 115, 47, 0.035) 0%, rgba(0, 115, 47, 0.035) 33.33%, transparent 33.33%),
          linear-gradient(0deg, rgba(0, 0, 0, 0.035) 0%, rgba(0, 0, 0, 0.035) 33.33%, transparent 33.33%)
        \\\,
        zIndex: 0,
        pointerEvents: "none"
      }} />\;
    
    text = text.replace(searchString, replaceString);
    fs.writeFileSync(file, text, 'utf8');
    console.log('Fixed', file);
}
