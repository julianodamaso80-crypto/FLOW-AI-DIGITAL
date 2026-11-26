import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { THEME } from "../theme";

const CHAR_RATIO = 0.72;
const SAFETY = 0.90;

export function fitSize(text: string, preferred: number, maxWidth = 940): number {
  const chars = text.length || 1;
  const byWidth = Math.floor((maxWidth / (chars * CHAR_RATIO)) * SAFETY);
  return Math.min(preferred, Math.max(40, byWidth));
}

type Props = {
  text: string;
  preferred: number;
  maxWidth?: number;
  color?: string;
  delay?: number;
  shadow?: boolean;
  letterSpacing?: number;
};

export const AutoText: React.FC<Props> = ({
  text,
  preferred,
  maxWidth = 940,
  color = THEME.text,
  delay = 0,
  shadow = true,
  letterSpacing = -3,
}) => {
  const size = fitSize(text, preferred, maxWidth);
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
        lineHeight: 0.95,
        letterSpacing,
        textAlign: "center",
        textTransform: "uppercase",
        textShadow: shadow ? "0 0 40px rgba(0,0,0,0.65)" : undefined,
        transform: `translateY(${y}px)`,
        opacity: op,
        whiteSpace: "nowrap",
        maxWidth,
      }}
    >
      {text}
    </div>
  );
};
