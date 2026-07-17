const fs = require('fs');
let lines = fs.readFileSync('why-choose-us.html', 'utf8').split('\n');

let startCSS = lines.findIndex(l => l.includes('nav {'));
let endCSS = lines.findIndex((l, i) => i > startCSS && l.includes('.mobile-menu a:hover'));

if (startCSS > -1 && endCSS > -1) {
  lines.splice(startCSS, endCSS - startCSS + 1, `  nav.top {
    position: fixed;
    top: 0; left: 0; right: 0;
    z-index: 60;
    display: flex; align-items: center; justify-content: space-between;
    padding: 18px 32px;
    background: rgba(0, 0, 0, 0.5);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    transition: background .3s ease, border-color .3s ease, padding .3s ease;
    border-bottom: 1px solid rgba(255,255,255,0.06);
  }
  nav.top.scrolled {
    background: rgba(0, 0, 0, 0.8);
    backdrop-filter: blur(18px);
    -webkit-backdrop-filter: blur(18px);
    border-bottom: 1px solid rgba(255,255,255,0.10);
  }
  nav .brand {
    display: flex; align-items: center; gap: 12px;
    font-family: 'Bebas Neue', sans-serif;
    font-size: 22px; letter-spacing: 0.16em;
    color: white;
  }
  nav .links { display: flex; gap: 6px; }
  nav .links a {
    color: var(--fg-mute);
    text-decoration: none;
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    padding: 8px 14px;
    transition: color .2s ease;
  }
  nav .links a:hover, nav .links a.active { color: white; }
  
  /* Hamburger button */
  .hamburger {
    display: none;
    flex-direction: column;
    justify-content: center;
    gap: 5px;
    background: none;
    border: none;
    cursor: pointer;
    padding: 6px;
    z-index: 70;
  }
  .ham-line {
    display: block;
    width: 22px;
    height: 1.5px;
    background: white;
    transition: transform 0.25s ease, opacity 0.25s ease;
    transform-origin: center;
  }
  .hamburger.open .ham-line:nth-child(1) { transform: translateY(6.5px) rotate(45deg); }
  .hamburger.open .ham-line:nth-child(2) { opacity: 0; }
  .hamburger.open .ham-line:nth-child(3) { transform: translateY(-6.5px) rotate(-45deg); }
  
  /* Mobile menu overlay */
  .mobile-menu {
    position: fixed;
    top: 0; left: 0; right: 0;
    background: rgba(8,8,10,0.97);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    padding: 80px 28px 40px;
    display: none;
    flex-direction: column;
    gap: 4px;
    z-index: 65;
    border-bottom: 1px solid var(--line);
  }
  .mobile-menu a {
    color: var(--fg-mute);
    text-decoration: none;
    font-family: 'JetBrains Mono', monospace;
    font-size: 13px;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    padding: 14px 0;
    border-bottom: 1px solid rgba(255,255,255,0.06);
    transition: color .2s;
  }
  .mobile-menu a:hover, .mobile-menu a.active { color: white; }`);
} else {
  console.log('CSS block not found');
}

let htmlStart = lines.findIndex(l => l.includes('<nav>'));
let htmlEnd = lines.findIndex((l, i) => i > htmlStart && l.includes('</nav>'));

if (htmlStart > -1 && htmlEnd > -1) {
  lines.splice(htmlStart, htmlEnd - htmlStart + 1, `  <nav class="top" id="main-nav">
    <a href="index-option-1.html" class="brand" style="text-decoration: none;">
      <img src="assets/wolfsbane-logo-new.png" alt="WolfSbane" style="height: 52px; width: auto; display: block; object-fit: contain; mix-blend-mode: screen;" />
    </a>
    <div class="links">
      <a href="index-option-1.html">HOME</a>
      <a href="index-option-1.html#suppliers">SUPPLIERS</a>
      <a href="why-choose-us.html" class="active">WHY CHOOSE US</a>
      <a href="index-option-1.html#footer">CONTACT</a>
    </div>
    <button class="hamburger" aria-label="Menu" onclick="toggleMenu()">
      <span class="ham-line"></span>
      <span class="ham-line"></span>
      <span class="ham-line"></span>
    </button>
    <div class="mobile-menu" id="mobileMenu" style="display: none;">
      <a href="index-option-1.html" onclick="toggleMenu()">HOME</a>
      <a href="index-option-1.html#suppliers" onclick="toggleMenu()">SUPPLIERS</a>
      <a href="why-choose-us.html" class="active" onclick="toggleMenu()">WHY CHOOSE US</a>
      <a href="index-option-1.html#footer" onclick="toggleMenu()">CONTACT</a>
    </div>
  </nav>`);
} else {
  console.log('HTML block not found');
}

let mediaQuery = lines.findIndex(l => l.includes('nav { padding: 0 24px; gap: 20px; }'));
if (mediaQuery > -1) {
  lines[mediaQuery] = '    nav.top .links { display: none; }';
  lines[mediaQuery+1] = '    .hamburger { display: flex; }';
}

let mediaQuery2 = lines.findIndex(l => l.includes('nav a.nav-label { display: none; }'));
if (mediaQuery2 > -1) {
  lines[mediaQuery2] = '';
}

let jsStart = lines.findIndex(l => l.includes('function toggleMenu() {'));
if (jsStart > -1) {
  lines.splice(jsStart, 0, `  window.addEventListener('scroll', () => {
    const nav = document.getElementById('main-nav');
    if (nav) {
      if (window.scrollY > 40) nav.classList.add('scrolled');
      else nav.classList.remove('scrolled');
    }
  });\n`);
}

fs.writeFileSync('why-choose-us.html', lines.join('\n'));
console.log('Successfully completed line replacement');
