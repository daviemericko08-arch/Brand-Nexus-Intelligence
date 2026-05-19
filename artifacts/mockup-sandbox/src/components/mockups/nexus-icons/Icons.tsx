export function Icons() {
  const moduleIcons = [
    {
      name: "Atendimento AI",
      desc: "Amanda — Agente IA",
      icon: (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <circle cx="14" cy="10" r="5" stroke="#4A90D9" strokeWidth="1.8" fill="none" />
          <path d="M6 24c0-4.4 3.6-8 8-8s8 3.6 8 8" stroke="#4A90D9" strokeWidth="1.8" strokeLinecap="round" fill="none" />
          <circle cx="21" cy="7" r="3" fill="#0D1525" stroke="#F0C857" strokeWidth="1.5" />
          <path d="M20 7h2M21 6v2" stroke="#F0C857" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      )
    },
    {
      name: "Formulários",
      desc: "Qualificação própria",
      icon: (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <rect x="5" y="4" width="18" height="20" rx="2" stroke="#4A90D9" strokeWidth="1.8" fill="none" />
          <line x1="9" y1="9" x2="19" y2="9" stroke="#7BB8F0" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="9" y1="13" x2="19" y2="13" stroke="#7BB8F0" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="9" y1="17" x2="15" y2="17" stroke="#7BB8F0" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="19" cy="20" r="4" fill="#0D1525" stroke="#10B981" strokeWidth="1.5" />
          <path d="M17.5 20l1 1 2-2" stroke="#10B981" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    },
    {
      name: "Agendamento",
      desc: "Google Calendar integrado",
      icon: (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <rect x="4" y="6" width="20" height="18" rx="2" stroke="#4A90D9" strokeWidth="1.8" fill="none" />
          <line x1="4" y1="11" x2="24" y2="11" stroke="#4A90D9" strokeWidth="1.5" />
          <line x1="10" y1="4" x2="10" y2="8" stroke="#7BB8F0" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="18" y1="4" x2="18" y2="8" stroke="#7BB8F0" strokeWidth="1.8" strokeLinecap="round" />
          <rect x="8" y="14" width="5" height="4" rx="1" fill="rgba(74,144,217,0.25)" stroke="#4A90D9" strokeWidth="1" />
        </svg>
      )
    },
    {
      name: "Gravação & IA",
      desc: "Transcrição automática",
      icon: (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <rect x="10" y="4" width="8" height="12" rx="4" stroke="#4A90D9" strokeWidth="1.8" fill="none" />
          <path d="M6 14c0 4.4 3.6 8 8 8s8-3.6 8-8" stroke="#4A90D9" strokeWidth="1.8" strokeLinecap="round" fill="none" />
          <line x1="14" y1="22" x2="14" y2="26" stroke="#4A90D9" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="20" cy="6" r="3" fill="#0D1525" stroke="#F0C857" strokeWidth="1.5" />
          <path d="M19 6l1 1 1.5-1.5" stroke="#F0C857" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    },
    {
      name: "Workspace",
      desc: "Kanban + Docs + Database",
      icon: (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <rect x="4" y="4" width="8" height="10" rx="1.5" stroke="#4A90D9" strokeWidth="1.8" fill="none" />
          <rect x="16" y="4" width="8" height="6" rx="1.5" stroke="#7BB8F0" strokeWidth="1.5" fill="none" />
          <rect x="4" y="18" width="8" height="6" rx="1.5" stroke="#7BB8F0" strokeWidth="1.5" fill="none" />
          <rect x="16" y="14" width="8" height="10" rx="1.5" stroke="#4A90D9" strokeWidth="1.8" fill="none" />
        </svg>
      )
    },
    {
      name: "OCR Despesas",
      desc: "Gemini Vision",
      icon: (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <rect x="5" y="4" width="14" height="18" rx="2" stroke="#4A90D9" strokeWidth="1.8" fill="none" />
          <path d="M9 9h6M9 13h4" stroke="#7BB8F0" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="20" cy="20" r="5" fill="#0D1525" stroke="#4A90D9" strokeWidth="1.5" />
          <circle cx="20" cy="20" r="2.5" stroke="#4A90D9" strokeWidth="1.3" fill="none" />
          <line x1="22.5" y1="22.5" x2="25" y2="25" stroke="#4A90D9" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      )
    },
    {
      name: "Integração Bancária",
      desc: "Open Banking",
      icon: (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <path d="M14 4L24 9H4L14 4Z" fill="rgba(74,144,217,0.2)" stroke="#4A90D9" strokeWidth="1.5" strokeLinejoin="round" />
          <rect x="7" y="11" width="3" height="9" rx="0.5" fill="rgba(74,144,217,0.2)" stroke="#4A90D9" strokeWidth="1.3" />
          <rect x="12.5" y="11" width="3" height="9" rx="0.5" fill="rgba(74,144,217,0.2)" stroke="#4A90D9" strokeWidth="1.3" />
          <rect x="18" y="11" width="3" height="9" rx="0.5" fill="rgba(74,144,217,0.2)" stroke="#4A90D9" strokeWidth="1.3" />
          <line x1="4" y1="21" x2="24" y2="21" stroke="#4A90D9" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      )
    },
    {
      name: "CRM",
      desc: "Dashboard unificado",
      icon: (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <circle cx="9" cy="10" r="4" stroke="#4A90D9" strokeWidth="1.8" fill="none" />
          <circle cx="19" cy="10" r="4" stroke="#7BB8F0" strokeWidth="1.5" fill="none" />
          <path d="M3 24c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke="#4A90D9" strokeWidth="1.8" strokeLinecap="round" fill="none" />
          <path d="M16 20c1-1.2 2.5-2 4-2 3.3 0 6 2.7 6 6" stroke="#7BB8F0" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      )
    },
    {
      name: "Validação Jurídica",
      desc: "Datacorp — CPF automático",
      icon: (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <path d="M14 4L24 8V15C24 20 19 24 14 25C9 24 4 20 4 15V8L14 4Z" stroke="#4A90D9" strokeWidth="1.8" fill="rgba(74,144,217,0.08)" strokeLinejoin="round" />
          <path d="M10 14l2.5 2.5 5-5" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    },
    {
      name: "NF-e Automática",
      desc: "Emissão após cada venda",
      icon: (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <rect x="5" y="4" width="14" height="18" rx="2" stroke="#4A90D9" strokeWidth="1.8" fill="none" />
          <path d="M9 9h6M9 12h6M9 15h4" stroke="#7BB8F0" strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="20" cy="20" r="4" fill="#0D1525" />
          <path d="M18 20l1.5 1.5L22 18" stroke="#F0C857" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    },
    {
      name: "Split Pagamento",
      desc: "Divisão automática",
      icon: (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <circle cx="14" cy="8" r="4" stroke="#4A90D9" strokeWidth="1.8" fill="none" />
          <path d="M14 12v4M10 20l4-4 4 4M8 24h5M15 24h5" stroke="#4A90D9" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="8" cy="24" r="2.5" fill="rgba(240,200,87,0.15)" stroke="#F0C857" strokeWidth="1.3" />
          <circle cx="20" cy="24" r="2.5" fill="rgba(240,200,87,0.15)" stroke="#F0C857" strokeWidth="1.3" />
        </svg>
      )
    },
    {
      name: "Gamificação",
      desc: "Ranking & Conquistas",
      icon: (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <path d="M14 4l2.5 5 5.5 0.8-4 3.9 0.9 5.5L14 16.5l-4.9 2.7 0.9-5.5-4-3.9 5.5-0.8L14 4Z" stroke="#F0C857" strokeWidth="1.5" fill="rgba(240,200,87,0.12)" strokeLinejoin="round" />
          <rect x="8" y="22" width="4" height="4" rx="0.5" stroke="#B87333" strokeWidth="1.3" fill="rgba(184,115,51,0.15)" />
          <rect x="13" y="20" width="4" height="6" rx="0.5" stroke="#D4A843" strokeWidth="1.3" fill="rgba(212,168,67,0.15)" />
          <rect x="18" y="23" width="4" height="3" rx="0.5" stroke="#B87333" strokeWidth="1.3" fill="rgba(184,115,51,0.15)" />
        </svg>
      )
    },
  ];

  const strokeStyles = [
    { name: "1px thin", desc: "Metadados, separadores", stroke: 1 },
    { name: "1.5px default", desc: "Ícones secundários", stroke: 1.5 },
    { name: "2px medium", desc: "Ícones principais", stroke: 2 },
    { name: "2.5px bold", desc: "Ações primárias", stroke: 2.5 },
  ];

  return (
    <div className="min-h-screen py-16 px-12"
      style={{ background: "#0A0F1E", fontFamily: "'Inter', system-ui, sans-serif" }}>
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="mb-16">
          <p className="text-xs tracking-[0.3em] uppercase mb-2" style={{ color: "#4A90D9" }}>
            Nexus Intelligence — Sistema de Ícones
          </p>
          <h1 className="text-3xl font-light tracking-wide mb-4" style={{ color: "#E8EDF5" }}>
            Ícones & Sistema Visual
          </h1>
          <p className="text-sm leading-relaxed max-w-xl" style={{ color: "#6B7FA3" }}>
            Estilo de linha geométrica com pontos nodais. Consistent com a linguagem do símbolo: precisão, conexão, inteligência. Baseado em Lucide Icons com customizações.
          </p>
        </div>

        {/* Grid de ícones dos módulos */}
        <div className="mb-16">
          <p className="text-xs tracking-[0.2em] uppercase mb-6" style={{ color: "#4A90D9" }}>
            Ícones dos Módulos
          </p>
          <div className="grid grid-cols-4 gap-4">
            {moduleIcons.map((icon) => (
              <div key={icon.name} className="flex flex-col items-center gap-3 p-5 rounded-xl cursor-default"
                style={{ background: "#0D1525", border: "1px solid rgba(74,144,217,0.1)" }}>
                <div className="w-14 h-14 rounded-xl flex items-center justify-center"
                  style={{ background: "rgba(74,144,217,0.08)", border: "1px solid rgba(74,144,217,0.15)" }}>
                  {icon.icon}
                </div>
                <div className="text-center">
                  <p className="text-xs font-medium" style={{ color: "#E8EDF5" }}>{icon.name}</p>
                  <p className="text-xs mt-0.5" style={{ color: "#4A5A78" }}>{icon.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Princípios do sistema */}
        <div className="mb-12 p-10 rounded-2xl" style={{ background: "#0D1525", border: "1px solid rgba(74,144,217,0.15)" }}>
          <p className="text-xs tracking-[0.25em] uppercase mb-6" style={{ color: "#4A90D9" }}>Princípios do Estilo</p>
          <div className="grid grid-cols-3 gap-8">
            {[
              { title: "Geométrico", desc: "Ângulos de 45°, bordas precisas. Nada orgânico ou arredondado em excesso." },
              { title: "Nodal", desc: "Pontos de conexão visíveis nos ícones críticos, ecoando o símbolo da marca." },
              { title: "Consistente", desc: "Espessura de 1.8px padrão. CornerRadius igual em todo o sistema." },
            ].map((p) => (
              <div key={p.title}>
                <p className="text-sm font-semibold mb-2" style={{ color: "#E8EDF5" }}>{p.title}</p>
                <p className="text-xs leading-relaxed" style={{ color: "#6B7FA3" }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Variações de espessura */}
        <div className="p-10 rounded-2xl" style={{ background: "#0D1525", border: "1px solid rgba(74,144,217,0.15)" }}>
          <p className="text-xs tracking-[0.25em] uppercase mb-6" style={{ color: "#4A90D9" }}>Espessuras de Stroke</p>
          <div className="flex gap-12 items-end">
            {strokeStyles.map((s) => (
              <div key={s.name} className="flex flex-col items-center gap-4">
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                  <rect x="8" y="8" width="24" height="24" rx="3" stroke="#4A90D9" strokeWidth={s.stroke} fill="none" />
                  <line x1="14" y1="16" x2="26" y2="16" stroke="#7BB8F0" strokeWidth={s.stroke} strokeLinecap="round" />
                  <line x1="14" y1="20" x2="22" y2="20" stroke="#7BB8F0" strokeWidth={s.stroke} strokeLinecap="round" />
                  <line x1="14" y1="24" x2="24" y2="24" stroke="#7BB8F0" strokeWidth={s.stroke} strokeLinecap="round" />
                </svg>
                <div className="text-center">
                  <p className="text-xs font-mono" style={{ color: "#4A90D9" }}>{s.name}</p>
                  <p className="text-xs" style={{ color: "#4A5A78" }}>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
