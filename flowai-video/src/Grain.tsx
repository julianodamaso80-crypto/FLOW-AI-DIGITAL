import { AbsoluteFill } from "remotion";

export const Grain: React.FC = () => {
  const svg =
    "data:image/svg+xml;utf8," +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.35 0"/></filter><rect width="100%" height="100%" filter="url(#n)"/></svg>`,
    );
  return (
    <AbsoluteFill
      style={{
        backgroundImage: `url("${svg}")`,
        backgroundSize: "400px 400px",
        mixBlendMode: "multiply",
        opacity: 0.25,
        pointerEvents: "none",
      }}
    />
  );
};
