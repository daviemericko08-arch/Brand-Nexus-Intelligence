export function Colors() {
  const palette = [
    {
      group: "Cor Primária",
      description: "Azul Nexus — Inteligência, Confiança, Precisão",
      colors: [
        { name: "Nexus Deep", hex: "#0A0F1E", rgb: "10, 15, 30", usage: "Background principal, fundos escuros" },
        { name: "Nexus Dark", hex: "#0D1525", rgb: "13, 21, 37", usage: "Cards, painéis, containers" },
        { name: "Nexus Blue", hex: "#1A3A6B", rgb: "26, 58, 107", usage: "Ações secundárias, hovers" },
        { name: "Nexus Core", hex: "#2B5FA6", rgb: "43, 95, 166", usage: "Ícones, destaques médios" },
        { name: "Nexus Electric", hex: "#4A90D9", rgb: "74, 144, 217", usage: "CTA principal, links ativos, accent" },
        { name: "Nexus Sky", hex: "#7BB8F0", rgb: "123, 184, 240", usage: "Estados hover, nós do símbolo" },
        { name: "Nexus Mist", hex: "#B8D8F8", rgb: "184, 216, 248", usage: "Backgrounds sutis, badges" },
      ],
    },
    {
      group: "Cor de Prosperidade",
      description: "Dourado Âmbar — Crescimento, Valor, Resultado",
      colors: [
        { name: "Amber Deep", hex: "#7A4A00", rgb: "122, 74, 0", usage: "Texto em fundo âmbar claro" },
        { name: "Amber Rich", hex: "#B87333", rgb: "184, 115, 51", usage: "Ícones de conquistas, rankings" },
        { name: "Amber Core", hex: "#D4A843", rgb: "212, 168, 67", usage: "Badges premium, nível ouro" },
        { name: "Amber Glow", hex: "#F0C857", rgb: "240, 200, 87", usage: "Destaques de sucesso, métricas positivas" },
        { name: "Amber Light", hex: "#FAE5A0", rgb: "250, 229, 160", usage: "Backgrounds de status positivo" },
      ],
    },
    {
      group: "Neutros do Sistema",
      description: "Escala de cinzas azulados — Interface, Texto, Estrutura",
      colors: [
        { name: "Ink Deep", hex: "#0A0F1E", rgb: "10, 15, 30", usage: "Texto principal, títulos" },
        { name: "Slate Dark", hex: "#1E2A45", rgb: "30, 42, 69", usage: "Bordas, divisores escuros" },
        { name: "Slate Mid", hex: "#2E3F5C", rgb: "46, 63, 92", usage: "Placeholder, ícones inativos" },
        { name: "Steel", hex: "#4A5A78", rgb: "74, 90, 120", usage: "Texto secundário" },
        { name: "Muted", hex: "#6B7FA3", rgb: "107, 127, 163", usage: "Labels, captions, descrições" },
        { name: "Soft", hex: "#A8B8D8", rgb: "168, 184, 216", usage: "Bordas sutis, separadores" },
        { name: "Ghost", hex: "#D4DCF0", rgb: "212, 220, 240", usage: "Backgrounds de input, hover claro" },
        { name: "Cloud", hex: "#E8EDF5", rgb: "232, 237, 245", usage: "Texto em fundo escuro, ícones claros" },
        { name: "Pure", hex: "#F5F7FD", rgb: "245, 247, 253", usage: "Background claro, modo dia" },
      ],
    },
    {
      group: "Cores Semânticas",
      description: "Status, alertas e feedbacks do sistema",
      colors: [
        { name: "Success", hex: "#10B981", rgb: "16, 185, 129", usage: "Aprovação, pagamento confirmado, ativo" },
        { name: "Warning", hex: "#F59E0B", rgb: "245, 158, 11", usage: "Análise manual, atenção necessária" },
        { name: "Error", hex: "#EF4444", rgb: "239, 68, 68", usage: "Reprovação, erro, inadimplência" },
        { name: "Info", hex: "#4A90D9", rgb: "74, 144, 217", usage: "Informação, notificação, novidade" },
      ],
    },
  ];

  return (
    <div className="min-h-screen py-16 px-12"
      style={{ background: "#0A0F1E", fontFamily: "'Inter', system-ui, sans-serif" }}>

      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <p className="text-xs tracking-[0.3em] uppercase mb-2" style={{ color: "#4A90D9" }}>
            Nexus Intelligence — Sistema de Cores
          </p>
          <h1 className="text-3xl font-light tracking-wide mb-4" style={{ color: "#E8EDF5" }}>
            Paleta de Cores
          </h1>
          <p className="text-sm leading-relaxed max-w-xl" style={{ color: "#6B7FA3" }}>
            Cada cor foi escolhida para comunicar um estado emocional específico. O azul profundo transmite inteligência e confiança; o âmbar dourado representa a prosperidade que a plataforma entrega.
          </p>
        </div>

        {/* Paleta principal — grandes swatches */}
        <div className="mb-16">
          <div className="flex gap-1 h-20 rounded-xl overflow-hidden">
            <div className="flex-1" style={{ background: "#4A90D9" }} title="Nexus Electric — Principal" />
            <div className="flex-1" style={{ background: "#2B5FA6" }} />
            <div className="flex-1" style={{ background: "#1A3A6B" }} />
            <div className="flex-1" style={{ background: "#0D1525" }} />
            <div className="w-2 bg-transparent" />
            <div className="flex-1" style={{ background: "#F0C857" }} />
            <div className="flex-1" style={{ background: "#D4A843" }} />
            <div className="flex-1" style={{ background: "#B87333" }} />
            <div className="w-2 bg-transparent" />
            <div className="flex-1" style={{ background: "#6B7FA3" }} />
            <div className="flex-1" style={{ background: "#A8B8D8" }} />
            <div className="flex-1" style={{ background: "#E8EDF5" }} />
          </div>
          <div className="flex mt-3">
            <div className="flex-1">
              <p className="text-xs" style={{ color: "#4A90D9" }}>Azul Nexus</p>
              <p className="text-xs" style={{ color: "#6B7FA3" }}>Primária</p>
            </div>
            <div className="flex-1 text-center">
              <p className="text-xs" style={{ color: "#F0C857" }}>Âmbar Dourado</p>
              <p className="text-xs" style={{ color: "#6B7FA3" }}>Prosperidade</p>
            </div>
            <div className="flex-1 text-right">
              <p className="text-xs" style={{ color: "#A8B8D8" }}>Neutros Azulados</p>
              <p className="text-xs" style={{ color: "#6B7FA3" }}>Estrutura</p>
            </div>
          </div>
        </div>

        {/* Grupos de cores */}
        {palette.map((group) => (
          <div key={group.group} className="mb-14">
            <div className="mb-6">
              <h2 className="text-base font-semibold tracking-wide mb-1" style={{ color: "#E8EDF5" }}>
                {group.group}
              </h2>
              <p className="text-xs" style={{ color: "#6B7FA3" }}>{group.description}</p>
            </div>
            <div className="grid gap-3">
              {group.colors.map((color) => (
                <div key={color.hex} className="flex items-center gap-5 p-4 rounded-xl"
                  style={{ background: "#0D1525", border: "1px solid rgba(74,144,217,0.08)" }}>
                  <div className="w-14 h-14 rounded-lg flex-shrink-0 shadow-lg"
                    style={{ background: color.hex, border: "1px solid rgba(255,255,255,0.06)" }} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline gap-3 mb-1">
                      <p className="text-sm font-medium" style={{ color: "#E8EDF5" }}>{color.name}</p>
                      <code className="text-xs px-2 py-0.5 rounded" style={{ background: "rgba(74,144,217,0.12)", color: "#7BB8F0" }}>
                        {color.hex}
                      </code>
                      <code className="text-xs" style={{ color: "#4A5A78" }}>
                        RGB {color.rgb}
                      </code>
                    </div>
                    <p className="text-xs" style={{ color: "#6B7FA3" }}>{color.usage}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Regras de uso */}
        <div className="p-10 rounded-2xl" style={{ background: "#0D1525", border: "1px solid rgba(74,144,217,0.15)" }}>
          <p className="text-xs tracking-[0.25em] uppercase mb-6" style={{ color: "#4A90D9" }}>Regras de Aplicação</p>
          <div className="grid grid-cols-2 gap-8">
            <div>
              <p className="text-sm font-medium mb-3" style={{ color: "#E8EDF5" }}>Combinações Aprovadas</p>
              <div className="space-y-2">
                {[
                  { bg: "#0A0F1E", fg: "#E8EDF5", accent: "#4A90D9", label: "Escuro + Texto + Electric" },
                  { bg: "#F5F7FD", fg: "#0A0F1E", accent: "#1A3A6B", label: "Claro + Tinta + Deep Blue" },
                  { bg: "#1A3A6B", fg: "#E8EDF5", accent: "#F0C857", label: "Mid Blue + Texto + Âmbar" },
                ].map((combo) => (
                  <div key={combo.label} className="flex items-center gap-3 p-3 rounded-lg"
                    style={{ background: combo.bg, border: "1px solid rgba(255,255,255,0.06)" }}>
                    <div className="w-4 h-4 rounded-full" style={{ background: combo.accent }} />
                    <p className="text-xs" style={{ color: combo.fg }}>{combo.label}</p>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm font-medium mb-3" style={{ color: "#E8EDF5" }}>Proporção de Uso</p>
              <div className="space-y-3">
                {[
                  { label: "Fundo escuro (Deep/Dark)", pct: 60, color: "#1A3A6B" },
                  { label: "Azul elétrico (accent/CTA)", pct: 25, color: "#4A90D9" },
                  { label: "Âmbar (destaques positivos)", pct: 10, color: "#F0C857" },
                  { label: "Neutros claros (texto)", pct: 5, color: "#A8B8D8" },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="flex justify-between mb-1">
                      <p className="text-xs" style={{ color: "#6B7FA3" }}>{item.label}</p>
                      <p className="text-xs font-medium" style={{ color: item.color }}>{item.pct}%</p>
                    </div>
                    <div className="h-1.5 rounded-full" style={{ background: "#1E2A45" }}>
                      <div className="h-full rounded-full" style={{ width: `${item.pct}%`, background: item.color }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
