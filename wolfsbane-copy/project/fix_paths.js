const fs = require('fs');

const files = [
    'c:/Users/advnt/OneDrive/Desktop/Technovrid/wolfsbane-copy/project/Option-1/index.html',
    'c:/Users/advnt/OneDrive/Desktop/Technovrid/wolfsbane-copy/project/Option-2/index.html',
    'c:/Users/advnt/OneDrive/Desktop/Technovrid/wolfsbane-copy/project/Option-2/why-choose-us.html'
];

for (let file of files) {
    if (!fs.existsSync(file)) continue;
    let text = fs.readFileSync(file, 'utf8');

    // Replace strictly in Option folders
    text = text.replace(/src="assets\//g, 'src="../assets/');
    text = text.replace(/src='assets\//g, 'src=\'../assets/');
    text = text.replace(/src="uploads\//g, 'src="../uploads/');
    text = text.replace(/src='uploads\//g, 'src=\'../uploads/');
    
    text = text.replace(/url\('assets\//g, 'url(\'../assets/');
    text = text.replace(/url\("assets\//g, 'url("../assets/');
    text = text.replace(/url\('uploads\//g, 'url(\'../uploads/');
    text = text.replace(/url\("uploads\//g, 'url("../uploads/');

    text = text.replace(/logo: "assets\//g, 'logo: "../assets/');
    text = text.replace(/logo: 'assets\//g, 'logo: \'../assets/');
    text = text.replace(/logo: "uploads\//g, 'logo: "../uploads/');
    text = text.replace(/logo: 'uploads\//g, 'logo: \'../uploads/');

    text = text.replace(/photo: "assets\//g, 'photo: "../assets/');
    text = text.replace(/photo: 'assets\//g, 'photo: \'../assets/');
    text = text.replace(/photo: "uploads\//g, 'photo: "../uploads/');
    text = text.replace(/photo: 'uploads\//g, 'photo: \'../uploads/');

    text = text.replace(/img: "assets\//g, 'img: "../assets/');
    text = text.replace(/img: "uploads\//g, 'img: "../uploads/');

    fs.writeFileSync(file, text, 'utf8');
    console.log('Fixed', file);
}
