import React from "react";
import { AbsoluteFill, Audio, Img, staticFile, useCurrentFrame, spring, useVideoConfig, interpolate } from "remotion";
import { THEME } from "../theme";
import { AutoText } from "../components/AutoText";
import { FlowBackground } from "../components/FlowBackground";

type Props = {
  audioSrc: string;
  playbackRate: number;
};

export const Scene08: React.FC<Props> = ({ audioSrc, playbackRate }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const logoSpring = spring({ frame: frame - 32, fps, config: { stiffness: 100, damping: 14 } });
  const logoScale = interpolate(logoSpring, [0, 1], [0.6, 1]);
  const logoOp = interpolate(logoSpring, [0, 1], [0, 1]);

  return (
    <AbsoluteFill style={{ background: THEME.surface }}>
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
        <AutoText text="129" preferred={280} color={THEME.text} />
        <AutoText text="AGENTES." preferred={200} color={THEME.text} delay={6} />
        <div style={{ height: 30 }} />
        <AutoText text="UM" preferred={240} color={THEME.accent} delay={20} />
        <AutoText text="ECOSSISTEMA." preferred={160} color={THEME.accent} delay={26} />
        <div
          style={{
            marginTop: 40,
            transform: `scale(${logoScale})`,
            opacity: logoOp,
            filter: `drop-shadow(0 0 40px ${THEME.accent}aa)`,
          }}
        >
          <Img
            src={staticFile("logo/logo-flowai.png")}
            style={{ width: 520, height: "auto", objectFit: "contain" }}
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
