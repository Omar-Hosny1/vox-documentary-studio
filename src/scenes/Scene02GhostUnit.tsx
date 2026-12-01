import React from 'react';
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {
  HandDrawnAnnotation,
  NewspaperHighlightCard,
  VOX_COLORS,
  VOX_FONTS,
} from '../components/vox';
import { GHOST_ARMY_ASSETS } from '../data/assets';

/**
 * Scene 02 (5.20s - 10.60s | frames 156 - 318) — 1920x1080 Broadsheet Spread
 * "During World War Two, the Allies created a secret unit called the Ghost Army."
 */
export const Scene02GhostUnit: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // "the Ghost Army" is spoken around 9.36s - 10.20s (local frames 124 - 150)
  const stampSpring = spring({
    frame: Math.max(0, frame - 126),
    fps,
    config: { damping: 12, stiffness: 250, mass: 0.65 },
  });

  const statsSpring = spring({
    frame: Math.max(0, frame - 52),
    fps,
    config: { damping: 16, stiffness: 135 },
  });

  return (
    <AbsoluteFill>
      <NewspaperHighlightCard
        masthead="ALLIED WAR DISPATCH"
        issueMeta="JUNE 1944 • 23RD HQ SPECIAL TROOPS"
        dateLabel="WORLD WAR II • TOP SECRET"
        headline="The Allies created a secret unit called the Ghost Army."
        highlightedPhrase="the Ghost Army."
        subhead="1,100 hand-picked artists, sound engineers, and theatrical illusionists."
        highlightStartFrame={116}
        highlightDurationFrames={22}
        rackFocusFrames={10}
        cutoutStartFrame={16}
        cutoutElement={
          <div style={{ position: 'relative', width: 760 }}>
            {/* Archival photograph print with masking tape corners */}
            <div
              style={{
                backgroundColor: VOX_COLORS.paper.cardSurface,
                padding: '22px 22px 38px 22px',
                border: `3px solid ${VOX_COLORS.paper.ink}`,
                boxShadow: '0 30px 64px rgba(22,22,22,0.28)',
                transform: 'rotate(2.2deg)',
                position: 'relative',
              }}
            >
              {/* Masking tape strips */}
              <div
                style={{
                  position: 'absolute',
                  top: -16,
                  left: 56,
                  width: 120,
                  height: 32,
                  backgroundColor: 'rgba(223, 213, 195, 0.85)',
                  transform: 'rotate(-7deg)',
                  boxShadow: '0 3px 6px rgba(0,0,0,0.16)',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  top: -14,
                  right: 52,
                  width: 112,
                  height: 30,
                  backgroundColor: 'rgba(223, 213, 195, 0.85)',
                  transform: 'rotate(9deg)',
                  boxShadow: '0 3px 6px rgba(0,0,0,0.16)',
                }}
              />

              <div style={{ width: '100%', height: 500, overflow: 'hidden' }}>
                <Img
                  src={GHOST_ARMY_ASSETS.ghostUnit}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: '50% 34%',
                    filter: 'grayscale(100%) contrast(1.26)',
                  }}
                />
              </div>

              <div
                style={{
                  marginTop: 18,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <span
                  style={{
                    fontFamily: VOX_FONTS.mono,
                    fontWeight: 700,
                    fontSize: 21,
                    color: VOX_COLORS.paper.ink,
                    letterSpacing: '0.06em',
                  }}
                >
                  FIG. 1 — 23RD HQ PERSONNEL
                </span>
                <span
                  style={{
                    fontFamily: VOX_FONTS.mono,
                    fontSize: 19,
                    color: VOX_COLORS.paper.mutedInk,
                  }}
                >
                  EUROPEAN THEATER
                </span>
              </div>

              {/* Rubber Stamp Slam on Ghost Army beat */}
              {frame >= 126 && (
                <div
                  style={{
                    position: 'absolute',
                    top: 34,
                    right: 32,
                    border: `6px solid ${VOX_COLORS.paper.archivalRed}`,
                    padding: '8px 22px',
                    color: VOX_COLORS.paper.archivalRed,
                    fontFamily: VOX_FONTS.condensed,
                    fontWeight: 700,
                    fontSize: 40,
                    letterSpacing: '0.14em',
                    backgroundColor: 'rgba(245, 241, 232, 0.88)',
                    transform: `rotate(-9deg) scale(${interpolate(stampSpring, [0, 1], [2.1, 1.0])})`,
                    opacity: interpolate(frame, [126, 130], [0, 0.95], {
                      extrapolateLeft: 'clamp',
                      extrapolateRight: 'clamp',
                    }),
                  }}
                >
                  SECRET UNIT
                </div>
              )}
            </div>
          </div>
        }
      />

      {/* Bottom-left Dossier Key Facts Strip */}
      <div
        style={{
          position: 'absolute',
          left: 92,
          bottom: 66,
          display: 'flex',
          gap: 20,
          opacity: statsSpring,
          transform: `translateY(${interpolate(statsSpring, [0, 1], [40, 0])}px)`,
        }}
      >
        {[
          { num: '1,100', label: 'MEN IN UNIT' },
          { num: '0', label: 'HEAVY WEAPONS' },
          { num: '20+', label: 'DECEPTIONS' },
        ].map((stat) => (
          <div
            key={stat.label}
            style={{
              backgroundColor: VOX_COLORS.paper.ink,
              color: '#FAF7F0',
              padding: '12px 24px',
              display: 'flex',
              alignItems: 'baseline',
              gap: 12,
              boxShadow: '6px 6px 0px rgba(192,57,43,0.9)',
            }}
          >
            <span
              style={{
                fontFamily: VOX_FONTS.condensed,
                fontWeight: 700,
                fontSize: 42,
                color: VOX_COLORS.paper.highlightYellow,
              }}
            >
              {stat.num}
            </span>
            <span
              style={{
                fontFamily: VOX_FONTS.mono,
                fontWeight: 700,
                fontSize: 18,
                letterSpacing: '0.08em',
              }}
            >
              {stat.label}
            </span>
          </div>
        ))}
      </div>

      {/* Curved Red Arrow bridging the highlighted headline to the unit photograph */}
      <div
        style={{
          position: 'absolute',
          left: 885,
          top: 560,
          pointerEvents: 'none',
        }}
      >
        <HandDrawnAnnotation
          variant="arrow"
          width={240}
          height={120}
          startFrame={128}
          durationFrames={18}
          rotation={-12}
        />
      </div>
    </AbsoluteFill>
  );
};
