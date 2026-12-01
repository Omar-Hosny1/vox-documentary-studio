import React from 'react';
import { Composition } from 'remotion';
import { VOX_CANVAS } from './components/vox';
import { AmericaVsIranVideo } from './compositions/AmericaVsIranVideo';
import { AMIR_TIMELINE } from './data/amir_assets';
import { TIMELINE } from './data/assets';
import { GhostArmyVideo } from './GhostArmyVideo';
import { VoxDemo } from './VoxDemo';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="AmericaVsIran"
        component={AmericaVsIranVideo}
        durationInFrames={AMIR_TIMELINE.totalFrames}
        fps={VOX_CANVAS.fps}
        width={VOX_CANVAS.width}
        height={VOX_CANVAS.height}
      />
      <Composition
        id="GhostArmy"
        component={GhostArmyVideo}
        durationInFrames={TIMELINE.totalFrames}
        fps={VOX_CANVAS.fps}
        width={VOX_CANVAS.width}
        height={VOX_CANVAS.height}
      />
      <Composition
        id="VoxDemo"
        component={VoxDemo}
        durationInFrames={180}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
