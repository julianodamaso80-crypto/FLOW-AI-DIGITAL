import {
  AbsoluteFill,
  Easing,
  interpolate,
  Sequence,
  useCurrentFrame,
} from "remotion";
import { colors } from "./theme";
import { Grain } from "./Grain";
import { SceneLogo } from "./scenes/SceneLogo";
import { SceneNumbers } from "./scenes/SceneNumbers";
import { SceneOrbital } from "./scenes/SceneOrbital";
import { SceneCTA } from "./scenes/SceneCTA";

const ease = Easing.bezier(0.16, 1, 0.3, 1);

export const FPS = 30;

export const T = {
  logo: Math.round(2.8 * FPS),
  numbers: Math.round(3.2 * FPS),
  orbital: Math.round(3.5 * FPS),
  cta: Math.round(3.5 * FPS),
};

const OVERLAP = Math.round(0.35 * FPS);

export const TOTAL = T.logo + T.numbers + T.orbital + T.cta;

const Fader: React.FC<{
  duration: number;
  children: React.ReactNode;
}> = ({ duration, children }) => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, 0.5 * FPS], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease,
  });
  const fadeOut = interpolate(
    frame,
    [duration - 0.5 * FPS, duration],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: ease,
    },
  );
  return (
    <AbsoluteFill style={{ opacity: Math.min(fadeIn, fadeOut) }}>
      {children}
    </AbsoluteFill>
  );
};

export const FlowAIMain: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: colors.bg }}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(1200px 800px at 20% 10%, ${colors.sand} 0%, transparent 60%), radial-gradient(1000px 700px at 85% 90%, ${colors.terracotta}22 0%, transparent 55%)`,
        }}
      />

      <Sequence from={0} durationInFrames={T.logo + OVERLAP}>
        <Fader duration={T.logo + OVERLAP}>
          <SceneLogo />
        </Fader>
      </Sequence>

      <Sequence
        from={T.logo - OVERLAP}
        durationInFrames={T.numbers + OVERLAP * 2}
      >
        <Fader duration={T.numbers + OVERLAP * 2}>
          <SceneNumbers />
        </Fader>
      </Sequence>

      <Sequence
        from={T.logo + T.numbers - OVERLAP}
        durationInFrames={T.orbital + OVERLAP * 2}
      >
        <Fader duration={T.orbital + OVERLAP * 2}>
          <SceneOrbital />
        </Fader>
      </Sequence>

      <Sequence
        from={T.logo + T.numbers + T.orbital - OVERLAP}
        durationInFrames={T.cta + OVERLAP}
      >
        <Fader duration={T.cta + OVERLAP}>
          <SceneCTA />
        </Fader>
      </Sequence>

      <Grain />
    </AbsoluteFill>
  );
};
