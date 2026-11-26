import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";

type Props = {
  title: string;
  lines: string[];
  startDelay?: number;
  lineDelay?: number;
};

export const PDFReveal: React.FC<Props> = ({
  title,
  lines,
  startDelay = 10,
  lineDelay = 4,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div
      style={{
        background: "#FFFFFF",
        color: "#111",
        padding: "60px 52px",
        borderRadius: 16,
        border: "2px solid #E8E8E8",
        boxShadow: "0 20px 60px rgba(0,0,0,0.4)",
        fontFamily: "Inter, sans-serif",
        width: "100%",
      }}
    >
      <div style={{ fontSize: 56, fontWeight: 900, marginBottom: 32, letterSpacing: -1 }}>
        {title}
      </div>
      {lines.map((line, i) => {
        const s = spring({
          frame: frame - (startDelay + i * lineDelay),
          fps,
          config: { stiffness: 120, damping: 14 },
        });
        const x = interpolate(s, [0, 1], [-20, 0]);
        const op = interpolate(s, [0, 1], [0, 1]);
        return (
          <div
            key={i}
            style={{
              fontSize: 44,
              fontWeight: 500,
              marginTop: 14,
              transform: `translateX(${x}px)`,
              opacity: op,
            }}
          >
            {line}
          </div>
        );
      })}
    </div>
  );
};
