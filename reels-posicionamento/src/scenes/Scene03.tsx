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

export const Scene03: React.FC<Props> = ({ audioSrc, playbackRate }) => {
  return (
    <AbsoluteFill style={{ background: THEME.primary }}>
      <Audio src={audioSrc} playbackRate={playbackRate} />
      <FlowBackground variant="c" />

      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: 50,
          gap: 26,
        }}
      >
        <AutoText text="SUA" preferred={260} color={THEME.text} />
        <AutoText text="EMPRESA" preferred={220} color={THEME.text} delay={8} />
        <div style={{ height: 40 }} />
        <AutoText text="NÃO É" preferred={240} color={THEME.accent} delay={22} />
        <AutoText text="TEMPLATE." preferred={200} color={THEME.accent} delay={30} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
