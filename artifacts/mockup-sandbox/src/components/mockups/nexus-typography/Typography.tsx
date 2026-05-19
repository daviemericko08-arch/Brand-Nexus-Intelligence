export function Typography() {
  return (
    <div className="min-h-screen py-16 px-12"
      style={{ background: "#0A0F1E", fontFamily: "'Inter', system-ui, sans-serif" }}>
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="mb-16">
          <p className="text-xs tracking-[0.3em] uppercase mb-2" style={{ color: "#4A90D9" }}>
            Nexus Intelligence — Sistema Tipográfico
          </p>
          <h1 className="text-3xl font-light tracking-wide mb-4" style={{ color: "#E8EDF5" }}>
            Tipografia
          </h1>
          <p className="text-sm leading-relaxed max-w-xl" style={{ color: "#6B7FA3" }}>
            Duas fontes trabalham juntas para comunicar precisão e autoridade. Inter para a interface funcional; uma fonte de display para impacto nos títulos.
          </p>
        </div>

        {/* Fonte Principal — Inter */}
        <div className="mb-16 p-10 rounded-2xl" style={{ background: "#0D1525", border: "1px solid rgba(74,144,217,0.15)" }}>
          <div className="flex items-start justify-between mb-8">
            <div>
              <p className="text-xs tracking-[0.2em] uppercase mb-1" style={{ color: "#4A90D9" }}>Fonte Principal</p>
              <h2 className="text-4xl font-bold tracking-tight" style={{ color: "#E8EDF5" }}>Inter</h2>
              <p className="text-sm mt-2" style={{ color: "#6B7FA3" }}>Interface, corpo de texto, dados, formulários</p>
            </div>
            <div className="text-right">
              <p className="text-xs" style={{ color: "#4A5A78" }}>Google Fonts — Gratuita</p>
              <p className="text-xs mt-1" style={{ color: "#4A5A78" }}>Variable font — pesos 100–900</p>
            </div>
          </div>

          {/* Espécimen */}
          <div className="space-y-6">
            <div className="pb-6" style={{ borderBottom: "1px solid rgba(74,144,217,0.1)" }}>
              <p className="text-xs mb-3" style={{ color: "#4A5A78" }}>A B C D E F G H I J K L M N O P Q R S T U V W X Y Z</p>
              <p className="text-xs mb-3" style={{ color: "#4A5A78" }}>a b c d e f g h i j k l m n o p q r s t u v w x y z</p>
              <p className="text-xs" style={{ color: "#4A5A78" }}>0 1 2 3 4 5 6 7 8 9 . , ; : ! ? @ # % R$</p>
            </div>

            {/* Escalas */}
            {[
              { weight: "700", label: "Bold — Títulos, CTAs", size: "text-4xl", sample: "Automatize. Cresça. Domine." },
              { weight: "600", label: "SemiBold — Subtítulos, cards", size: "text-2xl", sample: "Plataforma completa para semijoias" },
              { weight: "500", label: "Medium — Labels, botões", size: "text-lg", sample: "Atendimento zero toque humano" },
              { weight: "400", label: "Regular — Corpo de texto", size: "text-base", sample: "A Nexus Intelligence elimina o trabalho manual da sua operação, devolvendo tempo para quem importa." },
              { weight: "300", label: "Light — Captions, metadados", size: "text-sm", sample: "93% de margem operacional · R$ 2.830/cliente/mês · 21 módulos integrados" },
            ].map(({ weight, label, size, sample }) => (
              <div key={weight} className="flex items-baseline gap-6">
                <div className="w-36 flex-shrink-0">
                  <p className="text-xs" style={{ color: "#4A5A78" }}>Inter {weight}</p>
                  <p className="text-xs" style={{ color: "#2E3F5C" }}>{label}</p>
                </div>
                <p className={`${size} flex-1`}
                  style={{ color: "#E8EDF5", fontWeight: weight, lineHeight: "1.4" }}>
                  {sample}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Fonte Display — para títulos grandes */}
        <div className="mb-16 p-10 rounded-2xl" style={{ background: "#0D1525", border: "1px solid rgba(74,144,217,0.15)" }}>
          <div className="flex items-start justify-between mb-8">
            <div>
              <p className="text-xs tracking-[0.2em] uppercase mb-1" style={{ color: "#4A90D9" }}>Fonte Display</p>
              <h2 className="text-4xl font-bold tracking-tight" style={{ color: "#E8EDF5", letterSpacing: "0.05em" }}>
                DM Sans
              </h2>
              <p className="text-sm mt-2" style={{ color: "#6B7FA3" }}>Títulos principais, hero sections, momentos de impacto</p>
            </div>
            <div className="text-right">
              <p className="text-xs" style={{ color: "#4A5A78" }}>Google Fonts — Gratuita</p>
              <p className="text-xs mt-1" style={{ color: "#4A5A78" }}>Pesos 300–800</p>
            </div>
          </div>

          <div className="space-y-8">
            <div style={{ borderBottom: "1px solid rgba(74,144,217,0.1)", paddingBottom: "2rem" }}>
              <p className="text-7xl font-bold leading-none" style={{ color: "#E8EDF5", fontFamily: "system-ui", letterSpacing: "-0.02em" }}>
                Zero
              </p>
              <p className="text-7xl font-bold leading-none" style={{ color: "#4A90D9", fontFamily: "system-ui", letterSpacing: "-0.02em" }}>
                Toque.
              </p>
            </div>

            <div>
              <p className="text-3xl font-semibold leading-tight mb-2" style={{ color: "#E8EDF5", letterSpacing: "-0.01em" }}>
                Se um humano está fazendo isso hoje,
              </p>
              <p className="text-3xl font-semibold leading-tight" style={{ color: "#4A90D9", letterSpacing: "-0.01em" }}>
                amanhã a plataforma faz.
              </p>
            </div>
          </div>
        </div>

        {/* Hierarquia do sistema */}
        <div className="mb-16 p-10 rounded-2xl" style={{ background: "#0D1525", border: "1px solid rgba(74,144,217,0.15)" }}>
          <p className="text-xs tracking-[0.25em] uppercase mb-8" style={{ color: "#4A90D9" }}>
            Hierarquia Tipográfica
          </p>
          <div className="space-y-5">
            {[
              { tag: "H1", size: "48px", weight: "700", lh: "1.15", ls: "-0.02em", usage: "Título de página, hero section" },
              { tag: "H2", size: "36px", weight: "700", lh: "1.2", ls: "-0.01em", usage: "Seções principais, seção de módulos" },
              { tag: "H3", size: "24px", weight: "600", lh: "1.3", ls: "0", usage: "Cards, subtítulos, grupos" },
              { tag: "H4", size: "18px", weight: "600", lh: "1.4", ls: "0", usage: "Labels de seção, títulos de drawer" },
              { tag: "Body", size: "16px", weight: "400", lh: "1.6", ls: "0", usage: "Texto corrido, descrições" },
              { tag: "Small", size: "14px", weight: "400", lh: "1.5", ls: "0", usage: "Metadados, timestamps, labels" },
              { tag: "Micro", size: "11px", weight: "500", lh: "1.4", ls: "0.08em", usage: "Tags, badges, upper-case labels" },
            ].map((item) => (
              <div key={item.tag} className="flex items-center gap-6 py-3"
                style={{ borderBottom: "1px solid rgba(30,42,69,0.8)" }}>
                <div className="w-14 flex-shrink-0">
                  <code className="text-xs px-2 py-1 rounded" style={{ background: "rgba(74,144,217,0.1)", color: "#7BB8F0" }}>
                    {item.tag}
                  </code>
                </div>
                <div className="w-20 flex-shrink-0">
                  <p className="text-xs font-mono" style={{ color: "#4A90D9" }}>{item.size}</p>
                </div>
                <div className="w-16 flex-shrink-0">
                  <p className="text-xs font-mono" style={{ color: "#4A5A78" }}>{item.weight}</p>
                </div>
                <div className="w-16 flex-shrink-0">
                  <p className="text-xs font-mono" style={{ color: "#4A5A78" }}>LH {item.lh}</p>
                </div>
                <div className="flex-1">
                  <p className="text-xs" style={{ color: "#6B7FA3" }}>{item.usage}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tom de voz */}
        <div className="p-10 rounded-2xl" style={{ background: "#0D1525", border: "1px solid rgba(74,144,217,0.15)" }}>
          <p className="text-xs tracking-[0.25em] uppercase mb-6" style={{ color: "#4A90D9" }}>Tom de Voz</p>
          <div className="grid grid-cols-2 gap-8">
            <div>
              <p className="text-sm font-semibold mb-4" style={{ color: "#10B981" }}>Use:</p>
              <div className="space-y-3">
                {[
                  "Direto: \"Sua maleta foi gerada. Rastreie aqui.\"",
                  "Afirmativo: \"Pagamento confirmado. Comissão calculada.\"",
                  "Preciso: \"D+5: lembrete enviado. D+10: segundo contato.\"",
                  "Humano: \"Boa semana, Ana. Suas revendedoras estão ativas.\"",
                ].map((t) => (
                  <p key={t} className="text-xs p-3 rounded-lg" style={{ background: "rgba(16,185,129,0.06)", color: "#A8B8D8", borderLeft: "2px solid #10B981" }}>
                    {t}
                  </p>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold mb-4" style={{ color: "#EF4444" }}>Evite:</p>
              <div className="space-y-3">
                {[
                  "Técnico demais: \"Webhook triggered via n8n node\"",
                  "Genérico: \"Processo executado com sucesso\"",
                  "Frio: \"Operação ID #12847 concluída às 14:23:07\"",
                  "Empolgado: \"Incrível!! Você arrasou hoje!! 🎉🎉🎉\"",
                ].map((t) => (
                  <p key={t} className="text-xs p-3 rounded-lg" style={{ background: "rgba(239,68,68,0.06)", color: "#A8B8D8", borderLeft: "2px solid #EF4444" }}>
                    {t}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
