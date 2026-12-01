import React from 'react';
import { AbsoluteFill, Easing, Img, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  deterministicJitter,
  getSteppedFrame,
  VOX_COLORS,
  VOX_FONTS,
} from '../../components/vox';
import { AMIR_ASSETS } from '../../data/amir_assets';
import { ChapterKicker, HighlightedWord, PaperDotBackground } from './shared';

/**
 * Scene 13 (81.38s - 91.36s | frames 2441 - 2741, dur 300f)
 * "Because this isn't just a war between America and Iran.
 *  It's a conflict that could reshape the entire Middle East,
 *  and affect the rest of the world."
 * Cues:
 * - local 0..128: UN Security Council + "Not just a war between America and Iran"
 * - local 128..230: Middle East satellite expanding shockwaves ("reshape the entire Middle East")
 * - local 230..300: 4-panel global impact mosaic + closing lockup ("affect the rest of the world")
 */
export const Scene13GlobalRipple: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const stepped = getSteppedFrame(frame, 3);

  const meMix = interpolate(frame, [122, 142], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const worldMix = interpolate(frame, [224, 242], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  const phase1Spring = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14, stiffness: 160 },
  });
  const phase2Spring = spring({
    frame: Math.max(0, frame - 130),
    fps,
    config: { damping: 14, stiffness: 160 },
  });
  const phase3Spring = spring({
    frame: Math.max(0, frame - 230),
    fps,
    config: { damping: 14, stiffness: 150 },
  });

  // Expanding concentric shockwave radii centered on Persian Gulf / Hormuz (1520, 560)
  const wave1 = interpolate(frame, [132, 235], [40, 1450], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.quad),
  });
  const wave2 = interpolate(frame, [152, 245], [40, 1300], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.quad),
  });
  const wave3 = interpolate(frame, [172, 255], [40, 1150], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.quad),
  });

  const mosaicItems = [
    { src: AMIR_ASSETS.images.refineryTwilight4k, label: 'GLOBAL ENERGY' },
    { src: AMIR_ASSETS.images.stockMarketDrop, label: 'FINANCIAL MARKETS' },
    { src: AMIR_ASSETS.images.hormuzTankerQueue, label: 'MARITIME TRADE' },
    { src: AMIR_ASSETS.images.unSecurityCouncil, label: 'WORLD DIPLOMACY' },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: VOX_COLORS.dark.background, overflow: 'hidden' }}>
      {/* PHASE 1 (0..142): UN Security Council Chamber */}
      {meMix < 0.99 && (
        <AbsoluteFill style={{ opacity: 1 - meMix }}>
          <Img
            src={AMIR_ASSETS.images.unSecurityCouncil}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${interpolate(frame, [0, 140], [1.03, 1.12], { extrapolateRight: 'clamp' })})`,
            }}
          />
          <AbsoluteFill
            style={{
              background:
                'linear-gradient(180deg, rgba(16,14,12,0.72) 0%, rgba(16,14,12,0.22) 50%, rgba(14,12,10,0.92) 100%)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              left: 96,
              right: 96,
              bottom: 92,
              textAlign: 'center',
              opacity: interpolate(phase1Spring, [0, 0.3], [0, 1], { extrapolateRight: 'clamp' }),
              transform: `translateY(${interpolate(phase1Spring, [0, 1], [38, 0])}px)`,
            }}
          >
            <div
              style={{
                display: 'inline-block',
                backgroundColor: VOX_COLORS.paper.archivalRed,
                color: '#FAF6EE',
                fontFamily: VOX_FONTS.mono,
                fontWeight: 700,
                fontSize: 20,
                letterSpacing: '0.18em',
                padding: '6px 18px',
                marginBottom: 18,
              }}
            >
              WIDER STAKES
            </div>
            <div
              style={{
                fontFamily: VOX_FONTS.serif,
                fontWeight: 900,
                fontSize: 66,
                lineHeight: 1.08,
                color: '#FAF6EE',
                textShadow: '0 12px 32px rgba(0,0,0,0.7)',
              }}
            >
              Not just a war between{' '}
              <span style={{ color: VOX_COLORS.paper.highlightYellow }}>America and Iran.</span>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* PHASE 2 (122..242): Middle East Reshaping Shockwave */}
      {meMix > 0.01 && worldMix < 0.99 && (
        <AbsoluteFill style={{ opacity: meMix * (1 - worldMix) }}>
          <Img
            src={AMIR_ASSETS.images.middleEastSatellite}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${interpolate(frame, [122, 240], [1.08, 1.0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })})`,
              filter: 'brightness(0.68) contrast(1.16)',
            }}
          />
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
            {[wave1, wave2, wave3].map((r, i) => (
              <circle
                key={i}
                cx="1540"
                cy="550"
                r={r}
                fill="none"
                stroke={i === 0 ? '#E74C3C' : '#F4D03F'}
                strokeWidth={i === 0 ? 6 : 4}
                strokeDasharray={i === 1 ? '18 10' : undefined}
                opacity={Math.max(0.15, 1 - r / 1500)}
              />
            ))}
          </svg>
          <AbsoluteFill
            style={{
              background:
                'linear-gradient(90deg, rgba(14,12,10,0.88) 0%, rgba(14,12,10,0.35) 55%, rgba(14,12,10,0.18) 100%)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              left: 88,
              bottom: 108,
              width: 960,
              opacity: interpolate(phase2Spring, [0, 0.3], [0, 1], { extrapolateRight: 'clamp' }),
              transform: `translateY(${interpolate(phase2Spring, [0, 1], [36, 0])}px)`,
            }}
          >
            <div
              style={{
                fontFamily: VOX_FONTS.mono,
                fontWeight: 700,
                fontSize: 20,
                letterSpacing: '0.18em',
                color: VOX_COLORS.paper.highlightYellow,
                marginBottom: 14,
              }}
            >
              REGIONAL TRANSFORMATION
            </div>
            <div
              style={{
                fontFamily: VOX_FONTS.serif,
                fontWeight: 900,
                fontSize: 72,
                lineHeight: 1.05,
                color: '#FAF6EE',
              }}
            >
              A conflict that could{' '}
              <HighlightedWord startFrame={172} durationFrames={26}>
                reshape
              </HighlightedWord>{' '}
              the entire Middle East.
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* PHASE 3 (224..300): Global 4-Panel Editorial Finale */}
      {worldMix > 0.01 && (
        <AbsoluteFill style={{ opacity: worldMix }}>
          <PaperDotBackground />

          {/* 2x2 Editorial Photo Grid */}
          <div
            style={{
              position: 'absolute',
              inset: 54,
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gridTemplateRows: '1fr 1fr',
              gap: 26,
            }}
          >
            {mosaicItems.map((m, idx) => {
              const jx = deterministicJitter(stepped, idx * 13 + 7) * 1.1;
              const jy = deterministicJitter(stepped, idx * 19 + 3) * 1.1;
              return (
                <div
                  key={m.label}
                  style={{
                    position: 'relative',
                    overflow: 'hidden',
                    border: `3px solid ${VOX_COLORS.paper.ink}`,
                    backgroundColor: '#161412',
                    transform: `translate(${jx}px, ${jy}px)`,
                  }}
                >
                  <Img
                    src={m.src}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      opacity: 0.72,
                      transform: `scale(${interpolate(frame, [224, 300], [1.02, 1.09], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })})`,
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      top: 16,
                      left: 16,
                      backgroundColor: VOX_COLORS.paper.ink,
                      color: VOX_COLORS.paper.highlightYellow,
                      fontFamily: VOX_FONTS.mono,
                      fontWeight: 700,
                      fontSize: 16,
                      letterSpacing: '0.14em',
                      padding: '5px 12px',
                    }}
                  >
                    {m.label}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Centered Bold Editorial Lockup */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              padding: '0 160px',
            }}
          >
            <div
              style={{
                backgroundColor: VOX_COLORS.paper.cardSurface,
                border: `5px solid ${VOX_COLORS.paper.ink}`,
                padding: '44px 68px',
                textAlign: 'center',
                boxShadow: '0 32px 72px rgba(14,12,10,0.48)',
                opacity: interpolate(phase3Spring, [0, 0.3], [0, 1], { extrapolateRight: 'clamp' }),
                transform: `scale(${interpolate(phase3Spring, [0, 1], [0.9, 1])})`,
              }}
            >
              <div
                style={{
                  fontFamily: VOX_FONTS.mono,
                  fontWeight: 700,
                  fontSize: 20,
                  letterSpacing: '0.2em',
                  color: VOX_COLORS.paper.archivalRed,
                  marginBottom: 14,
                }}
              >
                AMERICA VS. IRAN // GLOBAL IMPACT
              </div>
              <div
                style={{
                  fontFamily: VOX_FONTS.serif,
                  fontWeight: 900,
                  fontSize: 74,
                  lineHeight: 1.06,
                  color: VOX_COLORS.paper.ink,
                }}
              >
                ...and affect{' '}
                <HighlightedWord startFrame={258} durationFrames={26}>
                  the rest of the world.
                </HighlightedWord>
              </div>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* Top Left Chapter Bar on first two phases */}
      {worldMix < 0.5 && (
        <div style={{ position: 'absolute', top: 54, left: 76, zIndex: 25, opacity: 1 - worldMix * 2 }}>
          <ChapterKicker chapter="11" label="GLOBAL CONSEQUENCES" mode="dark" />
        </div>
      )}
    </AbsoluteFill>
  );
};
