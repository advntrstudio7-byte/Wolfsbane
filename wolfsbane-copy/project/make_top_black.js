const fs = require('fs');

function processFile(filename) {
    if (!fs.existsSync(filename)) return;
    let content = fs.readFileSync(filename, 'utf8');

    // 1. Change BG WRAPPER background
    // Look for <div style="position: relative; background: url('uploads/pasted-1782695667404-0.png') center top / cover no-repeat; background-color: #EBEBEB;
    const bgRegex = /<div style="position: relative; background: url\('[^']+'\) center top \/ cover no-repeat;\s*background-color: #EBEBEB;/g;
    content = content.replace(bgRegex, '<div style="position: relative; background: #0B0B0D;');
    
    // Also if it doesn't have the url, just in case
    const bgRegex2 = /<div style="position: relative; background-color: #EBEBEB;/g;
    content = content.replace(bgRegex2, '<div style="position: relative; background: #0B0B0D;');

    // 2. Add inline color: white to h2.sec-h
    content = content.replace(/<h2 class="sec-h"/g, '<h2 class="sec-h" style="color: white; ');
    // In case style already exists, it might become style="color: white; style="... Let's fix that
    content = content.replace(/style="color: white; style="/g, 'style="color: white; ');

    // 3. Make body-text lighter
    content = content.replace(/<p class="body-text"/g, '<p class="body-text" style="color: rgba(255,255,255,0.7);"');
    
    // 4. In capabilities.html there's a cap-title which is dark, we need it white too
    if (filename === 'capabilities.html') {
        content = content.replace(/<h3 class="cap-title">/g, '<h3 class="cap-title" style="color: white;">');
        content = content.replace(/<p class="cap-desc">/g, '<p class="cap-desc" style="color: rgba(255,255,255,0.7);">');
    }

    fs.writeFileSync(filename, content);
    console.log(`Updated ${filename}`);
}

processFile('why-choose-us.html');
processFile('capabilities.html');
