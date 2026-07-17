import os

def fix_file(filename, bad_text, good_text):
    if not os.path.exists(filename): return
    with open(filename, 'r', encoding='utf-8') as f:
        content = f.read()
    content = content.replace(bad_text, good_text)
    
    # Also remove Procurement Inquiries section
    import re
    # We look for the section containing "Procurement Inquiries"
    # It starts with <section style={{ padding: "100px 56px", background: "var(--bg-2)", borderBottom: "1px solid var(--line)" }}>
    # and ends with </section>
    pattern = r'\s*<section style={{[^}]*}}>\s*<div style={{[^}]*}}>\s*<div className="sec-tag"[^>]*>\s*Procurement Inquiries\s*</div>.*?Back to Home\s*</a>\s*</div>\s*</div>\s*</section>'
    content = re.sub(pattern, '', content, flags=re.DOTALL)
    
    with open(filename, 'w', encoding='utf-8') as f:
        f.write(content)
    print("Fixed", filename)

# index-option-1.html
bad1 = """                color: "var(--accent)";
              e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,0.08)";"""
# wait, index-option-1.html was:
bad1_actual = """       e.borderColor = "var(--accent)";
              e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,0.08)";"""

good1 = """                color: "#F0EEEA"
              }}>{n}</div>
                <div style={{
                marginTop: 10,
                fontFamily: "JetBrains Mono, monospace",
                fontSize: 11, color: "rgba(255,255,255,0.5)",
                letterSpacing: "0.2em", textTransform: "uppercase"
              }}>{l}</div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Single flat supplier grid */}
      <section style={{
        padding: "72px 56px",
        borderBottom: "1px solid #D8DADD",
        background: "#F4F5F6"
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
              return [...featured, ...rest].slice(0, 8);
            })().map((s, i) =>
            <article key={s.name}
            onClick={(e) => { if (!s.url) return; if (s.url.startsWith("#")) { window.location.hash = s.url; } else { window.open(s.url, "_blank", "noopener,noreferrer"); } }}
            style={{
              position: "relative",
              padding: "26px 26px 22px",
              background: "#FFFFFF",
              border: "1px solid #D8DADD",
              borderRadius: 8,
              minHeight: 220,
              display: "flex", flexDirection: "column",
              cursor: s.url ? "pointer" : "default",
              transition: "border-color .2s ease, box-shadow .2s ease",
              textDecoration: "none"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "var(--accent)";
              e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,0.08)";"""

fix_file("index-option-1.html", bad1_actual, good1)

# Option-1/index.html
bad2 = """            onMouseEnter={(e) => {    }}>Logo</span>
                }"""
good2 = """            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "var(--accent)";
              e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,0.08)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "#D8DADD";
              e.currentTarget.style.boxShadow = "none";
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
                background: "#6B7280",
                border: s.logo ? "none" : "1px dashed #D8DADD",
                borderRadius: 4,
                display: "flex", alignItems: "center", justifyContent: "center",
                marginBottom: 18,
                overflow: "hidden"
              }} data-supplier-logo={s.name}>
                  {s.logo ?
                <img src={s.logo} alt={`${s.name} logo`}
                style={{ maxWidth: "82%", maxHeight: "74%", objectFit: "contain", display: "block" }} /> :


                <span style={{
                  fontFamily: "JetBrains Mono, monospace",
                  fontSize: 10, color: "#9097A0",
                  letterSpacing: "0.24em", textTransform: "uppercase"
                }}>Logo</span>
                }"""
fix_file("Option-1/index.html", bad2, good2)

# index-option-2.html
bad3 = """                color: "var(--accent)";
              e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,0.08)";"""
good3 = """                color: "#F0EEEA"
              }}>{n}</div>
                <div style={{
                marginTop: 10,
                fontFamily: "JetBrains Mono, monospace",
                fontSize: 11, color: "rgba(255,255,255,0.5)",
                letterSpacing: "0.2em", textTransform: "uppercase"
              }}>{l}</div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Single flat supplier grid */}
      <section style={{
        padding: "72px 56px",
        borderBottom: "1px solid #D8DADD",
        background: "#F4F5F6"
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
              return [...featured, ...rest].slice(0, 8);
            })().map((s, i) =>
            <article key={s.name}
            onClick={(e) => { if (!s.url) return; if (s.url.startsWith("#")) { window.location.hash = s.url; } else { window.open(s.url, "_blank", "noopener,noreferrer"); } }}
            style={{
              position: "relative",
              padding: "26px 26px 22px",
              background: "#FFFFFF",
              border: "1px solid #D8DADD",
              borderRadius: 8,
              minHeight: 220,
              display: "flex", flexDirection: "column",
              cursor: s.url ? "pointer" : "default",
              transition: "border-color .2s ease, box-shadow .2s ease",
              textDecoration: "none"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "var(--accent)";
              e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,0.08)";"""
fix_file("index-option-2.html", bad3, good3)

# Option-2/index.html
bad4 = """            onMouseEnter={(e) => {
            pan>
                }"""
good4 = """            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "var(--accent)";
              e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,0.08)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "#D8DADD";
              e.currentTarget.style.boxShadow = "none";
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
                background: "#6B7280",
                border: s.logo ? "none" : "1px dashed #D8DADD",
                borderRadius: 4,
                display: "flex", alignItems: "center", justifyContent: "center",
                marginBottom: 18,
                overflow: "hidden"
              }} data-supplier-logo={s.name}>
                  {s.logo ?
                <img src={s.logo} alt={`${s.name} logo`}
                style={{ maxWidth: "82%", maxHeight: "74%", objectFit: "contain", display: "block" }} /> :


                <span style={{
                  fontFamily: "JetBrains Mono, monospace",
                  fontSize: 10, color: "#9097A0",
                  letterSpacing: "0.24em", textTransform: "uppercase"
                }}>Logo</span>
                }"""
fix_file("Option-2/index.html", bad4, good4)

print("Done fixing files.")
