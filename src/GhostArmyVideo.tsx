import { linearTiming, TransitionSeries } from '@remotion/transitions';
import React from 'react';
import { AbsoluteFill, Audio, Sequence } from 'remotion';
import {
  FilmPaperOverlay,
  irisCutPresentation,
  paperTearWipePresentation,
  rackFocusPresentation,
  shutterWipePresentation,
  whipPanPresentation,
} from './components/vox';
import { GHOST_ARMY_ASSETS, TIMELINE } from './data/assets';
import { Scene01Hook } from './scenes/Scene01Hook';
import { Scene02GhostUnit } from './scenes/Scene02GhostUnit';
import { Scene03Weapons } from './scenes/Scene03Weapons';
import { Scene04EuropeMap } from './scenes/Scene04EuropeMap';
import { Scene05Sonic } from './scenes/Scene05Sonic';
import { Scene06Mission } from './scenes/Scene06Mission';
import { Scene07Impact } from './scenes/Scene07Impact';
import { Scene08Finale } from './scenes/Scene08Finale';

const TRANSITION_FRAMES = 10;

const sceneDuration = (index: number, padForTransition: boolean): number => {
  const s = TIMELINE.scenes[index];
  const base = s.endFrame - s.startFrame;
  return padForTransition ? base + TRANSITION_FRAMES : base;
};

export const GhostArmyVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#1A1714' }}>
      {/* Master Voiceover Track */}
      <Audio src={GHOST_ARMY_ASSETS.audio} volume={1} />

      {/* Subtle Documentary SFX Ducked Cleanly Under Voiceover */}
      <Sequence from={154} durationInFrames={15}>
        <Audio src={GHOST_ARMY_ASSETS.sfx.paperWhoosh} volume={0.18} />
      </Sequence>
      <Sequence from={282} durationInFrames={12}>
        <Audio src={GHOST_ARMY_ASSETS.sfx.stampSlam} volume={0.22} />
      </Sequence>
      <Sequence from={316} durationInFrames={10}>
        <Audio src={GHOST_ARMY_ASSETS.sfx.shutterClick} volume={0.2} />
      </Sequence>
      <Sequence from={396} durationInFrames={36}>
        <Audio src={GHOST_ARMY_ASSETS.sfx.morseBurst} volume={0.13} />
      </Sequence>
      <Sequence from={517} durationInFrames={15}>
        <Audio src={GHOST_ARMY_ASSETS.sfx.paperWhoosh} volume={0.18} />
      </Sequence>
      <Sequence from={883} durationInFrames={15}>
        <Audio src={GHOST_ARMY_ASSETS.sfx.paperWhoosh} volume={0.18} />
      </Sequence>
      <Sequence from={957} durationInFrames={12}>
        <Audio src={GHOST_ARMY_ASSETS.sfx.stampSlam} volume={0.24} />
      </Sequence>
      <Sequence from={1039} durationInFrames={15}>
        <Audio src={GHOST_ARMY_ASSETS.sfx.paperWhoosh} volume={0.18} />
      </Sequence>
      <Sequence from={1183} durationInFrames={10}>
        <Audio src={GHOST_ARMY_ASSETS.sfx.shutterClick} volume={0.18} />
      </Sequence>

      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={sceneDuration(0, true)}>
          <Scene01Hook />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={paperTearWipePresentation({ direction: 'left' })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={sceneDuration(1, true)}>
          <Scene02GhostUnit />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={shutterWipePresentation({ direction: 'left' })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={sceneDuration(2, true)}>
          <Scene03Weapons />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={whipPanPresentation({ direction: 'left', blurAmount: 24 })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={sceneDuration(3, true)}>
          <Scene04EuropeMap />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={rackFocusPresentation({ maxBlur: 16 })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={sceneDuration(4, true)}>
          <Scene05Sonic />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={whipPanPresentation({ direction: 'down', blurAmount: 22 })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={sceneDuration(5, true)}>
          <Scene06Mission />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={paperTearWipePresentation({ direction: 'right' })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={sceneDuration(6, true)}>
          <Scene07Impact />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={irisCutPresentation({ centerX: '58%', centerY: '42%' })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={sceneDuration(7, false)}>
          <Scene08Finale />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* Mandatory Global Film/Paper Grain & Physical Vignette */}
      <FilmPaperOverlay grainOpacity={0.09} vignetteStrength={0.44} mode="paper" />
    </AbsoluteFill>
  );
};
