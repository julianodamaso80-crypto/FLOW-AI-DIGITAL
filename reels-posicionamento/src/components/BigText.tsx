import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { THEME } from "../theme";

type Props = {
  children: React.ReactNode;
  size?: number;
  color?: string;
  delay?: number;
  align?: "center" | "left";
  shadow?: boolean;
  letterSpacing?: number;
};

export const BigText: React.FC<Props> = ({
  children,
  size = 140,
  color = THEME.text,
  delay = 0,
  align = "center",
  shadow = true,
  letterSpacing = -3,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - delay, fps, config: { stiffness: 120, damping: 13 } });
  const y = interpolate(s, [0, 1], [60, 0]);
  const op = interpolate(s, [0, 1], [0, 1]);
  return (
    <div
      style={{
        fontFamily: "Inter, sans-serif",
        fontSize: size,
        fontWeight: 900,
        color,
        lineHeight: 0.92,
        letterSpacing,
        textAlign: align,
        textTransform: "uppercase",
        textShadow: shadow ? "0 0 40px rgba(0,0,0,0.7)" : undefined,
        transform: `translateY(${y}px)`,
        opacity: op,
      }}
    >
      {children}
    </div>
  );
};
