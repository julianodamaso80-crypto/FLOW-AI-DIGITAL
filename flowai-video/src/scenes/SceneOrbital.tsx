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

const SQUADS = [
  "Tráfego",
  "SEO",
  "Tracking",
  "Criativo",
  "Copy",
  "CRM",
  "Vendas",
  "Remarketing",
];

export const SceneOrbital: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const rot = (frame / fps) * 18;
  const cx = 960;
  const cy = 540;
  const radius = 320;

  const headlineOpacity = interpolate(frame, [0, 0.6 * fps], [0, 1], {
    extrapolateRight: "clamp",
    easing: ease,
  });
  const headlineY = interpolate(frame, [0, 0.7 * fps], [20, 0], {
    extrapolateRight: "clamp",
    easing: ease,
  });

  const coreScale = interpolate(frame, [0, 0.8 * fps], [0, 1], {
    extrapolateRight: "clamp",
    easing: ease,
  });

  return (
    <AbsoluteFill style={{ background: colors.dark }}>
      {/* Orbital rings */}
      <svg
        width={1920}
        height={1080}
        style={{ position: "absolute", inset: 0 }}
      >
        {[260, 340, 420].map((r, i) => (
          <circle
            key={r}
            cx={cx}
            cy={cy}
            r={r}
            fill="none"
            stroke={colors.terracotta}
            strokeOpacity={0.15 - i * 0.03}
            strokeWidth={1}
            strokeDasharray="2 6"
          />
        ))}

        {/* Core */}
        <circle
          cx={cx}
          cy={cy}
          r={90 * coreScale}
          fill={colors.terracotta}
          opacity={0.18}
        />
        <circle
          cx={cx}
          cy={cy}
          r={60 * coreScale}
          fill={colors.terracotta}
        />

        {/* Nodes */}
        {SQUADS.map((label, i) => {
          const angle = ((i / SQUADS.length) * 360 + rot) * (Math.PI / 180);
          const x = cx + Math.cos(angle) * radius;
          const y = cy + Math.sin(angle) * radius;
          const nodeOpacity = interpolate(
            frame,
            [0.3 * fps + i * 3, 0.9 * fps + i * 3],
            [0, 1],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
          );
          return (
            <g key={label} opacity={nodeOpacity}>
              <line
                x1={cx}
                y1={cy}
                x2={x}
                y2={y}
                stroke={colors.terracotta}
                strokeOpacity={0.25}
                strokeWidth={1}
              />
              <circle cx={x} cy={y} r={14} fill={colors.bg} />
              <circle
                cx={x}
                cy={y}
                r={7}
                fill={colors.terracotta}
              />
              <text
                x={x}
                y={y + 42}
                fill={colors.bg}
                fontFamily={sans}
                fontSize={20}
                fontWeight={600}
                textAnchor="middle"
                opacity={0.85}
              >
                {label}
              </text>
            </g>
          );
        })}

        {/* Core label */}
        <text
          x={cx}
          y={cy + 8}
          fill={colors.bg}
          fontFamily={serif}
          fontSize={38}
          fontWeight={700}
          textAnchor="middle"
          opacity={coreScale}
        >
          129
        </text>
      </svg>

      {/* Headline */}
      <div
        style={{
          position: "absolute",
          top: 100,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: headlineOpacity,
          transform: `translateY(${headlineY}px)`,
        }}
      >
        <div
          style={{
            fontFamily: sans,
            fontSize: 22,
            fontWeight: 600,
            color: colors.terracotta,
            textTransform: "uppercase",
            letterSpacing: 5,
            marginBottom: 16,
          }}
        >
          Agentes que conversam entre si
        </div>
        <div
          style={{
            fontFamily: serif,
            fontSize: 72,
            fontWeight: 700,
            color: colors.bg,
            letterSpacing: -2,
          }}
        >
          Sua operação comercial{" "}
          <span style={{ color: colors.terracotta }}>24/7</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
