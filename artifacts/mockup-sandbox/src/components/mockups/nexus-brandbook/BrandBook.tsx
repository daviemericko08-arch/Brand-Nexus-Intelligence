const NexusSymbolNav = () => (
  <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
    <rect x="4" y="4" width="4" height="4" rx="1" fill="#F0B429"/>
    <rect x="20" y="4" width="4" height="4" rx="1" fill="#F0B429"/>
    <rect x="4" y="20" width="4" height="4" rx="1" fill="#F0B429"/>
    <rect x="20" y="20" width="4" height="4" rx="1" fill="#F0B429"/>
    <line x1="8" y1="6" x2="20" y2="6" stroke="#F0B429" strokeWidth="1.5"/>
    <line x1="6" y1="8" x2="6" y2="20" stroke="#F0B429" strokeWidth="1.5"/>
    <line x1="8" y1="22" x2="20" y2="22" stroke="#F0B429" strokeWidth="1.5"/>
    <line x1="22" y1="8" x2="22" y2="20" stroke="#F0B429" strokeWidth="1.5"/>
    <line x1="8" y1="8" x2="20" y2="20" stroke="#F0B429" strokeWidth="1" opacity="0.5"/>
  </svg>
);

export function BrandBook() {
  const T = {
    amber:      "#F0B429",
    amberLight: "#FDD17A",
    amberDark:  "#B88A0F",
    navyDeep:   "#060C1A",
    navyMid:    "#0D1C35",
    navyCard:   "#111E38",
    navyBorder: "#1C2E50",
    teal:       "#2A9D8F",
    tealLight:  "#3BBCAD",
    offwhite:   "#F5F4F0",
    grayLight:  "#E8E6E0",
    textWhite:  "#FFFFFF",
    textOff:    "#C8C5BC",
    textMuted:  "#6B6860",
  };

  return (
    <div style={{ fontFamily: "'Inter', system-ui, sans-serif", background: T.navyDeep, color: T.textWhite, minHeight: "100vh" }}>

      {/* ── NAV ── */}
      <nav style={{ position: "sticky", top: 0, zIndex: 100, background: "rgba(6,12,26,0.92)", backdropFilter: "blur(12px)", borderBottom: `1px solid ${T.navyBorder}`, padding: "0 4rem", height: "56px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "14px", letterSpacing: "0.12em", color: T.textWhite }}>
          <NexusSymbolNav />
          NEXUS INTELLIGENCE
        </div>
        <div style={{ display: "flex", gap: "28px" }}>
          {["Cores", "Tipo", "Hierarquia", "Componentes", "Voz"].map(label => (
            <span key={label} style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "12px", color: T.textMuted, letterSpacing: "0.04em", cursor: "pointer" }}>{label}</span>
          ))}
        </div>
        <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "10px", padding: "4px 10px", background: T.navyCard, border: `1px solid ${T.navyBorder}`, borderRadius: "4px", color: T.amber, letterSpacing: "0.08em" }}>v2.0</span>
      </nav>

      {/* ── HERO ── */}
      <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "8rem 5rem 5rem", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 60% 50% at 70% 40%, rgba(240,180,41,0.05) 0%, transparent 70%), radial-gradient(ellipse 40% 60% at 20% 80%, rgba(42,157,143,0.04) 0%, transparent 60%)" }} />
        <div style={{ position: "absolute", inset: 0, backgroundImage: `linear-gradient(rgba(28,46,80,0.25) 1px, transparent 1px), linear-gradient(90deg, rgba(28,46,80,0.25) 1px, transparent 1px)`, backgroundSize: "60px 60px" }} />
        <div style={{ position: "relative", zIndex: 2, maxWidth: "900px" }}>
          <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "11px", letterSpacing: "0.3em", textTransform: "uppercase", color: T.amber, margin: "0 0 2rem" }}>Brand Guide 2025 — Versão 2.0</p>
          <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(72px,10vw,140px)", fontWeight: 800, lineHeight: 0.92, letterSpacing: "-0.02em", margin: "0 0 1rem" }}>
            Nexus<br /><span style={{ color: T.amber }}>Intel</span><br />ligence
          </h1>
          <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "18px", fontWeight: 300, color: T.textOff, marginTop: "2rem", maxWidth: "480px", lineHeight: 1.6, letterSpacing: "0.01em" }}>
            Sistema de identidade visual completo. Paleta ampliada, hierarquia tipográfica com impacto real e linguagem semântica de cores.
          </p>
          <div style={{ marginTop: "4rem", display: "flex", gap: "3rem", alignItems: "center" }}>
            <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "10px", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: T.amber, background: "rgba(240,180,41,0.1)", padding: "5px 12px", borderRadius: "20px" }}>Versão 2.0</span>
            <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "12px", color: T.textMuted, letterSpacing: "0.08em" }}>Semijoias · SaaS · Automação</span>
          </div>
        </div>
      </div>

      {/* ── CORES ── */}
      <section style={{ background: T.navyDeep, padding: "5rem", borderTop: `1px solid ${T.navyBorder}` }}>
        <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "11px", fontWeight: 500, letterSpacing: "0.2em", textTransform: "uppercase", color: T.amber, display: "block", marginBottom: "1.5rem" }}>01 — Sistema de cores</span>
        <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "48px", fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.05, margin: "0 0 1rem" }}>Paleta <span style={{ color: T.amber }}>expandida</span></h2>
        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "16px", lineHeight: 1.7, color: T.textMuted, maxWidth: "520px", margin: "0 0 3.5rem" }}>De 5 para 9 tokens com semântica clara. Cada cor tem significado operacional.</p>

        <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "11px", letterSpacing: "0.16em", textTransform: "uppercase", color: T.textMuted, marginBottom: "1rem" }}>Primárias</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px", marginBottom: "2.5rem" }}>
          {[
            { hex: T.amber,   name: "Âmbar Action", use: "CTAs, palavras de impacto, acento principal" },
            { hex: T.navyMid, name: "Navy Mid",     use: "Fundo de seções escuras, cards, surfaces" },
            { hex: T.offwhite,name: "Off-white",    use: "Seções claras — cria ritmo e contraste", border: true },
          ].map(s => (
            <div key={s.hex} style={{ borderRadius: "12px", overflow: "hidden", border: `1px solid ${T.navyBorder}` }}>
              <div style={{ background: s.hex, height: "100px", borderBottom: s.border ? `1px solid ${T.grayLight}` : "none" }} />
              <div style={{ background: T.navyCard, padding: "1rem 1.25rem" }}>
                <p style={{ fontFamily: "'Syne', sans-serif", fontSize: "13px", fontWeight: 700, color: T.textWhite, margin: "0 0 3px" }}>{s.name}</p>
                <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "11px", color: T.textMuted, margin: "0 0 3px", letterSpacing: "0.06em" }}>{s.hex}</p>
                <p style={{ fontSize: "11px", color: T.textMuted, margin: 0 }}>{s.use}</p>
              </div>
            </div>
          ))}
        </div>

        <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "11px", letterSpacing: "0.16em", textTransform: "uppercase", color: T.textMuted, marginBottom: "1rem" }}>Secundárias</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "12px", marginBottom: "3rem" }}>
          {[
            { hex: T.amberLight, name: "Âmbar Light", use: "Hover, badges" },
            { hex: T.teal,       name: "Teal IA",     use: "Amanda, IA" },
            { hex: T.navyDeep,   name: "Navy Deep",   use: "Fundo hero" },
            { hex: T.grayLight,  name: "Gray Light",  use: "Dividers claros" },
            { hex: T.navyBorder, name: "Navy Border", use: "Borders" },
          ].map(s => (
            <div key={s.hex} style={{ borderRadius: "10px", overflow: "hidden", border: `1px solid ${T.navyBorder}` }}>
              <div style={{ background: s.hex, height: "70px", borderBottom: s.hex === T.grayLight ? `1px solid ${T.navyBorder}` : "none" }} />
              <div style={{ background: T.navyCard, padding: "10px 12px" }}>
                <p style={{ fontFamily: "'Syne', sans-serif", fontSize: "12px", fontWeight: 700, color: T.textWhite, margin: "0 0 2px" }}>{s.name}</p>
                <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "10px", color: T.textMuted, margin: "0 0 2px" }}>{s.hex}</p>
                <p style={{ fontSize: "10px", color: T.textMuted, margin: 0 }}>{s.use}</p>
              </div>
            </div>
          ))}
        </div>

        <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "11px", letterSpacing: "0.16em", textTransform: "uppercase", color: T.textMuted, marginBottom: "1rem" }}>Semântica — cada cor tem um papel</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 0, borderRadius: "12px", overflow: "hidden", border: `1px solid ${T.navyBorder}` }}>
          {[
            { dot: T.amber,    title: "Âmbar = Ação",        desc: "CTAs, chamadas para ação, palavras-chave nos headlines, números de impacto." },
            { dot: T.navyMid,  title: "Navy = Estrutura",    desc: "Fundos, cards, containers. Base sólida — confiança, seriedade, profundidade.", border: true },
            { dot: T.teal,     title: "Teal = Inteligência", desc: "Amanda IA, automações, módulos inteligentes, status de sistema ativo.", border: true },
            { dot: T.offwhite, title: "Off-white = Clareza", desc: "Seções de conteúdo. Cria respiração e contraste no ritmo visual.", border: true },
          ].map((b) => (
            <div key={b.title} style={{ padding: "1.5rem", background: T.navyCard, borderRight: b.border ? `1px solid ${T.navyBorder}` : "none" }}>
              <div style={{ width: 12, height: 12, borderRadius: "50%", background: b.dot, marginBottom: "0.75rem", border: b.dot === T.navyMid ? `2px solid ${T.navyBorder}` : "none" }} />
              <p style={{ fontFamily: "'Syne', sans-serif", fontSize: "12px", fontWeight: 700, color: T.textWhite, margin: "0 0 6px" }}>{b.title}</p>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "11px", color: T.textMuted, margin: 0, lineHeight: 1.6 }}>{b.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── TIPOGRAFIA — FUNDO CLARO ── */}
      <section style={{ background: T.offwhite, padding: "5rem", color: T.navyDeep }}>
        <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "11px", fontWeight: 500, letterSpacing: "0.2em", textTransform: "uppercase", color: T.amberDark, display: "block", marginBottom: "1.5rem" }}>02 — Tipografia</span>
        <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "48px", fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.05, color: T.navyDeep, margin: "0 0 1rem" }}>Três fontes, <span style={{ color: T.amberDark }}>três papéis</span></h2>
        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "16px", lineHeight: 1.7, color: T.textMuted, maxWidth: "520px", margin: "0 0 3.5rem" }}>Cada fonte tem responsabilidade exclusiva. Misturar os papéis destrói a hierarquia.</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "16px" }}>
          {[
            { label: "Display", badge: "H1–H2", badgeBg: "rgba(176,134,15,0.12)", badgeColor: T.amberDark, sampleText: "Syne", sampleFont: "'Syne'", weight: 800, line1: "Automatize.", line2: "Cresça. Domine.", line2Color: T.amberDark, info: "Peso: 700 · 800 — Impacto puro" },
            { label: "Sub-heading", badge: "H3 · Labels", badgeBg: "rgba(42,157,143,0.1)", badgeColor: T.teal, sampleText: "SG", sampleFont: "'Space Grotesk'", weight: 600, line1: "Plataforma para semijoias", line2: "21 módulos · R$ 2.830/cliente", line2Color: "#666", info: "Peso: 300 · 400 · 500 · 600 — Clareza" },
            { label: "Body", badge: "Corpo · UI", badgeBg: "rgba(13,28,53,0.08)", badgeColor: T.navyMid, sampleText: "Inter", sampleFont: "'Inter'", weight: 300, line1: "A Nexus elimina o trabalho manual, devolvendo tempo para quem realmente importa.", line2: null, line2Color: "", info: "Peso: 400 · 500 — Leitura fluida" },
          ].map(f => (
            <div key={f.label} style={{ borderRadius: "16px", overflow: "hidden", border: `1px solid ${T.grayLight}` }}>
              <div style={{ padding: "14px 22px", background: T.grayLight, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase", color: T.textMuted }}>{f.label}</span>
                <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "10px", fontWeight: 700, padding: "3px 10px", borderRadius: "20px", background: f.badgeBg, color: f.badgeColor, letterSpacing: "0.08em", textTransform: "uppercase" }}>{f.badge}</span>
              </div>
              <div style={{ padding: "2rem", background: "#FFFFFF" }}>
                <p style={{ fontFamily: f.sampleFont, fontSize: "52px", fontWeight: f.weight, lineHeight: 0.9, color: T.navyDeep, letterSpacing: "-0.02em", margin: "0 0 1.25rem" }}>{f.sampleText}</p>
                <hr style={{ border: "none", borderTop: `1px solid ${T.grayLight}`, margin: "0 0 1.25rem" }} />
                <p style={{ fontFamily: f.sampleFont, fontSize: "15px", fontWeight: f.weight > 400 ? 700 : 400, color: T.navyDeep, margin: f.line2 ? "0 0 4px" : 0, lineHeight: 1.6 }}>{f.line1}</p>
                {f.line2 && <p style={{ fontFamily: f.sampleFont, fontSize: "14px", fontWeight: 400, color: f.line2Color, margin: 0 }}>{f.line2}</p>}
                <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "11px", color: T.textMuted, marginTop: "1.25rem" }}>{f.info}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── HIERARQUIA — NAVY MID ── */}
      <section style={{ background: T.navyMid, padding: "5rem", borderTop: `1px solid ${T.navyBorder}` }}>
        <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "11px", fontWeight: 500, letterSpacing: "0.2em", textTransform: "uppercase", color: T.amber, display: "block", marginBottom: "1.5rem" }}>03 — Hierarquia tipográfica</span>
        <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "48px", fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.05, margin: "0 0 1rem" }}>Saltos <span style={{ color: T.amber }}>radicais</span></h2>
        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "16px", lineHeight: 1.7, color: T.textMuted, maxWidth: "520px", margin: "0 0 3rem" }}>A diferença entre display e body deve ser chocante. É isso que cria presença de marca.</p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "2.5rem" }}>
          <div style={{ background: T.navyCard, borderRadius: "16px", padding: "3rem", border: `1px solid ${T.navyBorder}` }}>
            <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "11px", fontWeight: 600, letterSpacing: "0.16em", textTransform: "uppercase", color: T.amber, margin: "0 0 1rem" }}>Módulo Ativo — Amanda IA</p>
            <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(56px,5.5vw,96px)", fontWeight: 800, lineHeight: 0.9, letterSpacing: "-0.03em", margin: "0 0 1rem" }}>
              Zero<br /><span style={{ color: T.amber }}>Toque</span><br />Humano.
            </h1>
            <p style={{ fontFamily: "'Syne', sans-serif", fontSize: "22px", fontWeight: 700, color: T.textOff, margin: "0 0 0.75rem" }}>Plataforma de Semijoias</p>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "14px", color: T.textMuted, lineHeight: 1.7, margin: 0 }}>Cada revendedora recebe comunicação automática no prazo certo. Sem intervenção humana.</p>
          </div>
          <div style={{ background: T.offwhite, borderRadius: "16px", padding: "3rem" }}>
            <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "11px", fontWeight: 600, letterSpacing: "0.16em", textTransform: "uppercase", color: T.amberDark, margin: "0 0 1rem" }}>Resultado comprovado</p>
            <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(56px,5.5vw,96px)", fontWeight: 800, lineHeight: 0.9, letterSpacing: "-0.03em", color: T.navyDeep, margin: "0 0 1rem" }}>
              R$<span style={{ color: T.amberDark }}>2.830</span><br />/mês
            </h1>
            <p style={{ fontFamily: "'Syne', sans-serif", fontSize: "22px", fontWeight: 700, color: T.navyMid, margin: "0 0 0.75rem" }}>por cliente ativo</p>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "14px", color: "#555350", lineHeight: 1.7, margin: 0 }}>Mensalidade + serviços recorrentes. O cliente vê R$ 1.500. Você recebe R$ 2.830.</p>
          </div>
        </div>
        {/* Escala */}
        <div style={{ background: T.navyCard, border: `1px solid ${T.navyBorder}`, borderRadius: "12px", padding: "2rem" }}>
          {[
            { tag: "H1 Display", font: "'Syne'", size: "64px", weight: 800, color: T.textWhite, sample: "96–140px" },
            { tag: "H2", font: "'Syne'", size: "36px", weight: 700, color: T.textOff, sample: "40–48px" },
            { tag: "H3 Label", font: "'Space Grotesk'", size: "18px", weight: 600, color: T.amber, sample: "24px · uppercase" },
            { tag: "Body", font: "'Inter'", size: "16px", weight: 400, color: T.textMuted, sample: "16px · weight 400 · line-height 1.7" },
            { tag: "Micro", font: "'Inter'", size: "12px", weight: 400, color: T.textMuted, sample: "12px · uppercase · letter-spacing · labels" },
          ].map((r, i) => (
            <div key={r.tag} style={{ display: "flex", alignItems: "baseline", gap: "24px", padding: "12px 0", borderBottom: i < 4 ? `1px solid ${T.navyBorder}` : "none" }}>
              <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "11px", color: T.textMuted, minWidth: "80px", letterSpacing: "0.08em" }}>{r.tag}</span>
              <span style={{ fontFamily: r.font, fontSize: r.size, fontWeight: r.weight, lineHeight: 1, color: r.color }}>{r.sample}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── IMPACT MOMENT ── */}
      <div style={{ background: T.navyDeep, padding: "6rem 5rem", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", bottom: "-20%", right: "-10%", width: "500px", height: "500px", borderRadius: "50%", background: "radial-gradient(circle, rgba(240,180,41,0.07) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(40px,5.5vw,90px)", fontWeight: 800, lineHeight: 1, letterSpacing: "-0.02em", position: "relative", zIndex: 2 }}>
          <span style={{ color: T.textWhite }}>Se um humano</span><br />
          <span style={{ color: T.amber }}>está fazendo —</span><br />
          <span style={{ color: "rgba(255,255,255,0.15)" }}>amanhã</span>
          <span style={{ color: T.textWhite }}> a plataforma</span><br />
          <span style={{ color: T.textWhite }}>faz </span>
          <span style={{ color: T.amber }}>melhor.</span>
        </div>
        <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "16px", fontWeight: 300, color: T.textMuted, marginTop: "2rem", maxWidth: "420px", lineHeight: 1.6, position: "relative", zIndex: 2 }}>
          Esse é o produto. Esse é o valor. Essa é a mentalidade operacional da Nexus Intelligence.
        </p>
      </div>

      {/* ── COMPONENTES ── */}
      <section style={{ background: T.navyDeep, padding: "5rem", borderTop: `1px solid ${T.navyBorder}` }}>
        <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "11px", fontWeight: 500, letterSpacing: "0.2em", textTransform: "uppercase", color: T.amber, display: "block", marginBottom: "1.5rem" }}>04 — Componentes</span>
        <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "48px", fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.05, margin: "0 0 1rem" }}>Sistema de <span style={{ color: T.amber }}>UI</span></h2>
        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "16px", lineHeight: 1.7, color: T.textMuted, maxWidth: "520px", margin: "0 0 3rem" }}>Âmbar para ação, teal para IA, navy para estrutura. Semântica em cada componente.</p>

        <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "11px", letterSpacing: "0.16em", textTransform: "uppercase", color: T.textMuted, marginBottom: "1rem" }}>Botões</p>
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", alignItems: "center", marginBottom: "3rem" }}>
          <button style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "13px", fontWeight: 600, letterSpacing: "0.06em", padding: "12px 28px", background: T.amber, color: T.navyDeep, border: "none", borderRadius: "6px", cursor: "pointer" }}>Ativar módulo</button>
          <button style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "13px", fontWeight: 500, letterSpacing: "0.04em", padding: "12px 28px", background: "transparent", color: T.textWhite, border: `1px solid ${T.navyBorder}`, borderRadius: "6px", cursor: "pointer" }}>Ver detalhes</button>
          <button style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "13px", fontWeight: 600, letterSpacing: "0.06em", padding: "12px 28px", background: T.teal, color: "#fff", border: "none", borderRadius: "6px", cursor: "pointer" }}>Amanda IA</button>
          <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "10px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", padding: "4px 10px", borderRadius: "20px", background: "rgba(240,180,41,0.15)", color: T.amber }}>Ação pendente</span>
          <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "10px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", padding: "4px 10px", borderRadius: "20px", background: "rgba(42,157,143,0.15)", color: T.tealLight }}>IA ativa</span>
          <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "10px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", padding: "4px 10px", borderRadius: "20px", background: T.navyBorder, color: T.textOff }}>Desativado</span>
        </div>

        <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "11px", letterSpacing: "0.16em", textTransform: "uppercase", color: T.textMuted, marginBottom: "1rem" }}>Cards de módulo</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "16px", marginBottom: "3rem" }}>
          {[
            { icon: "📄", iconBg: "rgba(240,180,41,0.1)", title: "NF-e Automática", badge: "Ativo", badgeBg: "rgba(240,180,41,0.15)", badgeColor: T.amber, desc: "Emissão individual e em lote via Bling. Zero toque humano no processo fiscal." },
            { icon: "✦",  iconBg: "rgba(42,157,143,0.1)", title: "Amanda — Atendente IA", badge: "Online", badgeBg: "rgba(42,157,143,0.15)", badgeColor: T.tealLight, desc: "Atendimento WhatsApp 24h. Memória persistente por revendedora." },
            { icon: "₿",  iconBg: "rgba(240,180,41,0.1)", title: "Pix Automatizado", badge: "Efi Bank", badgeBg: "rgba(240,180,41,0.15)", badgeColor: T.amber, desc: "Cobrança e repasse com Pix automático. Follow-up D+5, D+10, D+15." },
          ].map(c => (
            <div key={c.title} style={{ background: T.navyCard, border: `1px solid ${T.navyBorder}`, borderRadius: "12px", padding: "1.5rem" }}>
              <div style={{ width: "36px", height: "36px", borderRadius: "8px", background: c.iconBg, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "1rem", fontSize: "16px" }}>{c.icon}</div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "6px" }}>
                <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "14px", fontWeight: 600, color: T.textWhite, margin: 0 }}>{c.title}</p>
                <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "9px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", padding: "3px 8px", borderRadius: "20px", background: c.badgeBg, color: c.badgeColor, flexShrink: 0, marginLeft: "8px" }}>{c.badge}</span>
              </div>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: T.textMuted, lineHeight: 1.6, margin: 0 }}>{c.desc}</p>
            </div>
          ))}
        </div>

        <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "11px", letterSpacing: "0.16em", textTransform: "uppercase", color: T.textMuted, marginBottom: "1rem" }}>Cards de métricas</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "16px" }}>
          {[
            { label: "Receita por cliente/mês", val: "R$2.830", sub: "Mensalidade + recorrentes", valColor: T.amber, borderColor: T.navyBorder },
            { label: "Receita anual · 20 clientes", val: "R$679K", sub: "Preço cheio · sem desconto", valColor: T.amber, borderColor: T.navyBorder },
            { label: "Amanda IA · uptime", val: "24/7", sub: "Zero intervenção humana", valColor: T.tealLight, borderColor: "rgba(42,157,143,0.3)" },
          ].map(s => (
            <div key={s.val} style={{ background: T.navyCard, border: `1px solid ${s.borderColor}`, borderRadius: "12px", padding: "1.75rem" }}>
              <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "11px", fontWeight: 500, letterSpacing: "0.14em", textTransform: "uppercase", color: T.textMuted, margin: "0 0 0.75rem" }}>{s.label}</p>
              <p style={{ fontFamily: "'Syne', sans-serif", fontSize: "42px", fontWeight: 800, lineHeight: 1, color: s.valColor, letterSpacing: "-0.02em", margin: "0 0 0.5rem" }}>{s.val}</p>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", color: T.textMuted, margin: 0 }}>{s.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── VOZ — FUNDO CLARO ── */}
      <section style={{ background: T.offwhite, padding: "5rem", color: T.navyDeep }}>
        <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "11px", fontWeight: 500, letterSpacing: "0.2em", textTransform: "uppercase", color: T.amberDark, display: "block", marginBottom: "1.5rem" }}>05 — Voz e tom</span>
        <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "48px", fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.05, color: T.navyDeep, margin: "0 0 1rem" }}>Exemplos de <span style={{ color: T.amberDark }}>aplicação</span></h2>
        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "16px", lineHeight: 1.7, color: T.textMuted, maxWidth: "520px", margin: "0 0 3rem" }}>Como o sistema visual funciona em peças reais de comunicação.</p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
          <div style={{ background: T.navyMid, border: `1px solid ${T.navyBorder}`, borderRadius: "16px", padding: "2.5rem" }}>
            <p style={{ fontFamily: "'Syne', sans-serif", fontSize: "26px", fontWeight: 800, lineHeight: 1.1, letterSpacing: "-0.02em", margin: "0 0 1rem", color: T.textWhite }}>
              Se um humano <span style={{ color: T.amber }}>está fazendo</span> —<br />amanhã a plataforma faz melhor.
            </p>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "14px", lineHeight: 1.7, color: T.textMuted, margin: "0 0 1.5rem" }}>Por R$ 750/mês nos primeiros 3 meses — menos do que você já paga em um assistente que falta, erra e pede aumento.</p>
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              <button style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "12px", fontWeight: 600, padding: "10px 20px", background: T.amber, color: T.navyDeep, border: "none", borderRadius: "6px", cursor: "pointer" }}>Começar agora</button>
              <button style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "12px", fontWeight: 500, padding: "10px 20px", background: "transparent", color: T.textWhite, border: `1px solid ${T.navyBorder}`, borderRadius: "6px", cursor: "pointer" }}>Ver demonstração</button>
            </div>
          </div>
          <div style={{ background: "#FFFFFF", border: `1px solid ${T.grayLight}`, borderRadius: "16px", padding: "2.5rem" }}>
            <p style={{ fontFamily: "'Syne', sans-serif", fontSize: "26px", fontWeight: 800, lineHeight: 1.1, letterSpacing: "-0.02em", margin: "0 0 1rem", color: T.navyDeep }}>
              Automatize <span style={{ color: T.amberDark }}>tudo</span> que um humano faz hoje.
            </p>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "14px", lineHeight: 1.7, color: "#555350", margin: "0 0 1.5rem" }}>21 módulos integrados. NF-e, Pix, maletas, estoque, cobrança, WhatsApp IA, rastreamento logístico.</p>
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", alignItems: "center" }}>
              <button style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "12px", fontWeight: 600, padding: "10px 20px", background: T.amberDark, color: T.offwhite, border: "none", borderRadius: "6px", cursor: "pointer" }}>Agendar demo</button>
              <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "10px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", background: "rgba(240,180,41,0.12)", color: T.amberDark, padding: "6px 14px", borderRadius: "20px" }}>Sem setup · Ativo em 48h</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ padding: "3rem 5rem", borderTop: `1px solid ${T.navyBorder}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <NexusSymbolNav />
          <span style={{ fontFamily: "'Syne', sans-serif", fontSize: "13px", fontWeight: 700, letterSpacing: "0.12em", color: T.textWhite }}>NEXUS INTELLIGENCE</span>
        </div>
        <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: T.textMuted }}>Brand Guide 2025 · Versão 2.0 Corrigida</span>
        <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "11px", padding: "4px 10px", background: T.navyCard, border: `1px solid ${T.navyBorder}`, borderRadius: "4px", color: T.amber, letterSpacing: "0.08em" }}>v2.0</span>
      </footer>
    </div>
  );
}
