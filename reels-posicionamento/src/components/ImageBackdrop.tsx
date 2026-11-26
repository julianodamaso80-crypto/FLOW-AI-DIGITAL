import React from "react";
import { AbsoluteFill, Img, useCurrentFrame, interpolate } from "remotion";

type Props = {
  src: string;
  overlay?: number;
  zoom?: "in" | "out";
};

export const ImageBackdrop: React.FC<Props> = ({ src, overlay = 0.5, zoom = "in" }) => {
  const frame = useCurrentFrame();
  const scale =
    zoom === "in"
      ? interpolate(frame, [0, 240], [1.02, 1.08], { extrapolateRight: "clamp" })
      : interpolate(frame, [0, 240], [1.08, 1.02], { extrapolateRight: "clamp" });

  return (
    <>
      <AbsoluteFill>
        <Img
          src={src}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: `scale(${scale})`,
          }}
        />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: `rgba(0,0,0,${overlay})` }} />
    </>
  );
};
