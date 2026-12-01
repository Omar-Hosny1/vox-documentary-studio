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
  HandDrawnAnnotation,
  VOX_COLORS,
  VOX_FONTS,
  VoxDataChart,
} from '../components/vox';
import { GHOST_ARMY_ASSETS } from '../data/assets';

/**
 * Scene 07 (34.70s - 39.50s | frames 1041 - 1185) — 1920x1080 Split Triumph + Timeline Graph
 * "And it worked. The deception helped protect real Allied operations."
 */
export const Scene07Impact: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const workedSpring = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 14, stiffness: 180 },
  });

  const splitProgress = interpolate(frame, [38, 56], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  const highlightSweep = interpolate(frame, [78, 114], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  const decoySlideX = interpolate(splitProgress, [0, 1], [-980, 0]);
  const summarySlideX = interpolate(splitProgress, [0, 1], [1020, 0]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: VOX_COLORS.paper.background,
        backgroundImage: `radial-gradient(${VOX_COLORS.paper.dotGrid} 2.2px, transparent 2.2px)`,
        backgroundSize: '30px 30px',
        overflow: 'hidden',
      }}
    >
      {/* Opening Full-Frame Hook ("AND IT WORKED.") docking into header */}
      <div
        style={{
          position: 'absolute',
          left: 84,
          right: 84,
          top: interpolate(splitProgress, [0, 1], [370, 54]),
          transform: `scale(${interpolate(splitProgress, [0, 1], [1.35, 1.0]) * interpolate(workedSpring, [0, 1], [0.9, 1])})`,
          transformOrigin: 'left top',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: splitProgress > 0.5 ? `3px solid ${VOX_COLORS.paper.ink}` : 'none',
          paddingBottom: 14,
        }}
      >
        <div>
          <div
            style={{
              display: 'inline-block',
              backgroundColor: VOX_COLORS.paper.archivalRed,
              color: '#FAF7F0',
              fontFamily: VOX_FONTS.condensed,
              fontWeight: 700,
              fontSize: 28,
              letterSpacing: '0.12em',
              padding: '6px 18px',
              marginBottom: 8,
            }}
          >
            DECEPTION CONFIRMED • SHAEF REPORT
          </div>
          <h2
            style={{
              fontFamily: VOX_FONTS.serif,
              fontWeight: 900,
              fontSize: 80,
              lineHeight: 0.96,
              margin: 0,
              color: VOX_COLORS.paper.ink,
            }}
          >
            And it worked.
          </h2>
          <div style={{ marginTop: 2 }}>
            <HandDrawnAnnotation
              variant="underline"
              width={430}
              height={34}
              startFrame={14}
              durationFrames={16}
            />
          </div>
        </div>
      </div>

      {/* Widescreen Split-Screen Body */}
      <div
        style={{
          position: 'absolute',
          left: 84,
          right: 84,
          top: 256,
          bottom: 58,
          display: 'grid',
          gridTemplateColumns: '1fr 1.08fr',
          gap: 48,
          opacity: splitProgress,
        }}
      >
        {/* LEFT COLUMN: WHAT ENEMY RECON WATCHED */}
        <div
          style={{
            backgroundColor: VOX_COLORS.paper.cardSurface,
            border: `3px solid ${VOX_COLORS.paper.ink}`,
            padding: 20,
            boxShadow: '0 24px 52px rgba(22,22,22,0.2)',
            display: 'flex',
            flexDirection: 'column',
            transform: `translateX(${decoySlideX}px) rotate(-1.0deg)`,
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 12,
            }}
          >
            <span
              style={{
                backgroundColor: VOX_COLORS.paper.ink,
                color: VOX_COLORS.paper.highlightYellow,
                fontFamily: VOX_FONTS.mono,
                fontWeight: 700,
                fontSize: 21,
                padding: '6px 14px',
              }}
            >
              WHAT ENEMY RECON WATCHED
            </span>
            <span
              style={{
                fontFamily: VOX_FONTS.mono,
                fontWeight: 700,
                fontSize: 19,
                color: VOX_COLORS.paper.archivalRed,
              }}
            >
              DECOY SECTOR
            </span>
          </div>

          <div style={{ flex: 1, overflow: 'hidden', position: 'relative' }}>
            <Img
              src={GHOST_ARMY_ASSETS.inflatableTank}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: '50% 45%',
                transform: `scale(${interpolate(frame, [42, 144], [1.0, 1.09], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                })})`,
                filter: 'grayscale(100%) contrast(1.25)',
              }}
            />
            <div
              style={{
                position: 'absolute',
                right: 22,
                top: 22,
                border: `5px solid ${VOX_COLORS.paper.archivalRed}`,
                backgroundColor: 'rgba(245,241,232,0.9)',
                color: VOX_COLORS.paper.archivalRed,
                fontFamily: VOX_FONTS.condensed,
                fontWeight: 700,
                fontSize: 34,
                letterSpacing: '0.12em',
                padding: '6px 18px',
                transform: 'rotate(-6deg)',
              }}
            >
              PHANTOM TARGET
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: REAL ALLIED OPERATIONS + ANIMATED DECEPTION TIMELINE GRAPH */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: 20,
            transform: `translateX(${summarySlideX}px) rotate(0.6deg)`,
          }}
        >
          <div
            style={{
              backgroundColor: VOX_COLORS.paper.cardSurface,
              border: `3px solid ${VOX_COLORS.paper.ink}`,
              padding: '28px 34px',
              boxShadow: '0 22px 48px rgba(22,22,22,0.18)',
            }}
          >
            <div
              style={{
                fontFamily: VOX_FONTS.mono,
                fontWeight: 700,
                fontSize: 20,
                color: VOX_COLORS.paper.mutedInk,
                borderBottom: `2px solid ${VOX_COLORS.paper.ink}`,
                paddingBottom: 10,
                marginBottom: 18,
                display: 'flex',
                justifyContent: 'space-between',
              }}
            >
              <span>SHAEF STRATEGIC ASSESSMENT</span>
              <span>1944 – 1945</span>
            </div>

            <div
              style={{
                fontFamily: VOX_FONTS.serif,
                fontWeight: 900,
                fontSize: 50,
                lineHeight: 1.1,
                color: VOX_COLORS.paper.ink,
              }}
            >
              The deception helped{' '}
              <span style={{ position: 'relative', display: 'inline-block', padding: '0 8px' }}>
                <span
                  style={{
                    position: 'absolute',
                    inset: '8% 0 4% 0',
                    backgroundColor: VOX_COLORS.paper.highlightYellow,
                    transformOrigin: 'left center',
                    transform: `scaleX(${highlightSweep})`,
                    mixBlendMode: 'multiply',
                    zIndex: 0,
                  }}
                />
                <span style={{ position: 'relative', zIndex: 1 }}>
                  protect real Allied
                </span>
              </span>{' '}
              <span style={{ position: 'relative', display: 'inline-block', padding: '0 8px' }}>
                <span
                  style={{
                    position: 'absolute',
                    inset: '8% 0 4% 0',
                    backgroundColor: VOX_COLORS.paper.highlightYellow,
                    transformOrigin: 'left center',
                    transform: `scaleX(${interpolate(highlightSweep, [0.45, 1], [0, 1], {
                      extrapolateLeft: 'clamp',
                      extrapolateRight: 'clamp',
                    })})`,
                    mixBlendMode: 'multiply',
                    zIndex: 0,
                  }}
                />
                <span style={{ position: 'relative', zIndex: 1 }}>operations.</span>
              </span>
            </div>
          </div>

          <VoxDataChart
            variant="timeline"
            kicker="CUMULATIVE OPERATIONS SHIELDED"
            title="Deception Campaign Trajectory"
            startFrame={68}
            durationFrames={44}
            points={[
              { label: 'JUN 44', value: 4, tag: 'NORMANDY' },
              { label: 'SEP 44', value: 11, tag: 'BREST' },
              { label: 'DEC 44', value: 16, tag: 'ARDENNES' },
              { label: 'MAR 45', value: 22, tag: '20+ OPS' },
            ]}
          />
        </div>
      </div>

      {/* Red arrow connecting decoy to impact summary */}
      <div
        style={{
          position: 'absolute',
          left: 830,
          top: 470,
          opacity: splitProgress,
          pointerEvents: 'none',
        }}
      >
        <HandDrawnAnnotation
          variant="arrow"
          width={205}
          height={95}
          startFrame={68}
          durationFrames={16}
          rotation={-8}
        />
      </div>
    </AbsoluteFill>
  );
};
