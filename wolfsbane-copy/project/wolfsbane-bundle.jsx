/* global React, ReactDOM */
const { useEffect, useState, useRef } = React;

/* ============================================================ */
/* Icons — minimal geometric line icons (24x24 viewbox)         */
/* ============================================================ */

const Icon = ({ children, size = 24, stroke = 1.4, color = "currentColor", style }) =>
<svg viewBox="0 0 24 24" width={size} height={size} fill="none"
stroke={color} strokeWidth={stroke} strokeLinecap="square" strokeLinejoin="miter"
style={style}>
    {children}
  </svg>;


const IconCBRN = (p) =>
<Icon {...p}>
    {/* hex shield with trefoil triangles */}
    <path d="M12 2 L21 7 L21 17 L12 22 L3 17 L3 7 Z" />
    <circle cx="12" cy="12.5" r="1.6" />
    <path d="M12 10.9 V8.2" />
    <path d="M13.4 13.3 L15.7 14.6" />
    <path d="M10.6 13.3 L8.3 14.6" />
  </Icon>;

const IconTactical = (p) =>
<Icon {...p}>
    <path d="M3 6 H21 V18 H3 Z" />
    <path d="M3 10 H21" />
    <path d="M9 6 V18" />
    <path d="M15 6 V18" />
    <circle cx="12" cy="14" r="1.2" />
  </Icon>;

const IconComms = (p) =>
<Icon {...p}>
    <circle cx="12" cy="12" r="2.2" />
    <path d="M6.5 6.5 A8 8 0 0 0 6.5 17.5" />
    <path d="M17.5 6.5 A8 8 0 0 1 17.5 17.5" />
    <path d="M9.5 9.5 A4 4 0 0 0 9.5 14.5" />
    <path d="M14.5 9.5 A4 4 0 0 1 14.5 14.5" />
  </Icon>;

const IconEngineering = (p) =>
<Icon {...p}>
    <path d="M3 20 L9 14 L13 18 L21 10" />
    <path d="M15 10 H21 V16" />
    <path d="M3 4 H21" />
  </Icon>;

const IconSecurity = (p) =>
<Icon {...p}>
    <path d="M12 2 L20 5 V12 C20 17 12 22 12 22 C12 22 4 17 4 12 V5 Z" />
    <path d="M9 12 L11.5 14.5 L16 10" />
  </Icon>;

const IconShelter = (p) =>
<Icon {...p}>
    <path d="M3 19 L12 4 L21 19 Z" />
    <path d="M9 19 V13 H15 V19" />
    <path d="M12 13 V19" />
  </Icon>;

const IconBadge = (p) =>
<Icon {...p}>
    <circle cx="12" cy="9" r="5" />
    <path d="M8.5 13 L7 22 L12 19 L17 22 L15.5 13" />
  </Icon>;

const IconRadio = (p) =>
<Icon {...p}>
    <path d="M4 9 H20 V19 H4 Z" />
    <circle cx="9" cy="14" r="2" />
    <path d="M14 12 H18" />
    <path d="M14 15 H18" />
    <path d="M4 9 L10 4 L14 6" />
  </Icon>;

const IconHelmet = (p) =>
<Icon {...p}>
    <path d="M4 14 C4 9 8 5 12 5 C16 5 20 8 20 13 V16 H4 Z" />
    <path d="M4 16 H20" />
    <path d="M11 5 V8" />
  </Icon>;

const IconTank = (p) =>
<Icon {...p}>
    <path d="M3 16 H21 V19 H3 Z" />
    <path d="M5 13 H17 V16" />
    <path d="M17 11 L21 11 L21 14" />
    <path d="M9 13 V11 H13 V13" />
  </Icon>;

const IconBorder = (p) =>
<Icon {...p}>
    <path d="M3 20 L8 4 L13 20 L18 4 L21 13" />
  </Icon>;

const IconGov = (p) =>
<Icon {...p}>
    <path d="M2 20 H22" />
    <path d="M4 20 V10" />
    <path d="M8 20 V10" />
    <path d="M12 20 V10" />
    <path d="M16 20 V10" />
    <path d="M20 20 V10" />
    <path d="M2 10 H22" />
    <path d="M3 10 L12 4 L21 10" />
  </Icon>;

const IconFire = (p) =>
<Icon {...p}>
    <path d="M12 3 C13 7 17 9 17 14 A5 5 0 0 1 7 14 C7 11 9 10 9 8 C10 9 11 9 12 3 Z" />
  </Icon>;

const IconAlert = (p) =>
<Icon {...p}>
    <path d="M12 3 L22 20 H2 Z" />
    <path d="M12 10 V14" />
    <path d="M12 17 V17.5" />
  </Icon>;


/* Wolfsbane wordmark/mark — abstract geometric */
const WBMark = ({ size = 28, color = "var(--accent)" }) =>
<svg viewBox="0 0 32 32" width={size} height={size} fill="none">
    {/* angular W inside hex frame */}
    <path d="M16 2 L29 9 L29 23 L16 30 L3 23 L3 9 Z" stroke={color} strokeWidth="1.4" />
    <path d="M8 11 L11.5 21 L14.5 14 L17.5 21 L21 11" stroke="white" strokeWidth="1.6" strokeLinejoin="miter" strokeLinecap="square" />
    <circle cx="24" cy="8" r="1.4" fill={color} />
  </svg>;


/* ============================================================ */
/* Sections                                                      */
/* ============================================================ */

function Nav({ active, onJump }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const links = [
  ["hero", "Home"],
  ["suppliers", "Suppliers"],
  ["capabilities", "Our Trading"],
  ["contact", "Contact"]];

  return (
    <nav className={`top ${scrolled ? "scrolled" : ""}`}>
      <a href="#hero" onClick={(e) => {e.preventDefault();onJump("hero");}}
      className="brand" style={{ display: "flex", alignItems: "center", textDecoration: "none" }}>
        <img src={(window.__resources&&window.__resources["wbLogo"]||(window.__resources&&window.__resources["wbLogo"]||"assets/wolfsbane-logo-new.png"))} alt="WolfSbane — Military Equipment"
        style={{ height: 52, width: "auto", display: "block", objectFit: "contain", mixBlendMode: "screen" }} />
      </a>
      <div className="links">
        {links.map(([id, label]) =>
        <a key={id} href={`#${id}`}
        className={active === id ? "active" : ""}
        onClick={(e) => {e.preventDefault();onJump(id);}}>{label}</a>
        )}
      </div>
      <button className="btn primary" style={{ padding: "10px 16px" }} onClick={() => onJump("contact")}>
        Request Quote <span className="arrow">→</span>
      </button>
    </nav>);

}

function Hero({ heroVariant }) {
  return (
    <section className="hero corners" id="hero" data-screen-label="01 Hero">
      <div className="c-tr"></div>
      <div className="c-bl"></div>
      <div className="hero-bg">
        {heroVariant !== "flat" && <div className="hero-bg-image"></div>}
      </div>
      <div className="hud"></div>

      <div className="hero-content">
        <div className="hero-tag">
          <span className="pill"><span className="dot"></span>OPERATIONAL · UAE 24°N 54°E</span>
          <span style={{ marginLeft: 12 }}>SECURE PROCUREMENT</span>
        </div>

        <h1 className="hero-h">
          DELIVERING ADVANCED<br />
          DEFENSE SOLUTIONS<br />
          <span style={{ color: "var(--accent)" }}>FOR MODERN OPERATIONS.</span>
        </h1>

        <p className="lede" style={{ marginTop: 28, maxWidth: "60ch" }}>
          Trusted supplier of tactical, CBRN, communication, and military support
          equipment for defense forces, emergency response units, and security
          operations across the UAE.
        </p>

        <div className="hero-actions">
          <button className="btn primary" onClick={() => {
            const el = document.getElementById("capabilities");
            if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 8, behavior: "smooth" });
          }}>
            Explore Capabilities <span className="arrow">→</span>
          </button>
          <button className="btn" onClick={() => {
            const el = document.getElementById("contact");
            if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 8, behavior: "smooth" });
          }}>
            Request Consultation
          </button>
        </div>
      </div>

      <div className="hero-meta">
        <span className="seg first">WB · DEF–SUP / 0024</span>
        <span className="seg">CHAN 04 · SECURE</span>
        <span className="seg">{`STATUS \u2022 LIVE`} <span className="blink" style={{ color: "var(--accent)" }}>●</span></span>
        <span className="seg last">SCROLL ↓ TO ENGAGE</span>
      </div>
    </section>);

}

function Trust() {
  return (
    <section id="trust" className="theme-light" data-screen-label="02 Trust">
      <div className="wrap">
        <div className="sec-header">
          <div>
            <div className="sec-tag">02 · Mission Intent</div>
            <h2 className="sec-h">About us<br />Who Protect.</h2>
          </div>
          <div>
            <p className="lede">Wolf Sbane Wholesale of Military Equipment Trading – Sole Proprietorship L.L.C is located in Abu Dhabi, United Arab Emirates, a well reputed company that represents and collaborates with world renowned companies all over the world. Wolf Sbane Laboratory Wholesale of Military Equipment Trading – Sole Proprietorship L.L.C, is focusing mainly in supplying the requirements of Chemical Defense of the UAE Army.


The company has grown since then and has been dealing with other departments of UAE army like Land Forces, Field Engineering Corps, Signal Corps and Maintenance Corps as well as CBRN and Civil Defense Police Department supplying the highest quality equipment and services.

            </p>
            <p className="lede" style={{ marginTop: 16 }}>



            </p>
          </div>
        </div>

        <Counters />
      </div>
    </section>);

}

