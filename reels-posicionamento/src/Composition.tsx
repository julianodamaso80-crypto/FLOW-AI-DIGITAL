import React from "react";
import { AbsoluteFill, staticFile, interpolate } from "remotion";
import {
  TransitionSeries,
  linearTiming,
  type TransitionPresentation,
} from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { loadFont } from "@remotion/google-fonts/Inter";

import { Scene01 } from "./scenes/Scene01";
import { Scene02 } from "./scenes/Scene02";
import { Scene03 } from "./scenes/Scene03";
import { Scene04 } from "./scenes/Scene04";
import { Scene05 } from "./scenes/Scene05";
import { Scene06 } from "./scenes/Scene06";
import { Scene07 } from "./scenes/Scene07";
import { Scene08 } from "./scenes/Scene08";
import { Scene09 } from "./scenes/Scene09";

loadFont("normal", { weights: ["500", "700", "900"] });

export function scaleBlur(): TransitionPresentation<Record<string, never>> {
  return {
    component: ({ children, presentationProgress, presentationDirection }) => {
      if (presentationDirection === "entering") {
        const scale = interpolate(presentationProgress, [0, 1], [1.25, 1]);
        const blur = interpolate(presentationProgress, [0, 1], [14, 0]);
        const opacity = interpolate(presentationProgress, [0, 1], [0, 1]);
        return (
          <AbsoluteFill style={{ transform: `scale(${scale})`, filter: `blur(${blur}px)`, opacity }}>
            {children}
          </AbsoluteFill>
        );
      }
      const scale = interpolate(presentationProgress, [0, 1], [1, 0.88]);
      const blur = interpolate(presentationProgress, [0, 1], [0, 10]);
      const opacity = interpolate(presentationProgress, [0, 1], [1, 0]);
      return (
        <AbsoluteFill style={{ transform: `scale(${scale})`, filter: `blur(${blur}px)`, opacity }}>
          {children}
        </AbsoluteFill>
      );
    },
    props: {},
  };
}

export function glowExpand(): TransitionPresentation<Record<string, never>> {
  return {
    component: ({ children, presentationProgress, presentationDirection }) => {
      if (presentationDirection === "entering") {
        const scale = interpolate(presentationProgress, [0, 1], [1.3, 1]);
        const blur = interpolate(presentationProgress, [0, 1], [18, 0]);
        const opacity = interpolate(presentationProgress, [0, 1], [0, 1]);
        return (
          <AbsoluteFill
            style={{
              transform: `scale(${scale})`,
              filter: `blur(${blur}px) brightness(${1 + (1 - presentationProgress) * 0.4})`,
              opacity,
            }}
          >
            {children}
          </AbsoluteFill>
        );
      }
      const scale = interpolate(presentationProgress, [0, 1], [1, 0.85]);
      const blur = interpolate(presentationProgress, [0, 1], [0, 16]);
      const opacity = interpolate(presentationProgress, [0, 1], [1, 0]);
      return (
        <AbsoluteFill
          style={{
            transform: `scale(${scale})`,
            filter: `blur(${blur}px) brightness(${1 + presentationProgress * 0.6})`,
            opacity,
          }}
        >
          {children}
        </AbsoluteFill>
      );
    },
    props: {},
  };
}

type Props = {
  durations: number[];
  transitions: number[];
  playbackRate: number;
  imageDir?: string;
};

export const Main: React.FC<Props> = ({ durations, transitions, playbackRate, imageDir = "images" }) => {
  const vs = (src: string) => staticFile(`voiceover/${src}`);
  const trans = (i: number) => transitions[i] ?? 12;

  return (
    <AbsoluteFill style={{ background: "#3D2518" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={durations[0] ?? 120}>
          <Scene01 audioSrc={vs("scene_01.wav")} playbackRate={playbackRate} imageDir={imageDir} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={scaleBlur()} timing={linearTiming({ durationInFrames: trans(0) })} />

        <TransitionSeries.Sequence durationInFrames={durations[1] ?? 120}>
          <Scene02 audioSrc={vs("scene_02.wav")} playbackRate={playbackRate} imageDir={imageDir} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: trans(1) })} />

        <TransitionSeries.Sequence durationInFrames={durations[2] ?? 120}>
          <Scene03 audioSrc={vs("scene_03.wav")} playbackRate={playbackRate} imageDir={imageDir} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom-right" })} timing={linearTiming({ durationInFrames: trans(2) })} />

        <TransitionSeries.Sequence durationInFrames={durations[3] ?? 120}>
          <Scene04 audioSrc={vs("scene_04.wav")} playbackRate={playbackRate} imageDir={imageDir} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={scaleBlur()} timing={linearTiming({ durationInFrames: trans(3) })} />

        <TransitionSeries.Sequence durationInFrames={durations[4] ?? 120}>
          <Scene05 audioSrc={vs("scene_05.wav")} playbackRate={playbackRate} imageDir={imageDir} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-left" })} timing={linearTiming({ durationInFrames: trans(4) })} />

        <TransitionSeries.Sequence durationInFrames={durations[5] ?? 120}>
          <Scene06 audioSrc={vs("scene_06.wav")} playbackRate={playbackRate} imageDir={imageDir} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={glowExpand()} timing={linearTiming({ durationInFrames: trans(5) })} />

        <TransitionSeries.Sequence durationInFrames={durations[6] ?? 120}>
          <Scene07 audioSrc={vs("scene_07.wav")} playbackRate={playbackRate} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={scaleBlur()} timing={linearTiming({ durationInFrames: trans(6) })} />

        <TransitionSeries.Sequence durationInFrames={durations[7] ?? 120}>
          <Scene08 audioSrc={vs("scene_08.wav")} playbackRate={playbackRate} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={scaleBlur()} timing={linearTiming({ durationInFrames: trans(7) })} />

        <TransitionSeries.Sequence durationInFrames={durations[8] ?? 120}>
          <Scene09 audioSrc={vs("scene_09.wav")} playbackRate={playbackRate} imageDir={imageDir} />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
