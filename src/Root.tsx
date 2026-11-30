import { Composition } from "remotion";
import { KunPoses, POSE_SHEET_H, POSE_SHEET_W } from "./KunPoses";
import { SMASH_FPS, SMASH_FRAMES, SMASH_HEIGHT, SMASH_WIDTH, SmashCut } from "./SmashCut";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="SmashCut"
        component={SmashCut}
        durationInFrames={SMASH_FRAMES}
        fps={SMASH_FPS}
        width={SMASH_WIDTH}
        height={SMASH_HEIGHT}
      />
      <Composition
        id="KunPoses"
        component={KunPoses}
        durationInFrames={1}
        fps={30}
        width={POSE_SHEET_W}
        height={POSE_SHEET_H}
      />
    </>
  );
};
