import React from 'react';
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  useCurrentFrame,
} from 'remotion';
import {
  HandDrawnAnnotation,
  VOX_COLORS,
  VOX_FONTS,
} from '../components/vox';
import { GHOST_ARMY_ASSETS } from '../data/assets';

/**
 * Scene 08 (39.50s - 43.31s | frames 1185 - 1300) — 1920x1080 Documentary Finale
 * "The strangest army of World War Two... never really fought."
 */
export const Scene08Finale: React.FC = () => {
  const frame = useCurrentFrame();

  // Smooth Ken Burns pull-back revealing the full 23rd HQ Special Troops portrait
  const photoScale = interpolate(frame, [0, 115], [1.2, 1.0], {
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // "The strangest army of World War Two" (39.85s - 41.65s => local 11 - 65)
  const titleOpacity = interpolate(frame, [8, 22], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // "never really fought." (42.20s - 42.95s => local 81 - 103)
  const punchOpacity = interpolate(frame, [72, 84], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const punchY = interpolate(frame, [72, 88], [28, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: VOX_COLORS.dark.background,
        overflow: 'hidden',
      }}
    >
      {/* Full-bleed Archival Group Portrait */}
      <AbsoluteFill
        style={{
          transform: `scale(${photoScale})`,
          transformOrigin: '60% 42%',
        }}
      >
        <Img
          src={GHOST_ARMY_ASSETS.ghostUnit}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: '55% 38%',
            filter: 'grayscale(100%) contrast(1.22) brightness(0.78) sepia(0.24)',
          }}
        />
      </AbsoluteFill>

      {/* Directional Cinema Scrim (left + bottom for rich typography contrast) */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(90deg, rgba(16,14,11,0.94) 0%, rgba(16,14,11,0.78) 42%, rgba(16,14,11,0.18) 76%, rgba(16,14,11,0.4) 100%)',
        }}
      />
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(16,14,11,0.35) 0%, rgba(16,14,11,0) 45%, rgba(16,14,11,0.88) 100%)',
        }}
      />

      {/* Left-Third Legacy End Card */}
      <div
        style={{
          position: 'absolute',
          left: 104,
          top: 230,
          width: 820,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
        }}
      >
        <div
          style={{
            opacity: titleOpacity,
            border: `2px solid ${VOX_COLORS.dark.parchment}`,
            padding: '10px 22px',
            fontFamily: VOX_FONTS.mono,
            fontWeight: 700,
            fontSize: 22,
            letterSpacing: '0.16em',
            color: VOX_COLORS.dark.parchment,
            marginBottom: 28,
          }}
        >
          23RD HEADQUARTERS SPECIAL TROOPS
        </div>

        <div
          style={{
            opacity: titleOpacity,
            fontFamily: VOX_FONTS.condensed,
            fontWeight: 700,
            fontSize: 82,
            lineHeight: 0.96,
            color: VOX_COLORS.paper.highlightYellow,
            textTransform: 'uppercase',
            letterSpacing: '0.01em',
          }}
        >
          THE STRANGEST ARMY
          <br />
          OF WORLD WAR TWO
        </div>

        <div
          style={{
            marginTop: 52,
            opacity: punchOpacity,
            transform: `translateY(${punchY}px)`,
          }}
        >
          <div
            style={{
              fontFamily: VOX_FONTS.serif,
              fontWeight: 900,
              fontSize: 108,
              lineHeight: 0.98,
              color: VOX_COLORS.dark.parchment,
              textShadow: '0 12px 32px rgba(0,0,0,0.8)',
            }}
          >
            Never really
            <br />
            fought.
          </div>

          <div style={{ marginTop: 10 }}>
            <HandDrawnAnnotation
              variant="underline"
              width={520}
              height={46}
              color={VOX_COLORS.dark.crimson}
              strokeWidth={10}
              startFrame={80}
              durationFrames={18}
            />
          </div>
        </div>
      </div>

      {/* Bottom Right Archival Stamp Credit */}
      <div
        style={{
          position: 'absolute',
          right: 84,
          bottom: 58,
          fontFamily: VOX_FONTS.mono,
          fontWeight: 700,
          fontSize: 20,
          letterSpacing: '0.14em',
          color: VOX_COLORS.dark.parchment,
          opacity: 0.78,
        }}
      >
        DECLASSIFIED 1996 • WAR BY ILLUSION
      </div>
    </AbsoluteFill>
  );
};
