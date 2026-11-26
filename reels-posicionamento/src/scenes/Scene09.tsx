import React from "react";
import { AbsoluteFill, Audio, useCurrentFrame, interpolate } from "remotion";
import { THEME } from "../theme";
import { AutoText } from "../components/AutoText";
import { FlowBackground } from "../components/FlowBackground";

type Props = {
  audioSrc: string;
  playbackRate: number;
  imageDir?: string;
};

export const Scene09: React.FC<Props> = ({ audioSrc, playbackRate }) => {
  const frame = useCurrentFrame();
  const pulse = 1 + 0.04 * Math.sin(frame / 5);
  const buttonOp = interpolate(frame, [22, 38], [0, 1], { extrapolateRight: "clamp" });
  const buttonY = interpolate(frame, [22, 38], [30, 0], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ background: THEME.primary }}>
      <Audio src={audioSrc} playbackRate={playbackRate} />
      <FlowBackground variant="b" />

      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: 60,
          gap: 30,
        }}
      >
        <AutoText text="ANÁLISE" preferred={220} color={THEME.text} />
        <AutoText text="GRÁTIS" preferred={240} color={THEME.accent} delay={8} />
        <div style={{ height: 30 }} />
        <AutoText text="DA SUA EMPRESA" preferred={120} color={THEME.accentSoft} delay={18} />

        <div
          style={{
            transform: `translateY(${buttonY}px) scale(${pulse})`,
            opacity: buttonOp,
            padding: "38px 72px",
            borderRadius: 80,
            background: THEME.cta,
            color: "#FFFFFF",
            fontFamily: "Inter, sans-serif",
            fontWeight: 900,
            fontSize: 72,
            letterSpacing: -1,
            textTransform: "uppercase",
            boxShadow: `0 0 80px ${THEME.cta}cc, 0 20px 40px rgba(0,0,0,0.5)`,
            marginTop: 20,
          }}
        >
          Clique aqui
        </div>

        <div
          style={{
            fontFamily: "Inter, sans-serif",
            color: THEME.textMuted,
            fontSize: 44,
            fontWeight: 600,
            letterSpacing: 2,
            opacity: buttonOp,
          }}
        >
          flowaidigital.com.br
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
