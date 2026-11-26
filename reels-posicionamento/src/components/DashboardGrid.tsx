import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { THEME } from "../theme";

export type DashCard = {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  color?: string;
  delay?: number;
};

type Props = {
  cards?: DashCard[];
  baseDelay?: number;
};

const DEFAULT_CARDS: DashCard[] = [
  { label: "Receita", value: 12840, prefix: "R$ ", color: THEME.accent, delay: 0 },
  { label: "Despesa", value: 4320, prefix: "R$ ", color: "#FF6B6B", delay: 6 },
  { label: "Saldo", value: 8520, prefix: "R$ ", color: THEME.accentSoft, delay: 12 },
  { label: "Pendentes", value: 12, color: "#F0F0F0", delay: 18 },
];

export const DashboardGrid: React.FC<Props> = ({
  cards = DEFAULT_CARDS,
  baseDelay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 20,
        width: "100%",
      }}
    >
      {cards.map((c, i) => {
        const s = spring({
          frame: frame - (baseDelay + (c.delay ?? i * 6)),
          fps,
          config: { stiffness: 120, damping: 14 },
        });
        const counted = Math.round(interpolate(s, [0, 1], [0, c.value]));
        const scale = interpolate(s, [0, 1], [0.85, 1]);
        const op = interpolate(s, [0, 1], [0, 1]);
        return (
          <div
            key={i}
            style={{
              background: "#141414",
              borderRadius: 24,
              padding: 32,
              transform: `scale(${scale})`,
              opacity: op,
              boxShadow: "0 20px 40px rgba(0,0,0,0.4)",
            }}
          >
            <div
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: 36,
                fontWeight: 700,
                color: THEME.textMuted,
                textTransform: "uppercase",
                letterSpacing: 2,
              }}
            >
              {c.label}
            </div>
            <div
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: 72,
                fontWeight: 900,
                color: c.color ?? THEME.text,
                marginTop: 8,
                letterSpacing: -2,
              }}
            >
              {c.prefix ?? ""}
              {counted.toLocaleString("pt-BR")}
              {c.suffix ?? ""}
            </div>
          </div>
        );
      })}
    </div>
  );
};
