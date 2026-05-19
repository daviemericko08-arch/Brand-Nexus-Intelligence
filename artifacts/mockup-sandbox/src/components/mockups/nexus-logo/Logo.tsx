const LogoDark = ({ width = 320, height = 80 }: { width?: number; height?: number }) => (
  <svg width={width} height={height} viewBox="0 0 320 80" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="diagDark" x1="56" y1="16" x2="56" y2="64" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#F0B429" />
        <stop offset="100%" stopColor="#FBBF24" stopOpacity="0.6" />
      </linearGradient>
      <filter id="glowAmber" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="2" result="blur" />
        <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>
    </defs>

    {/* Arco orbital */}
    <circle cx="56" cy="40" r="36" stroke="#F0B429" strokeWidth="0.75" strokeDasharray="3 7" opacity="0.35" fill="none" />

    {/* Linhas estruturais — branco */}
    <line x1="28" y1="16" x2="28" y2="64" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
    <line x1="84" y1="16" x2="84" y2="64" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
    {/* Diagonal — âmbar (o cruzamento do N) */}
    <line x1="28" y1="40" x2="56" y2="16" stroke="url(#diagDark)" strokeWidth="3.5" strokeLinecap="round" />
    <line x1="56" y1="16" x2="56" y2="64" stroke="url(#diagDark)" strokeWidth="3.5" strokeLinecap="round" />
    <line x1="56" y1="64" x2="84" y2="40" stroke="url(#diagDark)" strokeWidth="3.5" strokeLinecap="round" />

    {/* Nós de conexão — âmbar dourado nos pontos principais */}
    <circle cx="28" cy="40" r="5" fill="#F0B429" filter="url(#glowAmber)" />
    <circle cx="84" cy="40" r="5" fill="#F0B429" filter="url(#glowAmber)" />
    {/* Nós secundários — branco */}
    <circle cx="56" cy="16" r="3.5" fill="#FFFFFF" />
    <circle cx="56" cy="64" r="3.5" fill="#FFFFFF" />
    <circle cx="28" cy="16" r="3.5" fill="#FFFFFF" opacity="0.7" />
    <circle cx="28" cy="64" r="3.5" fill="#FFFFFF" opacity="0.7" />
    <circle cx="84" cy="16" r="3.5" fill="#FFFFFF" opacity="0.7" />
    <circle cx="84" cy="64" r="3.5" fill="#FFFFFF" opacity="0.7" />

    {/* Wordmark */}
    <text x="108" y="34" fontFamily="'Syne', system-ui" fontSize="26" fontWeight="800" letterSpacing="4" fill="#FFFFFF">NEXUS</text>
    <line x1="108" y1="40" x2="232" y2="40" stroke="#F0B429" strokeWidth="0.75" opacity="0.6" />
    <text x="108" y="56" fontFamily="'Space Grotesk', system-ui" fontSize="10" fontWeight="500" letterSpacing="6" fill="#F0B429">INTELLIGENCE</text>
  </svg>
);

const LogoLight = ({ width = 320, height = 80 }: { width?: number; height?: number }) => (
  <svg width={width} height={height} viewBox="0 0 320 80" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="diagLight" x1="56" y1="16" x2="56" y2="64" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#D97706" />
        <stop offset="100%" stopColor="#B45309" stopOpacity="0.7" />
      </linearGradient>
    </defs>

    <circle cx="56" cy="40" r="36" stroke="#D97706" strokeWidth="0.75" strokeDasharray="3 7" opacity="0.3" fill="none" />

    <line x1="28" y1="16" x2="28" y2="64" stroke="#0A0F1E" strokeWidth="3" strokeLinecap="round" />
    <line x1="84" y1="16" x2="84" y2="64" stroke="#0A0F1E" strokeWidth="3" strokeLinecap="round" />
    <line x1="28" y1="40" x2="56" y2="16" stroke="url(#diagLight)" strokeWidth="3.5" strokeLinecap="round" />
    <line x1="56" y1="16" x2="56" y2="64" stroke="url(#diagLight)" strokeWidth="3.5" strokeLinecap="round" />
    <line x1="56" y1="64" x2="84" y2="40" stroke="url(#diagLight)" strokeWidth="3.5" strokeLinecap="round" />

    <circle cx="28" cy="40" r="5" fill="#D97706" />
    <circle cx="84" cy="40" r="5" fill="#D97706" />
    <circle cx="56" cy="16" r="3.5" fill="#0A0F1E" />
    <circle cx="56" cy="64" r="3.5" fill="#0A0F1E" />
    <circle cx="28" cy="16" r="3.5" fill="#0A0F1E" opacity="0.6" />
    <circle cx="28" cy="64" r="3.5" fill="#0A0F1E" opacity="0.6" />
    <circle cx="84" cy="16" r="3.5" fill="#0A0F1E" opacity="0.6" />
    <circle cx="84" cy="64" r="3.5" fill="#0A0F1E" opacity="0.6" />

    <text x="108" y="34" fontFamily="'Syne', system-ui" fontSize="26" fontWeight="800" letterSpacing="4" fill="#0A0F1E">NEXUS</text>
    <line x1="108" y1="40" x2="232" y2="40" stroke="#D97706" strokeWidth="0.75" opacity="0.7" />
    <text x="108" y="56" fontFamily="'Space Grotesk', system-ui" fontSize="10" fontWeight="500" letterSpacing="6" fill="#D97706">INTELLIGENCE</text>
  </svg>
);

