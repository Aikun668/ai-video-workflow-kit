import { Composition } from "remotion";
import { BLOCK_SHEET_H, BLOCK_SHEET_W, KunBlockSheet } from "./KunBlockSheet";
import { BASE_FPS, BASE_FRAMES, BASE_KIT_H, BASE_KIT_W, KunBaseKit } from "./KunBaseKit";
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
      <Composition
        id="KunBaseKit"
        component={KunBaseKit}
        durationInFrames={BASE_FRAMES}
        fps={BASE_FPS}
        width={BASE_KIT_W}
        height={BASE_KIT_H}
      />
      <Composition
        id="KunBlockSheet"
        component={KunBlockSheet}
        durationInFrames={1}
        fps={30}
        width={BLOCK_SHEET_W}
        height={BLOCK_SHEET_H}
      />
    </>
  );
};
