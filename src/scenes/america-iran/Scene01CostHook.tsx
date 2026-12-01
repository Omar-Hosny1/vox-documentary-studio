import React from 'react';
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {
  deterministicJitter,
  getSteppedFrame,
  HandDrawnAnnotation,
  VOX_COLORS,
  VOX_FONTS,
} from '../../components/vox';
import { AMIR_ASSETS } from '../../data/amir_assets';
import { ChapterKicker, HighlightedWord, PaperDotBackground } from './shared';

/**
 * Scene 01 (0.00s - 9.10s | frames 0 - 273)
 * "Imagine waking up to find that a war thousands of miles away
 *  could suddenly make your gas, food, and electricity more expensive."
 */
export const Scene01CostHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Rack focus blur on opening frames
  const rackBlur = interpolate(frame, [0, 14], [10, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // Smooth 30fps camera drift on dark backdrop phase (0..135)
  const bgScale = interpolate(frame, [0, 140], [1.14, 1.24], {
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.quad),
  });

  // Transition into bright paper shock triptych at frame 134 ("could suddenly make your...")
  const paperReveal = interpolate(frame, [132, 148], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const headlineSpring = spring({
    frame: Math.max(0, frame - 2),
    fps,
    config: { damping: 16, stiffness: 150 },
  });
  const warBadgeSpring = spring({
    frame: Math.max(0, frame - 66),
    fps,
    config: { damping: 13, stiffness: 185 },
  });
  const distanceSpring = spring({
    frame: Math.max(0, frame - 92),
    fps,
    config: { damping: 15, stiffness: 160 },
  });

  // Triptych card pops synced to exact words: "gas" (f190), "food" (f196), "electricity" (f211)
  const gasSpring = spring({
    frame: Math.max(0, frame - 178),
    fps,
    config: { damping: 13, stiffness: 180 },
  });
  const foodSpring = spring({
    frame: Math.max(0, frame - 192),
    fps,
    config: { damping: 13, stiffness: 180 },
  });
  const powerSpring = spring({
    frame: Math.max(0, frame - 208),
    fps,
    config: { damping: 13, stiffness: 180 },
  });

  const stepped = getSteppedFrame(frame, 3);
  const jx = deterministicJitter(stepped, 11) * 1.1;
  const jy = deterministicJitter(stepped, 23) * 1.1;

  // Kinetic gas price tick-up during phase 2
  const priceCents = Math.round(interpolate(frame, [178, 258], [329, 469], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  }));
  const formattedGas = `$${(priceCents / 100).toFixed(2)}`;

  const cardDrift = interpolate(frame, [140, 273], [0, -18], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: VOX_COLORS.dark.background,
        overflow: 'hidden',
        filter: rackBlur > 0.1 ? `blur(${rackBlur.toFixed(2)}px)` : undefined,
      }}
    >
      {/* PHASE 1 (frames 0..140): Dark morning shock */}
      <AbsoluteFill style={{ transform: `scale(${bgScale})` }}>
        <Img
          src={AMIR_ASSETS.images.refineryNight}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'contrast(1.18) brightness(0.45) saturate(0.82)',
          }}
        />
      </AbsoluteFill>

      <AbsoluteFill
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(20,17,14,0.28) 0%, rgba(16,14,11,0.88) 100%)',
        }}
      />

      {/* Centered dark editorial hook */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '0 140px',
          textAlign: 'center',
          opacity: 1 - paperReveal,
        }}
      >
        <div
          style={{
            fontFamily: VOX_FONTS.mono,
            fontWeight: 700,
            fontSize: 22,
            letterSpacing: '0.24em',
            color: VOX_COLORS.paper.highlightYellow,
            textTransform: 'uppercase',
            marginBottom: 22,
            opacity: interpolate(headlineSpring, [0, 1], [0, 1]),
          }}
        >
          GLOBAL RIPPLE EFFECT // OPENING DISPATCH
        </div>

        <div
          style={{
            fontFamily: VOX_FONTS.serif,
            fontWeight: 900,
            fontSize: 92,
            lineHeight: 1.04,
            color: '#F5F1E8',
            transform: `translateY(${interpolate(headlineSpring, [0, 1], [36, 0])}px)`,
          }}
        >
          Imagine waking up to find that{' '}
          <span
            style={{
              display: 'inline-block',
              backgroundColor: VOX_COLORS.paper.archivalRed,
              color: '#FAF6EE',
              padding: '2px 22px 8px 22px',
              transform: `scale(${interpolate(warBadgeSpring, [0, 1], [0.7, 1])}) rotate(-1.2deg)`,
              opacity: interpolate(warBadgeSpring, [0, 0.3], [0, 1], { extrapolateRight: 'clamp' }),
            }}
          >
            a war
          </span>
        </div>

        <div
          style={{
            marginTop: 28,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 18,
            opacity: interpolate(distanceSpring, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(distanceSpring, [0, 1], [24, 0])}px)`,
          }}
        >
          <span
            style={{
              width: 56,
              height: 3,
              backgroundColor: VOX_COLORS.paper.highlightYellow,
            }}
          />
          <span
            style={{
              fontFamily: VOX_FONTS.condensed,
              fontWeight: 700,
              fontSize: 48,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: VOX_COLORS.dark.parchment,
            }}
          >
            THOUSANDS OF MILES AWAY
          </span>
          <span
            style={{
              width: 56,
              height: 3,
              backgroundColor: VOX_COLORS.paper.highlightYellow,
            }}
          />
        </div>
      </div>

      {/* PHASE 2 (frames 132..273): Paper Broadsheet Price-Shock Triptych */}
      {paperReveal > 0.01 && (
        <AbsoluteFill
          style={{
            clipPath: `inset(${(1 - paperReveal) * 100}% 0 0 0)`,
          }}
        >
          <PaperDotBackground />

          <div
            style={{
              position: 'absolute',
              top: 66,
              left: 96,
              right: 96,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderBottom: `3px solid ${VOX_COLORS.paper.ink}`,
              paddingBottom: 18,
            }}
          >
            <ChapterKicker chapter="01" label="THE HOUSEHOLD SHOCKWAVE" />
            <div
              style={{
                fontFamily: VOX_FONTS.mono,
                fontWeight: 700,
                fontSize: 20,
                color: VOX_COLORS.paper.archivalRed,
                letterSpacing: '0.12em',
              }}
            >
              EVERYDAY COST TRANSMISSION
            </div>
          </div>

          {/* Headline above triptych */}
          <div
            style={{
              position: 'absolute',
              top: 158,
              left: 96,
              right: 96,
              fontFamily: VOX_FONTS.serif,
              fontWeight: 900,
              fontSize: 56,
              lineHeight: 1.08,
              color: VOX_COLORS.paper.ink,
            }}
          >
            Could suddenly make your{' '}
            <HighlightedWord startFrame={186} durationFrames={14}>
              gas,
            </HighlightedWord>{' '}
            <HighlightedWord startFrame={198} durationFrames={14}>
              food,
            </HighlightedWord>{' '}
            and{' '}
            <HighlightedWord startFrame={212} durationFrames={20}>
              electricity
            </HighlightedWord>{' '}
            more expensive.
          </div>

          {/* 3-Card Cost Triptych */}
          <div
            style={{
              position: 'absolute',
              top: 325,
              left: 96,
              right: 96,
              bottom: 84,
              display: 'grid',
              gridTemplateColumns: '1fr 1fr 1fr',
              gap: 36,
              transform: `translateY(${cardDrift}px)`,
            }}
          >
            {/* Card 1: GAS */}
            <div
              style={{
                backgroundColor: VOX_COLORS.paper.cardSurface,
                border: `3px solid ${VOX_COLORS.paper.ink}`,
                padding: 20,
                display: 'flex',
                flexDirection: 'column',
                boxShadow: '0 20px 40px rgba(22,22,22,0.16)',
                opacity: interpolate(gasSpring, [0, 0.3], [0, 1], { extrapolateRight: 'clamp' }),
                transform: `translate(${jx}px, ${interpolate(gasSpring, [0, 1], [80, 0]) + jy}px) rotate(-0.8deg)`,
              }}
            >
              <div style={{ height: 320, overflow: 'hidden', position: 'relative' }}>
                <Img
                  src={AMIR_ASSETS.images.gasPrices}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transform: `scale(${interpolate(frame, [175, 273], [1.0, 1.09], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })})`,
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    bottom: 14,
                    right: 14,
                    backgroundColor: VOX_COLORS.paper.archivalRed,
                    color: '#FAF6EE',
                    fontFamily: VOX_FONTS.mono,
                    fontWeight: 700,
                    fontSize: 28,
                    padding: '6px 14px',
                  }}
                >
                  {formattedGas} ▲
                </div>
              </div>
              <div
                style={{
                  marginTop: 18,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                }}
              >
                <span
                  style={{
                    fontFamily: VOX_FONTS.condensed,
                    fontWeight: 700,
                    fontSize: 44,
                    color: VOX_COLORS.paper.ink,
                  }}
                >
                  01 / FUEL & GAS
                </span>
                <span
                  style={{
                    fontFamily: VOX_FONTS.mono,
                    fontWeight: 700,
                    fontSize: 20,
                    color: VOX_COLORS.paper.archivalRed,
                  }}
                >
                  CRUDE SURGE
                </span>
              </div>
              <div
                style={{
                  marginTop: 8,
                  fontFamily: VOX_FONTS.sans,
                  fontSize: 22,
                  lineHeight: 1.35,
                  color: VOX_COLORS.paper.mutedInk,
                }}
              >
                Tanker risk pushes refinery feedstock and pump prices higher overnight.
              </div>
            </div>

            {/* Card 2: FOOD */}
            <div
              style={{
                backgroundColor: VOX_COLORS.paper.cardSurface,
                border: `3px solid ${VOX_COLORS.paper.ink}`,
                padding: 20,
                display: 'flex',
                flexDirection: 'column',
                boxShadow: '0 20px 40px rgba(22,22,22,0.16)',
                opacity: interpolate(foodSpring, [0, 0.3], [0, 1], { extrapolateRight: 'clamp' }),
                transform: `translate(${-jx}px, ${interpolate(foodSpring, [0, 1], [80, 0]) - jy}px) rotate(0.6deg)`,
              }}
            >
              <div
                style={{
                  height: 320,
                  backgroundColor: '#1E1A16',
                  position: 'relative',
                  overflow: 'hidden',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Img
                  src={AMIR_ASSETS.images.tankerFleetAnchored}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    opacity: 0.48,
                  }}
                />
                {/* Freight & Supply Chain SVG diagram */}
                <svg width="420" height="240" viewBox="0 0 420 240" style={{ position: 'relative', zIndex: 2 }}>
                  <rect x="12" y="28" width="396" height="184" rx="4" fill="rgba(245,241,232,0.94)" stroke="#161616" strokeWidth="3" />
                  <text x="30" y="66" fill="#C0392B" fontFamily={VOX_FONTS.mono} fontWeight="700" fontSize="16">
                    FREIGHT &amp; FERTILIZER CHAIN
                  </text>
                  <polyline
                    points="34,168 104,154 172,140 242,110 310,82 378,52"
                    fill="none"
                    stroke="#C0392B"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <polygon points="365,48 386,48 378,68" fill="#C0392B" />
                  <text x="30" y="196" fill="#161616" fontFamily={VOX_FONTS.sans} fontWeight="700" fontSize="15.5">
                    SHIPPING + DIESEL + GROCERY MARKUP
                  </text>
                </svg>
              </div>
              <div
                style={{
                  marginTop: 18,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                }}
              >
                <span
                  style={{
                    fontFamily: VOX_FONTS.condensed,
                    fontWeight: 700,
                    fontSize: 44,
                    color: VOX_COLORS.paper.ink,
                  }}
                >
                  02 / FOOD &amp; FREIGHT
                </span>
                <span
                  style={{
                    fontFamily: VOX_FONTS.mono,
                    fontWeight: 700,
                    fontSize: 20,
                    color: VOX_COLORS.paper.archivalRed,
                  }}
                >
                  TRANSIT COST
                </span>
              </div>
              <div
                style={{
                  marginTop: 8,
                  fontFamily: VOX_FONTS.sans,
                  fontSize: 22,
                  lineHeight: 1.35,
                  color: VOX_COLORS.paper.mutedInk,
                }}
              >
                Diesel, shipping insurance, and petrochemical inputs lift supermarket bills.
              </div>
            </div>

            {/* Card 3: ELECTRICITY */}
            <div
              style={{
                backgroundColor: VOX_COLORS.paper.cardSurface,
                border: `3px solid ${VOX_COLORS.paper.ink}`,
                padding: 20,
                display: 'flex',
                flexDirection: 'column',
                boxShadow: '0 20px 40px rgba(22,22,22,0.16)',
                opacity: interpolate(powerSpring, [0, 0.3], [0, 1], { extrapolateRight: 'clamp' }),
                transform: `translate(${jx}px, ${interpolate(powerSpring, [0, 1], [80, 0]) + jy}px) rotate(-0.5deg)`,
              }}
            >
              <div style={{ height: 320, overflow: 'hidden', position: 'relative' }}>
                <Img
                  src={AMIR_ASSETS.images.refineryNight}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transform: `scale(${interpolate(frame, [205, 273], [1.0, 1.09], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })})`,
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    top: 14,
                    left: 14,
                    backgroundColor: VOX_COLORS.paper.highlightYellow,
                    color: VOX_COLORS.paper.ink,
                    fontFamily: VOX_FONTS.mono,
                    fontWeight: 700,
                    fontSize: 18,
                    padding: '5px 12px',
                    border: `2px solid ${VOX_COLORS.paper.ink}`,
                  }}
                >
                  POWER &amp; LNG GRIDS
                </div>
              </div>
              <div
                style={{
                  marginTop: 18,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                }}
              >
                <span
                  style={{
                    fontFamily: VOX_FONTS.condensed,
                    fontWeight: 700,
                    fontSize: 44,
                    color: VOX_COLORS.paper.ink,
                  }}
                >
                  03 / ELECTRICITY
                </span>
                <span
                  style={{
                    fontFamily: VOX_FONTS.mono,
                    fontWeight: 700,
                    fontSize: 20,
                    color: VOX_COLORS.paper.archivalRed,
                  }}
                >
                  GRID SPIKE
                </span>
              </div>
              <div
                style={{
                  marginTop: 8,
                  fontFamily: VOX_FONTS.sans,
                  fontSize: 22,
                  lineHeight: 1.35,
                  color: VOX_COLORS.paper.mutedInk,
                }}
              >
                Natural gas &amp; oil volatility radiates straight into household utility bills.
              </div>
            </div>
          </div>

          {/* Red hand-drawn underline beneath "expensive." */}
          <div style={{ position: 'absolute', left: 94, top: 274, pointerEvents: 'none' }}>
            <HandDrawnAnnotation
              variant="underline"
              width={295}
              height={40}
              startFrame={228}
              durationFrames={20}
              strokeWidth={7}
            />
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
