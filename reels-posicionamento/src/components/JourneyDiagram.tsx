import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { THEME } from "../theme";

type Node = { label: string; sub?: string; accent?: boolean };

const NODES: Node[] = [
  { label: "Início", sub: "Call de alinhamento · 30 min · gratuita" },
  { label: "Diagnóstico Rápido", sub: "Mapeamos sua operação em tempo real" },
  { label: "Mapa de Vazamento", sub: "Onde você perde dinheiro hoje" },
  { label: "Análise do Funil", sub: "Tráfego → Lead → Atendimento → Venda" },
  { label: "Proposta Personalizada", sub: "Sob medida para o seu negócio", accent: true },
  { label: "Implantação · 129 Agentes", sub: "CRM · Tráfego · Tracking · Follow-up" },
  { label: "Operação 24/7", sub: "Agentes operam · você acompanha" },
  { label: "Receita Previsível", sub: "Mais vendas · menos esforço" },
];

export const JourneyDiagram: React.FC<{ startDelay?: number; width?: number }> = ({
  startDelay = 0,
  width = 900,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10, width }}>
      {NODES.map((n, i) => {
        const d = startDelay + i * 4;
        const s = spring({ frame: frame - d, fps, config: { stiffness: 140, damping: 16 } });
        const y = interpolate(s, [0, 1], [30, 0]);
        const op = interpolate(s, [0, 1], [0, 1]);
        const bg = n.accent ? `${THEME.accent}33` : "#F5EFE615";
        const border = n.accent ? THEME.accent : `${THEME.text}33`;
        const labelColor = n.accent ? THEME.accent : THEME.text;
        return (
          <React.Fragment key={i}>
            <div
              style={{
                width: "100%",
                background: bg,
                border: `3px solid ${border}`,
                borderRadius: 18,
                padding: "14px 24px",
                opacity: op,
                transform: `translateY(${y}px)`,
                textAlign: "center",
                fontFamily: "Inter, sans-serif",
              }}
            >
              <div style={{ fontSize: 38, fontWeight: 900, color: labelColor, letterSpacing: -0.5, lineHeight: 1.05 }}>
                {n.label}
              </div>
              {n.sub && (
                <div style={{ fontSize: 20, fontWeight: 500, color: THEME.textMuted, marginTop: 4 }}>
                  {n.sub}
                </div>
              )}
            </div>
            {i < NODES.length - 1 && (
              <div
                style={{
                  width: 0,
                  height: 14,
                  borderLeft: `3px solid ${THEME.accent}`,
                  opacity: op,
                }}
              />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};