function Counters() {
  const items = [
  { n: "10", unit: "+", label: "Defense Categories Supplied" },
  { n: "UAE", label: "Based Operations & Logistics" },
  { n: "24/7", label: "Tactical & CBRN Specialist Support" },
  { n: "G·STD", label: "Trusted Government Supply Network" }];

  // Initialize with final values so we always read correctly. Animate only the numeric ones.
  const [vals, setVals] = useState(items.map((it) => {
    const target = parseInt(it.n, 10);
    return Number.isFinite(target) && String(target) === it.n ? 0 : it.n;
  }));
  const ref = useRef(null);
  const fired = useRef(false);

  useEffect(() => {
    if (fired.current) return;
    const animate = () => {
      if (fired.current) return;
      fired.current = true;
      let frame = 0;
      const totalFrames = 36;
      const tick = () => {
        frame++;
        const progress = Math.min(1, frame / totalFrames);
        setVals(items.map((it) => {
          const target = parseInt(it.n, 10);
          if (Number.isFinite(target) && String(target) === it.n) {
            return Math.round(progress * target);
          }
          return it.n;
        }));
        if (frame < totalFrames) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          animate();
          obs.disconnect();
        }
      });
    }, { threshold: 0.2 });

    if (ref.current) {
      obs.observe(ref.current);
      // Fallback: if already on screen, fire immediately
      const rect = ref.current.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) animate();
    }
    // Hard safety: ensure final values render after 2s no matter what
    const t = setTimeout(() => {
      if (!fired.current) {
        setVals(items.map((it) => it.n));
        fired.current = true;
      }
    }, 2000);
    return () => {obs.disconnect();clearTimeout(t);};
  }, []);

  return (
    <div className="counter-row" ref={ref} style={{ marginTop: 80 }}>
      {items.map((it, i) =>
      <div key={i} className="counter">
          <div className="n">
            {vals[i]}{it.unit && <span className="unit">{it.unit}</span>}
          </div>
          <div className="l">{it.label}</div>
        </div>
      )}
    </div>);

}

function Capabilities() {
  const caps = [
  { tag: "C-01", Icon: IconCBRN, title: "Field Engineering Corps", desc: "Engineering services for defense and federal agencies supporting military and disaster relief operations." },
  { tag: "C-02", Icon: IconTactical, title: "Intelligence Technologies", desc: "Collection and analysis of foreign science, technology, and advanced weapon systems." },
  { tag: "C-03", Icon: IconComms, title: "Defense and Security", desc: "Advanced strategic expertise and technology masterfully designed from the ocean depths to outer space." },
  { tag: "C-04", Icon: IconSecurity, title: "Chemical Defense", desc: "Protective measures and specialized equipment against chemical, biological, radiological, and nuclear hazards." }];

  return (
    <section id="capabilities" className="theme-light" data-screen-label="03 Capabilities">
      <div className="wrap">
        <div className="sec-header">
          <div>
            <div className="sec-tag">03 · Capabilities</div>
            <h2 className="sec-h">Military Equipment
Trading</h2>
          </div>
          <div>
            <p className="lede">



            </p>
          </div>
        </div>

        <div className="caps">
          {caps.map((c, i) => <div className="cap" key={i}>
              <div className="cap-num">{c.tag}</div>
              <div className="cap-icon"><c.Icon size={48} stroke={1.2} /></div>
              <div className="cap-title">{c.title}</div>
              <div className="cap-desc">{c.desc}</div>
              <div className="cap-arrow">View Vertical <span>→</span></div>
            </div>
          )}
        </div>
      </div>
    </section>);

}

/* ============================================================ */
/* Product catalog (module-scope so detail page can read it)    */
/* ============================================================ */

