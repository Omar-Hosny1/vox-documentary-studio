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
} from '../components/vox';
import { AMIR_ASSETS, AMIR_SCENES } from '../data/amir_assets';
import { Scene01CostHook } from '../scenes/america-iran/Scene01CostHook';
import { Scene02WarHeadline } from '../scenes/america-iran/Scene02WarHeadline';
import { Scene03Feb28Strikes } from '../scenes/america-iran/Scene03Feb28Strikes';
import { Scene04TargetsTriptych } from '../scenes/america-iran/Scene04TargetsTriptych';
import { Scene05Retaliation } from '../scenes/america-iran/Scene05Retaliation';
import { Scene06GlobalEconomy } from '../scenes/america-iran/Scene06GlobalEconomy';
import { Scene07HormuzZoom } from '../scenes/america-iran/Scene07HormuzZoom';
import { Scene08OilChokepoint } from '../scenes/america-iran/Scene08OilChokepoint';
import { Scene09EconomicLeverage } from '../scenes/america-iran/Scene09EconomicLeverage';
import { Scene10NavalBlockade } from '../scenes/america-iran/Scene10NavalBlockade';
import { Scene11CeasefireCollapse } from '../scenes/america-iran/Scene11CeasefireCollapse';
import { Scene12EndgameQuestion } from '../scenes/america-iran/Scene12EndgameQuestion';
import { Scene13GlobalRipple } from '../scenes/america-iran/Scene13GlobalRipple';

const TRANSITION_FRAMES = 10;

const sceneDuration = (index: number, padForTransition: boolean): number => {
  const s = AMIR_SCENES[index];
  const base = s.endFrame - s.startFrame;
  return padForTransition ? base + TRANSITION_FRAMES : base;
};

export const AmericaVsIranVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#1A1714' }}>
      {/* Master Voiceover Track (91.36s, 2741 frames @ 30fps) */}
      <Audio src={AMIR_ASSETS.audio} volume={1} />

      {/* Ducked Documentary Foley & Stamp Impacts (-14dB to -18dB under VO) */}
      <Sequence from={271} durationInFrames={15}>
        <Audio src={AMIR_ASSETS.sfx.paperWhoosh} volume={0.18} />
      </Sequence>
      <Sequence from={406} durationInFrames={10}>
        <Audio src={AMIR_ASSETS.sfx.shutterClick} volume={0.18} />
      </Sequence>
      <Sequence from={454} durationInFrames={12}>
        <Audio src={AMIR_ASSETS.sfx.stampSlam} volume={0.22} />
      </Sequence>
      <Sequence from={665} durationInFrames={15}>
        <Audio src={AMIR_ASSETS.sfx.paperWhoosh} volume={0.18} />
      </Sequence>
      <Sequence from={713} durationInFrames={10}>
        <Audio src={AMIR_ASSETS.sfx.shutterClick} volume={0.16} />
      </Sequence>
      <Sequence from={761} durationInFrames={10}>
        <Audio src={AMIR_ASSETS.sfx.shutterClick} volume={0.16} />
      </Sequence>
      <Sequence from={805} durationInFrames={10}>
        <Audio src={AMIR_ASSETS.sfx.shutterClick} volume={0.16} />
      </Sequence>
      <Sequence from={990} durationInFrames={32}>
        <Audio src={AMIR_ASSETS.sfx.morseBurst} volume={0.11} />
      </Sequence>
      <Sequence from={1138} durationInFrames={15}>
        <Audio src={AMIR_ASSETS.sfx.paperWhoosh} volume={0.18} />
      </Sequence>
      <Sequence from={1280} durationInFrames={10}>
        <Audio src={AMIR_ASSETS.sfx.shutterClick} volume={0.18} />
      </Sequence>
      <Sequence from={1389} durationInFrames={10}>
        <Audio src={AMIR_ASSETS.sfx.shutterClick} volume={0.16} />
      </Sequence>
      <Sequence from={1650} durationInFrames={15}>
        <Audio src={AMIR_ASSETS.sfx.paperWhoosh} volume={0.18} />
      </Sequence>
      <Sequence from={1836} durationInFrames={12}>
        <Audio src={AMIR_ASSETS.sfx.stampSlam} volume={0.23} />
      </Sequence>
      <Sequence from={1895} durationInFrames={15}>
        <Audio src={AMIR_ASSETS.sfx.paperWhoosh} volume={0.18} />
      </Sequence>
      <Sequence from={2009} durationInFrames={12}>
        <Audio src={AMIR_ASSETS.sfx.stampSlam} volume={0.23} />
      </Sequence>
      <Sequence from={2053} durationInFrames={10}>
        <Audio src={AMIR_ASSETS.sfx.shutterClick} volume={0.18} />
      </Sequence>
      <Sequence from={2135} durationInFrames={12}>
        <Audio src={AMIR_ASSETS.sfx.stampSlam} volume={0.24} />
      </Sequence>
      <Sequence from={2439} durationInFrames={15}>
        <Audio src={AMIR_ASSETS.sfx.paperWhoosh} volume={0.18} />
      </Sequence>
      <Sequence from={2671} durationInFrames={10}>
        <Audio src={AMIR_ASSETS.sfx.shutterClick} volume={0.18} />
      </Sequence>

      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={sceneDuration(0, true)}>
          <Scene01CostHook />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={paperTearWipePresentation({ direction: 'left' })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={sceneDuration(1, true)}>
          <Scene02WarHeadline />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={shutterWipePresentation({ direction: 'left' })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={sceneDuration(2, true)}>
          <Scene03Feb28Strikes />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={whipPanPresentation({ direction: 'left', blurAmount: 24 })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={sceneDuration(3, true)}>
          <Scene04TargetsTriptych />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={rackFocusPresentation({ maxBlur: 16 })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={sceneDuration(4, true)}>
          <Scene05Retaliation />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={whipPanPresentation({ direction: 'down', blurAmount: 22 })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={sceneDuration(5, true)}>
          <Scene06GlobalEconomy />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={irisCutPresentation({ centerX: '68%', centerY: '54%' })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={sceneDuration(6, true)}>
          <Scene07HormuzZoom />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={shutterWipePresentation({ direction: 'right' })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={sceneDuration(7, true)}>
          <Scene08OilChokepoint />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={paperTearWipePresentation({ direction: 'right' })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={sceneDuration(8, true)}>
          <Scene09EconomicLeverage />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={whipPanPresentation({ direction: 'left', blurAmount: 24 })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={sceneDuration(9, true)}>
          <Scene10NavalBlockade />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={shutterWipePresentation({ direction: 'left' })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={sceneDuration(10, true)}>
          <Scene11CeasefireCollapse />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={rackFocusPresentation({ maxBlur: 18 })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={sceneDuration(11, true)}>
          <Scene12EndgameQuestion />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={paperTearWipePresentation({ direction: 'left' })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={sceneDuration(12, false)}>
          <Scene13GlobalRipple />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* Mandatory Global Film/Paper Grain & Physical Vignette */}
      <FilmPaperOverlay grainOpacity={0.09} vignetteStrength={0.44} mode="paper" />
    </AbsoluteFill>
  );
};