const SymbolOnly = ({ size = 80, dark = true }: { size?: number; dark?: boolean }) => {
  const amber = dark ? "#F0B429" : "#D97706";
  const white = dark ? "#FFFFFF" : "#0A0F1E";
  return (
    <svg width={size} height={size} viewBox="0 0 112 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={`diagSym${dark}`} x1="56" y1="16" x2="56" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={amber} />
          <stop offset="100%" stopColor={amber} stopOpacity="0.6" />
        </linearGradient>
      </defs>
      <circle cx="56" cy="40" r="38" stroke={amber} strokeWidth="0.75" strokeDasharray="3 7" opacity="0.35" fill="none" />
      <line x1="28" y1="16" x2="28" y2="64" stroke={white} strokeWidth="3.5" strokeLinecap="round" />
      <line x1="84" y1="16" x2="84" y2="64" stroke={white} strokeWidth="3.5" strokeLinecap="round" />
      <line x1="28" y1="40" x2="56" y2="16" stroke={`url(#diagSym${dark})`} strokeWidth="4" strokeLinecap="round" />
      <line x1="56" y1="16" x2="56" y2="64" stroke={`url(#diagSym${dark})`} strokeWidth="4" strokeLinecap="round" />
      <line x1="56" y1="64" x2="84" y2="40" stroke={`url(#diagSym${dark})`} strokeWidth="4" strokeLinecap="round" />
      <circle cx="28" cy="40" r="5.5" fill={amber} />
      <circle cx="84" cy="40" r="5.5" fill={amber} />
      <circle cx="56" cy="16" r="4" fill={white} />
      <circle cx="56" cy="64" r="4" fill={white} />
      <circle cx="28" cy="16" r="4" fill={white} opacity="0.65" />
      <circle cx="28" cy="64" r="4" fill={white} opacity="0.65" />
      <circle cx="84" cy="16" r="4" fill={white} opacity="0.65" />
      <circle cx="84" cy="64" r="4" fill={white} opacity="0.65" />
    </svg>
  );
};