const PRODUCT_CATEGORIES = [
  {
    name: "Uniforms & Accessories",
    short: "Uniforms",
    blurb: "Combat-rated apparel, sleeping systems, holsters and load-bearing accessories built for desert operations.",
    items: [
      { name: "Operator Polo Shirt", code: "WB-UN-411", img: (window.__resources&&window.__resources["prodUniforms1"]||"assets/products/uniforms-1.jpg"), featured: true,
        desc: "Moisture-wicking operator polo built for sustained desert deployments. Reinforced shoulder seams and concealed mic-channel routing for use with shoulder-mounted comms.",
        specs: [["Fabric", "65/35 Polyester-Cotton"], ["Weight", "180 g/m²"], ["Sizes", "S — 3XL"], ["Color", "Coyote / Black / Navy"], ["Origin", "EU-Manufactured"]] },
      { name: "Field Sleeping System", code: "WB-UN-412", img: (window.__resources&&window.__resources["prodUniforms2"]||"assets/products/uniforms-2.jpg"),
        desc: "Multi-layer modular sleeping system rated for −20 °C to +15 °C. Includes outer bivy, mid-weight bag and inner liner — packable to 6L.",
        specs: [["Rating", "−20 °C — +15 °C"], ["Pack Vol.", "6 L"], ["Weight", "2.4 kg"], ["Sizes", "Regular / Long"], ["Color", "MultiCam / Coyote"]] },
      { name: "Tactical Fleece Jacket", code: "WB-UN-413", img: (window.__resources&&window.__resources["prodUniforms3"]||"assets/products/uniforms-3.jpg"),
        desc: "Mid-layer tactical fleece with bonded windproof panel and pile-loop placement for unit/rank insignia.",
        specs: [["Fabric", "300 g/m² Polartec"], ["Weight", "640 g"], ["Sizes", "S — 3XL"], ["Color", "Black / Coyote / Olive"]] },
      { name: "Duty Belt Accessory Kit", code: "WB-UN-414", img: (window.__resources&&window.__resources["prodUniforms4"]||"assets/products/uniforms-4.jpg"),
        desc: "Complete duty-belt kit including utility pouches, baton holder, radio carrier, glove pouch and double-magazine pouch.",
        specs: [["Material", "Cordura 1000D"], ["Belt Width", "50 mm"], ["Items", "9 components"], ["Color", "Black / Coyote"]] },
      { name: "Two-Point Sling System", code: "WB-UN-415", img: (window.__resources&&window.__resources["prodUniforms5"]||"assets/products/uniforms-5.jpg"),
        desc: "Quick-adjust two-point weapon sling with cam-buckle for one-handed length adjustment.",
        specs: [["Webbing", "25 mm milspec"], ["Hardware", "ITW Nexus"], ["Length", "Adj. 90—140 cm"], ["Color", "Black / Coyote"]] },
    ],
  },
  {
    name: "Tacticals",
    short: "Tacticals",
    blurb: "Mission-ready combat gear — plate carriers, holsters, packs, magazine systems and operator-grade kit.",
    items: [
      { name: "Plate Carrier / Mk-IV", code: "WB-TC-201", img: (window.__resources&&window.__resources["prodTactical1"]||"assets/products/tactical-1.jpg"), featured: true,
        desc: "Low-profile plate carrier accepting NIJ Level IV plates. Quick-release cummerbund, drag handle, and modular MOLLE field across the front and back panels.",
        specs: [["Plate Type", "10×12 SAPI / Shooters"], ["Carrier Weight", "1.2 kg"], ["Sizes", "M / L / XL"], ["MOLLE", "PALS Front + Back"], ["Color", "MultiCam / Black"]] },
      { name: "Modular Assault Pack", code: "WB-TC-202", img: (window.__resources&&window.__resources["prodTactical2"]||"assets/products/tactical-2.jpg"),
        desc: "35L three-day assault pack with hydration compatibility and removable hip belt.",
        specs: [["Capacity", "35 L"], ["Hydration", "3 L compatible"], ["Frame", "Internal stay"], ["Color", "MultiCam / Coyote"]] },
      { name: "Concealed Pistol Holster", code: "WB-TC-203", img: (window.__resources&&window.__resources["prodTactical3"]||"assets/products/tactical-3.jpg"),
        desc: "Adjustable retention holster with belt clip and paddle attachment options.",
        specs: [["Retention", "Adjustable Level II"], ["Material", "Kydex 0.080\""], ["Fit", "Glock / SIG / CZ"], ["Color", "Black"]] },
      { name: "Double Magazine Pouch", code: "WB-TC-204", img: (window.__resources&&window.__resources["prodTactical4"]||"assets/products/tactical-4.jpg"),
        desc: "Open-top double magazine pouch with adjustable bungee retention for fast reloads.",
        specs: [["Capacity", "2 × M4/M16 mags"], ["Retention", "Bungee / Hook"], ["MOLLE", "Yes"], ["Color", "MultiCam / Black"]] },
      { name: "Tactical Web Belt", code: "WB-TC-205", img: (window.__resources&&window.__resources["prodTactical7"]||"assets/products/tactical-7.jpg"),
        desc: "Rigid two-piece web belt with quick-release Cobra-style buckle.",
        specs: [["Buckle", "Cobra-Type Quick-Release"], ["Width", "50 mm"], ["Sizes", "S — 3XL"], ["Color", "Black / Coyote"]] },
    ],
  },
  {
    name: "Communications",
    short: "Comms",
    blurb: "Encrypted radio modules, headsets and field base stations for real-time operational coordination.",
    items: [
      { name: "Field Comms Kit / R-9", code: "WB-CM-301", img: (window.__resources&&window.__resources["prodComms1"]||"assets/products/comms-1.jpg"), featured: true,
        desc: "Complete field communications kit with encrypted handheld transceiver, headset, push-to-talk module and antenna mast.",
        specs: [["Band", "VHF/UHF Dual"], ["Encryption", "AES-256"], ["Range", "8 km LOS"], ["Battery", "12 h continuous"], ["Items", "5 components"]] },
      { name: "Headset & Boom Mic", code: "WB-CM-302", img: (window.__resources&&window.__resources["prodComms2"]||"assets/products/comms-2.jpg"),
        desc: "Single-ear tactical headset with boom microphone and inline push-to-talk.",
        specs: [["Mic", "Noise-cancelling boom"], ["Imp.", "32 Ω"], ["Connector", "U-174 / U-329"], ["Color", "Black"]] },
      { name: "Radio Adapter Module", code: "WB-CM-303", img: (window.__resources&&window.__resources["prodComms3"]||"assets/products/comms-3.jpg"),
        desc: "Inline adapter for connecting tactical headsets to civilian and military radios.",
        specs: [["Compat.", "Motorola / Kenwood / Hytera"], ["Conn.", "U-174 input"], ["Color", "Black"]] },
      { name: "Tactical Speaker Mic", code: "WB-CM-304", img: (window.__resources&&window.__resources["prodComms4"]||"assets/products/comms-4.jpg"),
        desc: "Lapel speaker microphone with reinforced cable and weather-sealed PTT.",
        specs: [["IP", "IP54"], ["Cable", "Coiled, reinforced"], ["Color", "Black"]] },
    ],
  },
  {
    name: "Tents & Shelters",
    short: "Shelters",
    blurb: "Rapid-deploy command shelters, squad tents and modular field hospitals for operational environments.",
    items: [
      { name: "ISO-Frame Command Container", code: "WB-SH-401", img: (window.__resources&&window.__resources["prodShelters1"]||"assets/products/shelters-1.jpg"), featured: true,
        desc: "ISO-standard 20-foot command container, climate-controlled, with integrated power distribution, lighting and communications fit-out.",
        specs: [["Size", "20' ISO"], ["Setup", "Forklift / Crane"], ["Power", "Integrated 3 kW"], ["Climate", "−10 °C — +50 °C"], ["Lead Time", "8 — 12 wks"]] },
      { name: "Squad Deployment Tent", code: "WB-SH-402", img: (window.__resources&&window.__resources["prodShelters2"]||"assets/products/shelters-2.jpg"),
        desc: "12-person squad tent with integrated stove-jack and zipped vestibule.",
        specs: [["Capacity", "12 personnel"], ["Setup", "4 personnel · 15 min"], ["Pack Wt.", "38 kg"], ["Color", "Tan / Olive"]] },
      { name: "Modular Field Hospital", code: "WB-SH-403", img: (window.__resources&&window.__resources["prodShelters3"]||"assets/products/shelters-3.jpg"),
        desc: "Modular field hospital shelter system with surgical, triage and ward modules linked by inflatable corridors.",
        specs: [["Beds", "8 — 32 (modular)"], ["Setup", "60 — 120 min"], ["Modules", "Surgical / Triage / Ward"], ["Lead Time", "6 — 8 wks"]] },
      { name: "Operating Base Camp Kit", code: "WB-SH-404", img: (window.__resources&&window.__resources["prodShelters4"]||"assets/products/shelters-4.jpg"),
        desc: "Complete forward-operating base camp kit including squad tents, water purification, generators and field kitchen.",
        specs: [["Personnel", "30 — 50"], ["Setup", "4 — 6 hours"], ["Includes", "Tents · Power · Water · Kitchen"], ["Lead Time", "4 — 6 wks"]] },
    ],
  },
  {
    name: "CBRN Equipment",
    short: "CBRN",
    blurb: "Chemical, biological, radiological and nuclear protective systems — respirators, gloves, detection and decon.",
    items: [
      { name: "Full-Face Respirator Series", code: "WB-CB-501", img: (window.__resources&&window.__resources["prodCbrn7"]||"assets/products/cbrn-7.jpg"), featured: true,
        desc: "NATO STANAG 4631 full-face respirator with 40mm threaded filter port. Compatible with helmets, optics and binocular sights.",
        specs: [["Std", "STANAG 4631"], ["Filter", "40 mm NATO thread"], ["Sizes", "S / M / L"], ["Visor", "Polycarbonate, anti-fog"], ["Service Life", "20 yrs storage"]] },
      { name: "Pressure-Demand Mask", code: "WB-CB-502", img: (window.__resources&&window.__resources["prodCbrn8"]||"assets/products/cbrn-8.jpg"),
        desc: "Pressure-demand respirator for use with breathing apparatus or external air supply.",
        specs: [["Mode", "Pressure-Demand"], ["Connection", "EN 148-3 / DIN 477"], ["Sizes", "S / M / L"]] },
      { name: "CBRN Glove System", code: "WB-CB-503", img: (window.__resources&&window.__resources["prodCbrn1"]||"assets/products/cbrn-1.jpg"),
        desc: "Three-layer CBRN glove system — butyl outer, cotton liner, and inner moisture-management.",
        specs: [["Material", "Butyl + Cotton"], ["Std", "EN 14605"], ["Sizes", "S — XL"]] },
      { name: "Mobile Decon Shelter", code: "WB-CB-504", img: (window.__resources&&window.__resources["prodCbrn5"]||"assets/products/cbrn-5.jpg"),
        desc: "Mobile decontamination shelter with multi-stage shower, contaminated runoff collection and warm-air drying.",
        specs: [["Capacity", "60 personnel/hr"], ["Setup", "20 min"], ["Stages", "4 (Pre/Wash/Rinse/Dry)"], ["Lead Time", "6 wks"]] },
      { name: "Chemical Detection Unit", code: "WB-CB-506", img: (window.__resources&&window.__resources["prodCbrn2"]||"assets/products/cbrn-2.jpg"),
        desc: "Handheld chemical detection unit covering G/V-series nerve agents, blister agents and toxic industrial chemicals.",
        specs: [["Agents", "G/V/H/L · TICs"], ["Sample Time", "< 60 s"], ["Battery", "8 hrs continuous"]] },
    ],
  },
  {
    name: "Anti-Riot Equipment",
    short: "Anti-Riot",
    blurb: "Crowd-control kits, riot helmets, body armor, batons and ballistic shields for civil-defense operations.",
    items: [
      { name: "Full Anti-Riot Suit", code: "WB-AR-601", img: (window.__resources&&window.__resources["prodRiot3"]||"assets/products/riot-3.jpg"), featured: true,
        desc: "Complete head-to-toe anti-riot suit with helmet, neck guard, chest and back protection, arm and leg armor.",
        specs: [["Std", "EN 1621 Level 2"], ["Sizes", "S — XL"], ["Weight", "8.4 kg complete"], ["Items", "9 components"]] },
      { name: "Riot Helmet & Baton Set", code: "WB-AR-602", img: (window.__resources&&window.__resources["prodRiot2"]||"assets/products/riot-2.jpg"),
        desc: "Riot helmet with anti-fog visor, neck guard and expandable baton.",
        specs: [["Helmet", "EN 397 + neck guard"], ["Visor", "Polycarbonate anti-fog"], ["Baton", "Expandable, 21\""]] },
      { name: "Ballistic Shield & Baton", code: "WB-AR-603", img: (window.__resources&&window.__resources["prodRiot1"]||"assets/products/riot-1.jpg"),
        desc: "Ballistic riot shield (NIJ IIIA) with viewport and integrated handle/forearm strap.",
        specs: [["Std", "NIJ IIIA"], ["Size", "60 × 100 cm"], ["Weight", "5.8 kg"], ["Viewport", "Yes"]] },
      { name: "Body Armor Kit", code: "WB-AR-604", img: (window.__resources&&window.__resources["prodRiot4"]||"assets/products/riot-4.jpg"),
        desc: "Soft body armor with chest, back, neck and groin protection plates.",
        specs: [["Std", "NIJ IIIA"], ["Sizes", "M / L / XL"], ["Color", "Black"]] },
    ],
  },
];

const PRODUCT_BY_CODE = Object.fromEntries(
  PRODUCT_CATEGORIES.flatMap((cat) =>
    cat.items.map((it) => [it.code, { ...it, category: cat }])
  )
);

