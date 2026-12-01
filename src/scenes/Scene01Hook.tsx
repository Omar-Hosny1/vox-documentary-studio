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
} from '../components/vox';
import { GHOST_ARMY_ASSETS } from '../data/assets';

/**
 * Scene 01 (0.00s - 5.20s | frames 0 - 156) — 1920x1080 Cinema
 * "Imagine an army that didn't exist... but fooled Hitler's forces."
 */
export const Scene01Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Rack focus over opening 14 frames
  const rackBlur = interpolate(frame, [0, 14], [12, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // Binocular scope iris opens smoothly into full widescreen by frame 28
  const scopeExpand = interpolate(frame, [0, 28], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const maskOpacity = interpolate(frame, [18, 32], [0.95, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Continuous slow push-in + keep binocular scout in the open center-right
  const bgScale = interpolate(frame, [0, 156], [1.14, 1.24], {
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.quad),
  });
  const bgX = interpolate(frame, [0, 156], [160, 90], {
    extrapolateRight: 'clamp',
  });

  // Word-timed reveals synced to WW2.wav:
  // "Imagine" (f2), "an army that" (f26), "didn't exist" (f47-76)
  const line1Opacity = interpolate(frame, [2, 12], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const line2Spring = spring({
    frame: Math.max(0, frame - 22),
    fps,
    config: { damping: 16, stiffness: 150 },
  });
  const highlightSweep = interpolate(frame, [46, 74], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  // "but fooled Hitler's forces." lands at frame 86 - 138
  const badgeSpring = spring({
    frame: Math.max(0, frame - 84),
    fps,
    config: { damping: 13, stiffness: 180 },
  });
  const leaderProgress = interpolate(frame, [96, 114], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const stepped = getSteppedFrame(frame, 3);
  const jitterX = deterministicJitter(stepped, 11) * 1.1;
  const jitterY = deterministicJitter(stepped, 19) * 1.1;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: VOX_COLORS.dark.background,
        overflow: 'hidden',
        filter: rackBlur > 0.1 ? `blur(${rackBlur.toFixed(2)}px)` : undefined,
      }}
    >
      {/* Full-bleed Archival Scouts Photograph */}
      <AbsoluteFill
        style={{
          transform: `translateX(${bgX}px) scale(${bgScale})`,
          transformOrigin: '62% 38%',
        }}
      >
        <Img
          src={GHOST_ARMY_ASSETS.germanScouts}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: '58% 36%',
            filter: 'grayscale(100%) contrast(1.26) brightness(0.92) sepia(0.18)',
          }}
        />
      </AbsoluteFill>

      {/* Directional Left Scrim for crisp editorial typography contrast */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(90deg, rgba(18,16,13,0.92) 0%, rgba(18,16,13,0.72) 38%, rgba(18,16,13,0.12) 72%, rgba(18,16,13,0.35) 100%)',
        }}
      />

      {/* Subtle Recon Reticle Overlay */}
      <svg
        width="1920"
        height="1080"
        viewBox="0 0 1920 1080"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.25 }}
      >
        <line x1="80" y1="68" x2="1840" y2="68" stroke={VOX_COLORS.dark.parchment} strokeWidth="1.5" strokeDasharray="8 12" />
        <line x1="80" y1="1012" x2="1840" y2="1012" stroke={VOX_COLORS.dark.parchment} strokeWidth="1.5" strokeDasharray="8 12" />
        <text
          x="1490"
          y="54"
          fill={VOX_COLORS.dark.parchment}
          fontFamily={VOX_FONTS.mono}
          fontWeight="700"
          fontSize="18"
          letterSpacing="0.14em"
        >
          RECON SECTOR • 49°N 06°E
        </text>
      </svg>

      {/* Left-Third Editorial Kinetic Typography */}
      <div
        style={{
          position: 'absolute',
          left: 102,
          top: 196,
          width: 780,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
        }}
      >
        <div
          style={{
            opacity: line1Opacity,
            fontFamily: VOX_FONTS.mono,
            fontWeight: 700,
            fontSize: 28,
            letterSpacing: '0.2em',
            color: VOX_COLORS.paper.highlightYellow,
            textTransform: 'uppercase',
            marginBottom: 18,
          }}
        >
          IMAGINE // WWII ARCHIVE
        </div>

        <div
          style={{
            transform: `translateY(${interpolate(line2Spring, [0, 1], [36, 0])}px)`,
            opacity: line2Spring,
            fontFamily: VOX_FONTS.condensed,
            fontWeight: 700,
            fontSize: 132,
            lineHeight: 0.9,
            color: VOX_COLORS.dark.parchment,
            textTransform: 'uppercase',
            textShadow: '0 14px 36px rgba(0,0,0,0.6)',
          }}
        >
          AN ARMY
          <br />
          THAT
        </div>

        {/* Highlight Box Wipe for "DIDN'T EXIST" */}
        <div
          style={{
            position: 'relative',
            marginTop: 14,
            padding: '8px 24px 12px 24px',
            display: 'inline-block',
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundColor: VOX_COLORS.paper.highlightYellow,
              transformOrigin: 'left center',
              transform: `scaleX(${highlightSweep})`,
              boxShadow: '6px 8px 0px rgba(0,0,0,0.45)',
            }}
          />
          <span
            style={{
              position: 'relative',
              zIndex: 1,
              fontFamily: VOX_FONTS.condensed,
              fontWeight: 700,
              fontSize: 122,
              lineHeight: 0.94,
              color: VOX_COLORS.paper.ink,
              textTransform: 'uppercase',
              opacity: highlightSweep > 0.08 ? 1 : 0,
            }}
          >
            DIDN&apos;T EXIST
          </span>
        </div>

        {/* Slammed Archival Evidence Pill for "but fooled Hitler's forces." */}
        <div
          style={{
            marginTop: 58,
            transform: `translate(${jitterX}px, ${jitterY}px) scale(${interpolate(badgeSpring, [0, 1], [1.45, 1])}) rotate(-1.4deg)`,
            opacity: badgeSpring,
            backgroundColor: VOX_COLORS.paper.archivalRed,
            border: `3px solid ${VOX_COLORS.dark.parchment}`,
            padding: '16px 32px',
            boxShadow: '0 18px 36px rgba(0,0,0,0.55)',
          }}
        >
          <div
            style={{
              fontFamily: VOX_FONTS.condensed,
              fontWeight: 700,
              fontSize: 44,
              letterSpacing: '0.06em',
              color: '#FAF7F0',
              textTransform: 'uppercase',
            }}
          >
            BUT FOOLED HITLER&apos;S FORCES
          </div>
          <div
            style={{
              fontFamily: VOX_FONTS.mono,
              fontSize: 20,
              color: VOX_COLORS.paper.highlightYellow,
              marginTop: 4,
            }}
          >
            WEHRMACHT INTELLIGENCE • WESTERN FRONT
          </div>
        </div>
      </div>

      {/* Leader line + Hand-drawn Red Circle targeting the scout's binoculars */}
      <svg
        width="1920"
        height="1080"
        viewBox="0 0 1920 1080"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      >
        <path
          d="M 760 738 L 890 738 L 835 390"
          fill="none"
          stroke={VOX_COLORS.paper.archivalRed}
          strokeWidth="5"
          strokeDasharray="620"
          strokeDashoffset={620 * (1 - leaderProgress)}
        />
        {leaderProgress > 0.15 && (
          <circle cx="760" cy="738" r="8" fill={VOX_COLORS.paper.highlightYellow} />
        )}
      </svg>

      {/* Red grease-pencil circle around the binoculars */}
      <div
        style={{
          position: 'absolute',
          left: 710,
          top: 215,
          pointerEvents: 'none',
        }}
      >
        <HandDrawnAnnotation
          variant="circle"
          width={265}
          height={178}
          color={VOX_COLORS.paper.archivalRed}
          strokeWidth={8}
          startFrame={90}
          durationFrames={18}
          rotation={-5}
        />
      </div>

      {/* Opening Binocular Scope Vignette Iris */}
      {maskOpacity > 0.01 && (
        <svg
          width="1920"
          height="1080"
          viewBox="0 0 1920 1080"
          style={{
            position: 'absolute',
            inset: 0,
            opacity: maskOpacity,
            pointerEvents: 'none',
          }}
        >
          <defs>
            <mask id="binocular-open">
              <rect width="1920" height="1080" fill="white" />
              <circle
                cx={960 - 210}
                cy="540"
                r={310 + scopeExpand * 1300}
                fill="black"
              />
              <circle
                cx={960 + 210}
                cy="540"
                r={310 + scopeExpand * 1300}
                fill="black"
              />
            </mask>
          </defs>
          <rect
            width="1920"
            height="1080"
            fill="#0D0B09"
            mask="url(#binocular-open)"
          />
        </svg>
      )}
    </AbsoluteFill>
  );
};
