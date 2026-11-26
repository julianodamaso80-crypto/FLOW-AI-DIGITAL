import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { colors } from "../theme";
import { serif, sans } from "../fonts";

const ease = Easing.bezier(0.16, 1, 0.3, 1);

export const SceneLogo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const markOpacity = interpolate(frame, [0, 0.4 * fps], [0, 1], {
    extrapolateRight: "clamp",
    easing: ease,
  });
  const markScale = interpolate(frame, [0, 0.6 * fps], [0.7, 1], {
    extrapolateRight: "clamp",
    easing: ease,
  });
  const markRotate = interpolate(frame, [0, 2 * fps], [-40, 0], {
    extrapolateRight: "clamp",
    easing: ease,
  });

  const titleY = interpolate(frame, [0.3 * fps, 0.9 * fps], [30, 0], {
    extrapolateRight: "clamp",
    easing: ease,
  });
  const titleOpacity = interpolate(frame, [0.3 * fps, 0.9 * fps], [0, 1], {
    extrapolateRight: "clamp",
    easing: ease,
  });

  const subY = interpolate(frame, [0.5 * fps, 1.1 * fps], [20, 0], {
    extrapolateRight: "clamp",
    easing: ease,
  });
  const subOpacity = interpolate(frame, [0.5 * fps, 1.1 * fps], [0, 1], {
    extrapolateRight: "clamp",
    easing: ease,
  });

  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        gap: 28,
      }}
    >
      <div
        style={{
          width: 140,
          height: 140,
          borderRadius: 32,
          background: `linear-gradient(135deg, ${colors.terracotta}, ${colors.copper})`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: markOpacity,
          transform: `scale(${markScale}) rotate(${markRotate}deg)`,
          boxShadow: `0 20px 60px ${colors.terracotta}55`,
        }}
      >
        <div
          style={{
            fontFamily: serif,
            fontSize: 92,
            fontWeight: 700,
            color: colors.bg,
            lineHeight: 1,
            marginTop: -6,
          }}
        >
          F
        </div>
      </div>
      <div
        style={{
          fontFamily: serif,
          fontSize: 88,
          fontWeight: 700,
          color: colors.espresso,
          opacity: titleOpacity,
          transform: `translateY(${titleY}px)`,
          letterSpacing: -2,
        }}
      >
        FlowAI Digital
      </div>
      <div
        style={{
          fontFamily: sans,
          fontSize: 24,
          fontWeight: 500,
          color: colors.muted,
          opacity: subOpacity,
          transform: `translateY(${subY}px)`,
          textTransform: "uppercase",
          letterSpacing: 6,
        }}
      >
        Agência de IA · Rio de Janeiro
      </div>
    </AbsoluteFill>
  );
};