function Products() {
  const categories = PRODUCT_CATEGORIES;


  const [activeIdx, setActiveIdx] = useState(0);
  const active = categories[activeIdx];
  const featured = active.items.find((it) => it.featured) || active.items[0];
  const supporting = active.items.filter((it) => it !== featured);

  return (
    <section id="products" data-screen-label="04 Products" style={{
      background: "#0f1115",
      padding: "120px 56px",
      borderTop: "1px solid var(--line)",
      position: "relative",
      overflow: "hidden"
    }}>
      {/* ambient accent wash */}
      <div style={{
        position: "absolute", top: -200, right: -200, width: 600, height: 600,
        background: "radial-gradient(circle, rgba(179,146,85,0.10), transparent 60%)",
        pointerEvents: "none"
      }}></div>

      <div className="wrap" style={{ maxWidth: 1400, position: "relative" }}>

        {/* Header row */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr auto",
          gap: 32,
          alignItems: "end",
          marginBottom: 48,
          paddingBottom: 28,
          borderBottom: "1px solid rgba(255,255,255,0.06)"
        }}>
          <div>
            <div className="sec-tag">04 · Equipment Catalogue</div>
            <h2 className="sec-h" style={{ marginTop: 12, marginBottom: 0 }}>
              Products & Systems.
            </h2>
          </div>
          <div style={{
            display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6,
            fontFamily: "JetBrains Mono, monospace",
            fontSize: 11, color: "var(--fg-dim)",
            letterSpacing: "0.22em", textTransform: "uppercase"
          }}>
            <span>Category</span>
            <span style={{ color: "var(--accent)", fontSize: 28, fontFamily: "Bebas Neue, sans-serif", letterSpacing: "0.04em" }}>
              {String(activeIdx + 1).padStart(2, "0")} <span style={{ color: "var(--fg-dim)", fontSize: 16 }}>/ {String(categories.length).padStart(2, "0")}</span>
            </span>
          </div>
        </div>

        {/* Category tabs */}
        <div style={{
          display: "flex",
          gap: 4,
          marginBottom: 48,
          flexWrap: "wrap",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          paddingBottom: 0
        }}>
          {categories.map((c, i) =>
          <button key={c.name}
          onClick={() => setActiveIdx(i)}
          style={{
            background: "transparent",
            border: "none",
            padding: "16px 22px",
            cursor: "pointer",
            fontFamily: "Bebas Neue, sans-serif",
            fontSize: 20,
            letterSpacing: "0.04em",
            color: activeIdx === i ? "white" : "var(--fg-mute)",
            position: "relative",
            transition: "color .2s ease",
            lineHeight: 1
          }}
          onMouseEnter={(e) => {if (activeIdx !== i) e.currentTarget.style.color = "var(--fg)";}}
          onMouseLeave={(e) => {if (activeIdx !== i) e.currentTarget.style.color = "var(--fg-mute)";}}>
              <span style={{
              fontFamily: "JetBrains Mono, monospace",
              fontSize: 10,
              color: activeIdx === i ? "var(--accent)" : "var(--fg-dim)",
              letterSpacing: "0.2em",
              marginRight: 10
            }}>
                {String(i + 1).padStart(2, "0")}
              </span>
              {c.short}
              {activeIdx === i &&
            <span style={{
              position: "absolute",
              left: 0, right: 0, bottom: -1,
              height: 2,
              background: "var(--accent)"
            }}></span>
            }
            </button>
          )}
        </div>

        {/* Active category content — featured + supporting */}
        <div key={activeIdx} style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 1.4fr) minmax(0, 1fr)",
          gap: 24,
          alignItems: "stretch",
          animation: "fadeUpProd .4s ease"
        }} className="products-mosaic">

          {/* Featured card */}
          <article onClick={() => openProduct(featured.code)} style={{
            position: "relative",
            minHeight: 540,
            background: "linear-gradient(180deg, #1a1d23 0%, #0f1115 100%)",
            border: "1px solid rgba(255,255,255,0.08)",
            overflow: "hidden",
            cursor: "pointer",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between"
          }}
          onMouseEnter={(e) => {e.currentTarget.style.borderColor = "var(--accent)";}}
          onMouseLeave={(e) => {e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";}}>

            {/* corner brackets */}
            <span style={{ position: "absolute", top: 14, left: 14, width: 16, height: 16, borderTop: "1px solid var(--accent)", borderLeft: "1px solid var(--accent)" }}></span>
            <span style={{ position: "absolute", bottom: 14, right: 14, width: 16, height: 16, borderBottom: "1px solid var(--accent)", borderRight: "1px solid var(--accent)" }}></span>

            {/* product visual */}
            <div style={{
              position: "absolute", inset: 0,
              background: "#0f1115"
            }}>
              <img src={featured.img} alt={featured.name}
              style={{
                width: "100%", height: "100%",
                objectFit: "cover",
                display: "block"
              }} />
            </div>

            {/* dark gradient over image for bottom text legibility */}
            <div style={{
              position: "absolute", left: 0, right: 0, top: 0, height: "30%",
              background: "linear-gradient(180deg, rgba(15,17,21,0.7) 0%, rgba(15,17,21,0) 100%)",
              pointerEvents: "none"
            }}></div>
            <div style={{
              position: "absolute", left: 0, right: 0, bottom: 0, height: "65%",
              background: "linear-gradient(180deg, rgba(15,17,21,0) 0%, rgba(15,17,21,0.85) 50%, rgba(15,17,21,0.98) 100%)",
              pointerEvents: "none"
            }}></div>

            {/* top meta */}
            <div style={{ position: "relative", padding: "32px 36px", display: "flex", justifyContent: "space-between" }}>
              <div style={{
                fontFamily: "JetBrains Mono, monospace",
                fontSize: 10, color: "var(--accent)",
                letterSpacing: "0.26em", textTransform: "uppercase"
              }}>Featured · {active.short}</div>
              <div style={{
                fontFamily: "JetBrains Mono, monospace",
                fontSize: 10, color: "var(--fg-dim)",
                letterSpacing: "0.22em"
              }}>{featured.code}</div>
            </div>

            {/* bottom content */}
            <div style={{ position: "relative", padding: "32px 36px 36px" }}>
              <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 10, color: "var(--fg-mute)", letterSpacing: "0.22em", textTransform: "uppercase", marginBottom: 14 }}>
                Mk-IV · In Stock · Lead 2–4 wks
              </div>
              <h3 style={{
                fontFamily: "Bebas Neue, sans-serif",
                fontSize: "clamp(36px, 4.2vw, 60px)",
                margin: 0, color: "white",
                letterSpacing: "0.02em", lineHeight: 0.96,
                textWrap: "balance"
              }}>{featured.name}</h3>
              <p style={{
                marginTop: 16, marginBottom: 24,
                color: "var(--fg-mute)", fontSize: 14, lineHeight: 1.55,
                maxWidth: "44ch"
              }}>{active.blurb}</p>
              <div style={{
                display: "inline-flex", alignItems: "center", gap: 12,
                padding: "12px 18px",
                background: "var(--accent)",
                color: "#0B0B0D",
                fontFamily: "JetBrains Mono, monospace",
                fontSize: 11, fontWeight: 600,
                letterSpacing: "0.22em", textTransform: "uppercase"
              }}>
                Spec Sheet <span>→</span>
              </div>
            </div>
          </article>

          {/* Supporting grid */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 12
          }} className="products-supporting">
            {supporting.map((it, i) =>
            <article key={it.code} onClick={() => openProduct(it.code)} style={{
              position: "relative",
              minHeight: 260,
              background: "#15181d",
              border: "1px solid rgba(255,255,255,0.06)",
              overflow: "hidden",
              cursor: "pointer",
              transition: "border-color .2s ease, transform .2s ease",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "var(--accent)";
              e.currentTarget.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)";
              e.currentTarget.style.transform = "translateY(0)";
            }}>

                {/* product image */}
                <div style={{
                position: "absolute", inset: 0,
                background: "#15181d"
              }}>
                  <img src={it.img} alt={it.name}
                style={{
                  width: "100%", height: "100%",
                  objectFit: "cover",
                  display: "block"
                }} />
                </div>

                <div style={{
                position: "relative", padding: "14px 16px",
                display: "flex", justifyContent: "space-between", alignItems: "center",
                gap: 8
              }}>
                  <span style={{
                  fontFamily: "JetBrains Mono, monospace",
                  fontSize: 9,
                  background: "var(--accent)",
                  color: "#0B0B0D",
                  padding: "3px 7px",
                  letterSpacing: "0.22em",
                  fontWeight: 700
                }}>{String(i + 2).padStart(2, "0")}</span>
                  <span style={{
                  fontFamily: "JetBrains Mono, monospace",
                  fontSize: 9, color: "rgba(11,11,13,0.55)",
                  letterSpacing: "0.22em",
                  background: "rgba(255,255,255,0.7)",
                  padding: "3px 7px",
                  backdropFilter: "blur(4px)"
                }}>{it.code}</span>
                </div>

                <div style={{
                position: "relative", padding: "14px 18px 16px",
                background: "linear-gradient(180deg, rgba(11,11,13,0) 0%, rgba(11,11,13,0.85) 60%, rgba(11,11,13,0.95) 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 8
              }}>
                  <span style={{
                  fontFamily: "Inter, sans-serif",
                  fontWeight: 500,
                  fontSize: 13,
                  color: "white",
                  lineHeight: 1.25,
                  letterSpacing: "0.01em"
                }}>{it.name}</span>
                  <span style={{
                  fontFamily: "JetBrains Mono, monospace",
                  fontSize: 12,
                  color: "var(--accent)"
                }}>→</span>
                </div>
              </article>
            )}
          </div>
        </div>

        {/* Footer row — pagination + view all */}
        <div style={{
          marginTop: 40,
          paddingTop: 24,
          borderTop: "1px solid rgba(255,255,255,0.06)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 16,
          flexWrap: "wrap"
        }}>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <button
              onClick={() => setActiveIdx((activeIdx - 1 + categories.length) % categories.length)}
              style={{
                width: 40, height: 40,
                background: "transparent",
                border: "1px solid rgba(255,255,255,0.12)",
                color: "var(--fg)",
                cursor: "pointer",
                fontFamily: "JetBrains Mono, monospace"
              }}>←</button>
            <button
              onClick={() => setActiveIdx((activeIdx + 1) % categories.length)}
              style={{
                width: 40, height: 40,
                background: "var(--accent)",
                border: "1px solid var(--accent)",
                color: "#0B0B0D",
                cursor: "pointer",
                fontFamily: "JetBrains Mono, monospace",
                fontWeight: 700
              }}>→</button>
            <div style={{
              marginLeft: 14,
              fontFamily: "JetBrains Mono, monospace",
              fontSize: 11, color: "var(--fg-mute)",
              letterSpacing: "0.2em", textTransform: "uppercase"
            }}>{active.short}</div>
          </div>
          <a href="#" onClick={(e) => e.preventDefault()} style={{
            fontFamily: "JetBrains Mono, monospace",
            fontSize: 11, color: "var(--accent)",
            letterSpacing: "0.22em", textTransform: "uppercase",
            textDecoration: "none",
            borderBottom: "1px solid var(--accent)",
            paddingBottom: 4
          }}>View Full Product Range →</a>
        </div>
      </div>
    </section>);
}

