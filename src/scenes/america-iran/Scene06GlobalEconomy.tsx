import React from 'react';
import { AbsoluteFill, Img, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  HandDrawnAnnotation,
  VOX_COLORS,
  VOX_FONTS,
  VoxDataChart,
} from '../../components/vox';
import { AMIR_ASSETS } from '../../data/amir_assets';
import { ArchivalPhotoCard, ChapterKicker, HighlightedWord, PaperDotBackground } from './shared';

/**
 * Scene 06 (38.00s - 42.65s | frames 1140 - 1280, dur 140f)
 * "And then, Iran made a move that threatened the entire global economy."
 * Key word: "economy" at global f1253 (local f113).
 */
export const Scene06GlobalEconomy: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpring = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 15, stiffness: 165 },
  });
  const chartSpring = spring({
    frame: Math.max(0, frame - 24),
    fps,
    config: { damping: 14, stiffness: 150 },
  });

  const panX = interpolate(frame, [0, 140], [0, -24], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <PaperDotBackground />

      {/* Top Editorial Header */}
      <div
        style={{
          position: 'absolute',
          top: 56,
          left: 88,
          right: 88,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: `3px solid ${VOX_COLORS.paper.ink}`,
          paddingBottom: 16,
        }}
      >
        <ChapterKicker chapter="05" label="SYSTEMIC SHOCKWAVE" />
        <div
          style={{
            fontFamily: VOX_FONTS.mono,
            fontWeight: 700,
            fontSize: 19,
            color: VOX_COLORS.paper.archivalRed,
            letterSpacing: '0.14em',
          }}
        >
          BEYOND THE BATTLEFIELD
        </div>
      </div>

      {/* Main Split Editorial Spread */}
      <div
        style={{
          position: 'absolute',
          top: 156,
          left: 88,
          right: 88,
          bottom: 74,
          display: 'grid',
          gridTemplateColumns: '1.05fr 0.95fr',
          gap: 54,
          alignItems: 'center',
        }}
      >
        {/* Left: Headline + Trading Floor Photo */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          <div
            style={{
              fontFamily: VOX_FONTS.serif,
              fontWeight: 900,
              fontSize: 64,
              lineHeight: 1.05,
              color: VOX_COLORS.paper.ink,
              opacity: interpolate(titleSpring, [0, 0.3], [0, 1], { extrapolateRight: 'clamp' }),
              transform: `translateY(${interpolate(titleSpring, [0, 1], [34, 0])}px)`,
            }}
          >
            A move that threatened the entire{' '}
            <HighlightedWord startFrame={92} durationFrames={22}>
              global economy.
            </HighlightedWord>
          </div>

          <div style={{ transform: `translateX(${panX * 0.5}px)` }}>
            <ArchivalPhotoCard
              src={AMIR_ASSETS.images.stockMarketDrop}
              tag="FINANCIAL CONTAGION"
              caption="ENERGY & EQUITIES REACT TO SUPPLY THREAT"
              width={780}
              height={430}
              rotation={-1.2}
              enterFrame={12}
              mode="paper"
            />
          </div>
        </div>

        {/* Right: Market Shock Trajectory Chart + Alert Banner */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 28,
            opacity: interpolate(chartSpring, [0, 0.3], [0, 1], { extrapolateRight: 'clamp' }),
            transform: `translateY(${interpolate(chartSpring, [0, 1], [48, 0])}px)`,
          }}
        >
          <div style={{ position: 'relative' }}>
            <VoxDataChart
              variant="timeline"
              kicker="EXHIBIT B // MARKET STRESS TRAJECTORY"
              title="Energy Risk Index Surges as Supply Threatens Global Trade"
              startFrame={26}
              durationFrames={68}
              points={[
                { label: 'PRE-WAR', value: 22, tag: 'BASELINE' },
                { label: 'FEB 28', value: 48, tag: 'STRIKES' },
                { label: 'RETALIATION', value: 64 },
                { label: 'CHOKEPOINT', value: 96, tag: 'PEAK RISK' },
              ]}
              style={{ width: '100%' }}
            />
            <div style={{ position: 'absolute', right: 42, top: 154, pointerEvents: 'none' }}>
              <HandDrawnAnnotation
                variant="circle"
                width={175}
                height={105}
                startFrame={98}
                durationFrames={18}
                strokeWidth={7}
              />
            </div>
          </div>

          <div
            style={{
              backgroundColor: VOX_COLORS.paper.ink,
              color: '#F5F1E8',
              padding: '24px 28px',
              borderLeft: `8px solid ${VOX_COLORS.paper.highlightYellow}`,
              boxShadow: '0 18px 36px rgba(22,22,22,0.18)',
            }}
          >
            <div
              style={{
                fontFamily: VOX_FONTS.mono,
                fontWeight: 700,
                fontSize: 18,
                color: VOX_COLORS.paper.highlightYellow,
                letterSpacing: '0.14em',
                marginBottom: 8,
              }}
            >
              PIVOT IN STRATEGY
            </div>
            <div
              style={{
                fontFamily: VOX_FONTS.sans,
                fontSize: 25,
                lineHeight: 1.38,
              }}
            >
              Rather than matching U.S. firepower head-on, Tehran aimed directly at the world&apos;s energy artery.
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
