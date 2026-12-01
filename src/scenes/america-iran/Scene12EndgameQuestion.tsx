import React from 'react';
import { AbsoluteFill, Easing, Img, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  HandDrawnAnnotation,
  VOX_COLORS,
  VOX_FONTS,
} from '../../components/vox';
import { AMIR_ASSETS } from '../../data/amir_assets';
import { ChapterKicker, HighlightedWord } from './shared';

/**
 * Scene 12 (73.90s - 81.38s | frames 2217 - 2441, dur 224f)
 * "Now, both countries face a difficult question.
 *  How do you end a war when neither side wants to look defeated?"
 * Cues:
 * - local 0..99: "Now, both countries face a difficult question."
 * - local 99..224: "How do you end a war when neither side wants to look defeated?" ("defeated?" at local 195)
 */
export const Scene12EndgameQuestion: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Symmetrical slow push-in toward the gap between US and Iranian flags
  const bgScale = interpolate(frame, [0, 224], [1.02, 1.15], {
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.quad),
  });

  const qPromptSpring = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 15, stiffness: 155 },
  });

  const mainQSpring = spring({
    frame: Math.max(0, frame - 96),
    fps,
    config: { damping: 14, stiffness: 145 },
  });

  const promptFadeOut = interpolate(frame, [88, 106], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: VOX_COLORS.dark.background, overflow: 'hidden' }}>
      {/* Symmetrical Dark Standoff Photo */}
      <AbsoluteFill style={{ transform: `scale(${bgScale})`, transformOrigin: '50% 42%' }}>
        <Img
          src={AMIR_ASSETS.images.usIranStandoffDark}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: '50% 44%',
            filter: 'contrast(1.12) brightness(0.68)',
          }}
        />
      </AbsoluteFill>

      {/* Moody spotlight + dark bottom scrim for crisp serif readability */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(14,12,10,0.52) 0%, rgba(14,12,10,0.22) 38%, rgba(12,10,8,0.92) 82%, rgba(12,10,8,0.97) 100%)',
        }}
      />

      {/* Top Left Chapter Bar + Top Flag Labels */}
      <div
        style={{
          position: 'absolute',
          top: 54,
          left: 76,
          right: 76,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <ChapterKicker chapter="10" label="THE STRATEGIC DEADLOCK" mode="dark" />
        <div
          style={{
            fontFamily: VOX_FONTS.mono,
            fontWeight: 700,
            fontSize: 18,
            letterSpacing: '0.16em',
            color: VOX_COLORS.dark.parchment,
            backgroundColor: 'rgba(22, 19, 16, 0.8)',
            padding: '8px 18px',
            border: '1px solid rgba(223, 213, 195, 0.35)',
          }}
        >
          WASHINGTON ⇄ TEHRAN
        </div>
      </div>

      {/* Sub-beat 1: "A difficult question." (0..104) */}
      {frame < 110 && (
        <div
          style={{
            position: 'absolute',
            left: 140,
            right: 140,
            bottom: 145,
            textAlign: 'center',
            opacity: promptFadeOut * interpolate(qPromptSpring, [0, 0.3], [0, 1], { extrapolateRight: 'clamp' }),
            transform: `translateY(${interpolate(qPromptSpring, [0, 1], [32, 0])}px)`,
          }}
        >
          <div
            style={{
              display: 'inline-block',
              fontFamily: VOX_FONTS.mono,
              fontWeight: 700,
              fontSize: 22,
              letterSpacing: '0.2em',
              color: VOX_COLORS.paper.highlightYellow,
              marginBottom: 14,
            }}
          >
            NO EASY OFF-RAMP
          </div>
          <div
            style={{
              fontFamily: VOX_FONTS.serif,
              fontWeight: 900,
              fontSize: 74,
              lineHeight: 1.08,
              color: '#FAF6EE',
            }}
          >
            Both countries face a difficult question.
          </div>
        </div>
      )}

      {/* Sub-beat 2: Core Documentary Question (96..224) */}
      {frame >= 94 && (
        <div
          style={{
            position: 'absolute',
            left: 140,
            right: 140,
            bottom: 92,
            textAlign: 'center',
            opacity: interpolate(mainQSpring, [0, 0.3], [0, 1], { extrapolateRight: 'clamp' }),
            transform: `translateY(${interpolate(mainQSpring, [0, 1], [40, 0])}px)`,
          }}
        >
          <div
            style={{
              backgroundColor: 'rgba(22, 19, 16, 0.88)',
              borderTop: `4px solid ${VOX_COLORS.paper.highlightYellow}`,
              borderBottom: `4px solid ${VOX_COLORS.paper.archivalRed}`,
              padding: '38px 54px 44px 54px',
              boxShadow: '0 26px 56px rgba(0,0,0,0.65)',
              display: 'inline-block',
              maxWidth: 1460,
            }}
          >
            <div
              style={{
                fontFamily: VOX_FONTS.serif,
                fontWeight: 900,
                fontSize: 64,
                lineHeight: 1.14,
                color: '#FAF6EE',
              }}
            >
              How do you end a war when neither side wants to{' '}
              <HighlightedWord startFrame={178} durationFrames={26}>
                look defeated?
              </HighlightedWord>
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', paddingRight: 42, marginTop: 4 }}>
              <HandDrawnAnnotation
                variant="underline"
                width={380}
                height={34}
                color={VOX_COLORS.paper.archivalRed}
                startFrame={192}
                durationFrames={20}
                strokeWidth={7}
              />
            </div>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
