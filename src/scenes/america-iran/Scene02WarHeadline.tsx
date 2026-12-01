import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  HandDrawnAnnotation,
  NewspaperHighlightCard,
  VOX_COLORS,
} from '../../components/vox';
import { AMIR_ASSETS } from '../../data/amir_assets';
import { ArchivalPhotoCard } from './shared';

/**
 * Scene 02 (9.10s - 13.55s | frames 273 - 406, dur 133f)
 * "That's what happened when the United States and Iran went to war."
 * Key word: "war" at global f387 (local f114).
 */
export const Scene02WarHeadline: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const tagSpring = spring({
    frame: Math.max(0, frame - 42),
    fps,
    config: { damping: 14, stiffness: 165 },
  });

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <NewspaperHighlightCard
        masthead="THE GLOBAL DISPATCH"
        issueMeta="SPECIAL REPORT • WASHINGTON // TEHRAN"
        dateLabel="BREAKING CONFLICT"
        headline="The United States and Iran went to war."
        highlightedPhrase="went to war."
        subhead="When regional hostilities between two major powers escalated into open military confrontation, energy markets and trade corridors felt it immediately."
        highlightStartFrame={64}
        highlightDurationFrames={28}
        rackFocusFrames={10}
        cutoutStartFrame={14}
        cutoutElement={
          <div style={{ position: 'relative', paddingTop: 24 }}>
            <ArchivalPhotoCard
              src={AMIR_ASSETS.images.usIranTalksWarm}
              tag="USA // IRAN"
              caption="DIPLOMACY SHATTERED INTO OPEN CONFLICT"
              width={620}
              height={420}
              rotation={1.8}
              enterFrame={10}
              mode="paper"
            />
            {/* Red confrontation badge cleanly at top-right without colliding with caption */}
            <div
              style={{
                position: 'absolute',
                top: 46,
                right: 32,
                backgroundColor: VOX_COLORS.paper.archivalRed,
                color: '#FAF6EE',
                fontWeight: 800,
                fontSize: 19,
                padding: '8px 18px',
                letterSpacing: '0.1em',
                transform: `scale(${interpolate(tagSpring, [0, 1], [0.8, 1])}) rotate(-1.5deg)`,
                opacity: interpolate(tagSpring, [0, 0.3], [0, 1], { extrapolateRight: 'clamp' }),
                boxShadow: '0 10px 24px rgba(0,0,0,0.28)',
              }}
            >
              DIRECT CONFRONTATION
            </div>
          </div>
        }
      />

      {/* Red marker underline beneath highlighted "went to war." */}
      <div style={{ position: 'absolute', left: 108, top: 554, pointerEvents: 'none' }}>
        <HandDrawnAnnotation
          variant="underline"
          width={360}
          height={44}
          startFrame={88}
          durationFrames={22}
          strokeWidth={8}
        />
      </div>
    </div>
  );
};
