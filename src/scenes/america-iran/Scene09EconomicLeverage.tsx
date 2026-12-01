import React from 'react';
import { AbsoluteFill } from 'remotion';
import { EvidenceCorkboard, VOX_COLORS } from '../../components/vox';
import { AMIR_ASSETS } from '../../data/amir_assets';
import { ChapterKicker } from './shared';

/**
 * Scene 09 (55.08s - 63.22s | frames 1652 - 1897, dur 245f)
 * "By threatening ships and restricting traffic, Iran gained something more powerful than another missile: economic leverage."
 * Key word: "leverage" at global f1864 (local f212); "more powerful than another missile" local 83..184.
 */
export const Scene09EconomicLeverage: React.FC = () => {
  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <EvidenceCorkboard
        worldWidth={2400}
        worldHeight={1600}
        documents={[
          {
            id: 'doc-traffic',
            title: 'Maritime Traffic Restricted',
            dateStamp: 'HORMUZ DISPATCH // SHIPPING ALERT',
            excerpt:
              'Commercial tankers halt at anchor outside the strait as war-risk premiums spike and transit threats escalate.',
            highlightedLine: 'Threatening ships slows global cargo flow.',
            x: 720,
            y: 660,
            width: 580,
            rotation: -2.2,
            pinColor: VOX_COLORS.dark.crimson,
          },
          {
            id: 'doc-leverage',
            title: 'Asymmetric Chokepoint Power',
            dateStamp: 'STRATEGIC ASSESSMENT',
            excerpt:
              'Even without matching U.S. air superiority, disrupting energy transit pressures allies, inflation, and markets.',
            highlightedLine: 'More powerful than another missile: ECONOMIC LEVERAGE.',
            x: 1580,
            y: 1080,
            width: 630,
            rotation: 1.2,
            pinColor: '#F4D03F',
          },
        ]}
        pinnedPhotos={[
          {
            id: 'photo-anchored',
            src: AMIR_ASSETS.images.tankerFleetAnchored,
            caption: 'TANKER FLEET HELD AT ANCHOR',
            x: 1320,
            y: 410,
            width: 500,
            height: 310,
            rotation: 2.5,
            pinColor: VOX_COLORS.dark.crimson,
          },
          {
            id: 'photo-vertical',
            src: AMIR_ASSETS.images.hormuzVerticalAerial,
            caption: 'NARROW BOTTLENECK // HORMUZ',
            x: 720,
            y: 1120,
            width: 390,
            height: 440,
            rotation: -3.0,
            pinColor: '#F4D03F',
          },
        ]}
        connections={[
          ['doc-traffic', 'photo-anchored'],
          ['photo-anchored', 'doc-leverage'],
          ['doc-traffic', 'photo-vertical'],
          ['photo-vertical', 'doc-leverage'],
        ]}
        cameraKeyframes={[
          { frame: 0, x: 960, y: 690, scale: 0.92, rotate: -0.6 },
          { frame: 82, x: 1140, y: 640, scale: 0.95, rotate: 0.3 },
          { frame: 165, x: 1470, y: 940, scale: 1.02, rotate: 0.6 },
          { frame: 245, x: 1555, y: 980, scale: 1.08, rotate: 0.2 },
        ]}
        circleAnnotation={{
          x: 1295,
          y: 1142,
          width: 568,
          height: 145,
          startFrame: 142,
          durationFrames: 24,
          rotation: -1.2,
        }}
        stampText="ECONOMIC LEVERAGE"
        stampFrame={184}
        stampPosition={{ x: 1585, y: 740, rotation: -5 }}
      />

      {/* Persistent Top Left Chapter Pill */}
      <div style={{ position: 'absolute', top: 48, left: 68, zIndex: 30 }}>
        <ChapterKicker chapter="08" label="ASYMMETRIC LEVERAGE" mode="dark" />
      </div>
    </AbsoluteFill>
  );
};
