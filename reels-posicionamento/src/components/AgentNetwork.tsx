import React, { useMemo } from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { THEME } from "../theme";

type Props = {
  density?: number;
  seed?: number;
};

function mulberry32(a: number) {
  return () => {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const AgentNetwork: React.FC<Props> = ({ density = 28, seed = 7 }) => {
  const frame = useCurrentFrame();
  const nodes = useMemo(() => {
    const rand = mulberry32(seed);
    return Array.from({ length: density }, () => ({
      x: rand() * 1080,
      y: rand() * 1920,
      r: 2 + rand() * 4,
      phase: rand() * Math.PI * 2,
      speed: 0.5 + rand() * 0.8,
    }));
  }, [density, seed]);

  const linked = useMemo(() => {
    const pairs: [number, number][] = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        if (Math.hypot(dx, dy) < 320) pairs.push([i, j]);
      }
    }
    return pairs;
  }, [nodes]);

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        {linked.map(([i, j], idx) => {
          const a = nodes[i];
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          const alpha = Math.max(0, 1 - dist / 320) * 0.18;
          const pulse = 0.5 + 0.5 * Math.sin(frame / 30 + idx);
          return (
            <line
              key={idx}
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              stroke={THEME.accent}
              strokeWidth="1"
              opacity={alpha * pulse}
            />
          );
        })}
        {nodes.map((n, i) => {
          const glow = 0.6 + 0.4 * Math.sin(frame / 24 + n.phase);
          return (
            <g key={i}>
              <circle
                cx={n.x}
                cy={n.y}
                r={n.r * 4}
                fill={THEME.accent}
                opacity={0.08 * glow}
              />
              <circle
                cx={n.x}
                cy={n.y}
                r={n.r}
                fill={THEME.accentSoft}
                opacity={0.55 * glow}
              />
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
