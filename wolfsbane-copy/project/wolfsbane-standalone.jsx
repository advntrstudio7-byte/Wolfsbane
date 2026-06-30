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
  ["products", "Products"],
  ["capabilities", "Our Trading"],
  ["contact", "Contact"]];

  return (
    <nav className={`top ${scrolled ? "scrolled" : ""}`}>
      <a href="#hero" onClick={(e) => {e.preventDefault();onJump("hero");}}
      className="brand" style={{ display: "flex", alignItems: "center", textDecoration: "none" }}>
        <img src={window.__resources.logo} alt="WolfSbane — Military Equipment"
        style={{ height: 48, width: "auto", display: "block", objectFit: "contain" }} />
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

function Products() {
  const categories = [
  {
    name: "Uniforms & Accessories",
    short: "Uniforms",
    blurb: "Combat-rated apparel, sleeping systems, holsters and load-bearing accessories built for desert operations.",
    items: [
    { name: "Operator Polo Shirt", code: "WB-UN-411", img: window.__resources.un1, featured: true },
    { name: "Field Sleeping System", code: "WB-UN-412", img: window.__resources.un2 },
    { name: "Tactical Fleece Jacket", code: "WB-UN-413", img: window.__resources.un3 },
    { name: "Duty Belt Accessory Kit", code: "WB-UN-414", img: window.__resources.un4 },
    { name: "Two-Point Sling System", code: "WB-UN-415", img: window.__resources.un5 }]

  },
  {
    name: "Tacticals",
    short: "Tacticals",
    blurb: "Mission-ready combat gear — plate carriers, holsters, packs, magazine systems and operator-grade kit.",
    items: [
    { name: "Plate Carrier / Mk-IV", code: "WB-TC-201", img: window.__resources.tc1, featured: true },
    { name: "Modular Assault Pack", code: "WB-TC-202", img: window.__resources.tc2 },
    { name: "Concealed Pistol Holster", code: "WB-TC-203", img: window.__resources.tc3 },
    { name: "Double Magazine Pouch", code: "WB-TC-204", img: window.__resources.tc4 },
    { name: "Tactical Web Belt", code: "WB-TC-205", img: window.__resources.tc7 }]

  },
  {
    name: "Communications",
    short: "Comms",
    blurb: "Encrypted radio modules, headsets and field base stations for real-time operational coordination.",
    items: [
    { name: "Field Comms Kit / R-9", code: "WB-CM-301", img: window.__resources.cm1, featured: true },
    { name: "Headset & Boom Mic", code: "WB-CM-302", img: window.__resources.cm2 },
    { name: "Radio Adapter Module", code: "WB-CM-303", img: window.__resources.cm3 },
    { name: "Tactical Speaker Mic", code: "WB-CM-304", img: window.__resources.cm4 }]

  },
  {
    name: "Tents & Shelters",
    short: "Shelters",
    blurb: "Rapid-deploy command shelters, squad tents and modular field hospitals for operational environments.",
    items: [
    { name: "ISO-Frame Command Container", code: "WB-SH-401", img: window.__resources.sh1, featured: true },
    { name: "Squad Deployment Tent", code: "WB-SH-402", img: window.__resources.sh2 },
    { name: "Modular Field Hospital", code: "WB-SH-403", img: window.__resources.sh3 },
    { name: "Operating Base Camp Kit", code: "WB-SH-404", img: window.__resources.sh4 }]

  },
  {
    name: "CBRN Equipment",
    short: "CBRN",
    blurb: "Chemical, biological, radiological and nuclear protective systems — respirators, gloves, detection and decon.",
    items: [
    { name: "Full-Face Respirator Series", code: "WB-CB-501", img: window.__resources.cb7, featured: true },
    { name: "Pressure-Demand Mask", code: "WB-CB-502", img: window.__resources.cb8 },
    { name: "CBRN Glove System", code: "WB-CB-503", img: window.__resources.cb1 },
    { name: "Mobile Decon Shelter", code: "WB-CB-504", img: window.__resources.cb5 },
    { name: "Chemical Detection Unit", code: "WB-CB-506", img: window.__resources.cb2 }]

  },
  {
    name: "Anti-Riot Equipment",
    short: "Anti-Riot",
    blurb: "Crowd-control kits, riot helmets, body armor, batons and ballistic shields for civil-defense operations.",
    items: [
    { name: "Full Anti-Riot Suit", code: "WB-AR-601", img: window.__resources.r3, featured: true },
    { name: "Riot Helmet & Baton Set", code: "WB-AR-602", img: window.__resources.r2 },
    { name: "Ballistic Shield & Baton", code: "WB-AR-603", img: window.__resources.r1 },
    { name: "Body Armor Kit", code: "WB-AR-604", img: window.__resources.r4 }]

  }];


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
          <article style={{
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
            <article key={it.code} style={{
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
            <img src={window.__resources.logo} alt="WolfSbane — Military Equipment"
            style={{ height: 60, width: "auto", display: "block", objectFit: "contain" }} />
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

/* ============================================================ */
/* App                                                           */
/* ============================================================ */

function App() {
  const [active, setActive] = useState("hero");
  const [heroVariant, setHeroVariant] = useState(window.WB_TWEAK_DEFAULTS.heroVariant);

  useEffect(() => {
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
  }, []);

  const onJump = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 8;
    window.scrollTo({ top, behavior: "smooth" });
  };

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