function Industries() {
  const sectors = [
  { id: "S-01", name: "Defense Forces", Icon: IconBadge },
  { id: "S-02", name: "Civil Defense", Icon: IconFire },
  { id: "S-03", name: "Emergency Response", Icon: IconAlert },
  { id: "S-04", name: "Police Departments", Icon: IconSecurity },
  { id: "S-05", name: "Border Security", Icon: IconBorder },
  { id: "S-06", name: "CBRN Units", Icon: IconCBRN },
  { id: "S-07", name: "Engineering Corps", Icon: IconEngineering },
  { id: "S-08", name: "Government Agencies", Icon: IconGov }];

  return (
    <section id="industries" className="theme-light" data-screen-label="05 Industries">
      <div className="wrap">
        <div className="sec-header">
          <div>
            <div className="sec-tag">05 · Who We Serve</div>
            <h2 className="sec-h"><br /></h2>
          </div>
          <div>
            <p className="lede">



            </p>
          </div>
        </div>

        <div className="industries">
          {sectors.map((s) =>
          <div className="industry" key={s.id}>
              <div className="ind-icon"><s.Icon size={32} stroke={1.3} /></div>
              <div className="ind-name">{s.name}</div>
              <div className="ind-id">{s.id} · Active Account</div>
            </div>
          )}
        </div>
      </div>
    </section>);

}

function About() {
  return (
    <section id="about" data-screen-label="06 About" style={{ background: "#0B0B0D" }}>
      <div className="wrap">
        <div className="sec-tag">06 · Doctrine</div>
        <div className="split">
          <div className="split-img ph brackets">
            <div className="ph-mark">W</div>
            <div className="ph-tag">REF · DOCTRINE FOOTAGE</div>
            <div className="ph-label">
              <span>OPERATOR · FIELD DEPLOYMENT</span>
              <span>16:9 · 4K</span>
            </div>
            <div style={{
              position: "absolute", inset: 0, zIndex: 2,
              display: "flex", alignItems: "center", justifyContent: "center"
            }}>
              <div style={{
                width: 68, height: 68, borderRadius: "50%",
                border: "1px solid rgba(255,255,255,0.3)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontFamily: "JetBrains Mono, monospace", fontSize: 11,
                color: "white", letterSpacing: "0.2em",
                background: "rgba(0,0,0,0.4)"
              }}>▶ PLAY</div>
            </div>
          </div>
          <div className="split-content">
            <h2 className="sec-h" style={{ fontSize: "clamp(36px, 4.5vw, 64px)" }}>
              Built Around<br />Operational Excellence.
            </h2>
            <p className="lede">
              WolfSbane collaborates with internationally recognized manufacturers
              and defense technology providers to supply high-performance tactical
              and defense equipment across the UAE.
            </p>
            <p className="lede">
              Our expertise spans chemical defense, field operations, communication
              systems, engineering support, and mission-critical logistics
              solutions.
            </p>
            <div className="row" style={{ marginTop: 16 }}>
              <span className="pill"><span className="dot"></span>ISO 9001:2015</span>
              <span className="pill"><span className="dot"></span>NATO STANAG</span>
              <span className="pill"><span className="dot"></span>UAE MOD APPROVED</span>
            </div>
          </div>
        </div>
      </div>
    </section>);

}

function WhyUs() {
  const features = [
  { n: "01", title: "Reliable Procurement", desc: "Verified supplier network, traceable provenance, on-time delivery commitments." },
  { n: "02", title: "Mission-Ready Equipment", desc: "Pre-qualified gear that meets operational standards before it reaches your team." },
  { n: "03", title: "International Supplier Network", desc: "Direct partnerships with leading European, US and Asian defense manufacturers." },
  { n: "04", title: "Fast Operational Support", desc: "Dedicated account officer per unit; 24/7 escalation channel for active deployments." },
  { n: "05", title: "Technical Expertise", desc: "In-house specialists for CBRN, comms and engineering procurement workflows." },
  { n: "06", title: "Long-Term Service Commitment", desc: "Multi-year service contracts, spares, and depot-level maintenance support." }];

  return (
    <section id="why" className="theme-light" data-screen-label="07 Why Choose Us">
      <div className="wrap">
        <div className="sec-header">
          <div>
            <div className="sec-tag">07 · Differentiators</div>
            <h2 className="sec-h">Why Defense Teams<br />Choose Wolfsbane.</h2>
          </div>
          <div>
            <p className="lede">
              We operate as an extension of your procurement cell — not a generic
              supplier. Every order is owned by a named officer through delivery
              and post-service support.
            </p>
          </div>
        </div>

        <div className="why">
          {features.map((f) =>
          <div className="why-cell" key={f.n}>
              <div className="n">{f.n}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          )}
        </div>
      </div>
    </section>);

}

function VisionMission() {
  return (
    <section id="vision" data-screen-label="08 Vision & Mission" style={{ background: "rgb(226, 220, 209)" }}>
      <div className="wrap">
        <div className="sec-tag">08 · Strategic Posture</div>
        <div className="vm brackets" style={{ marginTop: 12 }}>
          <div className="vm-cell">
            <div className="vm-label">Vision</div>
            <h3>Our Vision
</h3>
            <p>
              We are building a UAE-anchored defense supply infrastructure that
              regional governments can rely on for the next decade of operational
              demands — across tactical, CBRN, and strategic categories.
            </p>
          </div>
          <div className="vm-cell">
            <div className="vm-label">Mission</div>
            <h3>Our Mission</h3>
            <p>Wolf Sbane Wholesale of Military Equipment Trading – Sole Proprietorship L.L.C, provides the utmost quality equipment and service to our end user. We are committed in on time-deliveries and after sales service that will solidify the trust of our end user.



            </p>
          </div>
        </div>
      </div>
    </section>);
}

function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", org: "", email: "", phone: "", category: "Tactical Equipment", msg: "" });
  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="contact" className="theme-light" data-screen-label="09 Contact" style={{ color: "rgb(255, 255, 255)", backgroundColor: "rgb(255, 255, 255)" }}>
      <div className="wrap">
        <div className="sec-header">
          <div>
            <div className="sec-tag">09 · Contact</div>
            <h2 className="sec-h">Open A Secure<br />Procurement Channel.</h2>
          </div>
          <div>
            <p className="lede">
              For procurement inquiries, technical specifications, or capability
              briefings, submit a request below. A named account officer will
              respond within one business day.
            </p>
          </div>
        </div>

        <div className="contact-grid">
          <div>
            <div className="map">
              <SVGMap />
            </div>
            <div style={{
              marginTop: 24,
              border: "1px solid var(--line)",
              display: "grid",
              gridTemplateColumns: "repeat(3, minmax(0, 1fr))"
            }} className="contact-info-strip">
              {[
              ["LOCATION", "Abu Dhabi, UAE"],
              ["EMAIL", "info@wolfsbane.ae"],
              ["DESK", "+971 2 677 9991"]].
              map(([k, v], i) =>
              <div key={k} style={{
                padding: "20px 22px",
                borderRight: i < 2 ? "1px solid var(--line)" : "0",
                minWidth: 0
              }}>
                  <div style={{
                  fontFamily: "JetBrains Mono, monospace", fontSize: 10,
                  color: "var(--accent)", letterSpacing: "0.24em"
                }}>{k}</div>
                  <div style={{
                  marginTop: 6, fontSize: 15, color: "white",
                  whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"
                }}>{v}</div>
                </div>
              )}
            </div>
          </div>

          <form onSubmit={submit} style={{
            border: "1px solid var(--line)",
            padding: "36px 32px",
            display: "flex", flexDirection: "column", gap: 22,
            background: "var(--bg-2)", backgroundColor: "rgb(0, 0, 0)"
          }}>
            <div style={{
              fontFamily: "JetBrains Mono, monospace", fontSize: 11,
              color: "var(--accent)", letterSpacing: "0.24em", textTransform: "uppercase"
            }}>Request Form · INT-Q24</div>

            <div className="form-row">
              <label>Name</label>
              <input value={form.name} onChange={update("name")} required placeholder="Full name" />
            </div>
            <div className="form-row">
              <label>Organization / Unit</label>
              <input value={form.org} onChange={update("org")} required placeholder="e.g. Defense Procurement Office" />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22 }}>
              <div className="form-row">
                <label>Email</label>
                <input type="email" value={form.email} onChange={update("email")} required placeholder="you@unit.gov" />
              </div>
              <div className="form-row">
                <label>Phone</label>
                <input value={form.phone} onChange={update("phone")} placeholder="+971 ..." />
              </div>
            </div>
            <div className="form-row">
              <label>Capability Category</label>
              <select value={form.category} onChange={update("category")}>
                <option>Chemical Defense (CBRN)</option>
                <option>Tactical Equipment</option>
                <option>Communication Systems</option>
                <option>Field Engineering</option>
                <option>Defense Security Solutions</option>
                <option>Tents & Shelters</option>
                <option>Other / Multi-category</option>
              </select>
            </div>
            <div className="form-row">
              <label>Operational Brief</label>
              <textarea value={form.msg} onChange={update("msg")} placeholder="Quantities, timelines, deployment context..." />
            </div>
            <button className="btn primary" style={{ alignSelf: "flex-start" }} type="submit">
              {submitted ? "Channel Opened ✓" : "Submit Request"} <span className="arrow">→</span>
            </button>
          </form>
        </div>
      </div>
    </section>);

}

