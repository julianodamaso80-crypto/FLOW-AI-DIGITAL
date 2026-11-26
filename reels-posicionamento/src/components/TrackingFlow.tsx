import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { THEME } from "../theme";

type Stage = { icon: string; label: string };

const STAGES: Stage[] = [
  { icon: "👆", label: "Clique" },
  { icon: "📄", label: "Landing" },
  { icon: "📝", label: "Formulário" },
  { icon: "💬", label: "Atendimento" },
  { icon: "💰", label: "Venda" },
];

export const TrackingFlow: React.FC<{ startDelay?: number }> = ({ startDelay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 24,
        width: 960,
      }}
    >
      {STAGES.map((s, i) => {
        const d = startDelay + i * 7;
        const anim = spring({ frame: frame - d, fps, config: { stiffness: 140, damping: 15 } });
        const op = interpolate(anim, [0, 1], [0, 1]);
        const y = interpolate(anim, [0, 1], [30, 0]);
        const isLast = i === STAGES.length - 1;
        const bg = isLast ? "#16A34A2A" : `${THEME.accent}22`;
        const border = isLast ? "#16A34A" : THEME.accent;
        const labelColor = isLast ? "#16A34A" : THEME.text;
        const checkScale = interpolate(
          spring({ frame: frame - d - 10, fps, config: { stiffness: 200, damping: 14 } }),
          [0, 1],
          [0, 1]
        );
        return (
          <React.Fragment key={i}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                width: "100%",
                background: bg,
                border: `4px solid ${border}`,
                borderRadius: 22,
                padding: "18px 34px",
                opacity: op,
                transform: `translateY(${y}px)`,
                fontFamily: "Inter, sans-serif",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
                <div style={{ fontSize: 60 }}>{s.icon}</div>
                <div
                  style={{
                    fontSize: 56,
                    fontWeight: 900,
                    color: labelColor,
                    letterSpacing: -0.5,
                  }}
                >
                  {s.label}
                </div>
              </div>
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: 999,
                  background: "#16A34A",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#fff",
                  fontSize: 38,
                  fontWeight: 900,
                  transform: `scale(${checkScale})`,
                  boxShadow: `0 0 30px #16A34Aaa`,
                }}
              >
                ✓
              </div>
            </div>
            {!isLast && (
              <div
                style={{
                  width: 6,
                  height: 24,
                  background: THEME.accent,
                  borderRadius: 3,
                  opacity: op,
                  boxShadow: `0 0 18px ${THEME.accent}`,
                }}
              />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};
