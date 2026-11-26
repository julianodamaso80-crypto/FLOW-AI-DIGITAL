import React from "react";
import { Composition } from "remotion";
import { Main } from "./Composition";
import durationsData from "./durations-data.json";
import { FPS, WIDTH, HEIGHT } from "./theme";

export const Root: React.FC = () => {
  return (
    <>
      <Composition
        id="Main"
        component={Main}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        durationInFrames={durationsData.compositionDurationInFrames}
        defaultProps={{
          durations: durationsData.perScene,
          transitions: durationsData.transitions,
          playbackRate: durationsData.playbackRate,
          imageDir: "images",
        }}
      />
    </>
  );
};