/* simplified UAE-region map */
function SVGMap() {
  return (
    <svg viewBox="0 0 600 450" width="100%" height="100%" preserveAspectRatio="xMidYMid slice"
    style={{ display: "block" }}>
      <defs>
        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M40 0H0V40" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
        </pattern>
        <radialGradient id="glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.6" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="600" height="450" fill="#0a0c10" />
      <rect width="600" height="450" fill="url(#grid)" style={{ opacity: "-0.39" }} />

      {/* abstract gulf coastline */}
      <path d="M50 80 Q160 60 240 120 T420 180 Q500 200 560 280 L570 400 L40 400 Z"
      fill="#11151b" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
      <path d="M50 80 Q160 60 240 120 T420 180 Q500 200 560 280"
      fill="none" stroke="var(--accent)" strokeOpacity="0.5" strokeWidth="1" strokeDasharray="3 4" />

      {/* pulse marker */}
      <circle cx="345" cy="220" r="60" fill="url(#glow)" />
      <circle cx="345" cy="220" r="4" fill="var(--accent)" />
      <circle cx="345" cy="220" r="10" fill="none" stroke="var(--accent)" strokeWidth="1">
        <animate attributeName="r" from="6" to="40" dur="2.4s" repeatCount="indefinite" />
        <animate attributeName="opacity" from="1" to="0" dur="2.4s" repeatCount="indefinite" />
      </circle>

      {/* small markers */}
      <g fill="rgba(255,255,255,0.5)">
        <circle cx="200" cy="150" r="2" />
        <circle cx="430" cy="240" r="2" />
        <circle cx="290" cy="310" r="2" />
      </g>

      {/* labels */}
      <g fontFamily="JetBrains Mono, monospace" fontSize="9" fill="rgba(232,236,239,0.55)" letterSpacing="2">
        <text x="350" y="210">ABU DHABI · HQ</text>
        <text x="205" y="143">QATAR</text>
        <text x="295" y="305">EMPTY QUARTER</text>
        <text x="435" y="233">OMAN COAST</text>
        <text x="40" y="430">LAT 24.4539° N  ·  LON 54.3773° E</text>
        <text x="460" y="430">SCALE 1 : 1,250,000</text>
      </g>

      {/* HUD frame */}
      <rect x="8" y="8" width="584" height="434" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
      <g stroke="var(--accent)" strokeWidth="1.2">
        <path d="M16 16 L36 16 M16 16 L16 36" />
        <path d="M584 16 L564 16 M584 16 L584 36" />
        <path d="M16 434 L36 434 M16 434 L16 414" />
        <path d="M584 434 L564 434 M584 434 L584 414" />
      </g>
    </svg>);

}

function Footer() {
  return (
    <footer className="foot">
      <div className="foot-grid">
        <div>
          <div className="brand" style={{ display: "flex", alignItems: "center", marginBottom: 18 }}>
            <img src={(window.__resources&&window.__resources["wbLogo"]||(window.__resources&&window.__resources["wbLogo"]||"assets/wolfsbane-logo-new.png"))} alt="WolfSbane — Military Equipment"
            style={{ height: 64, width: "auto", display: "block", objectFit: "contain", mixBlendMode: "screen" }} />
          </div>
          <p style={{ color: "var(--fg-mute)", fontSize: 14, lineHeight: 1.6, maxWidth: "44ch" }}>
            UAE-based defense equipment supplier. Tactical, CBRN, communication,
            and military support equipment for those who operate at the edge.
          </p>
          <div className="row" style={{ marginTop: 20 }}>
            <span className="pill"><span className="dot"></span>SECURE PROCUREMENT</span>
          </div>
        </div>
        <div>
          <h4>Capabilities</h4>
          <ul>
            <li><a href="#capabilities">Chemical Defense</a></li>
            <li><a href="#capabilities">Tactical Equipment</a></li>
            <li><a href="#capabilities">Communication Systems</a></li>
            <li><a href="#capabilities">Field Engineering</a></li>
            <li><a href="#capabilities">Tents & Shelters</a></li>
          </ul>
        </div>
        <div>
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#products">Products</a></li>
            <li><a href="#why">Why Wolfsbane</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul>
            <li>Abu Dhabi, UAE</li>
            <li><a href="mailto:info@wolfsbane.ae">info@wolfsbane.ae</a></li>
            <li>+971 2 677 9991</li>
          </ul>
        </div>
      </div>
      <div className="copy">
        <span>© 2026 WOLFSBANE DEF–SUP · ALL RIGHTS RESERVED</span>
        <span>BUILD 24.05 · UAE</span>
      </div>
    </footer>);

}

/* ============================================================ */
/* Tweaks Panel                                                  */
/* ============================================================ */

function WBTweaks({ onHeroVariantChange }) {
  const [t, setTweak] = useTweaks(window.WB_TWEAK_DEFAULTS);

  // Apply accent (map base -> highlight)
  useEffect(() => {
    const map = {
      "#B39255": "#D4AF78", // gold / ochre (system)
      "#c8362d": "#f0463c", // tactical red
      "#3ca2d9": "#52c2ef", // ice
      "#7a8a3c": "#a3b855", // olive
      "#d97a3c": "#f0954e" // ember
    };
    const a = t.accent || "#B39255";
    const a2 = map[a] || a;
    document.documentElement.style.setProperty("--accent", a);
    document.documentElement.style.setProperty("--accent-2", a2);
    document.documentElement.style.setProperty("--hud", a);
  }, [t.accent]);

  useEffect(() => {
    document.body.setAttribute("data-density", t.density);
  }, [t.density]);

  useEffect(() => {
    onHeroVariantChange && onHeroVariantChange(t.heroVariant);
  }, [t.heroVariant]);

  return (
    <TweaksPanel title="Tweaks">
      <TweakSection label="Accent">
        <TweakColor
          label="Palette"
          value={t.accent}
          options={["#B39255", "#c8362d", "#3ca2d9", "#7a8a3c"]}
          onChange={(v) => setTweak("accent", v)} />
        
      </TweakSection>

      <TweakSection label="Layout">
        <TweakRadio
          label="Density"
          value={t.density}
          options={["compact", "standard", "spacious"]}
          onChange={(v) => setTweak("density", v)} />
        
      </TweakSection>

      <TweakSection label="Hero">
        <TweakRadio
          label="Background"
          value={t.heroVariant}
          options={["cinematic", "flat"]}
          onChange={(v) => setTweak("heroVariant", v)} />
        
      </TweakSection>
    </TweaksPanel>);

}

function openProduct(code) {
  window.location.hash = `#product=${code}`;
  window.scrollTo({ top: 0, behavior: "instant" });
}

function closeProduct() {
  history.pushState("", document.title, window.location.pathname + window.location.search);
  window.dispatchEvent(new HashChangeEvent("hashchange"));
}

