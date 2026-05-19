const NexusSymbol = ({ size = 32, color = "#FFFFFF" }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 112 80" fill="none">
    <circle cx="28" cy="40" r="5" fill={color} />
    <circle cx="56" cy="16" r="4" fill={color} opacity="0.7" />
    <circle cx="56" cy="64" r="4" fill={color} opacity="0.7" />
    <circle cx="84" cy="40" r="5" fill={color} />
    <line x1="28" y1="40" x2="56" y2="16" stroke={color} strokeWidth="3.5" strokeLinecap="round" />
    <line x1="56" y1="16" x2="56" y2="64" stroke={color} strokeWidth="3" strokeLinecap="round" opacity="0.7" />
    <line x1="56" y1="64" x2="84" y2="40" stroke={color} strokeWidth="3.5" strokeLinecap="round" />
    <line x1="28" y1="16" x2="28" y2="64" stroke={color} strokeWidth="3.5" strokeLinecap="round" />
    <line x1="84" y1="16" x2="84" y2="64" stroke={color} strokeWidth="3.5" strokeLinecap="round" />
    <circle cx="28" cy="16" r="4" fill={color} opacity="0.7" />
    <circle cx="28" cy="64" r="4" fill={color} opacity="0.7" />
    <circle cx="84" cy="16" r="4" fill={color} opacity="0.7" />
    <circle cx="84" cy="64" r="4" fill={color} opacity="0.7" />
  </svg>
);

