export function Typography() {
  const T = {
    amber:      "#F0B429",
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
    <div style={{ fontFamily: "'Inter', system-ui, sans-serif", minHeight: "100vh" }}>

      {/* ── HEADER — FUNDO CLARO ── */}
      <section style={{ background: T.offwhite, padding: "5rem 5rem 4rem", borderBottom: `3px solid ${T.navyDeep}` }}>
        <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "11px", letterSpacing: "0.25em", color: T.amberDark, textTransform: "uppercase", margin: "0 0 1.5rem" }}>
          03 — Tipografia
        </p>
        <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(2.5rem,5vw,4rem)", fontWeight: 800, lineHeight: 1.05, letterSpacing: "-0.03em", color: T.navyDeep, margin: "0 0 1.5rem" }}>
          Três fontes,{" "}
          <span style={{ color: T.amberDark }}>três papéis</span>
        </h1>
        <p style={{ fontSize: "15px", lineHeight: 1.7, color: T.textMuted, maxWidth: "480px", margin: 0 }}>
          Cada fonte tem responsabilidade exclusiva. Misturar os papéis destrói a hierarquia.
        </p>
      </section>

      {/* ── 3 SPECIMENS — FUNDO CLARO ── */}
      <section style={{ background: T.offwhite, padding: "0 5rem 4rem" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "16px" }}>
          {/* Syne */}
          <div style={{ borderRadius: "16px", overflow: "hidden", border: `1px solid ${T.grayLight}` }}>
            <div style={{ padding: "14px 22px", background: T.grayLight, display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: `1px solid ${T.grayLight}` }}>
              <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase", color: T.textMuted }}>Display</span>
              <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "10px", fontWeight: 700, padding: "3px 10px", borderRadius: "20px", background: "rgba(176,134,15,0.12)", color: T.amberDark, letterSpacing: "0.08em", textTransform: "uppercase" }}>H1 – H2</span>
            </div>
            <div style={{ padding: "2rem", background: "#FFFFFF" }}>
              <p style={{ fontFamily: "'Syne', sans-serif", fontSize: "56px", fontWeight: 800, lineHeight: 0.9, color: T.navyDeep, letterSpacing: "-0.02em", margin: "0 0 1.25rem" }}>Syne</p>
              <p style={{ fontFamily: "'Syne', sans-serif", fontSize: "13px", fontWeight: 500, color: "#9B9890", letterSpacing: "0.04em", lineHeight: 1.6, margin: "0 0 1.25rem" }}>ABCDEFGHIJKLMN<br />OPQRSTUVWXYZ</p>
              <hr style={{ border: "none", borderTop: `1px solid ${T.grayLight}`, margin: "0 0 1.25rem" }} />
              <p style={{ fontFamily: "'Syne', sans-serif", fontSize: "20px", fontWeight: 800, color: T.navyDeep, margin: "0 0 4px" }}>Automatize.</p>
              <p style={{ fontFamily: "'Syne', sans-serif", fontSize: "20px", fontWeight: 800, color: T.amberDark, margin: 0 }}>Cresça. Domine.</p>
              <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "11px", color: T.textMuted, marginTop: "1.25rem" }}>Peso: 700 · 800 — Impacto puro</p>
            </div>
          </div>

          {/* Space Grotesk */}
          <div style={{ borderRadius: "16px", overflow: "hidden", border: `1px solid ${T.grayLight}` }}>
            <div style={{ padding: "14px 22px", background: T.grayLight, display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: `1px solid ${T.grayLight}` }}>
              <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase", color: T.textMuted }}>Sub-heading</span>
              <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "10px", fontWeight: 700, padding: "3px 10px", borderRadius: "20px", background: "rgba(42,157,143,0.1)", color: T.teal, letterSpacing: "0.08em", textTransform: "uppercase" }}>H3 · Labels</span>
            </div>
            <div style={{ padding: "2rem", background: "#FFFFFF" }}>
              <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "56px", fontWeight: 600, lineHeight: 0.9, color: T.navyDeep, letterSpacing: "-0.02em", margin: "0 0 1.25rem" }}>SG</p>
              <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "13px", fontWeight: 400, color: "#9B9890", letterSpacing: "0.04em", lineHeight: 1.6, margin: "0 0 1.25rem" }}>ABCDEFGHIJKLMN<br />OPQRSTUVWXYZ</p>
              <hr style={{ border: "none", borderTop: `1px solid ${T.grayLight}`, margin: "0 0 1.25rem" }} />
              <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "17px", fontWeight: 600, color: T.navyDeep, margin: "0 0 6px" }}>Plataforma para semijoias</p>
              <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "13px", fontWeight: 400, color: "#666", margin: 0 }}>21 módulos · R$ 2.830/cliente</p>
              <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "11px", color: T.textMuted, marginTop: "1.25rem" }}>Peso: 300 · 400 · 500 · 600 — Clareza técnica</p>
            </div>
          </div>

          {/* Inter */}
          <div style={{ borderRadius: "16px", overflow: "hidden", border: `1px solid ${T.grayLight}` }}>
            <div style={{ padding: "14px 22px", background: T.grayLight, display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: `1px solid ${T.grayLight}` }}>
              <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase", color: T.textMuted }}>Body</span>
              <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "10px", fontWeight: 700, padding: "3px 10px", borderRadius: "20px", background: "rgba(13,28,53,0.08)", color: T.navyMid, letterSpacing: "0.08em", textTransform: "uppercase" }}>Corpo · UI</span>
            </div>
            <div style={{ padding: "2rem", background: "#FFFFFF" }}>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "56px", fontWeight: 300, lineHeight: 0.9, color: T.navyDeep, letterSpacing: "-0.02em", margin: "0 0 1.25rem" }}>Inter</p>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", fontWeight: 400, color: "#9B9890", letterSpacing: "0.01em", lineHeight: 1.7, margin: "0 0 1.25rem" }}>ABCDEFGHIJKLMN<br />OPQRSTUVWXYZ</p>
              <hr style={{ border: "none", borderTop: `1px solid ${T.grayLight}`, margin: "0 0 1.25rem" }} />
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "14px", fontWeight: 400, color: "#444", lineHeight: 1.7, margin: 0 }}>A Nexus elimina o trabalho manual, devolvendo tempo para quem realmente importa.</p>
              <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "11px", color: T.textMuted, marginTop: "1.25rem" }}>Peso: 400 · 500 — Leitura fluida</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── HIERARQUIA — FUNDO NAVY MID ── */}
      <section style={{ background: T.navyMid, padding: "4rem 5rem", borderTop: `1px solid ${T.navyBorder}` }}>
        <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "11px", letterSpacing: "0.2em", color: T.textMuted, textTransform: "uppercase", margin: "0 0 1.5rem" }}>
          Hierarquia — saltos radicais
        </p>
        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "14px", color: T.textMuted, marginBottom: "2rem", maxWidth: "500px", lineHeight: 1.6 }}>
          A diferença entre display e body deve ser chocante. É isso que cria presença de marca.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "2.5rem" }}>
          {/* Dark demo */}
          <div style={{ background: T.navyCard, borderRadius: "16px", padding: "3rem", border: `1px solid ${T.navyBorder}` }}>
            <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "11px", fontWeight: 600, letterSpacing: "0.16em", textTransform: "uppercase", color: T.amber, margin: "0 0 1rem" }}>Módulo Ativo — Amanda IA</p>
            <p style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(56px,6vw,96px)", fontWeight: 800, lineHeight: 0.9, letterSpacing: "-0.03em", color: T.textWhite, margin: "0 0 1rem" }}>
              Zero<br /><em style={{ color: T.amber, fontStyle: "normal" }}>Toque</em><br />Humano.
            </p>
            <p style={{ fontFamily: "'Syne', sans-serif", fontSize: "22px", fontWeight: 700, color: T.textOff, margin: "0 0 1rem", letterSpacing: "-0.01em" }}>Plataforma de Semijoias</p>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "14px", color: T.textMuted, lineHeight: 1.7, maxWidth: "380px", margin: 0 }}>
              Cada revendedora recebe comunicação automática no prazo certo. Sem intervenção humana. Sem erro.
            </p>
          </div>
          {/* Light demo */}
          <div style={{ background: T.offwhite, borderRadius: "16px", padding: "3rem" }}>
            <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "11px", fontWeight: 600, letterSpacing: "0.16em", textTransform: "uppercase", color: T.amberDark, margin: "0 0 1rem" }}>Resultado comprovado</p>
            <p style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(56px,6vw,96px)", fontWeight: 800, lineHeight: 0.9, letterSpacing: "-0.03em", color: T.navyDeep, margin: "0 0 1rem" }}>
              R$<em style={{ color: T.amberDark, fontStyle: "normal" }}>2.830</em><br />/mês
            </p>
            <p style={{ fontFamily: "'Syne', sans-serif", fontSize: "22px", fontWeight: 700, color: T.navyMid, margin: "0 0 1rem", letterSpacing: "-0.01em" }}>por cliente ativo</p>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "14px", color: "#555350", lineHeight: 1.7, maxWidth: "380px", margin: 0 }}>
              Mensalidade + serviços recorrentes. O cliente vê R$ 1.500. Você recebe R$ 2.830.
            </p>
          </div>
        </div>

        {/* Escala de tamanhos */}
        <div style={{ background: T.navyCard, border: `1px solid ${T.navyBorder}`, borderRadius: "12px", padding: "2rem" }}>
          <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "11px", letterSpacing: "0.16em", textTransform: "uppercase", color: T.textMuted, margin: "0 0 1rem" }}>Escala de tamanhos</p>
          {[
            { tag: "H1 Display", font: "'Syne'", size: "72px", weight: 800, color: T.textWhite, sample: "96–140px" },
            { tag: "H2", font: "'Syne'", size: "40px", weight: 700, color: T.textOff, sample: "40–48px" },
            { tag: "H3 Label", font: "'Space Grotesk'", size: "18px", weight: 600, color: T.amber, sample: "24px · uppercase" },
            { tag: "Body", font: "'Inter'", size: "16px", weight: 400, color: T.textMuted, sample: "16px · weight 400 · line-height 1.7" },
            { tag: "Micro", font: "'Inter'", size: "12px", weight: 400, color: T.textMuted, sample: "12px · uppercase · letter-spacing · labels" },
          ].map((r, i) => (
            <div key={r.tag} style={{ display: "flex", alignItems: "baseline", gap: "24px", padding: "14px 0", borderBottom: i < 4 ? `1px solid ${T.navyBorder}` : "none" }}>
              <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "11px", color: T.textMuted, minWidth: "80px", letterSpacing: "0.08em" }}>{r.tag}</span>
              <span style={{ fontFamily: r.font, fontSize: r.size, fontWeight: r.weight, lineHeight: 1, color: r.color }}>{r.sample}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── IMPACT MOMENT ── */}
      <section style={{ background: T.navyDeep, padding: "5rem 5rem", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", bottom: "-20%", right: "-10%", width: "500px", height: "500px", borderRadius: "50%", background: "radial-gradient(circle, rgba(240,180,41,0.07) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(48px,7vw,100px)", fontWeight: 800, lineHeight: 1, letterSpacing: "-0.02em", maxWidth: "800px", position: "relative", zIndex: 2 }}>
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
      </section>
    </div>
  );
}
