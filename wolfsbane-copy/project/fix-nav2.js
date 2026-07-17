const fs = require('fs');
let content = fs.readFileSync('why-choose-us.html', 'utf8');

// 1. Replace CSS
const oldCssStr = `  /* ─── NAV ─── */
  nav {
    position: fixed; top: 0; left: 0; right: 0; z-index: 100;
    background: rgba(250,250,250,0.92);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border-bottom: 1px solid var(--line);
    display: flex; align-items: center;
    height: 88px;
    padding: 0 32px;
    gap: 0;
    box-sizing: border-box;
  }
  nav .logo-link { display: flex; align-items: center; margin-right: auto; }
  nav .logo-link img { height: 52px; max-height: 52px; width: auto; object-fit: contain; mix-blend-mode: multiply; }
  nav .nav-links { display: flex; align-items: center; gap: 6px; }
  nav a {
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px; letter-spacing: 0.22em;
    text-transform: uppercase; text-decoration: none;
    color: var(--fg-mute);
    transition: color 0.2s;
    padding: 8px 14px;
  }
  nav a:hover, nav a.active { color: var(--accent); }
  nav .nav-links a.active {
    color: var(--accent);
    padding-bottom: 7px;
    border-bottom: 1px solid var(--accent);
  }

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
    z-index: 120;
  }
  .ham-line {
    display: block;
    width: 22px;
    height: 1.5px;
    background: #111;
    transition: transform 0.25s ease, opacity 0.25s ease;
    transform-origin: center;
  }
  .hamburger.open .ham-line:nth-child(1) { transform: translateY(6.5px) rotate(45deg); }
  .hamburger.open .ham-line:nth-child(2) { opacity: 0; }
  .hamburger.open .ham-line:nth-child(3) { transform: translateY(-6.5px) rotate(-45deg); }

  /* Mobile menu overlay */
  .mobile-menu {
    position: fixed;
    top: 64px; left: 0; right: 0;
    background: rgba(250,250,250,0.97);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    padding: 20px 28px 40px;
    display: none;
    flex-direction: column;
    gap: 4px;
    z-index: 110;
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
    border-bottom: 1px solid var(--line);
    transition: color .2s;
  }
  .mobile-menu a:hover, .mobile-menu a.active { color: var(--accent); }`;

const newCssStr = `  /* ─── NAV ─── */
  nav.top {
    position: fixed;
    top: 0; left: 0; right: 0;
    z-index: 100;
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
    z-index: 120;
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
    z-index: 110;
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
  .mobile-menu a:hover, .mobile-menu a.active { color: white; }`;

// Fix Unicode issues in search string
let normalizedContent = content.replace(/[^\x00-\x7F]/g, '?');
let normalizedOldCss = oldCssStr.replace(/[^\x00-\x7F]/g, '?');

if (normalizedContent.indexOf(normalizedOldCss.substring(20, 200)) > -1) {
    let startIdx = normalizedContent.indexOf(normalizedOldCss.substring(20, 200)) - 20;
    let endIdx = startIdx + oldCssStr.length;
    content = content.substring(0, startIdx) + newCssStr + content.substring(endIdx);
}

// 2. Fix Media queries
content = content.replace('    nav { padding: 0 24px; gap: 20px; }\n    nav .nav-links { display: none; }', '    nav.top .links { display: none; }');
content = content.replace('    nav a.nav-label { display: none; }\n', '');

// 3. Replace HTML
const oldHtml = `<nav>
  <a href="index.html" class="logo-link">
    <img src="assets/wolfsbane-logo-new.png" alt="WolfSbane" />
  </a>
  <div class="nav-links">
    <a href="index.html">Home</a>
    <a href="index.html#suppliers">Suppliers</a>
    <a href="index.html#capabilities">Our Trading</a>
    <a href="why-choose-us.html" class="active">Why Choose Us</a>
    <a href="#footer">Contact</a>
  </div>
  <button class="hamburger" aria-label="Menu" onclick="toggleMenu()">
    <span class="ham-line"></span>
    <span class="ham-line"></span>
    <span class="ham-line"></span>
  </button>
  <div class="mobile-menu" id="mobileMenu">
    <a href="index.html" onclick="toggleMenu()">Home</a>
    <a href="index.html#suppliers" onclick="toggleMenu()">Suppliers</a>
    <a href="index.html#capabilities" onclick="toggleMenu()">Our Trading</a>
    <a href="why-choose-us.html" class="active" onclick="toggleMenu()">Why Choose Us</a>
    <a href="#footer" onclick="toggleMenu()">Contact</a>
  </div>
</nav>`;

const newHtml = `<nav class="top" id="main-nav">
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
</nav>`;

if (content.indexOf('<nav>') > -1) {
    let s = content.indexOf('<nav>');
    let e = content.indexOf('</nav>') + 6;
    content = content.substring(0, s) + newHtml + content.substring(e);
}

// 4. Add scroll script
content = content.replace('function toggleMenu() {', `window.addEventListener('scroll', () => {
    const nav = document.getElementById('main-nav');
    if (nav) {
      if (window.scrollY > 40) nav.classList.add('scrolled');
      else nav.classList.remove('scrolled');
    }
  });

  function toggleMenu() {`);

fs.writeFileSync('why-choose-us.html', content);
console.log('Fixed successfully');
