export function Logo() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-20 py-16 px-8"
      style={{ background: "#0A0F1E", fontFamily: "'Inter', 'DM Sans', system-ui, sans-serif" }}>

      <div className="text-center mb-4">
        <p className="text-xs tracking-[0.3em] uppercase mb-2" style={{ color: "#4A90D9" }}>
          Nexus Intelligence — Sistema de Identidade Visual
        </p>
        <h1 className="text-2xl font-light tracking-widest" style={{ color: "#E8EDF5" }}>
          Logotipo & Símbolo
        </h1>
      </div>

      {/* SVG Logo Principal */}
      <div className="flex flex-col items-center gap-4">
        <p className="text-xs tracking-[0.25em] uppercase" style={{ color: "#4A90D9", opacity: 0.7 }}>
          Versão Principal — Fundo Escuro
        </p>
        <div className="flex flex-col items-center gap-8 p-16 rounded-2xl"
          style={{ background: "#0D1525", border: "1px solid rgba(74,144,217,0.15)" }}>
          <svg width="320" height="80" viewBox="0 0 320 80" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Símbolo N geométrico com conexões */}
            <g>
              {/* Nó central — ponto de conexão */}
              <circle cx="28" cy="40" r="4" fill="#4A90D9" />
              <circle cx="56" cy="16" r="3" fill="#7BB8F0" />
              <circle cx="56" cy="64" r="3" fill="#7BB8F0" />
              <circle cx="84" cy="40" r="4" fill="#4A90D9" />

              {/* Linhas que formam o N */}
              <line x1="28" y1="40" x2="56" y2="16" stroke="#4A90D9" strokeWidth="3" strokeLinecap="round" />
              <line x1="56" y1="16" x2="56" y2="64" stroke="url(#grad1)" strokeWidth="3" strokeLinecap="round" />
              <line x1="56" y1="64" x2="84" y2="40" stroke="#4A90D9" strokeWidth="3" strokeLinecap="round" />
              <line x1="28" y1="16" x2="28" y2="64" stroke="#4A90D9" strokeWidth="3" strokeLinecap="round" />
              <line x1="84" y1="16" x2="84" y2="64" stroke="#4A90D9" strokeWidth="3" strokeLinecap="round" />

              {/* Nós extremos */}
              <circle cx="28" cy="16" r="3" fill="#7BB8F0" />
              <circle cx="28" cy="64" r="3" fill="#7BB8F0" />
              <circle cx="84" cy="16" r="3" fill="#7BB8F0" />
              <circle cx="84" cy="64" r="3" fill="#7BB8F0" />

              {/* Arco orbital sutil */}
              <circle cx="56" cy="40" r="36" stroke="#4A90D9" strokeWidth="1" strokeDasharray="4 6" opacity="0.3" fill="none" />

              {/* Gradiente */}
              <defs>
                <linearGradient id="grad1" x1="56" y1="16" x2="56" y2="64" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#7BB8F0" />
                  <stop offset="100%" stopColor="#4A90D9" />
                </linearGradient>
              </defs>
            </g>

            {/* Wordmark */}
            <text x="108" y="32" fontFamily="'Inter', system-ui" fontSize="24" fontWeight="700" letterSpacing="3" fill="#E8EDF5">NEXUS</text>
            <text x="108" y="56" fontFamily="'Inter', system-ui" fontSize="11" fontWeight="400" letterSpacing="5" fill="#4A90D9">INTELLIGENCE</text>
            <line x1="108" y1="38" x2="220" y2="38" stroke="#4A90D9" strokeWidth="0.5" opacity="0.5" />
          </svg>
        </div>
      </div>

      {/* Versões do logo */}
      <div className="grid grid-cols-3 gap-8 w-full max-w-4xl">

        {/* Versão clara */}
        <div className="flex flex-col items-center gap-3">
          <p className="text-xs tracking-[0.2em] uppercase" style={{ color: "#4A90D9", opacity: 0.7 }}>Versão Clara</p>
          <div className="flex flex-col items-center justify-center p-10 rounded-xl w-full"
            style={{ background: "#F0F4FB", border: "1px solid #E2E8F0" }}>
            <svg width="180" height="50" viewBox="0 0 320 80" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="28" cy="40" r="4" fill="#1A3A6B" />
              <circle cx="56" cy="16" r="3" fill="#2B5FA6" />
              <circle cx="56" cy="64" r="3" fill="#2B5FA6" />
              <circle cx="84" cy="40" r="4" fill="#1A3A6B" />
              <line x1="28" y1="40" x2="56" y2="16" stroke="#1A3A6B" strokeWidth="3" strokeLinecap="round" />
              <line x1="56" y1="16" x2="56" y2="64" stroke="#2B5FA6" strokeWidth="3" strokeLinecap="round" />
              <line x1="56" y1="64" x2="84" y2="40" stroke="#1A3A6B" strokeWidth="3" strokeLinecap="round" />
              <line x1="28" y1="16" x2="28" y2="64" stroke="#1A3A6B" strokeWidth="3" strokeLinecap="round" />
              <line x1="84" y1="16" x2="84" y2="64" stroke="#1A3A6B" strokeWidth="3" strokeLinecap="round" />
              <circle cx="28" cy="16" r="3" fill="#2B5FA6" />
              <circle cx="28" cy="64" r="3" fill="#2B5FA6" />
              <circle cx="84" cy="16" r="3" fill="#2B5FA6" />
              <circle cx="84" cy="64" r="3" fill="#2B5FA6" />
              <circle cx="56" cy="40" r="36" stroke="#2B5FA6" strokeWidth="1" strokeDasharray="4 6" opacity="0.2" fill="none" />
              <text x="108" y="32" fontFamily="'Inter', system-ui" fontSize="24" fontWeight="700" letterSpacing="3" fill="#0A1628">NEXUS</text>
              <text x="108" y="56" fontFamily="'Inter', system-ui" fontSize="11" fontWeight="400" letterSpacing="5" fill="#1A3A6B">INTELLIGENCE</text>
              <line x1="108" y1="38" x2="220" y2="38" stroke="#1A3A6B" strokeWidth="0.5" opacity="0.4" />
            </svg>
          </div>
        </div>

        {/* Apenas símbolo */}
        <div className="flex flex-col items-center gap-3">
          <p className="text-xs tracking-[0.2em] uppercase" style={{ color: "#4A90D9", opacity: 0.7 }}>Apenas Símbolo</p>
          <div className="flex flex-col items-center justify-center p-10 rounded-xl w-full"
            style={{ background: "#0D1525", border: "1px solid rgba(74,144,217,0.15)" }}>
            <svg width="80" height="80" viewBox="0 0 112 80" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="28" cy="40" r="5" fill="#4A90D9" />
              <circle cx="56" cy="16" r="4" fill="#7BB8F0" />
              <circle cx="56" cy="64" r="4" fill="#7BB8F0" />
              <circle cx="84" cy="40" r="5" fill="#4A90D9" />
              <line x1="28" y1="40" x2="56" y2="16" stroke="#4A90D9" strokeWidth="3.5" strokeLinecap="round" />
              <line x1="56" y1="16" x2="56" y2="64" stroke="#7BB8F0" strokeWidth="3.5" strokeLinecap="round" />
              <line x1="56" y1="64" x2="84" y2="40" stroke="#4A90D9" strokeWidth="3.5" strokeLinecap="round" />
              <line x1="28" y1="16" x2="28" y2="64" stroke="#4A90D9" strokeWidth="3.5" strokeLinecap="round" />
              <line x1="84" y1="16" x2="84" y2="64" stroke="#4A90D9" strokeWidth="3.5" strokeLinecap="round" />
              <circle cx="28" cy="16" r="4" fill="#7BB8F0" />
              <circle cx="28" cy="64" r="4" fill="#7BB8F0" />
              <circle cx="84" cy="16" r="4" fill="#7BB8F0" />
              <circle cx="84" cy="64" r="4" fill="#7BB8F0" />
              <circle cx="56" cy="40" r="38" stroke="#4A90D9" strokeWidth="1" strokeDasharray="4 6" opacity="0.35" fill="none" />
            </svg>
          </div>
        </div>

        {/* Versão monocromática */}
        <div className="flex flex-col items-center gap-3">
          <p className="text-xs tracking-[0.2em] uppercase" style={{ color: "#4A90D9", opacity: 0.7 }}>Monocromático</p>
          <div className="flex flex-col items-center justify-center p-10 rounded-xl w-full"
            style={{ background: "#FFFFFF", border: "1px solid #E2E8F0" }}>
            <svg width="180" height="50" viewBox="0 0 320 80" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="28" cy="40" r="4" fill="#0A0F1E" />
              <circle cx="56" cy="16" r="3" fill="#0A0F1E" />
              <circle cx="56" cy="64" r="3" fill="#0A0F1E" />
              <circle cx="84" cy="40" r="4" fill="#0A0F1E" />
              <line x1="28" y1="40" x2="56" y2="16" stroke="#0A0F1E" strokeWidth="3" strokeLinecap="round" />
              <line x1="56" y1="16" x2="56" y2="64" stroke="#0A0F1E" strokeWidth="3" strokeLinecap="round" />
              <line x1="56" y1="64" x2="84" y2="40" stroke="#0A0F1E" strokeWidth="3" strokeLinecap="round" />
              <line x1="28" y1="16" x2="28" y2="64" stroke="#0A0F1E" strokeWidth="3" strokeLinecap="round" />
              <line x1="84" y1="16" x2="84" y2="64" stroke="#0A0F1E" strokeWidth="3" strokeLinecap="round" />
              <circle cx="28" cy="16" r="3" fill="#0A0F1E" />
              <circle cx="28" cy="64" r="3" fill="#0A0F1E" />
              <circle cx="84" cy="16" r="3" fill="#0A0F1E" />
              <circle cx="84" cy="64" r="3" fill="#0A0F1E" />
              <text x="108" y="32" fontFamily="'Inter', system-ui" fontSize="24" fontWeight="700" letterSpacing="3" fill="#0A0F1E">NEXUS</text>
              <text x="108" y="56" fontFamily="'Inter', system-ui" fontSize="11" fontWeight="400" letterSpacing="5" fill="#0A0F1E">INTELLIGENCE</text>
              <line x1="108" y1="38" x2="220" y2="38" stroke="#0A0F1E" strokeWidth="0.5" opacity="0.4" />
            </svg>
          </div>
        </div>
      </div>

      {/* Conceito e significado */}
      <div className="w-full max-w-4xl p-10 rounded-2xl"
        style={{ background: "#0D1525", border: "1px solid rgba(74,144,217,0.15)" }}>
        <p className="text-xs tracking-[0.25em] uppercase mb-6" style={{ color: "#4A90D9" }}>Conceito do Símbolo</p>
        <div className="grid grid-cols-3 gap-8">
          <div>
            <div className="w-8 h-8 rounded-full flex items-center justify-center mb-3"
              style={{ background: "rgba(74,144,217,0.15)", border: "1px solid rgba(74,144,217,0.3)" }}>
              <span style={{ color: "#4A90D9", fontSize: "14px" }}>N</span>
            </div>
            <p className="text-sm font-medium mb-1" style={{ color: "#E8EDF5" }}>Nexus = Conexão</p>
            <p className="text-xs leading-relaxed" style={{ color: "#6B7FA3" }}>
              O símbolo é um N geométrico formado por nós interconectados, representando a plataforma que une sistemas fragmentados em um único ponto.
            </p>
          </div>
          <div>
            <div className="w-8 h-8 rounded-full flex items-center justify-center mb-3"
              style={{ background: "rgba(74,144,217,0.15)", border: "1px solid rgba(74,144,217,0.3)" }}>
              <span style={{ color: "#4A90D9", fontSize: "14px" }}>○</span>
            </div>
            <p className="text-sm font-medium mb-1" style={{ color: "#E8EDF5" }}>Órbita de Precisão</p>
            <p className="text-xs leading-relaxed" style={{ color: "#6B7FA3" }}>
              O arco orbital tracejado ao redor do símbolo representa a visibilidade 360° que a plataforma oferece sobre toda a operação.
            </p>
          </div>
          <div>
            <div className="w-8 h-8 rounded-full flex items-center justify-center mb-3"
              style={{ background: "rgba(74,144,217,0.15)", border: "1px solid rgba(74,144,217,0.3)" }}>
              <span style={{ color: "#4A90D9", fontSize: "14px" }}>·</span>
            </div>
            <p className="text-sm font-medium mb-1" style={{ color: "#E8EDF5" }}>Nós de Inteligência</p>
            <p className="text-xs leading-relaxed" style={{ color: "#6B7FA3" }}>
              Cada nó representa um módulo: atendimento, financeiro, estoque, vendas. Conectados, formam um sistema que pensa e age sozinho.
            </p>
          </div>
        </div>
      </div>

      {/* Assinatura da marca */}
      <p className="text-xs tracking-[0.4em] uppercase" style={{ color: "#6B7FA3" }}>
        Automação que devolve tempo para quem importa
      </p>
    </div>
  );
}
