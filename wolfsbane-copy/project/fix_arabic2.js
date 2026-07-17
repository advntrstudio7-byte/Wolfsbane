const fs = require('fs');

const masterPath = 'c:/Users/advnt/OneDrive/Desktop/Technovrid/wolfsbane-copy/project/wolfsbane-final-website/Master.html';
const option1Path = 'c:/Users/advnt/OneDrive/Desktop/Technovrid/wolfsbane-copy/project/index-option-1.html';
const option2Path = 'c:/Users/advnt/OneDrive/Desktop/Technovrid/wolfsbane-copy/project/index-option-2.html';

const masterText = fs.readFileSync(masterPath, 'utf8');

const aboutRegex = /const arText = "[\s\S]+?";/;
const visionRegex = /\{\/\* ARABIC LAYER \*\/\}[\s\S]+?\{\/\* end text columns \*\/\}/;
const contactRegex = /const arContent = \{[\s\S]+?\};/;

const aboutMatch = masterText.match(aboutRegex);
const visionMatch = masterText.match(visionRegex);
const contactMatch = masterText.match(contactRegex);

function fixFile(filePath) {
    if (!fs.existsSync(filePath)) return;
    let text = fs.readFileSync(filePath, 'utf8');
    text = text.replace(/const arText = "[\s\S]+?";/, aboutMatch[0]);
    text = text.replace(/\{\/\* ARABIC LAYER \*\/\}[\s\S]+?\{\/\* end text columns \*\/\}/, visionMatch[0]);
    text = text.replace(/const arContent = \{[\s\S]+?\};/, contactMatch[0]);
    text = text.replace(/\{isAr \? "[^"]+" : "ABOUT US"\}/, '{isAr ? "?? ???" : "ABOUT US"}');
    fs.writeFileSync(filePath, text, 'utf8');
    console.log('Fixed:', filePath);
}

fixFile(option1Path);
fixFile(option2Path);
