import React from "react";
import { AbsoluteFill, Audio } from "remotion";
import { THEME } from "../theme";
import { AutoText } from "../components/AutoText";
import { FlowBackground } from "../components/FlowBackground";

type Props = {
  audioSrc: string;
  playbackRate: number;
  imageDir?: string;
};

export const Scene02: React.FC<Props> = ({ audioSrc, playbackRate }) => {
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
          padding: 50,
          gap: 30,
        }}
      >
        <AutoText text="SEM" preferred={280} color={THEME.text} />
        <AutoText text="ACHISMO." preferred={220} color={THEME.text} delay={8} />
        <div style={{ height: 40 }} />
        <AutoText text="SÓ" preferred={260} color={THEME.accent} delay={22} />
        <AutoText text="DADOS." preferred={260} color={THEME.accent} delay={28} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