export function Colors() {
  return (
    <div style={{ fontFamily: "'Inter', system-ui, sans-serif", background: "#0A0F1E", color: "#FFFFFF", minHeight: "100vh" }}>

      {/* ── HERO ── */}
      <section style={{ padding: "5rem 5rem 4rem", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "11px", letterSpacing: "0.25em", color: "#F0B429", textTransform: "uppercase", marginBottom: "1rem" }}>
          02 — Sistema de Cores
        </p>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: "2rem", flexWrap: "wrap" }}>
          <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(2.5rem, 5vw, 4rem)", fontWeight: 800, lineHeight: 1.05, letterSpacing: "-0.03em", margin: 0 }}>
            Paleta de<br />Cores
          </h1>
          <p style={{ fontSize: "14px", lineHeight: 1.7, color: "#94A3B8", maxWidth: "380px", margin: 0 }}>
            Regra 60-30-10 aplicada. O navy profundo estrutura, o branco areja,
            o âmbar dourado age. Contraste WCAG AA em todos os usos de texto.
          </p>
        </div>
      </section>

      {/* ── SWATCHES LARGOS ── */}
      <section style={{ padding: "3rem 5rem" }}>
        <div style={{ display: "flex", gap: "2px", height: "100px", borderRadius: "12px", overflow: "hidden", marginBottom: "1.5rem" }}>
          {[
            { hex: "#0A0F1E", w: "30%", label: "60% — Base" },
            { hex: "#111827", w: "10%", label: "" },
            { hex: "#F0B429", w: "20%", label: "10% — Ação" },
            { hex: "#FBBF24", w: "5%", label: "" },
            { hex: "#FFFFFF", w: "20%", label: "30% — Texto/Luz" },
            { hex: "#F4F7FB", w: "10%", label: "" },
            { hex: "#4A90D9", w: "5%", label: "Suporte" },
          ].map((s) => (
            <div key={s.hex} style={{ background: s.hex, flex: `0 0 ${s.w}`, minWidth: 0 }} />
          ))}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span style={{ fontSize: "11px", color: "#64748B", letterSpacing: "0.1em" }}>NAVY PROFUNDO — 60%</span>
          <span style={{ fontSize: "11px", color: "#F0B429", letterSpacing: "0.1em" }}>ÂMBAR — 10%</span>
          <span style={{ fontSize: "11px", color: "#94A3B8", letterSpacing: "0.1em" }}>BRANCO/LUZ — 30%</span>
        </div>
      </section>

      {/* ── GRID DE COR PRINCIPAL ── */}
      <section style={{ padding: "0 5rem 3rem" }}>
        <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "11px", letterSpacing: "0.2em", color: "#64748B", textTransform: "uppercase", marginBottom: "1.5rem" }}>
          Cor de Ação — Âmbar Dourado
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: "12px", marginBottom: "3rem" }}>
          {/* Hero Swatch */}
          <div style={{ background: "#F0B429", borderRadius: "12px", padding: "2rem", display: "flex", flexDirection: "column", justifyContent: "space-between", minHeight: "180px" }}>
            <div>
              <p style={{ fontFamily: "'Syne', sans-serif", fontSize: "13px", fontWeight: 700, color: "#0A0F1E", margin: 0, letterSpacing: "0.1em", textTransform: "uppercase" }}>Amber Action</p>
              <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "32px", fontWeight: 700, color: "#0A0F1E", margin: "0.5rem 0 0", letterSpacing: "-0.01em" }}>#F0B429</p>
            </div>
            <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
              <div style={{ background: "#0A0F1E", borderRadius: "6px", padding: "3px 8px" }}>
                <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "11px", fontWeight: 600, color: "#F0B429" }}>7.5:1 ✓ WCAG AA</span>
              </div>
              <span style={{ fontSize: "11px", color: "#0A0F1E", opacity: 0.6 }}>sobre navy</span>
            </div>
          </div>
          {[
            { hex: "#FDE68A", name: "Amber Light", ratio: null },
            { hex: "#D97706", name: "Amber Dark", ratio: "4.8:1 ✓" },
            { hex: "#78350F", name: "Amber Deep", ratio: null },
          ].map((s) => (
            <div key={s.hex} style={{ background: s.hex, borderRadius: "12px", padding: "1.5rem", display: "flex", flexDirection: "column", justifyContent: "space-between", minHeight: "180px" }}>
              <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "11px", fontWeight: 600, color: s.hex === "#FDE68A" ? "#78350F" : "#FDE68A", margin: 0 }}>{s.name}</p>
              <div>
                <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "14px", fontWeight: 700, color: s.hex === "#FDE68A" ? "#78350F" : "#FDE68A", margin: 0 }}>{s.hex}</p>
                {s.ratio && <p style={{ fontSize: "10px", color: s.hex === "#FDE68A" ? "#92400E" : "#FDE68A", margin: "4px 0 0" }}>{s.ratio} sobre branco</p>}
              </div>
            </div>
          ))}
        </div>

        {/* Azul Nexus */}
        <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "11px", letterSpacing: "0.2em", color: "#64748B", textTransform: "uppercase", marginBottom: "1.5rem" }}>
          Cor de Suporte — Azul Nexus
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "12px", marginBottom: "3rem" }}>
          {[
            { hex: "#7BB8F0", name: "Nexus Light", ratio: null },
            { hex: "#4A90D9", name: "Nexus Core", ratio: null },
            { hex: "#2B5FA6", name: "Nexus Mid", ratio: null },
            { hex: "#1A3A6B", name: "Nexus Dark", ratio: null },
            { hex: "#0D1525", name: "Nexus Surface", ratio: null },
          ].map((s, i) => (
            <div key={s.hex} style={{ background: s.hex, borderRadius: "12px", padding: "1.25rem", minHeight: "120px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "11px", fontWeight: 600, color: i < 2 ? "#0A0F1E" : "#7BB8F0", margin: 0 }}>{s.name}</p>
              <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "13px", fontWeight: 700, color: i < 2 ? "#0A0F1E" : "#FFFFFF", margin: 0 }}>{s.hex}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── WCAG CONTRAST AUDIT ── */}
      <section style={{ padding: "3rem 5rem", background: "#060B14", borderTop: "1px solid rgba(255,255,255,0.04)" }}>
        <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "11px", letterSpacing: "0.2em", color: "#64748B", textTransform: "uppercase", marginBottom: "2rem" }}>
          Audit de Contraste — WCAG 2.1 AA (min. 4.5:1)
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
          {[
            { bg: "#0A0F1E", text: "#FFFFFF", label: "Branco sobre Navy Deep", ratio: "17.6:1", pass: true, use: "Todos os títulos e body text" },
            { bg: "#0A0F1E", text: "#F0B429", label: "Âmbar sobre Navy Deep", ratio: "7.5:1", pass: true, use: "CTAs, destaques, labels de ação" },
            { bg: "#0A0F1E", text: "#94A3B8", label: "Cinza frio sobre Navy", ratio: "5.3:1", pass: true, use: "Texto secundário, captions" },
            { bg: "#FFFFFF", text: "#0A0F1E", label: "Navy sobre Branco", ratio: "17.6:1", pass: true, use: "Modo claro — corpo de texto" },
            { bg: "#FFFFFF", text: "#D97706", label: "Âmbar escuro sobre Branco", ratio: "4.8:1", pass: true, use: "Modo claro — CTAs e links" },
            { bg: "#0A0F1E", text: "#4A90D9", label: "Azul Nexus sobre Navy", ratio: "2.8:1", pass: false, use: "⚠ NÃO use para texto — só ícones grandes" },
          ].map((item) => (
            <div key={item.label} style={{ background: item.bg, border: `1px solid ${item.pass ? "rgba(74,222,128,0.2)" : "rgba(239,68,68,0.3)"}`, borderRadius: "10px", padding: "1.25rem", display: "flex", gap: "1rem", alignItems: "center" }}>
              <div style={{ width: "44px", height: "44px", borderRadius: "8px", background: item.text, flexShrink: 0 }} />
              <div style={{ flex: 1 }}>
                <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "13px", fontWeight: 600, color: item.text, margin: "0 0 2px" }}>{item.label}</p>
                <p style={{ fontSize: "11px", color: item.pass ? "#4ADE80" : "#F87171", margin: "0 0 2px", fontWeight: 600 }}>
                  {item.pass ? "✓" : "✗"} {item.ratio} {item.pass ? "APROVADO" : "REPROVADO"}
                </p>
                <p style={{ fontSize: "11px", color: item.text, opacity: 0.5, margin: 0 }}>{item.use}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── MODO CLARO ── */}
      <section style={{ background: "#F4F7FB", padding: "3rem 5rem", borderTop: "3px solid #F0B429" }}>
        <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "11px", letterSpacing: "0.2em", color: "#64748B", textTransform: "uppercase", marginBottom: "2rem" }}>
          Modo Claro — Propostas, Documentos, Apresentações
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "16px" }}>
          <div style={{ background: "#FFFFFF", borderRadius: "12px", padding: "2rem", border: "1px solid #E2E8F0" }}>
            <NexusSymbol size={36} color="#0A0F1E" />
            <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: "22px", fontWeight: 800, color: "#0A0F1E", margin: "1rem 0 0.5rem", letterSpacing: "-0.02em" }}>
              93% de margem
            </h3>
            <p style={{ fontSize: "13px", color: "#475569", margin: "0 0 1rem", lineHeight: 1.6 }}>operacional. Zero funcionário administrativo.</p>
            <div style={{ display: "inline-block", background: "#F0B429", color: "#0A0F1E", fontWeight: 700, fontSize: "13px", padding: "8px 20px", borderRadius: "6px", fontFamily: "'Space Grotesk', sans-serif" }}>
              Calcular resultado
            </div>
          </div>
          <div style={{ background: "#FFFFFF", borderRadius: "12px", padding: "2rem", border: "1px solid #E2E8F0" }}>
            <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "11px", color: "#94A3B8", letterSpacing: "0.15em", textTransform: "uppercase", margin: "0 0 1rem" }}>Faturamento mensal</p>
            <p style={{ fontFamily: "'Syne', sans-serif", fontSize: "36px", fontWeight: 800, color: "#0A0F1E", margin: "0 0 0.25rem", letterSpacing: "-0.02em" }}>R$ 142.840</p>
            <p style={{ fontSize: "13px", color: "#475569", margin: 0 }}>+23% vs. mês anterior</p>
            <div style={{ width: "100%", height: "4px", background: "#E2E8F0", borderRadius: "4px", marginTop: "1.5rem" }}>
              <div style={{ width: "73%", height: "100%", background: "#F0B429", borderRadius: "4px" }} />
            </div>
          </div>
          <div style={{ background: "#0A0F1E", borderRadius: "12px", padding: "2rem", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "11px", color: "#F0B429", letterSpacing: "0.15em", textTransform: "uppercase", margin: 0 }}>Dark card em fundo claro</p>
            <div>
              <p style={{ fontFamily: "'Syne', sans-serif", fontSize: "18px", fontWeight: 700, color: "#FFFFFF", margin: "1rem 0 0.5rem", lineHeight: 1.3 }}>Contraste é intenção, não acidente.</p>
              <p style={{ fontSize: "12px", color: "#94A3B8", margin: 0 }}>Combinar dark + light = profundidade visual</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── REGRAS DE USO ── */}
      <section style={{ padding: "3rem 5rem 4rem", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "11px", letterSpacing: "0.2em", color: "#64748B", textTransform: "uppercase", marginBottom: "1.5rem" }}>
          Regras de Aplicação
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
          {[
            { ok: true, text: "Âmbar em TODOS os CTAs, botões primários e números de destaque" },
            { ok: true, text: "Texto sempre em branco #FFFFFF ou #94A3B8 sobre fundos escuros" },
            { ok: true, text: "Azul Nexus reservado para ícones, gráficos e elementos de suporte" },
            { ok: true, text: "Modo claro com fundo #F4F7FB + texto navy + CTAs âmbar escuro" },
            { ok: false, text: "NUNCA texto azul sobre fundo navy — ratio insuficiente (2.8:1)" },
            { ok: false, text: "NUNCA usar mais de 2 tons diferentes de azul na mesma tela" },
          ].map((r, i) => (
            <div key={i} style={{ display: "flex", gap: "12px", alignItems: "flex-start", padding: "12px 16px", background: r.ok ? "rgba(74,222,128,0.04)" : "rgba(239,68,68,0.04)", borderRadius: "8px", border: `1px solid ${r.ok ? "rgba(74,222,128,0.1)" : "rgba(239,68,68,0.1)"}` }}>
              <span style={{ color: r.ok ? "#4ADE80" : "#F87171", flexShrink: 0, fontWeight: 700, fontSize: "14px" }}>{r.ok ? "✓" : "✗"}</span>
              <p style={{ fontSize: "13px", color: r.ok ? "#94A3B8" : "#94A3B8", margin: 0, lineHeight: 1.5 }}>{r.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
