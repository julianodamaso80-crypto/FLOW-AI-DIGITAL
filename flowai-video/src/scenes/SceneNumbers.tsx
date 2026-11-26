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

const Stat: React.FC<{
  value: number;
  label: string;
  delay: number;
}> = ({ value, label, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = frame - delay * fps;

  const count = Math.round(
    interpolate(f, [0, 1.2 * fps], [0, value], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: ease,
    }),
  );
  const opacity = interpolate(f, [0, 0.4 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const y = interpolate(f, [0, 0.6 * fps], [30, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease,
  });

  return (
    <div
      style={{
        opacity,
        transform: `translateY(${y}px)`,
        textAlign: "center",
      }}
    >
      <div
        style={{
          fontFamily: serif,
          fontSize: 220,
          fontWeight: 700,
          color: colors.terracotta,
          lineHeight: 1,
          letterSpacing: -6,
        }}
      >
        {count}
      </div>
      <div
        style={{
          fontFamily: sans,
          fontSize: 26,
          fontWeight: 600,
          color: colors.espresso,
          textTransform: "uppercase",
          letterSpacing: 4,
          marginTop: 12,
        }}
      >
        {label}
      </div>
    </div>
  );
};

export const SceneNumbers: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerOpacity = interpolate(frame, [0, 0.5 * fps], [0, 1], {
    extrapolateRight: "clamp",
    easing: ease,
  });
  const headerY = interpolate(frame, [0, 0.6 * fps], [20, 0], {
    extrapolateRight: "clamp",
    easing: ease,
  });

  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        gap: 60,
      }}
    >
      <div
        style={{
          fontFamily: sans,
          fontSize: 22,
          fontWeight: 600,
          color: colors.muted,
          textTransform: "uppercase",
          letterSpacing: 5,
          opacity: headerOpacity,
          transform: `translateY(${headerY}px)`,
        }}
      >
        Não é agência. É um ecossistema.
      </div>
      <div style={{ display: "flex", gap: 140, alignItems: "flex-start" }}>
        <Stat value={129} label="Agentes de IA" delay={0.3} />
        <div
          style={{
            width: 1,
            height: 220,
            background: colors.sand,
            marginTop: 30,
          }}
        />
        <Stat value={12} label="Squads" delay={0.7} />
      </div>
    </AbsoluteFill>
  );
};
