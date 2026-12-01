import React from 'react';
import { AbsoluteFill, Easing, Img, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  HandDrawnAnnotation,
  VOX_COLORS,
  VOX_FONTS,
} from '../../components/vox';
import { AMIR_ASSETS } from '../../data/amir_assets';
import { ChapterKicker, EditorialStamp, HighlightedWord } from './shared';

/**
 * Scene 10 (63.23s - 68.42s | frames 1897 - 2053, dur 156f)
 * "The United States responded with military operations and a naval blockade."
 * Cues:
 * - local 0..101: "The United States responded with military operations"
 * - local 101..156: "and a naval blockade."
 */
export const Scene10NavalBlockade: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leftSlide = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: { damping: 15, stiffness: 165 },
  });
  const rightSlide = spring({
    frame: Math.max(0, frame - 82),
    fps,
    config: { damping: 14, stiffness: 165 },
  });
  const barrierDraw = interpolate(frame, [96, 134], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // Impact micro-shake on "NAVAL BLOCKADE" stamp at local f112 (global f2009)
  const stampLocal = frame - 112;
  const shakeX =
    stampLocal >= 0 && stampLocal < 12
      ? Math.sin(stampLocal * 3.1) * Math.max(0, 1 - stampLocal / 12) * 8
      : 0;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: VOX_COLORS.dark.background,
        overflow: 'hidden',
        transform: `translateX(${shakeX}px)`,
      }}
    >
      {/* Left Panel: US Carrier Air & Naval Operations */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: 0,
          width: '54%',
          overflow: 'hidden',
          transform: `translateX(${interpolate(leftSlide, [0, 1], [-120, 0])}px)`,
        }}
      >
        <Img
          src={AMIR_ASSETS.images.usCarrierDeck}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `scale(${interpolate(frame, [0, 156], [1.03, 1.12], { extrapolateRight: 'clamp' })})`,
          }}
        />
        <AbsoluteFill
          style={{
            background:
              'linear-gradient(180deg, rgba(16,14,12,0.72) 0%, rgba(16,14,12,0.18) 48%, rgba(16,14,12,0.88) 100%)',
          }}
        />
      </div>

      {/* Right Panel: Iranian N.I.T.C. Tanker Contested */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          right: 0,
          width: '49%',
          clipPath: 'polygon(8% 0%, 100% 0%, 100% 100%, 0% 100%)',
          overflow: 'hidden',
          opacity: interpolate(rightSlide, [0, 0.3], [0, 1], { extrapolateRight: 'clamp' }),
          transform: `translateX(${interpolate(rightSlide, [0, 1], [140, 0])}px)`,
        }}
      >
        <Img
          src={AMIR_ASSETS.images.iranNitcTanker}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `scale(${interpolate(frame, [80, 156], [1.04, 1.12], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })})`,
          }}
        />
        <AbsoluteFill
          style={{
            background:
              'linear-gradient(180deg, rgba(16,14,12,0.55) 0%, rgba(16,14,12,0.12) 55%, rgba(16,14,12,0.85) 100%)',
          }}
        />
      </div>

      {/* Animated Diagonal SVG Blockade Perimeter Line */}
      <svg
        width="1920"
        height="1080"
        viewBox="0 0 1920 1080"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      >
        <line
          x1="1055"
          y1="0"
          x2="978"
          y2="1080"
          stroke="#F4D03F"
          strokeWidth="10"
          strokeDasharray="24 14"
          strokeDashoffset={1200 * (1 - barrierDraw)}
        />
        <line
          x1="1068"
          y1="0"
          x2="991"
          y2="1080"
          stroke="#C0392B"
          strokeWidth="4"
          strokeDasharray={1200}
          strokeDashoffset={1200 * (1 - barrierDraw)}
        />
      </svg>

      {/* Top Left Chapter Bar */}
      <div style={{ position: 'absolute', top: 54, left: 74 }}>
        <ChapterKicker chapter="09" label="U.S. COUNTER-RESPONSE" mode="dark" />
      </div>

      {/* Left Bottom Headline Card */}
      <div
        style={{
          position: 'absolute',
          left: 74,
          bottom: 72,
          width: 780,
          backgroundColor: 'rgba(245, 241, 232, 0.96)',
          border: `3px solid ${VOX_COLORS.paper.ink}`,
          padding: '24px 30px',
          boxShadow: '0 22px 44px rgba(0,0,0,0.48)',
        }}
      >
        <div
          style={{
            fontFamily: VOX_FONTS.mono,
            fontWeight: 700,
            fontSize: 17,
            letterSpacing: '0.14em',
            color: VOX_COLORS.paper.archivalRed,
            marginBottom: 8,
          }}
        >
          MARITIME ENFORCEMENT
        </div>
        <div
          style={{
            fontFamily: VOX_FONTS.serif,
            fontWeight: 900,
            fontSize: 44,
            lineHeight: 1.08,
            color: VOX_COLORS.paper.ink,
          }}
        >
          U.S. military operations &amp; a{' '}
          <HighlightedWord startFrame={106} durationFrames={22}>
            naval blockade.
          </HighlightedWord>
        </div>
      </div>

      {/* Right Tanker Callout + Slamming Stamp */}
      {frame >= 100 && (
        <div
          style={{
            position: 'absolute',
            right: 92,
            top: 90,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-end',
            gap: 20,
          }}
        >
          <EditorialStamp
            text="NAVAL BLOCKADE"
            startFrame={112}
            fontSize={42}
            rotation={-4}
          />
          <div
            style={{
              backgroundColor: 'rgba(22, 19, 16, 0.88)',
              border: `2px solid ${VOX_COLORS.paper.highlightYellow}`,
              padding: '10px 16px',
              fontFamily: VOX_FONTS.mono,
              fontWeight: 700,
              fontSize: 17,
              color: '#FAF6EE',
            }}
          >
            IRANIAN N.I.T.C. TANKER TRAFFIC INTERDICTED
          </div>
        </div>
      )}

      {/* Hand-drawn circle directly around the N.I.T.C. tanker hull */}
      <div style={{ position: 'absolute', right: 175, top: 375, pointerEvents: 'none' }}>
        <HandDrawnAnnotation
          variant="circle"
          width={430}
          height={225}
          color="#F4D03F"
          startFrame={118}
          durationFrames={20}
          strokeWidth={6}
          rotation={-12}
        />
      </div>
    </AbsoluteFill>
  );
};
