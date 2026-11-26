import React from "react";
import { AbsoluteFill, Audio } from "remotion";
import { THEME } from "../theme";
import { AutoText } from "../components/AutoText";
import { FlowBackground } from "../components/FlowBackground";
import { TrackingFlow } from "../components/TrackingFlow";

type Props = {
  audioSrc: string;
  playbackRate: number;
  imageDir?: string;
};

export const Scene05: React.FC<Props> = ({ audioSrc, playbackRate }) => {
  return (
    <AbsoluteFill style={{ background: THEME.primary }}>
      <Audio src={audioSrc} playbackRate={playbackRate} />
      <FlowBackground variant="a" showNetwork={false} />

      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "flex-start",
          padding: "70px 50px 40px",
          gap: 12,
        }}
      >
        <AutoText text="RASTREADO" preferred={130} color={THEME.text} />
        <AutoText text="DO CLIQUE À VENDA" preferred={72} color={THEME.accent} delay={6} />
        <div style={{ height: 24 }} />
        <TrackingFlow startDelay={16} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
