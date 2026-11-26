import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";

export type Bubble = {
  from: "user" | "bot";
  text: string;
  delay: number;
};

type Props = {
  bubbles: Bubble[];
  bg?: string;
};

const Bubble: React.FC<Bubble> = ({ from, text, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - delay, fps, config: { stiffness: 110, damping: 14 } });
  const y = interpolate(s, [0, 1], [20, 0]);
  const op = interpolate(s, [0, 1], [0, 1]);
  const isUser = from === "user";
  return (
    <div
      style={{
        alignSelf: isUser ? "flex-end" : "flex-start",
        background: isUser ? "#DCF8C6" : "#FFFFFF",
        color: "#111",
        padding: "18px 26px",
        borderRadius: isUser ? "24px 24px 8px 24px" : "24px 24px 24px 8px",
        fontFamily: "Inter, sans-serif",
        fontSize: 46,
        fontWeight: 500,
        maxWidth: "78%",
        lineHeight: 1.3,
        transform: `translateY(${y}px)`,
        opacity: op,
        boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
      }}
    >
      {text}
    </div>
  );
};

export const WhatsAppMockup: React.FC<Props> = ({ bubbles, bg = "#ECE5DD" }) => {
  return (
    <div
      style={{
        background: bg,
        borderRadius: 36,
        padding: "40px 28px",
        display: "flex",
        flexDirection: "column",
        gap: 18,
        boxShadow: "0 30px 80px rgba(0,0,0,0.5)",
      }}
    >
      {bubbles.map((b, i) => (
        <Bubble key={i} {...b} />
      ))}
    </div>
  );
};
