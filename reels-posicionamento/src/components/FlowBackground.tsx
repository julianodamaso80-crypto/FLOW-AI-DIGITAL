import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { THEME } from "../theme";
import { AgentNetwork } from "./AgentNetwork";

type Props = {
  variant?: "a" | "b" | "c";
  showNetwork?: boolean;
};

export const FlowBackground: React.FC<Props> = ({ variant = "a", showNetwork = true }) => {
  const frame = useCurrentFrame();

  const grad1X = 50 + 20 * Math.sin(frame / 60);
  const grad1Y = 40 + 15 * Math.cos(frame / 70);
  const grad2X = 50 - 25 * Math.sin(frame / 80);
  const grad2Y = 70 + 10 * Math.cos(frame / 55);

  const breathe = interpolate(frame % 120, [0, 60, 120], [0.65, 1, 0.65]);

  const accentGlow =
    variant === "a" ? THEME.accent : variant === "b" ? THEME.accentDark : THEME.accentSoft;

  const seed = variant === "a" ? 7 : variant === "b" ? 13 : 21;

  return (
    <>
      <AbsoluteFill style={{ background: THEME.primary }} />

      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 900px 900px at ${grad1X}% ${grad1Y}%, ${accentGlow}50 0%, transparent 55%)`,
          opacity: breathe,
        }}
      />

      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 700px 700px at ${grad2X}% ${grad2Y}%, ${THEME.accentDark}50 0%, transparent 60%)`,
          opacity: breathe * 0.8,
        }}
      />

      {showNetwork && <AgentNetwork density={26} seed={seed} />}

      <AbsoluteFill
        style={{
          background: `linear-gradient(180deg, rgba(0,0,0,0.35) 0%, transparent 30%, transparent 70%, rgba(0,0,0,0.5) 100%)`,
        }}
      />

      <AbsoluteFill style={{ mixBlendMode: "overlay", opacity: 0.22 }}>
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <filter id="noiseFx">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
            <feColorMatrix values="0 0 0 0 0.4  0 0 0 0 0.25  0 0 0 0 0.15  0 0 0 0.35 0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#noiseFx)" />
        </svg>
      </AbsoluteFill>
    </>
  );
};
