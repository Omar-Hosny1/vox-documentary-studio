import React from 'react';
import { AbsoluteFill, Easing, Img, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  HandDrawnAnnotation,
  VOX_COLORS,
  VOX_FONTS,
  VoxDataChart,
} from '../../components/vox';
import { AMIR_ASSETS } from '../../data/amir_assets';
import { ArchivalPhotoCard, ChapterKicker, HighlightedWord } from './shared';

/**
 * Scene 08 (46.30s - 55.08s | frames 1389 - 1652, dur 263f)
 * "This narrow waterway is one of the world's most important oil shipping routes.
 *  A huge share of global oil trade passes through it."
 * Cues:
 * - local 0..151: "This narrow waterway is one of the world's most important oil shipping routes."
 * - local 151..263: "A huge share of global oil trade passes through it."
 */
export const Scene08OilChokepoint: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Smooth crossfade from Hormuz peninsula aerial -> wide tanker queue at local f140
  const queueMix = interpolate(frame, [136, 158], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  const bgScale = interpolate(frame, [0, 263], [1.03, 1.14], {
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.quad),
  });

  // Animated shipping corridor path length
  const laneDraw = interpolate(frame, [18, 95], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // Stepped cargo flow pulse along corridor
  const dashOffset = -(frame * 2.4);

  const infoSpring = spring({
    frame: Math.max(0, frame - 12),
    fps,
    config: { damping: 14, stiffness: 155 },
  });
  const secondSpring = spring({
    frame: Math.max(0, frame - 150),
    fps,
    config: { damping: 14, stiffness: 155 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: VOX_COLORS.dark.background, overflow: 'hidden' }}>
      {/* Backdrop A: Strait of Hormuz Peninsula Aerial */}
      <AbsoluteFill style={{ transform: `scale(${bgScale})`, opacity: 1 - queueMix }}>
        <Img
          src={AMIR_ASSETS.images.hormuzPeninsulaAerial}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </AbsoluteFill>

      {/* Backdrop B: Wide Tanker Queue */}
      {queueMix > 0.01 && (
        <AbsoluteFill style={{ transform: `scale(${bgScale})`, opacity: queueMix }}>
          <Img
            src={AMIR_ASSETS.images.hormuzTankerQueue}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </AbsoluteFill>
      )}

      {/* Directional contrast gradient */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(90deg, rgba(16,14,12,0.88) 0%, rgba(16,14,12,0.45) 45%, rgba(16,14,12,0.18) 100%)',
        }}
      />

      {/* Animated SVG Oil Transit Lanes overlaid on aerial strait (first beat) */}
      <svg
        width="1920"
        height="1080"
        viewBox="0 0 1920 1080"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 1 - queueMix * 0.65 }}
      >
        <path
          d="M 1690 735 C 1460 615, 1340 445, 1185 335 C 1070 255, 895 280, 620 265"
          fill="none"
          stroke="#F4D03F"
          strokeWidth="8"
          strokeDasharray="24 14"
          strokeDashoffset={dashOffset}
          opacity={laneDraw}
        />
        <path
          d="M 1720 695 C 1495 585, 1365 415, 1210 315 C 1095 235, 920 258, 650 245"
          fill="none"
          stroke="#C0392B"
          strokeWidth="5"
          strokeDasharray="16 12"
          strokeDashoffset={dashOffset * 1.15}
          opacity={laneDraw * 0.9}
        />
        {laneDraw > 0.7 && (
          <g>
            <rect x="1225" y="345" width="290" height="44" fill="#161412" stroke="#F4D03F" strokeWidth="2.5" />
            <text
              x="1245"
              y="374"
              fill="#F4D03F"
              fontFamily={VOX_FONTS.mono}
              fontWeight="700"
              fontSize="20"
            >
              OIL TRANSIT CORRIDOR
            </text>
          </g>
        )}
      </svg>

      {/* Left Editorial Panel */}
      <div
        style={{
          position: 'absolute',
          top: 56,
          left: 76,
          width: 660,
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
        }}
      >
        <ChapterKicker chapter="07" label="CRITICAL OIL CORRIDOR" mode="dark" />

        <div
          style={{
            backgroundColor: VOX_COLORS.paper.cardSurface,
            border: `3px solid ${VOX_COLORS.paper.ink}`,
            padding: '28px 32px',
            boxShadow: '0 24px 48px rgba(0,0,0,0.45)',
            opacity: interpolate(infoSpring, [0, 0.3], [0, 1], { extrapolateRight: 'clamp' }),
            transform: `translateY(${interpolate(infoSpring, [0, 1], [36, 0])}px)`,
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
            MARITIME ARTERY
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
            One of the world&apos;s most vital{' '}
            <HighlightedWord startFrame={72} durationFrames={26}>
              oil shipping routes.
            </HighlightedWord>
          </div>
        </div>

        {/* Second beat card: Global Oil Share + 4K Refinery inset */}
        {frame >= 140 && (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 20,
              opacity: interpolate(secondSpring, [0, 0.3], [0, 1], { extrapolateRight: 'clamp' }),
              transform: `translateY(${interpolate(secondSpring, [0, 1], [44, 0])}px)`,
            }}
          >
            <VoxDataChart
              variant="comparison"
              mode="paper"
              kicker="GLOBAL ENERGY SUPPLY"
              title="Why One Narrow Strait Matters Worldwide"
              startFrame={154}
              durationFrames={34}
              bars={[
                {
                  label: 'SEABORNE OIL FLOW EXPOSURE',
                  value: 88,
                  displayValue: 'CRITICAL',
                  highlight: true,
                  note: 'A huge share of global crude & LNG passes directly through Hormuz',
                },
                {
                  label: 'ALTERNATIVE PIPELINE CAPACITY',
                  value: 28,
                  displayValue: 'LIMITED',
                  note: 'Overland bypass routes cannot replace full maritime volume',
                },
              ]}
              style={{ width: '100%' }}
            />
          </div>
        )}
      </div>

      {/* Bottom Right 4K Refinery Inset Card */}
      {frame >= 158 && (
        <div style={{ position: 'absolute', right: 76, bottom: 64 }}>
          <ArchivalPhotoCard
            src={AMIR_ASSETS.images.refineryTwilight4k}
            tag="GLOBAL REFINERIES"
            caption="EXPORT TERMINALS DEPEND ON OPEN TRANSIT"
            width={480}
            height={260}
            rotation={1.4}
            enterFrame={158}
            mode="paper"
          />
          <div style={{ position: 'absolute', left: -175, top: 88, pointerEvents: 'none' }}>
            <HandDrawnAnnotation
              variant="arrow"
              width={165}
              height={90}
              color="#F4D03F"
              startFrame={182}
              durationFrames={18}
              rotation={8}
            />
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
