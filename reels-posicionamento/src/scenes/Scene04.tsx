import React from "react";
import { AbsoluteFill, Audio, useCurrentFrame, spring, useVideoConfig } from "remotion";
import { THEME } from "../theme";
import { AutoText } from "../components/AutoText";
import { FlowBackground } from "../components/FlowBackground";

type Props = {
  audioSrc: string;
  playbackRate: number;
  imageDir?: string;
};

const CHIPS = ["TRÁFEGO", "SEO", "CRM", "ATENDIMENTO", "VENDAS"];

const Chip: React.FC<{ label: string; delay: number }> = ({ label, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - delay, fps, config: { stiffness: 140, damping: 14 } });
  return (
    <div
      style={{
        padding: "20px 38px",
        borderRadius: 999,
        background: `${THEME.accent}2A`,
        border: `3px solid ${THEME.accent}`,
        color: THEME.text,
        fontFamily: "Inter, sans-serif",
        fontWeight: 800,
        fontSize: 56,
        letterSpacing: -1,
        transform: `scale(${s})`,
        opacity: s,
        whiteSpace: "nowrap",
      }}
    >
      {label}
    </div>
  );
};

export const Scene04: React.FC<Props> = ({ audioSrc, playbackRate }) => {
  return (
    <AbsoluteFill style={{ background: THEME.primary }}>
      <Audio src={audioSrc} playbackRate={playbackRate} />
      <FlowBackground variant="a" />

      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: 50,
          gap: 40,
        }}
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 18,
            justifyContent: "center",
            maxWidth: 980,
          }}
        >
          {CHIPS.map((c, i) => (
            <Chip key={c} label={c} delay={4 + i * 6} />
          ))}
        </div>
        <div style={{ height: 40 }} />
        <AutoText text="PLANO" preferred={240} color={THEME.text} delay={40} />
        <AutoText text="SOB MEDIDA." preferred={180} color={THEME.accent} delay={52} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
