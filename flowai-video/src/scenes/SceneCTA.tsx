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

export const SceneCTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = interpolate(frame, [0, 0.6 * fps], [0, 1], {
    extrapolateRight: "clamp",
    easing: ease,
  });
  const titleY = interpolate(frame, [0, 0.7 * fps], [30, 0], {
    extrapolateRight: "clamp",
    easing: ease,
  });

  const subOpacity = interpolate(frame, [0.3 * fps, 0.9 * fps], [0, 1], {
    extrapolateRight: "clamp",
    easing: ease,
  });

  const btnOpacity = interpolate(frame, [0.6 * fps, 1.2 * fps], [0, 1], {
    extrapolateRight: "clamp",
    easing: ease,
  });
  const btnScale = interpolate(frame, [0.6 * fps, 1.2 * fps], [0.85, 1], {
    extrapolateRight: "clamp",
    easing: ease,
  });

  const pulse =
    1 +
    0.04 *
      Math.sin(
        interpolate(frame, [1.2 * fps, 3 * fps], [0, Math.PI * 3], {
          extrapolateLeft: "clamp",
          extrapolateRight: "extend",
        }),
      );

  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        gap: 40,
      }}
    >
      <div
        style={{
          fontFamily: serif,
          fontSize: 96,
          fontWeight: 700,
          color: colors.espresso,
          textAlign: "center",
          lineHeight: 1.05,
          letterSpacing: -3,
          opacity: titleOpacity,
          transform: `translateY(${titleY}px)`,
          maxWidth: 1400,
        }}
      >
        Pare de perder{" "}
        <span style={{ color: colors.terracotta }}>dinheiro</span>.
      </div>
      <div
        style={{
          fontFamily: sans,
          fontSize: 28,
          fontWeight: 500,
          color: colors.muted,
          opacity: subOpacity,
          textAlign: "center",
        }}
      >
        Diagnóstico gratuito · Sem compromisso · 30 minutos
      </div>
      <div
        style={{
          marginTop: 20,
          opacity: btnOpacity,
          transform: `scale(${btnScale * pulse})`,
        }}
      >
        <div
          style={{
            background: colors.green,
            color: "#FFFFFF",
            fontFamily: sans,
            fontSize: 32,
            fontWeight: 700,
            padding: "26px 64px",
            borderRadius: 16,
            boxShadow: `0 20px 60px ${colors.green}55, 0 0 0 1px #4ade8040`,
            letterSpacing: 0.5,
          }}
        >
          Agendar diagnóstico →
        </div>
      </div>
      <div
        style={{
          marginTop: 28,
          fontFamily: sans,
          fontSize: 20,
          fontWeight: 600,
          color: colors.espresso,
          opacity: subOpacity,
          letterSpacing: 2,
        }}
      >
        flowaidigital.com.br
      </div>
    </AbsoluteFill>
  );
};
