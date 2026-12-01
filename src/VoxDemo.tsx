import { linearTiming, TransitionSeries } from '@remotion/transitions';
import React from 'react';
import { AbsoluteFill } from 'remotion';
import {
  FilmPaperOverlay,
  paperTearWipePresentation,
  whipPanPresentation,
} from './components/vox';
import { Scene01Newspaper } from './scenes/Scene01Newspaper';
import { Scene02Parallax } from './scenes/Scene02Parallax';
import { Scene03Corkboard } from './scenes/Scene03Corkboard';

export const VoxDemo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#1A1714' }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={68}>
          <Scene01Newspaper />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={whipPanPresentation({ direction: 'left', blurAmount: 24 })}
          timing={linearTiming({ durationInFrames: 12 })}
        />

        <TransitionSeries.Sequence durationInFrames={68}>
          <Scene02Parallax />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={paperTearWipePresentation({ direction: 'left' })}
          timing={linearTiming({ durationInFrames: 12 })}
        />

        <TransitionSeries.Sequence durationInFrames={68}>
          <Scene03Corkboard />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* Mandatory global tactile paper/film grain + physical vignette */}
      <FilmPaperOverlay grainOpacity={0.09} vignetteStrength={0.44} mode="paper" />
    </AbsoluteFill>
  );
};
