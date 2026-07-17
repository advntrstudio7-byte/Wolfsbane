const fs = require('fs');

const masterPath = 'c:/Users/advnt/OneDrive/Desktop/Technovrid/wolfsbane-copy/project/wolfsbane-final-website/Master.html';
const option1Path = 'c:/Users/advnt/OneDrive/Desktop/Technovrid/wolfsbane-copy/project/Option-1/index.html';
const option2Path = 'c:/Users/advnt/OneDrive/Desktop/Technovrid/wolfsbane-copy/project/Option-2/index.html';

const masterText = fs.readFileSync(masterPath, 'utf8');

// Extract the three sections from Master.html
const aboutRegex = /const arText = "[\s\S]+?";/;
const visionRegex = /\{\/\* ARABIC LAYER \*\/\}[\s\S]+?\{\/\* end text columns \*\/\}/;
const contactRegex = /const arContent = \{[\s\S]+?\};/;

const aboutMatch = masterText.match(aboutRegex);
const visionMatch = masterText.match(visionRegex);
const contactMatch = masterText.match(contactRegex);

if (!aboutMatch || !visionMatch || !contactMatch) {
    console.error('Failed to extract Arabic from Master.html');
    process.exit(1);
}

function fixFile(filePath) {
    let text = fs.readFileSync(filePath, 'utf8');
    
    // Replace About section
    text = text.replace(/const arText = "[\s\S]+?";/, aboutMatch[0]);
    
    // Replace Vision & Mission ARABIC LAYER section
    text = text.replace(/\{\/\* ARABIC LAYER \*\/\}[\s\S]+?\{\/\* end text columns \*\/\}/, visionMatch[0]);
    
    // Replace Chairman's Message arContent section
    text = text.replace(/const arContent = \{[\s\S]+?\};/, contactMatch[0]);
    
    // Wait, are there any other Arabic strings? 
    // From Master.html, we also have: {isAr ? "?? ???" : "ABOUT US"}
    text = text.replace(/\{isAr \? "[^"]+" : "ABOUT US"\}/, '{isAr ? "?? ???" : "ABOUT US"}');
    
    fs.writeFileSync(filePath, text, 'utf8');
    console.log('Fixed:', filePath);
}

fixFile(option1Path);
fixFile(option2Path);
