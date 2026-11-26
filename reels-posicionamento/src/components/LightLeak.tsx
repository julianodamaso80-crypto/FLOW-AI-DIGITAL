import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { THEME } from "../theme";

export const LightLeak: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none", mixBlendMode: "screen" }}>
      <div
        style={{
          position: "absolute",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${THEME.accent}40 0%, transparent 70%)`,
          filter: "blur(60px)",
          left: `${20 + 10 * Math.sin(frame / 40)}%`,
          top: `${30 + 5 * Math.cos(frame / 50)}%`,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 400,
          height: 400,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${THEME.accentSoft}30 0%, transparent 70%)`,
          filter: "blur(50px)",
          right: `${15 + 8 * Math.cos(frame / 45)}%`,
          bottom: `${20 + 6 * Math.sin(frame / 55)}%`,
        }}
      />
    </AbsoluteFill>
  );
};
