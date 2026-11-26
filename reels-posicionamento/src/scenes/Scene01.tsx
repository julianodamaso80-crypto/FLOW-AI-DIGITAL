import React from "react";
import { AbsoluteFill, Audio } from "remotion";
import { THEME } from "../theme";
import { AutoText } from "../components/AutoText";
import { FlowBackground } from "../components/FlowBackground";
import { OrbitalFlowAI } from "../components/OrbitalFlowAI";

type Props = {
  audioSrc: string;
  playbackRate: number;
  imageDir?: string;
};

export const Scene01: React.FC<Props> = ({ audioSrc, playbackRate }) => {
  return (
    <AbsoluteFill style={{ background: THEME.primary }}>
      <Audio src={audioSrc} playbackRate={playbackRate} />
      <FlowBackground variant="a" showNetwork={false} />

      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: 50,
          gap: 24,
        }}
      >
        <AutoText text="A FLOWAI" preferred={220} color={THEME.text} />
        <AutoText text="DIGITAL TEM" preferred={180} color={THEME.accentSoft} delay={6} />
        <div style={{ marginTop: 30 }}>
          <OrbitalFlowAI size={820} delay={16} />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
