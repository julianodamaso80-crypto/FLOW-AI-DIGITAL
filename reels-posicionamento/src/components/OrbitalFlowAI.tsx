import React from "react";
import { useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";
import { THEME } from "../theme";

const NODES = [
  { icon: "🎯", label: "Tráfego" },
  { icon: "🔍", label: "SEO" },
  { icon: "📊", label: "Tracking" },
  { icon: "💬", label: "Copy" },
  { icon: "🗂️", label: "CRM" },
  { icon: "💰", label: "Vendas" },
  { icon: "🔄", label: "Remarketing" },
  { icon: "📈", label: "Dashboard" },
];

type Props = {
  size?: number;
  delay?: number;
};

export const OrbitalFlowAI: React.FC<Props> = ({ size = 780, delay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const entrance = spring({ frame: frame - delay, fps, config: { stiffness: 70, damping: 14 } });
  const scale = interpolate(entrance, [0, 1], [0.6, 1]);
  const opacity = interpolate(entrance, [0, 1], [0, 1]);
  const rotate = ((frame / fps) * 18) % 360;

  const R = size * 0.38;
  const center = size / 2;

  return (
    <div
      style={{
        width: size,
        height: size,
        position: "relative",
        transform: `scale(${scale})`,
        opacity,
        filter: `drop-shadow(0 0 60px ${THEME.accent}66)`,
      }}
    >
      {/* outer dashed ring */}
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ position: "absolute", inset: 0 }}>
        <circle cx={center} cy={center} r={size * 0.44} stroke={`${THEME.accent}33`} strokeWidth="1.5" strokeDasharray="3 10" fill="none" />
        <circle cx={center} cy={center} r={R} stroke={`${THEME.accent}55`} strokeWidth="1.5" fill="none" />
        {/* traveling arc */}
        <g style={{ transformOrigin: "center", transform: `rotate(${rotate}deg)` }}>
          <circle cx={center} cy={center} r={R} stroke={THEME.accent} strokeWidth="3" strokeLinecap="round" strokeDasharray={`${R * 0.6} ${R * 10}`} fill="none" opacity="0.85" />
        </g>
        <g style={{ transformOrigin: "center", transform: `rotate(${-rotate * 0.7}deg)` }}>
          <circle cx={center} cy={center} r={R} stroke={THEME.accentSoft} strokeWidth="2" strokeLinecap="round" strokeDasharray={`${R * 0.25} ${R * 12}`} fill="none" opacity="0.6" />
        </g>
        <circle cx={center} cy={center} r={size * 0.17} stroke={`${THEME.accent}2A`} strokeWidth="1.5" strokeDasharray="4 7" fill="none" />
      </svg>

      {/* core */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
          width: size * 0.32,
          height: size * 0.32,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${THEME.surface} 0%, ${THEME.primary} 80%)`,
          border: `2px solid ${THEME.accent}66`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: `0 0 60px ${THEME.accent}55, inset 0 0 30px ${THEME.accent}22`,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: "Inter, sans-serif",
            fontWeight: 900,
            color: THEME.text,
            fontSize: size * 0.07,
            letterSpacing: -1,
            lineHeight: 1,
          }}
        >
          FlowAI
        </div>
        <div
          style={{
            fontFamily: "Inter, sans-serif",
            fontWeight: 700,
            color: THEME.accentSoft,
            fontSize: size * 0.028,
            marginTop: 6,
            letterSpacing: 2,
            lineHeight: 1.2,
          }}
        >
          OS · 129
          <br />
          AGENTES
        </div>
      </div>

      {/* nodes */}
      {NODES.map((n, i) => {
        const angle = (i / NODES.length) * Math.PI * 2 - Math.PI / 2;
        const x = center + Math.cos(angle) * R;
        const y = center + Math.sin(angle) * R;
        const nodeDelay = delay + 10 + i * 3;
        const nodeSpring = spring({ frame: frame - nodeDelay, fps, config: { stiffness: 110, damping: 14 } });
        const nodeScale = interpolate(nodeSpring, [0, 1], [0, 1]);
        const pulse = 1 + 0.06 * Math.sin((frame - nodeDelay) / 8 + i);
        const isActive = Math.floor((frame / fps) * 1.2) % NODES.length === i;

        return (
          <div
            key={n.label}
            style={{
              position: "absolute",
              left: x,
              top: y,
              transform: `translate(-50%, -50%) scale(${nodeScale * pulse})`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 6,
            }}
          >
            <div
              style={{
                width: size * 0.11,
                height: size * 0.11,
                borderRadius: 14,
                background: isActive ? `${THEME.accent}33` : `${THEME.surface}EE`,
                border: `2px solid ${isActive ? THEME.accent : `${THEME.accent}66`}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: size * 0.055,
                boxShadow: isActive ? `0 0 30px ${THEME.accent}AA` : `0 4px 12px rgba(0,0,0,0.4)`,
              }}
            >
              {n.icon}
            </div>
            <div
              style={{
                fontFamily: "Inter, sans-serif",
                fontWeight: 700,
                color: THEME.text,
                fontSize: size * 0.026,
                letterSpacing: 0.5,
                textShadow: "0 2px 8px rgba(0,0,0,0.7)",
              }}
            >
              {n.label}
            </div>
          </div>
        );
      })}
    </div>
  );
};