export function Logo() {
  return (
    <div style={{ background: "#0A0F1E", fontFamily: "'Inter', system-ui, sans-serif", minHeight: "100vh", padding: "0" }}>

      {/* ── HEADER ── */}
      <section style={{ padding: "5rem 5rem 4rem", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "11px", letterSpacing: "0.25em", color: "#F0B429", textTransform: "uppercase", margin: "0 0 1rem" }}>
          01 — Logotipo & Símbolo
        </p>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: "2rem", flexWrap: "wrap" }}>
          <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(2.5rem, 5vw, 4rem)", fontWeight: 800, lineHeight: 1.05, letterSpacing: "-0.03em", color: "#FFFFFF", margin: 0 }}>
            Identidade<br />Visual
          </h1>
          <p style={{ fontSize: "14px", lineHeight: 1.7, color: "#94A3B8", maxWidth: "380px", margin: 0 }}>
            O símbolo N de nós conectados representa a plataforma que une
            sistemas fragmentados em um único ponto de inteligência.
          </p>
        </div>
      </section>

      {/* ── LOGO PRINCIPAL ── */}
      <section style={{ padding: "4rem 5rem", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "11px", letterSpacing: "0.2em", color: "#64748B", textTransform: "uppercase", margin: "0 0 2rem" }}>
          Versão Principal — Fundo Escuro
        </p>
        <div style={{
          background: "#060B14",
          border: "1px solid rgba(240,180,41,0.12)",
          borderRadius: "16px",
          padding: "4rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          overflow: "hidden"
        }}>
          {/* Grid de fundo sutil */}
          <div style={{
            position: "absolute", inset: 0, opacity: 0.03,
            backgroundImage: "linear-gradient(rgba(240,180,41,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(240,180,41,0.5) 1px, transparent 1px)",
            backgroundSize: "40px 40px"
          }} />
          <LogoDark width={360} height={90} />
        </div>
      </section>

      {/* ── 3 VARIAÇÕES ── */}
      <section style={{ padding: "3rem 5rem", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "11px", letterSpacing: "0.2em", color: "#64748B", textTransform: "uppercase", margin: "0 0 2rem" }}>
          Variações do Logotipo
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "12px" }}>

          {/* Versão clara */}
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "10px", letterSpacing: "0.15em", color: "#94A3B8", textTransform: "uppercase", margin: 0 }}>Modo Claro</p>
            <div style={{
              background: "#F4F7FB",
              border: "1px solid rgba(10,15,30,0.1)",
              borderRadius: "12px",
              padding: "2.5rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flex: 1
            }}>
              <LogoLight width={220} height={55} />
            </div>
          </div>

          {/* Símbolo isolado dark */}
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "10px", letterSpacing: "0.15em", color: "#94A3B8", textTransform: "uppercase", margin: 0 }}>Símbolo Isolado</p>
            <div style={{
              background: "#060B14",
              border: "1px solid rgba(240,180,41,0.12)",
              borderRadius: "12px",
              padding: "2.5rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flex: 1
            }}>
              <SymbolOnly size={90} dark={true} />
            </div>
          </div>

          {/* Monocromático */}
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "10px", letterSpacing: "0.15em", color: "#94A3B8", textTransform: "uppercase", margin: 0 }}>Monocromático</p>
            <div style={{
              background: "#FFFFFF",
              border: "1px solid #E2E8F0",
              borderRadius: "12px",
              padding: "2.5rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flex: 1
            }}>
              <svg width="220" height="55" viewBox="0 0 320 80" fill="none">
                <line x1="28" y1="16" x2="28" y2="64" stroke="#0A0F1E" strokeWidth="3" strokeLinecap="round" />
                <line x1="84" y1="16" x2="84" y2="64" stroke="#0A0F1E" strokeWidth="3" strokeLinecap="round" />
                <line x1="28" y1="40" x2="56" y2="16" stroke="#0A0F1E" strokeWidth="3.5" strokeLinecap="round" />
                <line x1="56" y1="16" x2="56" y2="64" stroke="#0A0F1E" strokeWidth="3.5" strokeLinecap="round" />
                <line x1="56" y1="64" x2="84" y2="40" stroke="#0A0F1E" strokeWidth="3.5" strokeLinecap="round" />
                <circle cx="28" cy="40" r="5" fill="#0A0F1E" />
                <circle cx="84" cy="40" r="5" fill="#0A0F1E" />
                <circle cx="56" cy="16" r="3.5" fill="#0A0F1E" />
                <circle cx="56" cy="64" r="3.5" fill="#0A0F1E" />
                <circle cx="28" cy="16" r="3.5" fill="#0A0F1E" opacity="0.5" />
                <circle cx="28" cy="64" r="3.5" fill="#0A0F1E" opacity="0.5" />
                <circle cx="84" cy="16" r="3.5" fill="#0A0F1E" opacity="0.5" />
                <circle cx="84" cy="64" r="3.5" fill="#0A0F1E" opacity="0.5" />
                <text x="108" y="34" fontFamily="'Syne', system-ui" fontSize="26" fontWeight="800" letterSpacing="4" fill="#0A0F1E">NEXUS</text>
                <line x1="108" y1="40" x2="232" y2="40" stroke="#0A0F1E" strokeWidth="0.75" opacity="0.4" />
                <text x="108" y="56" fontFamily="'Space Grotesk', system-ui" fontSize="10" fontWeight="500" letterSpacing="6" fill="#0A0F1E" opacity="0.65">INTELLIGENCE</text>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* ── ESCALAS DO SÍMBOLO ── */}
      <section style={{ padding: "3rem 5rem", borderBottom: "1px solid rgba(255,255,255,0.06)", background: "#060B14" }}>
        <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "11px", letterSpacing: "0.2em", color: "#64748B", textTransform: "uppercase", margin: "0 0 2rem" }}>
          Escalabilidade do Símbolo
        </p>
        <div style={{ display: "flex", alignItems: "center", gap: "3rem", flexWrap: "wrap" }}>
          {[120, 80, 56, 40, 28, 20].map((size) => (
            <div key={size} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
              <SymbolOnly size={size} dark={true} />
              <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "10px", color: "#64748B" }}>{size}px</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── ANATOMIA DO SÍMBOLO ── */}
      <section style={{ padding: "3rem 5rem", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "11px", letterSpacing: "0.2em", color: "#64748B", textTransform: "uppercase", margin: "0 0 2rem" }}>
          Anatomia & Significado
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "12px" }}>
          {[
            {
              icon: "◆",
              color: "#F0B429",
              title: "Nós de Ação",
              desc: "Os dois nós âmbar dourado (esquerda e direita) representam os pontos de entrada e saída da inteligência — onde o dado chega e onde a decisão é executada."
            },
            {
              icon: "╱",
              color: "#F0B429",
              title: "Diagonal Âmbar",
              desc: "O cruzamento diagonal que forma o N é a cor de ação. Representa o movimento — a automação que transforma dados brutos em resultado."
            },
            {
              icon: "○",
              color: "#FFFFFF",
              title: "Arco Orbital",
              desc: "O círculo tracejado ao redor do símbolo representa visibilidade 360° sobre toda a operação — o olho da plataforma que nunca dorme."
            }
          ].map((item) => (
            <div key={item.title} style={{ background: "#111827", borderRadius: "12px", padding: "2rem", border: "1px solid rgba(255,255,255,0.04)" }}>
              <div style={{
                width: "36px", height: "36px", borderRadius: "8px",
                background: item.color === "#F0B429" ? "rgba(240,180,41,0.12)" : "rgba(255,255,255,0.06)",
                border: `1px solid ${item.color === "#F0B429" ? "rgba(240,180,41,0.25)" : "rgba(255,255,255,0.1)"}`,
                display: "flex", alignItems: "center", justifyContent: "center",
                marginBottom: "1rem", fontSize: "16px", color: item.color
              }}>
                {item.icon}
              </div>
              <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "14px", fontWeight: 600, color: "#FFFFFF", margin: "0 0 0.5rem" }}>{item.title}</p>
              <p style={{ fontSize: "12px", color: "#64748B", margin: 0, lineHeight: 1.7 }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CORES DO LOGO ── */}
      <section style={{ padding: "3rem 5rem 4rem" }}>
        <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "11px", letterSpacing: "0.2em", color: "#64748B", textTransform: "uppercase", margin: "0 0 2rem" }}>
          Paleta do Logo
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "12px" }}>
          {[
            { hex: "#F0B429", name: "Amber Action", role: "Nós principais + diagonal", wcag: "7.5:1 ✓" },
            { hex: "#FBBF24", name: "Amber Glow", role: "Gradiente diagonal (topo)", wcag: null },
            { hex: "#FFFFFF", name: "Branco Puro", role: "Nós secundários + estrutura", wcag: "17.6:1 ✓" },
            { hex: "#0A0F1E", name: "Navy Deep", role: "Fundo principal", wcag: null },
            { hex: "#060B14", name: "Navy Profundo", role: "Fundo do showcase", wcag: null },
          ].map((c) => (
            <div key={c.hex} style={{ borderRadius: "10px", overflow: "hidden", border: "1px solid rgba(255,255,255,0.06)" }}>
              <div style={{ background: c.hex, height: "80px" }} />
              <div style={{ background: "#111827", padding: "1rem" }}>
                <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "12px", fontWeight: 600, color: "#FFFFFF", margin: "0 0 2px" }}>{c.name}</p>
                <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "10px", color: "#64748B", margin: "0 0 4px" }}>{c.hex}</p>
                <p style={{ fontSize: "10px", color: "#64748B", margin: "0 0 4px", lineHeight: 1.4 }}>{c.role}</p>
                {c.wcag && <p style={{ fontSize: "9px", color: "#4ADE80", margin: 0, fontWeight: 600 }}>{c.wcag}</p>}
              </div>
            </div>
          ))}
        </div>

        {/* Tagline */}
        <div style={{ marginTop: "3rem", textAlign: "center", borderTop: "1px solid rgba(255,255,255,0.04)", paddingTop: "2rem" }}>
          <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "11px", letterSpacing: "0.3em", color: "#F0B429", textTransform: "uppercase", margin: "0 0 0.75rem" }}>
            Automatize. Cresça. Domine.
          </p>
          <p style={{ fontFamily: "'Syne', sans-serif", fontSize: "14px", fontWeight: 600, color: "#64748B", letterSpacing: "0.05em", margin: 0 }}>
            Nexus Intelligence — Plataforma para semijoias
          </p>
        </div>
      </section>
    </div>
  );
}
