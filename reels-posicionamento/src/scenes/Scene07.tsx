import React from "react";
import { AbsoluteFill, Audio } from "remotion";
import { THEME } from "../theme";
import { AutoText } from "../components/AutoText";
import { FlowBackground } from "../components/FlowBackground";
import { JourneyDiagram } from "../components/JourneyDiagram";

type Props = {
  audioSrc: string;
  playbackRate: number;
  imageDir?: string;
};

export const Scene07: React.FC<Props> = ({ audioSrc, playbackRate }) => {
  return (
    <AbsoluteFill style={{ background: THEME.primary }}>
      <Audio src={audioSrc} playbackRate={playbackRate} />
      <FlowBackground variant="c" showNetwork={false} />

      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "flex-start",
          padding: "70px 50px 40px",
          gap: 10,
        }}
      >
        <AutoText text="NOSSA" preferred={110} color={THEME.text} />
        <AutoText text="JORNADA" preferred={140} color={THEME.accent} delay={6} />
        <div style={{ height: 16 }} />
        <JourneyDiagram startDelay={14} width={880} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
