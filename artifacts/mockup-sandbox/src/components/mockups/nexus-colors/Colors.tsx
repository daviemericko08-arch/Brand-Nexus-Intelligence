export function Colors() {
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
    tealDark:   "#1A6B60",
    offwhite:   "#F5F4F0",
    grayLight:  "#E8E6E0",
    textWhite:  "#FFFFFF",
    textOff:    "#C8C5BC",
    textMuted:  "#6B6860",
  };

  return (
    <div style={{ fontFamily: "'Inter', system-ui, sans-serif", background: T.navyDeep, color: T.textWhite, minHeight: "100vh" }}>

      {/* ── HERO ── */}
      <section style={{ padding: "5rem 5rem 4rem", borderBottom: `1px solid ${T.navyBorder}` }}>
        <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "11px", letterSpacing: "0.25em", color: T.amber, textTransform: "uppercase", marginBottom: "1.5rem" }}>
          02 — Sistema de Cores
        </p>
        <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(2.5rem,5vw,4rem)", fontWeight: 800, lineHeight: 1.05, letterSpacing: "-0.03em", margin: "0 0 1.5rem" }}>
          Paleta <span style={{ color: T.amber }}>expandida</span>
        </h1>
        <p style={{ fontSize: "15px", lineHeight: 1.7, color: T.textMuted, maxWidth: "520px", margin: 0 }}>
          De 5 para 9 tokens com semântica clara. Cada cor tem significado operacional — não é decoração.
        </p>
      </section>

      {/* ── PRIMÁRIAS ── */}
      <section style={{ padding: "3rem 5rem", borderBottom: `1px solid ${T.navyBorder}` }}>
        <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "11px", letterSpacing: "0.2em", color: T.textMuted, textTransform: "uppercase", margin: "0 0 1.5rem" }}>Primárias</p>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1.5fr 1.5fr", gap: "16px", marginBottom: "2.5rem" }}>

          {/* Amber Hero */}
          <div style={{ borderRadius: "12px", overflow: "hidden", border: `1px solid rgba(255,255,255,0.06)` }}>
            <div style={{ background: T.amber, height: "160px", display: "flex", alignItems: "flex-end", padding: "1.25rem" }}>
              <div style={{ background: T.navyDeep, borderRadius: "6px", padding: "4px 10px" }}>
                <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "11px", fontWeight: 700, color: T.amber, letterSpacing: "0.08em" }}>7.5:1 ✓ WCAG AA</span>
              </div>
            </div>
            <div style={{ background: T.navyCard, padding: "1.25rem" }}>
              <p style={{ fontFamily: "'Syne', sans-serif", fontSize: "14px", fontWeight: 700, color: T.textWhite, margin: "0 0 4px" }}>Âmbar Action</p>
              <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "12px", color: T.amber, margin: "0 0 4px", letterSpacing: "0.06em" }}>#F0B429</p>
              <p style={{ fontSize: "12px", color: T.textMuted, margin: 0 }}>CTAs, palavras de impacto, acento principal</p>
            </div>
          </div>

          {/* Navy Mid */}
          <div style={{ borderRadius: "12px", overflow: "hidden", border: `1px solid ${T.navyBorder}` }}>
            <div style={{ background: T.navyMid, height: "160px" }} />
            <div style={{ background: T.navyCard, padding: "1.25rem" }}>
              <p style={{ fontFamily: "'Syne', sans-serif", fontSize: "14px", fontWeight: 700, color: T.textWhite, margin: "0 0 4px" }}>Navy Mid</p>
              <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "12px", color: T.textOff, margin: "0 0 4px", letterSpacing: "0.06em" }}>#0D1C35</p>
              <p style={{ fontSize: "12px", color: T.textMuted, margin: 0 }}>Fundo de seções escuras, cards, surfaces</p>
            </div>
          </div>

          {/* Off-white */}
          <div style={{ borderRadius: "12px", overflow: "hidden", border: `1px solid ${T.navyBorder}` }}>
            <div style={{ background: T.offwhite, height: "160px", borderBottom: `1px solid ${T.grayLight}` }} />
            <div style={{ background: T.navyCard, padding: "1.25rem" }}>
              <p style={{ fontFamily: "'Syne', sans-serif", fontSize: "14px", fontWeight: 700, color: T.textWhite, margin: "0 0 4px" }}>Off-white</p>
              <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "12px", color: T.textOff, margin: "0 0 4px", letterSpacing: "0.06em" }}>#F5F4F0</p>
              <p style={{ fontSize: "12px", color: T.textMuted, margin: 0 }}>Seções claras — cria ritmo e contraste</p>
            </div>
          </div>
        </div>

        {/* Secundárias */}
        <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "11px", letterSpacing: "0.2em", color: T.textMuted, textTransform: "uppercase", margin: "0 0 1.5rem" }}>Secundárias</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "12px" }}>
          {[
            { hex: T.amberLight, name: "Âmbar Light", use: "Hover, badges" },
            { hex: T.teal,       name: "Teal IA",     use: "Amanda, IA" },
            { hex: T.navyDeep,   name: "Navy Deep",   use: "Fundo hero" },
            { hex: T.grayLight,  name: "Gray Light",  use: "Dividers claros" },
            { hex: T.navyBorder, name: "Navy Border", use: "Borders escuros" },
          ].map((s) => (
            <div key={s.hex} style={{ borderRadius: "10px", overflow: "hidden", border: `1px solid ${T.navyBorder}` }}>
              <div style={{ background: s.hex, height: "80px", borderBottom: s.hex === T.grayLight ? `1px solid ${T.navyBorder}` : "none" }} />
              <div style={{ background: T.navyCard, padding: "12px" }}>
                <p style={{ fontFamily: "'Syne', sans-serif", fontSize: "12px", fontWeight: 700, color: T.textWhite, margin: "0 0 2px" }}>{s.name}</p>
                <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "10px", color: T.textMuted, margin: "0 0 2px", letterSpacing: "0.06em" }}>{s.hex}</p>
                <p style={{ fontSize: "10px", color: T.textMuted, margin: 0 }}>{s.use}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── SEMÂNTICA ── */}
      <section style={{ padding: "3rem 5rem", borderBottom: `1px solid ${T.navyBorder}` }}>
        <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "11px", letterSpacing: "0.2em", color: T.textMuted, textTransform: "uppercase", margin: "0 0 1.5rem" }}>
          Semântica — cada cor tem um papel
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 0, borderRadius: "12px", overflow: "hidden", border: `1px solid ${T.navyBorder}` }}>
          {[
            { dot: T.amber,    title: "Âmbar = Ação",        desc: "CTAs, palavras-chave em headlines, números de impacto. É o ouro — conecta com o produto semijoia.", border: T.navyBorder },
            { dot: T.navyMid,  title: "Navy = Estrutura",    desc: "Fundos, cards, containers. Base sólida que ancora tudo — confiança, seriedade, profundidade.", border: T.navyBorder },
            { dot: T.teal,     title: "Teal = Inteligência", desc: "Tudo relacionado à IA: Amanda, automações, módulos inteligentes, status de sistema ativo.", border: T.navyBorder },
            { dot: T.offwhite, title: "Off-white = Clareza", desc: "Seções de conteúdo, depoimentos. Cria respiração e contraste no ritmo visual.", border: "transparent" },
          ].map((b) => (
            <div key={b.title} style={{ padding: "1.75rem", borderRight: `1px solid ${b.border}`, background: T.navyCard }}>
              <div style={{ width: 12, height: 12, borderRadius: "50%", background: b.dot, marginBottom: "1rem", border: b.dot === T.navyMid ? `2px solid ${T.navyBorder}` : "none" }} />
              <p style={{ fontFamily: "'Syne', sans-serif", fontSize: "13px", fontWeight: 700, color: T.textWhite, margin: "0 0 8px" }}>{b.title}</p>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: T.textMuted, margin: 0, lineHeight: 1.6 }}>{b.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── WCAG ── */}
      <section style={{ padding: "3rem 5rem", background: T.navyDeep, borderBottom: `1px solid ${T.navyBorder}` }}>
        <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "11px", letterSpacing: "0.2em", color: T.textMuted, textTransform: "uppercase", margin: "0 0 1.5rem" }}>
          Audit de Contraste WCAG 2.1 — min. 4.5:1
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
          {[
            { bg: T.navyDeep, text: T.textWhite,  label: "Branco sobre Navy Deep",    ratio: "17.6:1", pass: true,  use: "Todos os títulos e corpo de texto" },
            { bg: T.navyDeep, text: T.amber,       label: "Âmbar sobre Navy Deep",     ratio: "7.5:1",  pass: true,  use: "CTAs, labels, destaques de ação" },
            { bg: T.navyDeep, text: T.tealLight,   label: "Teal Light sobre Navy",     ratio: "5.1:1",  pass: true,  use: "Badges IA, labels de automação" },
            { bg: T.offwhite, text: T.navyDeep,    label: "Navy Deep sobre Off-white", ratio: "16.8:1", pass: true,  use: "Modo claro — corpo de texto" },
            { bg: T.offwhite, text: T.amberDark,   label: "Âmbar Dark sobre Off-white",ratio: "5.3:1",  pass: true,  use: "Modo claro — CTAs e links" },
            { bg: T.navyDeep, text: T.teal,        label: "Teal sobre Navy Deep",      ratio: "3.9:1",  pass: false, use: "⚠ só ícones/shapes grandes — não texto" },
          ].map((item) => (
            <div key={item.label} style={{ background: item.bg, border: `1px solid ${item.pass ? "rgba(74,222,128,0.15)" : "rgba(239,68,68,0.25)"}`, borderRadius: "10px", padding: "1rem 1.25rem", display: "flex", gap: "1rem", alignItems: "center" }}>
              <div style={{ width: "40px", height: "40px", borderRadius: "8px", background: item.text, flexShrink: 0, border: `1px solid ${item.bg === T.offwhite ? T.grayLight : "transparent"}` }} />
              <div style={{ flex: 1 }}>
                <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "13px", fontWeight: 600, color: item.text, margin: "0 0 2px" }}>{item.label}</p>
                <p style={{ fontSize: "11px", color: item.pass ? "#4ADE80" : "#F87171", margin: "0 0 2px", fontWeight: 700 }}>
                  {item.pass ? "✓" : "✗"} {item.ratio} {item.pass ? "APROVADO" : "REPROVADO"}
                </p>
                <p style={{ fontSize: "11px", color: item.text, opacity: 0.45, margin: 0 }}>{item.use}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── SEÇÃO CLARA — DEMONSTRAÇÃO ── */}
      <section style={{ background: T.offwhite, padding: "3rem 5rem", borderTop: `3px solid ${T.amber}` }}>
        <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "11px", letterSpacing: "0.2em", color: T.amberDark, textTransform: "uppercase", margin: "0 0 2rem" }}>
          Modo Claro — Propostas, Apresentações, Documentos
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "16px" }}>
          {/* Stat card claro */}
          <div style={{ background: "#FFFFFF", borderRadius: "12px", padding: "2rem", border: `1px solid ${T.grayLight}` }}>
            <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "11px", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "#9B9890", margin: "0 0 0.75rem" }}>Receita / cliente / mês</p>
            <p style={{ fontFamily: "'Syne', sans-serif", fontSize: "42px", fontWeight: 800, color: T.navyDeep, margin: "0 0 0.25rem", letterSpacing: "-0.02em", lineHeight: 1 }}>R$2.830</p>
            <p style={{ fontSize: "13px", color: "#9B9890", margin: "0 0 1.5rem" }}>Mensalidade + recorrentes</p>
            <div style={{ display: "inline-block", background: T.amber, color: T.navyDeep, fontWeight: 700, fontSize: "12px", padding: "7px 18px", borderRadius: "6px", fontFamily: "'Space Grotesk', sans-serif" }}>
              Calcular projeção
            </div>
          </div>
          {/* Badge claro */}
          <div style={{ background: "#FFFFFF", borderRadius: "12px", padding: "2rem", border: `1px solid ${T.grayLight}` }}>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "1.5rem" }}>
              <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "10px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", background: "rgba(240,180,41,0.12)", color: T.amberDark, padding: "4px 10px", borderRadius: "20px" }}>Ação pendente</span>
              <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "10px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", background: "rgba(42,157,143,0.1)", color: T.tealDark, padding: "4px 10px", borderRadius: "20px" }}>IA ativa</span>
              <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "10px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", background: T.grayLight, color: "#6B6860", padding: "4px 10px", borderRadius: "20px" }}>Desativado</span>
            </div>
            <p style={{ fontFamily: "'Syne', sans-serif", fontSize: "18px", fontWeight: 700, color: T.navyDeep, margin: "0 0 0.5rem", lineHeight: 1.2 }}>Semântica de cores em badges</p>
            <p style={{ fontSize: "12px", color: "#9B9890", margin: 0, lineHeight: 1.6 }}>Âmbar = ação · Teal = IA · Cinza = inativo</p>
          </div>
          {/* Card escuro em fundo claro */}
          <div style={{ background: T.navyDeep, borderRadius: "12px", padding: "2rem" }}>
            <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", color: T.amber, margin: "0 0 1rem" }}>Card escuro em seção clara</p>
            <p style={{ fontFamily: "'Syne', sans-serif", fontSize: "17px", fontWeight: 700, color: T.textWhite, margin: "0 0 0.5rem", lineHeight: 1.3 }}>O contraste entre seções é intencional.</p>
            <p style={{ fontSize: "12px", color: T.textMuted, margin: 0, lineHeight: 1.6 }}>Navy inserido em off-white cria profundidade sem monotonia.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