function useHashRoute() {
  const parse = () => {
    const h = window.location.hash || "";
    const productMatch = h.match(/#product=(.+)/);
    if (productMatch) return { kind: "product", code: decodeURIComponent(productMatch[1]) };
    if (h === "#suppliers") return { kind: "suppliers" };
    return { kind: "home" };
  };
  const [route, setRoute] = useState(parse);
  useEffect(() => {
    const onHash = () => setRoute(parse());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  return route;
}

// kept for back-compat with any code that imports it
function useProductRoute() {
  const r = useHashRoute();
  return r.kind === "product" ? r.code : null;
}

function ProductDetail({ code }) {
  const product = PRODUCT_BY_CODE[code];
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [code]);

  if (!product) {
    return (
      <main style={{ minHeight: "100vh", paddingTop: 140, color: "white", textAlign: "center" }}>
        <h2 className="sec-h">Product not found.</h2>
        <button className="btn" onClick={closeProduct} style={{ marginTop: 24 }}>
          ← Back to Catalogue
        </button>
      </main>
    );
  }

  const related = product.category.items.filter((it) => it.code !== product.code);

  return (
    <main style={{ background: "var(--bg)", minHeight: "100vh", paddingTop: 90 }}>
      {/* Breadcrumb / back */}
      <div style={{
        maxWidth: 1400, margin: "0 auto",
        padding: "32px 56px 24px",
        display: "flex", justifyContent: "space-between", alignItems: "center",
        borderBottom: "1px solid var(--line)", flexWrap: "wrap", gap: 16
      }}>
        <div style={{
          fontFamily: "JetBrains Mono, monospace", fontSize: 11,
          color: "var(--fg-mute)", letterSpacing: "0.22em", textTransform: "uppercase"
        }}>
          <a href="#" onClick={(e) => { e.preventDefault(); closeProduct(); }}
             style={{ color: "var(--fg-mute)", textDecoration: "none" }}>
            Home
          </a>
          <span style={{ margin: "0 12px", color: "var(--fg-dim)" }}>/</span>
          <a href="#" onClick={(e) => { e.preventDefault(); closeProduct(); setTimeout(() => {
            const el = document.getElementById("products");
            if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 8, behavior: "smooth" });
          }, 60); }} style={{ color: "var(--fg-mute)", textDecoration: "none" }}>
            Products
          </a>
          <span style={{ margin: "0 12px", color: "var(--fg-dim)" }}>/</span>
          <span style={{ color: "var(--accent)" }}>{product.category.short}</span>
          <span style={{ margin: "0 12px", color: "var(--fg-dim)" }}>/</span>
          <span style={{ color: "white" }}>{product.code}</span>
        </div>
        <button onClick={closeProduct} className="btn" style={{ padding: "10px 16px" }}>
          ← Back
        </button>
      </div>

      {/* Main row */}
      <section style={{
        maxWidth: 1400, margin: "0 auto",
        padding: "56px 56px 80px",
        display: "grid",
        gridTemplateColumns: "minmax(0, 1.2fr) minmax(0, 1fr)",
        gap: 56,
        alignItems: "start"
      }} className="product-detail-row">

        {/* Image column */}
        <div>
          <div style={{
            position: "relative",
            aspectRatio: "4/3",
            background: "#15181d",
            border: "1px solid var(--line)",
            overflow: "hidden"
          }}>
            <img src={product.img} alt={product.name}
                 style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />

            {/* corner brackets */}
            <span style={{ position: "absolute", top: 14, left: 14, width: 18, height: 18, borderTop: "1.5px solid var(--accent)", borderLeft: "1.5px solid var(--accent)" }}></span>
            <span style={{ position: "absolute", top: 14, right: 14, width: 18, height: 18, borderTop: "1.5px solid var(--accent)", borderRight: "1.5px solid var(--accent)" }}></span>
            <span style={{ position: "absolute", bottom: 14, left: 14, width: 18, height: 18, borderBottom: "1.5px solid var(--accent)", borderLeft: "1.5px solid var(--accent)" }}></span>
            <span style={{ position: "absolute", bottom: 14, right: 14, width: 18, height: 18, borderBottom: "1.5px solid var(--accent)", borderRight: "1.5px solid var(--accent)" }}></span>

            {/* code chip */}
            <div style={{
              position: "absolute", top: 18, left: 50,
              fontFamily: "JetBrains Mono, monospace", fontSize: 10,
              background: "rgba(11,11,13,0.7)",
              color: "var(--accent)",
              padding: "5px 10px",
              letterSpacing: "0.22em"
            }}>{product.code}</div>
          </div>

          {/* thumbnail strip (single image — placeholder for future gallery) */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10, marginTop: 14 }}>
            {[0,1,2,3].map((i) => (
              <div key={i} style={{
                aspectRatio: "1/1",
                background: "#15181d",
                border: i === 0 ? "1px solid var(--accent)" : "1px solid var(--line)",
                overflow: "hidden",
                opacity: i === 0 ? 1 : 0.45,
                cursor: i === 0 ? "default" : "pointer"
              }}>
                <img src={product.img} alt=""
                     style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              </div>
            ))}
          </div>
        </div>

        {/* Info column */}
        <div>
          <div className="sec-tag" style={{ marginBottom: 14 }}>
            {product.category.short} · {product.code}
          </div>
          <h1 className="display" style={{
            fontSize: "clamp(40px, 5vw, 72px)", color: "white",
            margin: 0, lineHeight: 0.96, letterSpacing: "0.02em",
            textWrap: "balance"
          }}>{product.name}</h1>

          <p style={{
            marginTop: 18, color: "var(--fg-mute)",
            fontSize: 15, lineHeight: 1.6, textWrap: "pretty"
          }}>{product.desc || product.category.blurb}</p>

          {/* spec table */}
          {product.specs && (
            <div style={{
              marginTop: 32,
              border: "1px solid var(--line)"
            }}>
              <div style={{
                padding: "12px 18px",
                background: "var(--bg-2)",
                fontFamily: "JetBrains Mono, monospace",
                fontSize: 10, color: "var(--accent)",
                letterSpacing: "0.26em", textTransform: "uppercase"
              }}>Specification</div>
              {product.specs.map(([k, v], i) => (
                <div key={k} style={{
                  display: "grid",
                  gridTemplateColumns: "180px 1fr",
                  padding: "14px 18px",
                  borderTop: "1px solid var(--line)",
                  fontSize: 14
                }}>
                  <span style={{
                    fontFamily: "JetBrains Mono, monospace",
                    fontSize: 11, color: "var(--fg-mute)",
                    letterSpacing: "0.2em", textTransform: "uppercase",
                    alignSelf: "center"
                  }}>{k}</span>
                  <span style={{ color: "white" }}>{v}</span>
                </div>
              ))}
            </div>
          )}

          {/* CTAs */}
          <div style={{ display: "flex", gap: 12, marginTop: 28, flexWrap: "wrap" }}>
            <a href="#contact" onClick={(e) => {
              e.preventDefault(); closeProduct();
              setTimeout(() => {
                const el = document.getElementById("contact");
                if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 8, behavior: "smooth" });
              }, 60);
            }} className="btn primary">
              Request Quote <span className="arrow">→</span>
            </a>
            <button className="btn">Download Spec Sheet</button>
          </div>

          {/* meta strip */}
          <div style={{
            marginTop: 28,
            display: "flex", gap: 16, flexWrap: "wrap",
            fontFamily: "JetBrains Mono, monospace",
            fontSize: 10, color: "var(--fg-mute)",
            letterSpacing: "0.22em", textTransform: "uppercase"
          }}>
            <span className="pill"><span className="dot"></span>In Stock</span>
            <span className="pill"><span className="dot"></span>Lead 2–4 wks</span>
            <span className="pill"><span className="dot"></span>UAE MOD Approved</span>
          </div>
        </div>
      </section>

      {/* Related — same category, excluding current */}
      <section style={{
        maxWidth: 1400, margin: "0 auto",
        padding: "56px 56px 100px",
        borderTop: "1px solid var(--line)"
      }}>
        <div style={{
          display: "flex", justifyContent: "space-between", alignItems: "end",
          marginBottom: 32, flexWrap: "wrap", gap: 16
        }}>
          <div>
            <div className="sec-tag">More from · {product.category.short}</div>
            <h2 className="sec-h" style={{ marginTop: 12, marginBottom: 0, fontSize: "clamp(28px, 3.4vw, 44px)" }}>
              Related Equipment.
            </h2>
          </div>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 14
        }} className="related-grid">
          {related.map((it) => (
            <article key={it.code}
              onClick={() => openProduct(it.code)}
              style={{
                position: "relative",
                aspectRatio: "4/5",
                background: "#15181d",
                border: "1px solid var(--line)",
                overflow: "hidden",
                cursor: "pointer",
                transition: "border-color .2s ease, transform .2s ease"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "var(--accent)";
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--line)";
                e.currentTarget.style.transform = "translateY(0)";
              }}>
              <img src={it.img} alt={it.name}
                   style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              <div style={{
                position: "absolute", inset: 0,
                background: "linear-gradient(180deg, rgba(11,11,13,0) 50%, rgba(11,11,13,0.9) 100%)"
              }}></div>
              <div style={{
                position: "absolute", top: 12, left: 12,
                fontFamily: "JetBrains Mono, monospace", fontSize: 9,
                color: "var(--accent)",
                background: "rgba(11,11,13,0.6)",
                padding: "3px 7px",
                letterSpacing: "0.22em"
              }}>{it.code}</div>
              <div style={{
                position: "absolute", bottom: 14, left: 14, right: 14,
                color: "white",
                fontFamily: "Inter, sans-serif",
                fontWeight: 500, fontSize: 13,
                letterSpacing: "0.01em",
                display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8
              }}>
                <span>{it.name}</span>
                <span style={{ color: "var(--accent)" }}>→</span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

/* ============================================================ */
/* Suppliers page                                                */
/* ============================================================ */

const SUPPLIER_DIRECTORY = [
  {
    region: "EU · UK",
    items: [
      { name: "Avon Protection", country: "United Kingdom", role: "CBRN respirators & filtration", cat: "CBRN", est: "1885", logo: "" },
      { name: "Survitec Group", country: "United Kingdom", role: "Survival & inflatable systems", cat: "Shelters", est: "1840", logo: "" },
      { name: "Crye Precision", country: "USA / EU distribution", role: "Tactical apparel & plate carriers", cat: "Tacticals", est: "1999", logo: "" },
      { name: "MSA Safety", country: "Germany / USA", role: "Respiratory protection & detection", cat: "CBRN", est: "1914", logo: "" },
      { name: "Beretta Defense Tech.", country: "Italy", role: "Small arms & integrated systems", cat: "Tacticals", est: "1526", logo: "" },
      { name: "Aimpoint", country: "Sweden", role: "Optronics & red-dot sights", cat: "Tacticals", est: "1974", logo: "" },
      { name: "ChemProtect CZ", country: "Czech Republic", role: "NATO-certified nerve agent antidotes — Melorix, DoublePen OA/PA and SinglePen autoinjectors for CBRN first response.", cat: "CBRN", est: "2010", logo: (window.__resources&&window.__resources["suppChemprotect"]||"assets/suppliers/chemprotect-logo.png"), url: "https://www.chemprotect.cz" },
      { name: "Oritest", country: "Czech Republic", role: "CWA & TIC detection tubes, papers, decontamination kits (PDK / OR-3 / ODS-5) and CR-agent riot-control sprays.", cat: "CBRN", est: "1993", logo: (window.__resources&&window.__resources["suppOritest"]||"assets/suppliers/oritest-logo.png"), url: "https://www.oritest.cz/en/products/" },
    ],
  },
  {
    region: "USA · North America",
    items: [
      { name: "L3Harris Technologies", country: "United States", role: "Tactical radios & encryption", cat: "Comms", est: "1895", logo: "" },
      { name: "Motorola Solutions", country: "United States", role: "Mission-critical communications", cat: "Comms", est: "1928", logo: "" },
      { name: "Point Blank Enterprises", country: "United States", role: "Body armor & ballistic protection", cat: "Tacticals", est: "1973", logo: "" },
      { name: "FLIR Systems", country: "United States", role: "Thermal & detection systems", cat: "CBRN", est: "1978", logo: "" },
      { name: "5.11 Tactical", country: "United States", role: "Professional uniforms & duty gear", cat: "Uniforms", est: "2003", logo: "" },
      { name: "FAST-ACT", country: "United States", role: "Dry decontamination systems — pressurized cylinders, decon mitts, wipes, bulk powder and operational kits for CBRN, HazMat and first-responder deployments.", cat: "CBRN", est: "2001", logo: (window.__resources&&window.__resources["suppFastact"]||"assets/suppliers/fastact-logo.png"), url: "https://fast-act.com/dry-decontamination-products/" },
    ],
  },
  {
    region: "Asia-Pacific",
    items: [
      { name: "ST Engineering", country: "Singapore", role: "Defense systems integration", cat: "Comms", est: "1967", logo: "" },
      { name: "Hanwha Defense", country: "South Korea", role: "Combat vehicles & weapons", cat: "Tacticals", est: "1952", logo: "" },
      { name: "Kazan Optical-Mechanical", country: "Asia-Pacific", role: "Optics & precision instruments", cat: "Tacticals", est: "1940", logo: "" },
    ],
  },
  {
    region: "UAE · Regional",
    items: [
      { name: "EDGE Group", country: "United Arab Emirates", role: "Integrated defense ecosystem", cat: "Defense", est: "2019", logo: "" },
      { name: "International Golden Group", country: "United Arab Emirates", role: "Defense logistics & equipment", cat: "Defense", est: "1995", logo: "" },
      { name: "Caracal International", country: "United Arab Emirates", role: "Small arms manufacturing", cat: "Tacticals", est: "2007", logo: "" },
    ],
  },
];

function Suppliers() {
  return (
    <main style={{ background: "var(--bg)", minHeight: "100vh", paddingTop: 90 }}>
      {/* Top header */}
      <section style={{
        position: "relative",
        padding: "80px 56px 56px",
        borderBottom: "1px solid var(--line)",
        overflow: "hidden"
      }}>
        {/* ambient wash */}
        <div style={{
          position: "absolute", top: -100, right: -120, width: 600, height: 600,
          background: "radial-gradient(circle, rgba(179,146,85,0.12), transparent 60%)",
          pointerEvents: "none"
        }}></div>

        <div style={{ maxWidth: 1400, margin: "0 auto", position: "relative" }}>
          <div className="sec-tag">Global Network · Vetted Partners</div>
          <h1 className="display" style={{
            fontSize: "clamp(48px, 7vw, 112px)",
            color: "white", margin: "16px 0 18px",
            letterSpacing: "0.02em", lineHeight: 0.94,
            textWrap: "balance"
          }}>Our International<br />Supplier Network.</h1>
          <p className="lede" style={{ maxWidth: "60ch" }}>
            WolfSbane maintains direct procurement relationships with internationally
            recognized defense manufacturers and technology providers across Europe,
            North America, Asia-Pacific and the UAE — ensuring authenticated provenance,
            consistent quality and fast turnaround on operational orders.
          </p>

          {/* Stat strip */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            border: "1px solid var(--line)",
            marginTop: 48
          }} className="supplier-stats">
            {[
              ["17+", "Global Suppliers"],
              ["12", "Countries Represented"],
              ["6", "Equipment Categories"],
              ["ISO", "9001:2015 Compliant"]
            ].map(([n, l], i) => (
              <div key={l} style={{
                padding: "28px 24px",
                borderRight: i < 3 ? "1px solid var(--line)" : "0"
              }}>
                <div className="display" style={{
                  fontSize: 56, color: "white",
                  letterSpacing: "0.02em", lineHeight: 1
                }}>{n}</div>
                <div style={{
                  marginTop: 10,
                  fontFamily: "JetBrains Mono, monospace",
                  fontSize: 11, color: "var(--fg-mute)",
                  letterSpacing: "0.2em", textTransform: "uppercase"
                }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Single flat supplier grid */}
      <section style={{
        padding: "72px 56px",
        borderBottom: "1px solid var(--line)"
      }}>
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 14
          }} className="supplier-grid">
            {(() => {
              const all = SUPPLIER_DIRECTORY.flatMap((r) => r.items);
              const featured = all.filter((s) => s.logo);
              const rest = all.filter((s) => !s.logo);
              return [...featured, ...rest];
            })().map((s, i) => (
              <article key={s.name}
                onClick={() => s.url && window.open(s.url, "_blank", "noopener,noreferrer")}
                style={{
                  position: "relative",
                  padding: "26px 26px 22px",
                  background: "var(--bg-2)",
                  border: "1px solid var(--line)",
                  minHeight: 220,
                  display: "flex", flexDirection: "column",
                  cursor: s.url ? "pointer" : "default",
                  transition: "border-color .2s ease, background .2s ease",
                  textDecoration: "none"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "var(--accent)";
                  e.currentTarget.style.background = "#1a1d23";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "var(--line)";
                  e.currentTarget.style.background = "var(--bg-2)";
                }}>
                <div style={{
                  display: "flex", justifyContent: "space-between", alignItems: "center",
                  marginBottom: 18
                }}>
                  <span style={{
                    fontFamily: "JetBrains Mono, monospace",
                    fontSize: 10, color: "var(--accent)",
                    letterSpacing: "0.24em"
                  }}>SUP · {String(i + 1).padStart(2, "0")}</span>
                  <span style={{
                    fontFamily: "JetBrains Mono, monospace",
                    fontSize: 10, color: "var(--fg-dim)",
                    letterSpacing: "0.18em"
                  }}>EST. {s.est}</span>
                </div>

                {/* logo placeholder */}
                <div style={{
                  width: "100%", height: 88,
                  background: "var(--bg)",
                  border: s.logo ? "none" : "1px dashed var(--line-2)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  marginBottom: 18,
                  overflow: "hidden"
                }} data-supplier-logo={s.name}>
                  {s.logo ? (
                    <img src={s.logo} alt={`${s.name} logo`}
                      style={{ maxWidth: "82%", maxHeight: "74%", objectFit: "contain", display: "block" }}
                    />
                  ) : (
                    <span style={{
                      fontFamily: "JetBrains Mono, monospace",
                      fontSize: 10, color: "var(--fg-dim)",
                      letterSpacing: "0.24em", textTransform: "uppercase"
                    }}>Logo</span>
                  )}
                </div>

                <h3 style={{
                  fontFamily: "Bebas Neue, sans-serif",
                  fontSize: 26, color: "white", margin: 0,
                  letterSpacing: "0.02em", lineHeight: 1.05
                }}>{s.name}</h3>
                <div style={{
                  marginTop: 6,
                  fontFamily: "JetBrains Mono, monospace",
                  fontSize: 11, color: "var(--fg-mute)",
                  letterSpacing: "0.18em", textTransform: "uppercase"
                }}>{s.country}</div>

                <p style={{
                  marginTop: 14, marginBottom: 18,
                  color: "var(--fg-mute)", fontSize: 13.5, lineHeight: 1.55,
                  flex: 1
                }}>{s.role}</p>

                <div style={{
                  paddingTop: 14,
                  borderTop: "1px solid var(--line)",
                  display: "flex", justifyContent: "space-between", alignItems: "center"
                }}>
                  <span className="pill" style={{ fontSize: 9 }}>
                    <span className="dot"></span>{s.cat}
                  </span>
                  {s.url ? (
                    <a href={s.url} target="_blank" rel="noopener noreferrer" style={{
                      fontFamily: "JetBrains Mono, monospace",
                      fontSize: 11, color: "var(--accent)",
                      letterSpacing: "0.22em", textDecoration: "none"
                    }}>VISIT →</a>
                  ) : (
                    <span style={{
                      fontFamily: "JetBrains Mono, monospace",
                      fontSize: 11, color: "var(--accent)",
                      letterSpacing: "0.22em"
                    }}>VERIFIED →</span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section style={{
        padding: "100px 56px",
        background: "var(--bg-2)",
        borderBottom: "1px solid var(--line)"
      }}>
        <div style={{
          maxWidth: 1100, margin: "0 auto", textAlign: "center"
        }}>
          <div className="sec-tag" style={{ justifyContent: "center", display: "inline-flex" }}>
            Procurement Inquiries
          </div>
          <h2 className="display" style={{
            fontSize: "clamp(36px, 5vw, 72px)",
            color: "white", margin: "18px 0 16px",
            letterSpacing: "0.02em", lineHeight: 0.96,
            textWrap: "balance"
          }}>Need a Supplier We Don't List?</h2>
          <p className="lede" style={{
            maxWidth: "60ch", margin: "0 auto 28px"
          }}>
            Our procurement network extends beyond this public directory. If you have
            a specific manufacturer, equipment specification or sourcing requirement,
            our account officers can locate and qualify it.
          </p>
          <div style={{ display: "inline-flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
            <a href="#" onClick={(e) => {
              e.preventDefault();
              window.location.hash = "";
              setTimeout(() => {
                const el = document.getElementById("contact");
                if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 8, behavior: "smooth" });
              }, 100);
            }} className="btn primary">
              Open Procurement Channel <span className="arrow">→</span>
            </a>
            <a href="#" onClick={(e) => { e.preventDefault(); window.location.hash = ""; window.scrollTo({ top: 0, behavior: "instant" }); }} className="btn">
              ← Back to Home
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

/* ============================================================ */
/* App                                                           */
/* ============================================================ */

function App() {
  const [active, setActive] = useState("hero");
  const [heroVariant, setHeroVariant] = useState(window.WB_TWEAK_DEFAULTS.heroVariant);
  const route = useHashRoute();

  useEffect(() => {
    if (route.kind !== "home") return;
    const sections = ["hero", "trust", "capabilities", "products", "why", "vision", "contact"];
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) setActive(e.target.id);
      });
    }, { threshold: 0.4 });
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [route.kind]);

  const goHome = () => {
    history.pushState("", document.title, window.location.pathname + window.location.search);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const onJump = (id) => {
    // Suppliers page → its own route
    if (id === "suppliers") {
      window.location.hash = "#suppliers";
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }
    // From a sub-page, exit first then scroll
    if (route.kind !== "home") {
      goHome();
      setTimeout(() => {
        const el = document.getElementById(id);
        if (!el) return;
        const top = el.getBoundingClientRect().top + window.scrollY - 8;
        window.scrollTo({ top, behavior: "smooth" });
      }, 80);
      return;
    }
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 8;
    window.scrollTo({ top, behavior: "smooth" });
  };

  if (route.kind === "product") {
    return (
      <>
        <Nav active={"suppliers"} onJump={onJump} />
        <ProductDetail code={route.code} />
        <Footer />
        <WBTweaks onHeroVariantChange={setHeroVariant} />
      </>
    );
  }

  if (route.kind === "suppliers") {
    return (
      <>
        <Nav active={"suppliers"} onJump={onJump} />
        <Suppliers />
        <Footer />
        <WBTweaks onHeroVariantChange={setHeroVariant} />
      </>
    );
  }

  return (
    <>
      <Nav active={active} onJump={onJump} />
      <Hero heroVariant={heroVariant} />
      <Trust />
      <Capabilities />
      <Products />
      <WhyUs />
      <VisionMission />
      <Contact />
      <Footer />
      <WBTweaks onHeroVariantChange={setHeroVariant} />
    </>);

}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);