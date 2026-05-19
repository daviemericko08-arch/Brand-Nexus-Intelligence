export function BrandBook() {
  return (
    <div className="min-h-screen"
      style={{ background: "#0A0F1E", fontFamily: "'Inter', system-ui, sans-serif", color: "#E8EDF5" }}>

      {/* CAPA */}
      <section className="min-h-screen flex flex-col justify-between p-16 relative overflow-hidden">
        {/* Grade de fundo */}
        <svg className="absolute inset-0 w-full h-full opacity-5" viewBox="0 0 1280 900" preserveAspectRatio="xMidYMid slice">
          {Array.from({ length: 20 }).map((_, i) => (
            <line key={`v${i}`} x1={i * 68} y1="0" x2={i * 68} y2="900" stroke="#4A90D9" strokeWidth="0.5" />
          ))}
          {Array.from({ length: 14 }).map((_, i) => (
            <line key={`h${i}`} x1="0" y1={i * 68} x2="1280" y2={i * 68} stroke="#4A90D9" strokeWidth="0.5" />
          ))}
          {/* Nós nodais */}
          {[200, 400, 800, 1000].map((x) =>
            [180, 360, 540, 720].map((y) => (
              <circle key={`n${x}${y}`} cx={x} cy={y} r="2" fill="#4A90D9" opacity="0.6" />
            ))
          )}
        </svg>

        <div className="relative z-10">
          <p className="text-xs tracking-[0.4em] uppercase" style={{ color: "#4A90D9" }}>Manual de Identidade Visual</p>
        </div>

        <div className="relative z-10">
          {/* Logo grande na capa */}
          <svg width="480" height="120" viewBox="0 0 320 80" fill="none" className="mb-12">
            <circle cx="28" cy="40" r="4" fill="#4A90D9" />
            <circle cx="56" cy="16" r="3" fill="#7BB8F0" />
            <circle cx="56" cy="64" r="3" fill="#7BB8F0" />
            <circle cx="84" cy="40" r="4" fill="#4A90D9" />
            <line x1="28" y1="40" x2="56" y2="16" stroke="#4A90D9" strokeWidth="3" strokeLinecap="round" />
            <line x1="56" y1="16" x2="56" y2="64" stroke="#7BB8F0" strokeWidth="3" strokeLinecap="round" />
            <line x1="56" y1="64" x2="84" y2="40" stroke="#4A90D9" strokeWidth="3" strokeLinecap="round" />
            <line x1="28" y1="16" x2="28" y2="64" stroke="#4A90D9" strokeWidth="3" strokeLinecap="round" />
            <line x1="84" y1="16" x2="84" y2="64" stroke="#4A90D9" strokeWidth="3" strokeLinecap="round" />
            <circle cx="28" cy="16" r="3" fill="#7BB8F0" /><circle cx="28" cy="64" r="3" fill="#7BB8F0" />
            <circle cx="84" cy="16" r="3" fill="#7BB8F0" /><circle cx="84" cy="64" r="3" fill="#7BB8F0" />
            <circle cx="56" cy="40" r="36" stroke="#4A90D9" strokeWidth="1" strokeDasharray="4 6" opacity="0.3" fill="none" />
            <text x="108" y="32" fontFamily="'Inter', system-ui" fontSize="24" fontWeight="700" letterSpacing="3" fill="#E8EDF5">NEXUS</text>
            <text x="108" y="56" fontFamily="'Inter', system-ui" fontSize="11" fontWeight="400" letterSpacing="5" fill="#4A90D9">INTELLIGENCE</text>
            <line x1="108" y1="38" x2="220" y2="38" stroke="#4A90D9" strokeWidth="0.5" opacity="0.5" />
          </svg>
          <h1 className="text-6xl font-bold leading-none mb-4" style={{ letterSpacing: "-0.02em" }}>
            Brand<br />Guidelines
          </h1>
          <p style={{ color: "#6B7FA3" }} className="text-lg">Versão 1.0 — Janeiro 2025</p>
        </div>

        <div className="relative z-10 flex justify-between items-end">
          <p className="text-sm italic" style={{ color: "#4A5A78" }}>
            "Automação que devolve tempo para quem importa"
          </p>
          <p className="text-xs tracking-widest uppercase" style={{ color: "#2E3F5C" }}>nexusintelligence.com.br</p>
        </div>
      </section>

      <div style={{ height: "2px", background: "linear-gradient(90deg, #4A90D9, transparent)" }} />

      {/* SEÇÃO 1 — ESSÊNCIA DA MARCA */}
      <section className="py-20 px-16">
        <p className="text-xs tracking-[0.3em] uppercase mb-3" style={{ color: "#4A90D9" }}>01 — Essência</p>
        <h2 className="text-4xl font-bold mb-16" style={{ letterSpacing: "-0.02em" }}>A Alma da Marca</h2>

        <div className="grid grid-cols-3 gap-6 mb-16">
          {[
            {
              label: "Missão",
              content: "Eliminar o trabalho manual de empresas de semijoias, devolvendo tempo para os donos crescerem.",
              accent: "#4A90D9"
            },
            {
              label: "Visão",
              content: "Ser a infraestrutura operacional padrão do segmento de semijoias no Brasil.",
              accent: "#7BB8F0"
            },
            {
              label: "Promessa",
              content: "Se um humano está fazendo hoje, amanhã a plataforma faz — melhor, mais rápido, sem erro.",
              accent: "#F0C857"
            }
          ].map((item) => (
            <div key={item.label} className="p-8 rounded-2xl" style={{ background: "#0D1525", borderTop: `3px solid ${item.accent}` }}>
              <p className="text-xs tracking-[0.2em] uppercase mb-4" style={{ color: item.accent }}>{item.label}</p>
              <p className="text-base leading-relaxed" style={{ color: "#A8B8D8" }}>{item.content}</p>
            </div>
          ))}
        </div>

        {/* Arquétipos */}
        <div className="grid grid-cols-2 gap-6">
          {[
            {
              archetype: "O Sábio",
              sub: "Primário",
              desc: "Conhecimento superior, precisão, inteligência que guia. A marca sabe o que o cliente não sabe — e entrega isso como resultado.",
              keywords: ["Preciso", "Confiável", "Especialista", "Visionário"]
            },
            {
              archetype: "O Governante",
              sub: "Secundário",
              desc: "Ordem sobre o caos, controle total dos processos. Quem usa Nexus não precisa controlar nada manualmente — o sistema governa.",
              keywords: ["Controle", "Autoridade", "Liderança", "Resultados"]
            }
          ].map((a) => (
            <div key={a.archetype} className="p-8 rounded-2xl" style={{ background: "#0D1525", border: "1px solid rgba(74,144,217,0.15)" }}>
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-xl font-bold">{a.archetype}</h3>
                <span className="text-xs px-2 py-1 rounded" style={{ background: "rgba(74,144,217,0.1)", color: "#7BB8F0" }}>{a.sub}</span>
              </div>
              <p className="text-sm leading-relaxed mb-5" style={{ color: "#6B7FA3" }}>{a.desc}</p>
              <div className="flex flex-wrap gap-2">
                {a.keywords.map((k) => (
                  <span key={k} className="text-xs px-3 py-1 rounded-full" style={{ background: "rgba(74,144,217,0.08)", color: "#4A90D9", border: "1px solid rgba(74,144,217,0.2)" }}>
                    {k}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <div style={{ height: "1px", background: "rgba(74,144,217,0.1)", margin: "0 4rem" }} />

      {/* SEÇÃO 2 — LOGOTIPO */}
      <section className="py-20 px-16">
        <p className="text-xs tracking-[0.3em] uppercase mb-3" style={{ color: "#4A90D9" }}>02 — Logotipo</p>
        <h2 className="text-4xl font-bold mb-16" style={{ letterSpacing: "-0.02em" }}>O Símbolo e o Nome</h2>

        <div className="grid grid-cols-2 gap-12 mb-12">
          <div className="p-12 rounded-2xl flex items-center justify-center" style={{ background: "#0D1525" }}>
            <svg width="300" height="80" viewBox="0 0 320 80" fill="none">
              <circle cx="28" cy="40" r="4" fill="#4A90D9" /><circle cx="56" cy="16" r="3" fill="#7BB8F0" />
              <circle cx="56" cy="64" r="3" fill="#7BB8F0" /><circle cx="84" cy="40" r="4" fill="#4A90D9" />
              <line x1="28" y1="40" x2="56" y2="16" stroke="#4A90D9" strokeWidth="3" strokeLinecap="round" />
              <line x1="56" y1="16" x2="56" y2="64" stroke="#7BB8F0" strokeWidth="3" strokeLinecap="round" />
              <line x1="56" y1="64" x2="84" y2="40" stroke="#4A90D9" strokeWidth="3" strokeLinecap="round" />
              <line x1="28" y1="16" x2="28" y2="64" stroke="#4A90D9" strokeWidth="3" strokeLinecap="round" />
              <line x1="84" y1="16" x2="84" y2="64" stroke="#4A90D9" strokeWidth="3" strokeLinecap="round" />
              <circle cx="28" cy="16" r="3" fill="#7BB8F0" /><circle cx="28" cy="64" r="3" fill="#7BB8F0" />
              <circle cx="84" cy="16" r="3" fill="#7BB8F0" /><circle cx="84" cy="64" r="3" fill="#7BB8F0" />
              <circle cx="56" cy="40" r="36" stroke="#4A90D9" strokeWidth="1" strokeDasharray="4 6" opacity="0.3" fill="none" />
              <text x="108" y="32" fontFamily="'Inter', system-ui" fontSize="24" fontWeight="700" letterSpacing="3" fill="#E8EDF5">NEXUS</text>
              <text x="108" y="56" fontFamily="'Inter', system-ui" fontSize="11" fontWeight="400" letterSpacing="5" fill="#4A90D9">INTELLIGENCE</text>
              <line x1="108" y1="38" x2="220" y2="38" stroke="#4A90D9" strokeWidth="0.5" opacity="0.5" />
            </svg>
          </div>
          <div className="flex flex-col justify-center gap-6">
            <div>
              <p className="text-xs tracking-[0.2em] uppercase mb-2" style={{ color: "#4A90D9" }}>Área de Proteção</p>
              <p className="text-sm leading-relaxed" style={{ color: "#6B7FA3" }}>
                Mantenha um espaço equivalente à altura da letra "N" do símbolo em todos os lados do logotipo. Nunca posicione outros elementos dentro dessa área.
              </p>
            </div>
            <div>
              <p className="text-xs tracking-[0.2em] uppercase mb-2" style={{ color: "#4A90D9" }}>Tamanho Mínimo</p>
              <p className="text-sm leading-relaxed" style={{ color: "#6B7FA3" }}>
                Digital: 120px de largura. Impresso: 30mm. Abaixo desses tamanhos, use apenas o símbolo isolado.
              </p>
            </div>
            <div>
              <p className="text-xs tracking-[0.2em] uppercase mb-2" style={{ color: "#EF4444" }}>Nunca fazer:</p>
              <div className="space-y-2">
                {[
                  "Distorcer ou rotacionar o logotipo",
                  "Alterar as cores para fora da paleta aprovada",
                  "Adicionar sombras, contornos ou efeitos",
                  "Colocar sobre fundos com baixo contraste",
                  "Usar versões desatualizadas ou não aprovadas"
                ].map((rule) => (
                  <p key={rule} className="text-xs flex items-center gap-2" style={{ color: "#6B7FA3" }}>
                    <span style={{ color: "#EF4444" }}>✕</span> {rule}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div style={{ height: "1px", background: "rgba(74,144,217,0.1)", margin: "0 4rem" }} />

      {/* SEÇÃO 3 — APLICAÇÕES */}
      <section className="py-20 px-16">
        <p className="text-xs tracking-[0.3em] uppercase mb-3" style={{ color: "#4A90D9" }}>03 — Aplicações</p>
        <h2 className="text-4xl font-bold mb-16" style={{ letterSpacing: "-0.02em" }}>A Marca em Contexto</h2>

        <div className="grid grid-cols-3 gap-6 mb-8">
          {/* WhatsApp */}
          <div className="rounded-2xl overflow-hidden" style={{ background: "#0D1525", border: "1px solid rgba(74,144,217,0.1)" }}>
            <div className="p-4 flex items-center gap-3" style={{ borderBottom: "1px solid rgba(74,144,217,0.1)" }}>
              <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: "#1A3A6B" }}>
                <svg width="20" height="20" viewBox="0 0 112 80" fill="none">
                  <circle cx="28" cy="40" r="5" fill="#4A90D9" />
                  <circle cx="56" cy="16" r="4" fill="#7BB8F0" /><circle cx="56" cy="64" r="4" fill="#7BB8F0" />
                  <circle cx="84" cy="40" r="5" fill="#4A90D9" />
                  <line x1="28" y1="40" x2="56" y2="16" stroke="#4A90D9" strokeWidth="4" strokeLinecap="round" />
                  <line x1="56" y1="16" x2="56" y2="64" stroke="#7BB8F0" strokeWidth="4" strokeLinecap="round" />
                  <line x1="56" y1="64" x2="84" y2="40" stroke="#4A90D9" strokeWidth="4" strokeLinecap="round" />
                  <line x1="28" y1="16" x2="28" y2="64" stroke="#4A90D9" strokeWidth="4" strokeLinecap="round" />
                  <line x1="84" y1="16" x2="84" y2="64" stroke="#4A90D9" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </div>
              <div>
                <p className="text-xs font-semibold" style={{ color: "#E8EDF5" }}>Amanda · Nexus</p>
                <p className="text-xs" style={{ color: "#10B981" }}>online</p>
              </div>
            </div>
            <div className="p-4 space-y-3">
              <div className="ml-4 p-3 rounded-xl rounded-tl-sm text-xs leading-relaxed max-w-xs" style={{ background: "#1E2A45", color: "#A8B8D8" }}>
                Olá! Sou a Amanda da Nexus Intelligence. Sua maleta #247 foi confirmada. Rastreamento ativo. 📦
              </div>
              <div className="mr-4 p-3 rounded-xl rounded-tr-sm text-xs text-right ml-auto max-w-xs" style={{ background: "#1A3A6B", color: "#E8EDF5" }}>
                Perfeito! Quantas peças foram?
              </div>
            </div>
            <p className="text-xs text-center pb-3" style={{ color: "#2E3F5C" }}>Atendimento via WhatsApp</p>
          </div>

          {/* App Card */}
          <div className="rounded-2xl overflow-hidden" style={{ background: "#0D1525", border: "1px solid rgba(74,144,217,0.1)" }}>
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <svg width="80" height="22" viewBox="0 0 320 80" fill="none">
                  <circle cx="28" cy="40" r="4" fill="#4A90D9" /><circle cx="56" cy="16" r="3" fill="#7BB8F0" />
                  <circle cx="56" cy="64" r="3" fill="#7BB8F0" /><circle cx="84" cy="40" r="4" fill="#4A90D9" />
                  <line x1="28" y1="40" x2="56" y2="16" stroke="#4A90D9" strokeWidth="3" strokeLinecap="round" />
                  <line x1="56" y1="16" x2="56" y2="64" stroke="#7BB8F0" strokeWidth="3" strokeLinecap="round" />
                  <line x1="56" y1="64" x2="84" y2="40" stroke="#4A90D9" strokeWidth="3" strokeLinecap="round" />
                  <line x1="28" y1="16" x2="28" y2="64" stroke="#4A90D9" strokeWidth="3" strokeLinecap="round" />
                  <line x1="84" y1="16" x2="84" y2="64" stroke="#4A90D9" strokeWidth="3" strokeLinecap="round" />
                  <text x="96" y="48" fontFamily="'Inter', system-ui" fontSize="32" fontWeight="700" letterSpacing="2" fill="#E8EDF5">NEXUS</text>
                </svg>
                <p className="text-xs" style={{ color: "#4A5A78" }}>Dashboard</p>
              </div>
              {[
                { label: "Revendedoras ativas", value: "87", up: true },
                { label: "Faturamento mês", value: "R$ 142.840", up: true },
                { label: "Inadimplentes", value: "3", up: false },
              ].map((m) => (
                <div key={m.label} className="flex items-center justify-between py-3" style={{ borderBottom: "1px solid rgba(30,42,69,0.8)" }}>
                  <p className="text-xs" style={{ color: "#6B7FA3" }}>{m.label}</p>
                  <p className="text-sm font-semibold" style={{ color: m.up ? "#10B981" : "#EF4444" }}>{m.value}</p>
                </div>
              ))}
            </div>
            <p className="text-xs text-center pb-3" style={{ color: "#2E3F5C" }}>Interface da plataforma</p>
          </div>

          {/* Cartão / papel */}
          <div className="rounded-2xl overflow-hidden" style={{ background: "#0D1525", border: "1px solid rgba(74,144,217,0.1)" }}>
            <div className="p-6">
              <div className="rounded-xl p-6 mb-4" style={{ background: "linear-gradient(135deg, #1A3A6B 0%, #0D1525 100%)", border: "1px solid rgba(74,144,217,0.2)", aspectRatio: "1.6" }}>
                <div className="flex flex-col justify-between h-full">
                  <svg width="70" height="18" viewBox="0 0 320 80" fill="none">
                    <circle cx="28" cy="40" r="4" fill="#4A90D9" /><circle cx="56" cy="16" r="3" fill="#7BB8F0" />
                    <circle cx="56" cy="64" r="3" fill="#7BB8F0" /><circle cx="84" cy="40" r="4" fill="#4A90D9" />
                    <line x1="28" y1="40" x2="56" y2="16" stroke="#4A90D9" strokeWidth="3" strokeLinecap="round" />
                    <line x1="56" y1="16" x2="56" y2="64" stroke="#7BB8F0" strokeWidth="3" strokeLinecap="round" />
                    <line x1="56" y1="64" x2="84" y2="40" stroke="#4A90D9" strokeWidth="3" strokeLinecap="round" />
                    <line x1="28" y1="16" x2="28" y2="64" stroke="#4A90D9" strokeWidth="3" strokeLinecap="round" />
                    <line x1="84" y1="16" x2="84" y2="64" stroke="#4A90D9" strokeWidth="3" strokeLinecap="round" />
                    <text x="96" y="48" fontFamily="'Inter', system-ui" fontSize="30" fontWeight="700" letterSpacing="2" fill="#E8EDF5">NEXUS</text>
                  </svg>
                  <div>
                    <p className="text-xs font-medium" style={{ color: "#E8EDF5" }}>Ana Silva</p>
                    <p className="text-xs" style={{ color: "#4A90D9" }}>Fundadora & CEO</p>
                  </div>
                </div>
              </div>
              <p className="text-xs" style={{ color: "#4A5A78" }}>ana@nexusintelligence.com.br</p>
            </div>
            <p className="text-xs text-center pb-3" style={{ color: "#2E3F5C" }}>Cartão de visita digital</p>
          </div>
        </div>
      </section>

      <div style={{ height: "1px", background: "rgba(74,144,217,0.1)", margin: "0 4rem" }} />

      {/* SEÇÃO 4 — TOM DE VOZ & MENSAGENS */}
      <section className="py-20 px-16">
        <p className="text-xs tracking-[0.3em] uppercase mb-3" style={{ color: "#4A90D9" }}>04 — Mensagem</p>
        <h2 className="text-4xl font-bold mb-16" style={{ letterSpacing: "-0.02em" }}>O Que Dizemos e Como Dizemos</h2>

        {/* Taglines principais */}
        <div className="mb-12 space-y-4">
          {[
            { line: "Automação que devolve tempo para quem importa.", type: "Tagline principal" },
            { line: "Se um humano está fazendo isso hoje, amanhã a plataforma faz.", type: "Manifesto" },
            { line: "Zero toque humano. 100% resultado.", type: "Slogan de produto" },
            { line: "21 módulos. Um sistema. Nenhuma intervenção.", type: "Proposta de valor" },
          ].map((item) => (
            <div key={item.type} className="flex items-baseline gap-8 p-6 rounded-xl" style={{ background: "#0D1525" }}>
              <p className="text-xs w-36 flex-shrink-0 tracking-[0.15em] uppercase" style={{ color: "#4A5A78" }}>{item.type}</p>
              <p className="text-lg font-medium" style={{ color: "#E8EDF5" }}>{item.line}</p>
            </div>
          ))}
        </div>

        {/* Personalidade da marca */}
        <div className="grid grid-cols-4 gap-4">
          {[
            { trait: "Precisa", opp: "Não vaga", desc: "Cada mensagem tem um dado, um resultado ou uma ação específica." },
            { trait: "Direta", opp: "Não prolíxa", desc: "Uma frase quando cabem dez. O cliente lê e entende em 3 segundos." },
            { trait: "Empoderada", opp: "Não arrogante", desc: "Fala de superioridade pelos resultados, nunca pela tecnologia." },
            { trait: "Humana", opp: "Não robótica", desc: "A IA fala como pessoa. Nunca como log de sistema." },
          ].map((p) => (
            <div key={p.trait} className="p-6 rounded-xl" style={{ background: "#0D1525", border: "1px solid rgba(74,144,217,0.1)" }}>
              <p className="text-base font-bold mb-1" style={{ color: "#E8EDF5" }}>{p.trait}</p>
              <p className="text-xs mb-3" style={{ color: "#EF4444" }}>— {p.opp}</p>
              <p className="text-xs leading-relaxed" style={{ color: "#6B7FA3" }}>{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* RODAPÉ */}
      <section className="py-12 px-16 flex items-center justify-between" style={{ borderTop: "1px solid rgba(74,144,217,0.1)" }}>
        <svg width="100" height="26" viewBox="0 0 320 80" fill="none">
          <circle cx="28" cy="40" r="4" fill="#4A90D9" />
          <circle cx="56" cy="16" r="3" fill="#7BB8F0" /><circle cx="56" cy="64" r="3" fill="#7BB8F0" />
          <circle cx="84" cy="40" r="4" fill="#4A90D9" />
          <line x1="28" y1="40" x2="56" y2="16" stroke="#4A90D9" strokeWidth="3" strokeLinecap="round" />
          <line x1="56" y1="16" x2="56" y2="64" stroke="#7BB8F0" strokeWidth="3" strokeLinecap="round" />
          <line x1="56" y1="64" x2="84" y2="40" stroke="#4A90D9" strokeWidth="3" strokeLinecap="round" />
          <line x1="28" y1="16" x2="28" y2="64" stroke="#4A90D9" strokeWidth="3" strokeLinecap="round" />
          <line x1="84" y1="16" x2="84" y2="64" stroke="#4A90D9" strokeWidth="3" strokeLinecap="round" />
          <text x="96" y="48" fontFamily="'Inter', system-ui" fontSize="30" fontWeight="700" letterSpacing="2" fill="#E8EDF5">NEXUS</text>
        </svg>
        <p className="text-xs tracking-widest uppercase" style={{ color: "#2E3F5C" }}>Brand Guidelines v1.0 — Confidencial</p>
      </section>
    </div>
  );
}
