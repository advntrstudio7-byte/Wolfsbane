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
    
    const searchString = '      {/* UAE Flag watermark background */}\n' +
'      <div style={{\n' +
'        position: "absolute",\n' +
'        inset: 0,\n' +
'        backgroundImage: "url(\'../assets/uae-flag.webp\')",\n' +
'        backgroundSize: "cover",\n' +
'        backgroundPosition: "center",\n' +
'        backgroundRepeat: "no-repeat",\n' +
'        opacity: 0.12, // Subtle watermark to keep text highly readable\n' +
'        zIndex: 0,\n' +
'        pointerEvents: "none"\n' +
'      }} />';

    const replaceString = '      {/* Abstract UI UAE Flag background */}\n' +
'      <div style={{\n' +
'        position: "absolute",\n' +
'        inset: 0,\n' +
'        background: \n' +
'          linear-gradient(90deg, rgba(200, 16, 46, 0.04) 0%, rgba(200, 16, 46, 0.04) 15%, transparent 15%),\n' +
'          linear-gradient(180deg, rgba(0, 115, 47, 0.04) 0%, rgba(0, 115, 47, 0.04) 33.33%, transparent 33.33%),\n' +
'          linear-gradient(0deg, rgba(0, 0, 0, 0.04) 0%, rgba(0, 0, 0, 0.04) 33.33%, transparent 33.33%)\n' +
'        ,\n' +
'        zIndex: 0,\n' +
'        pointerEvents: "none"\n' +
'      }} />';
    
    text = text.replace(searchString, replaceString);
    fs.writeFileSync(file, text, 'utf8');
    console.log('Fixed', file);
}
