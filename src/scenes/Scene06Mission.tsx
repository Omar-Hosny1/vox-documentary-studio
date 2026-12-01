import React from 'react';
import { AbsoluteFill } from 'remotion';
import { EvidenceCorkboard, VOX_COLORS } from '../components/vox';
import { GHOST_ARMY_ASSETS } from '../data/assets';

/**
 * Scene 06 (29.50s - 34.70s | frames 885 - 1041) — 1920x1080 Evidence Corkboard
 * "There was just one mission: make the enemy see an army that wasn't there."
 *
 * Local frames:
 * - 0..48  (29.5s - 31.1s): Wide shot of all 3 linked artifacts ("There was just one mission:")
 * - 48..75 (31.1s - 32.0s): Smooth swoop in on Operation Order #23
 * - 72     (31.9s): CLASSIFIED stamp slams + shake
 * - 88..112(32.4s - 33.2s): Red circle loops around "AN ARMY THAT WASN'T THERE"
 */
export const Scene06Mission: React.FC = () => {
  return (
    <AbsoluteFill>
      <EvidenceCorkboard
        worldWidth={2600}
        worldHeight={1600}
        pinnedPhotos={[
          {
            id: 'photo-tank',
            src: GHOST_ARMY_ASSETS.inflatableTank,
            caption: 'EXHIBIT A // INFLATABLE SH-4',
            x: 560,
            y: 780,
            width: 470,
            height: 360,
            rotation: -4.5,
            pinColor: VOX_COLORS.dark.crimson,
          },
          {
            id: 'photo-scouts',
            src: GHOST_ARMY_ASSETS.germanScouts,
            caption: 'EXHIBIT C // ENEMY LOOKOUT',
            x: 1960,
            y: 1020,
            width: 450,
            height: 330,
            rotation: 4.8,
            pinColor: VOX_COLORS.paper.highlightYellow,
          },
        ]}
        documents={[
          {
            id: 'mission-order',
            title: 'OPERATION ORDER #23',
            dateStamp: 'PRIORITY: ONE MISSION',
            excerpt:
              'Deploy inflatable armor, spoofed radio nets, and sonic trucks forward of Allied staging areas.',
            highlightedLine:
              "MAKE THE ENEMY SEE AN ARMY THAT WASN'T THERE.",
            x: 1260,
            y: 790,
            width: 720,
            rotation: -1.8,
            pinColor: VOX_COLORS.dark.crimson,
          },
          {
            id: 'recon-brief',
            title: 'ENEMY RECON INTERCEPT',
            dateStamp: 'SECTOR IV • CONFIRMED',
            excerpt:
              'German intelligence logs two full armored divisions stationed opposite Sector IV.',
            x: 1940,
            y: 610,
            width: 560,
            rotation: 3.4,
            pinColor: VOX_COLORS.paper.highlightYellow,
          },
        ]}
        connections={[
          ['photo-tank', 'mission-order'],
          ['mission-order', 'recon-brief'],
          ['recon-brief', 'photo-scouts'],
        ]}
        cameraKeyframes={[
          { frame: 0, x: 1260, y: 780, scale: 0.78, rotate: -1.2 },
          { frame: 44, x: 1260, y: 780, scale: 0.86, rotate: -0.6 },
          { frame: 74, x: 1260, y: 790, scale: 1.08, rotate: 0.2 },
          { frame: 156, x: 1265, y: 795, scale: 1.15, rotate: 0.0 },
        ]}
        stampText="CLASSIFIED"
        stampFrame={72}
        stampPosition={{ x: 1465, y: 545, rotation: -10 }}
        circleAnnotation={{
          x: 922,
          y: 822,
          width: 680,
          height: 128,
          startFrame: 88,
          durationFrames: 22,
          rotation: -1.6,
        }}
      />
    </AbsoluteFill>
  );
};
