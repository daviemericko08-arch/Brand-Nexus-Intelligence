export function Typography() {
  return (
    <div style={{ fontFamily: "'Inter', system-ui, sans-serif", background: "#0A0F1E", color: "#FFFFFF", minHeight: "100vh" }}>

      {/* ── HERO ── */}
      <section style={{ padding: "5rem 5rem 4rem", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "11px", letterSpacing: "0.25em", color: "#F0B429", textTransform: "uppercase", marginBottom: "1rem" }}>
          03 — Sistema Tipográfico
        </p>
        <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(2.5rem, 5vw, 4rem)", fontWeight: 800, lineHeight: 1.05, letterSpacing: "-0.03em", margin: "0 0 1.5rem" }}>
          Tipografia
        </h1>
        <p style={{ fontSize: "14px", lineHeight: 1.7, color: "#94A3B8", maxWidth: "480px", margin: 0 }}>
          Três fontes. Três papéis. Hierarquia visual imediata.
          Syne para impacto, Space Grotesk para clareza técnica, Inter para leitura.
        </p>
      </section>

      {/* ── SISTEMA DE TRÊS FONTES ── */}
      <section style={{ padding: "3rem 5rem", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "2px" }}>

          {/* Syne */}
          <div style={{ background: "#111827", padding: "2.5rem", borderRadius: "12px 0 0 12px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "2rem" }}>
              <div>
                <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "10px", letterSpacing: "0.2em", color: "#F0B429", textTransform: "uppercase", margin: "0 0 6px" }}>Display</p>
                <p style={{ fontFamily: "'Syne', sans-serif", fontSize: "28px", fontWeight: 800, color: "#FFFFFF", margin: 0, letterSpacing: "-0.02em" }}>Syne</p>
              </div>
              <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "10px", color: "#4ADE80", background: "rgba(74,222,128,0.1)", padding: "3px 8px", borderRadius: "4px", border: "1px solid rgba(74,222,128,0.2)" }}>Google Fonts</span>
            </div>
            <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "1.5rem" }}>
              <p style={{ fontFamily: "'Syne', sans-serif", fontSize: "48px", fontWeight: 800, color: "#FFFFFF", lineHeight: 1, margin: "0 0 0.5rem", letterSpacing: "-0.03em" }}>Aa</p>
              <p style={{ fontFamily: "'Syne', sans-serif", fontSize: "13px", color: "#64748B", margin: "0 0 1.5rem", letterSpacing: "0.05em" }}>
                A B C D E F G H I J K L M N O P Q R S T U V W X Y Z
              </p>
              <p style={{ fontFamily: "'Syne', sans-serif", fontSize: "18px", fontWeight: 800, color: "#F0B429", margin: "0 0 0.5rem", letterSpacing: "-0.02em" }}>
                Automatize.
              </p>
              <p style={{ fontFamily: "'Syne', sans-serif", fontSize: "18px", fontWeight: 800, color: "#FFFFFF", margin: 0, letterSpacing: "-0.02em" }}>
                Cresça. Domine.
              </p>
            </div>
            <div style={{ marginTop: "1.5rem", borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "1rem" }}>
              <p style={{ fontSize: "11px", color: "#64748B", margin: "0 0 6px" }}>Pesos: 400 · 500 · 600 · 700 · 800</p>
              <p style={{ fontSize: "11px", color: "#64748B", margin: 0 }}>Uso: Títulos H1–H2, Hero copy, Momentos de impacto</p>
            </div>
          </div>

          {/* Space Grotesk */}
          <div style={{ background: "#0F1928", padding: "2.5rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "2rem" }}>
              <div>
                <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "10px", letterSpacing: "0.2em", color: "#4A90D9", textTransform: "uppercase", margin: "0 0 6px" }}>Sub-heading</p>
                <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "28px", fontWeight: 700, color: "#FFFFFF", margin: 0, letterSpacing: "-0.02em" }}>Space Grotesk</p>
              </div>
              <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "10px", color: "#4ADE80", background: "rgba(74,222,128,0.1)", padding: "3px 8px", borderRadius: "4px", border: "1px solid rgba(74,222,128,0.2)" }}>Google Fonts</span>
            </div>
            <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "1.5rem" }}>
              <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "48px", fontWeight: 700, color: "#FFFFFF", lineHeight: 1, margin: "0 0 0.5rem", letterSpacing: "-0.03em" }}>Aa</p>
              <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "13px", color: "#64748B", margin: "0 0 1.5rem", letterSpacing: "0.05em" }}>
                A B C D E F G H I J K L M N O P Q R S T U V W X Y Z
              </p>
              <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "18px", fontWeight: 600, color: "#4A90D9", margin: "0 0 0.5rem" }}>
                Plataforma para semijoias
              </p>
              <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "13px", fontWeight: 500, color: "#94A3B8", margin: 0 }}>
                21 módulos · R$ 2.830/cliente
              </p>
            </div>
            <div style={{ marginTop: "1.5rem", borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "1rem" }}>
              <p style={{ fontSize: "11px", color: "#64748B", margin: "0 0 6px" }}>Pesos: 300 · 400 · 500 · 600 · 700</p>
              <p style={{ fontSize: "11px", color: "#64748B", margin: 0 }}>Uso: H3–H4, Labels, Dados, Badges, Botões</p>
            </div>
          </div>

          {/* Inter */}
          <div style={{ background: "#111827", padding: "2.5rem", borderRadius: "0 12px 12px 0" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "2rem" }}>
              <div>
                <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "10px", letterSpacing: "0.2em", color: "#94A3B8", textTransform: "uppercase", margin: "0 0 6px" }}>Body</p>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "28px", fontWeight: 600, color: "#FFFFFF", margin: 0, letterSpacing: "-0.01em" }}>Inter</p>
              </div>
              <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "10px", color: "#4ADE80", background: "rgba(74,222,128,0.1)", padding: "3px 8px", borderRadius: "4px", border: "1px solid rgba(74,222,128,0.2)" }}>Google Fonts</span>
            </div>
            <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "1.5rem" }}>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "48px", fontWeight: 500, color: "#FFFFFF", lineHeight: 1, margin: "0 0 0.5rem" }}>Aa</p>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", color: "#64748B", margin: "0 0 1.5rem" }}>
                A B C D E F G H I J K L M N O P Q R S T U V W X Y Z
              </p>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "14px", fontWeight: 400, color: "#94A3B8", margin: 0, lineHeight: 1.7 }}>
                A Nexus Intelligence elimina o trabalho manual da sua operação, devolvendo tempo para quem realmente importa.
              </p>
            </div>
            <div style={{ marginTop: "1.5rem", borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "1rem" }}>
              <p style={{ fontSize: "11px", color: "#64748B", margin: "0 0 6px" }}>Pesos: 400 · 500 · 600</p>
              <p style={{ fontSize: "11px", color: "#64748B", margin: 0 }}>Uso: Corpo, Descrições, Formulários, UI</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── HIERARQUIA EM USO REAL ── */}
      <section style={{ padding: "3rem 5rem", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "11px", letterSpacing: "0.2em", color: "#64748B", textTransform: "uppercase", marginBottom: "2rem" }}>
          Hierarquia em Uso Real
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2px" }}>
          {/* Escala dark */}
          <div style={{ background: "#111827", borderRadius: "12px 0 0 12px", padding: "2.5rem" }}>
            <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "10px", letterSpacing: "0.2em", color: "#F0B429", textTransform: "uppercase", margin: "0 0 2rem" }}>Dark Mode</p>
            {[
              { tag: "H1", font: "Syne", size: "48px", weight: 800, ls: "-0.03em", color: "#FFFFFF", sample: "Zero Toque Humano." },
              { tag: "H2", font: "Syne", size: "32px", weight: 700, ls: "-0.02em", color: "#FFFFFF", sample: "Plataforma de Semijoias" },
              { tag: "H3", font: "Space Grotesk", size: "20px", weight: 600, ls: "-0.01em", color: "#E2E8F0", sample: "Atendimento automatizado 24h" },
              { tag: "Label", font: "Space Grotesk", size: "11px", weight: 600, ls: "0.15em", color: "#F0B429", sample: "MÓDULO ATIVO — AMANDA IA" },
              { tag: "Body", font: "Inter", size: "14px", weight: 400, ls: "0", color: "#94A3B8", sample: "Cada revendedora recebe comunicação automática no prazo certo." },
              { tag: "Micro", font: "Space Grotesk", size: "11px", weight: 500, ls: "0.1em", color: "#64748B", sample: "Atualizado há 2 minutos · 87 revendedoras ativas" },
            ].map((item) => (
              <div key={item.tag} style={{ display: "flex", gap: "1.5rem", alignItems: "baseline", padding: "0.75rem 0", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                <code style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "10px", color: "#4A90D9", background: "rgba(74,144,217,0.1)", padding: "2px 6px", borderRadius: "3px", flexShrink: 0, width: "44px", textAlign: "center" }}>{item.tag}</code>
                <p style={{ fontFamily: `'${item.font}', sans-serif`, fontSize: item.size, fontWeight: item.weight, letterSpacing: item.ls, color: item.color, margin: 0, lineHeight: 1.3 }}>{item.sample}</p>
              </div>
            ))}
          </div>

          {/* Escala light */}
          <div style={{ background: "#F4F7FB", borderRadius: "0 12px 12px 0", padding: "2.5rem" }}>
            <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "10px", letterSpacing: "0.2em", color: "#D97706", textTransform: "uppercase", margin: "0 0 2rem" }}>Light Mode</p>
            {[
              { tag: "H1", font: "Syne", size: "48px", weight: 800, ls: "-0.03em", color: "#0A0F1E", sample: "Zero Toque Humano." },
              { tag: "H2", font: "Syne", size: "32px", weight: 700, ls: "-0.02em", color: "#0A0F1E", sample: "Plataforma de Semijoias" },
              { tag: "H3", font: "Space Grotesk", size: "20px", weight: 600, ls: "-0.01em", color: "#1E293B", sample: "Atendimento automatizado 24h" },
              { tag: "Label", font: "Space Grotesk", size: "11px", weight: 600, ls: "0.15em", color: "#D97706", sample: "MÓDULO ATIVO — AMANDA IA" },
              { tag: "Body", font: "Inter", size: "14px", weight: 400, ls: "0", color: "#475569", sample: "Cada revendedora recebe comunicação automática no prazo certo." },
              { tag: "Micro", font: "Space Grotesk", size: "11px", weight: 500, ls: "0.1em", color: "#94A3B8", sample: "Atualizado há 2 minutos · 87 revendedoras ativas" },
            ].map((item) => (
              <div key={item.tag} style={{ display: "flex", gap: "1.5rem", alignItems: "baseline", padding: "0.75rem 0", borderBottom: "1px solid rgba(10,15,30,0.06)" }}>
                <code style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "10px", color: "#1A3A6B", background: "rgba(26,58,107,0.08)", padding: "2px 6px", borderRadius: "3px", flexShrink: 0, width: "44px", textAlign: "center" }}>{item.tag}</code>
                <p style={{ fontFamily: `'${item.font}', sans-serif`, fontSize: item.size, fontWeight: item.weight, letterSpacing: item.ls, color: item.color, margin: 0, lineHeight: 1.3 }}>{item.sample}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── IMPACTO TIPOGRÁFICO ── */}
      <section style={{ padding: "4rem 5rem", background: "#060B14", borderTop: "1px solid rgba(255,255,255,0.04)" }}>
        <div style={{ maxWidth: "900px" }}>
          <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "11px", letterSpacing: "0.2em", color: "#F0B429", textTransform: "uppercase", margin: "0 0 2rem" }}>Momentos de Impacto</p>
          <p style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(3rem, 8vw, 6rem)", fontWeight: 800, lineHeight: 1, letterSpacing: "-0.04em", color: "#FFFFFF", margin: 0 }}>
            Se um humano
          </p>
          <p style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(3rem, 8vw, 6rem)", fontWeight: 800, lineHeight: 1, letterSpacing: "-0.04em", color: "#F0B429", margin: "0 0 1.5rem" }}>
            está fazendo —
          </p>
          <p style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(1.5rem, 3vw, 2.5rem)", fontWeight: 600, letterSpacing: "-0.02em", color: "#94A3B8", margin: 0 }}>
            amanhã a plataforma faz melhor.
          </p>
        </div>
      </section>
    </div>
  );
}
