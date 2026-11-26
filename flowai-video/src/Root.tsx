import "./index.css";
import { Composition } from "remotion";
import { FlowAIMain, FPS, TOTAL } from "./Composition";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="FlowAI"
        component={FlowAIMain}
        durationInFrames={TOTAL}
        fps={FPS}
        width={1920}
        height={1080}
      />
    </>
  );
};
