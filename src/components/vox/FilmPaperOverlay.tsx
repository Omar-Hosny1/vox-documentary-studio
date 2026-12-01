import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { deterministicJitter, getSteppedFrame, VOX_COLORS } from './theme';

export type FilmPaperOverlayProps = {
  /** Base opacity of the procedural film/paper grain (recommended 0.06 - 0.12). */
  grainOpacity?: number;
  /** Strength of the radial edge vignette (0 - 1). */
  vignetteStrength?: number;
  /** Palette mode adjusts subtle paper warmth vs dark archival sepia vignette. */
  mode?: 'paper' | 'dark';
  /** Number of frames between stop-motion grain seed updates (3 = 10fps at 30fps). */
  grainHoldFrames?: number;
  /** Optional subtle paper crease / fiber overlay opacity. */
  paperTextureOpacity?: number;
  /** Subtle archival dust/scratch specks opacity (0 disables). */
  dustOpacity?: number;
  zIndex?: number;
};

/**
 * Mandatory global tactile overlay combining procedural SVG feTurbulence grain,
 * faint archival paper fibers, subtle 10fps gate dust flecks, and a soft radial
 * vignette sized dynamically to the active composition dimensions.
 */
export const FilmPaperOverlay: React.FC<FilmPaperOverlayProps> = ({
  grainOpacity = 0.09,
  vignetteStrength = 0.42,
  mode = 'paper',
  grainHoldFrames = 3,
  paperTextureOpacity = 0.08,
  dustOpacity = 0.14,
  zIndex = 999,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const stepped = getSteppedFrame(frame, grainHoldFrames);
  const seed = (stepped % 24) + 1;

  const vignetteEdge =
    mode === 'paper'
      ? `rgba(26, 23, 20, ${vignetteStrength * 0.52})`
      : `rgba(10, 8, 7, ${vignetteStrength * 0.85})`;

  const vignetteMid =
    mode === 'paper'
      ? `rgba(26, 23, 20, ${vignetteStrength * 0.12})`
      : `rgba(10, 8, 7, ${vignetteStrength * 0.25})`;

  const warmTint =
    mode === 'paper' ? VOX_COLORS.paper.background : VOX_COLORS.dark.parchment;

  // Deterministic 10fps film dust specks
  const speck1X = ((deterministicJitter(stepped, 41) + 1) * 0.5) * width;
  const speck1Y = ((deterministicJitter(stepped, 53) + 1) * 0.5) * height;
  const speck2X = ((deterministicJitter(stepped, 67) + 1) * 0.5) * width;
  const speck2Y = ((deterministicJitter(stepped, 79) + 1) * 0.5) * height;
  const hairX = ((deterministicJitter(stepped, 97) + 1) * 0.5) * width;

  return (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        zIndex,
        overflow: 'hidden',
      }}
    >
      {/* Procedural SVG film/paper grain */}
      <svg
        width="100%"
        height="100%"
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="none"
        style={{
          position: 'absolute',
          inset: 0,
          opacity: grainOpacity,
          mixBlendMode: mode === 'paper' ? 'multiply' : 'screen',
        }}
      >
        <defs>
          <filter id={`vox-grain-${mode}`}>
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.78"
              numOctaves={3}
              seed={seed}
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
            <feComponentTransfer>
              <feFuncA type="linear" slope="1.25" />
            </feComponentTransfer>
          </filter>
        </defs>
        <rect
          width={width}
          height={height}
          filter={`url(#vox-grain-${mode})`}
          fill={warmTint}
        />
      </svg>

      {/* Subtle archival paper fiber / crease texture */}
      <svg
        width="100%"
        height="100%"
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="none"
        style={{
          position: 'absolute',
          inset: 0,
          opacity: paperTextureOpacity,
          mixBlendMode: mode === 'paper' ? 'multiply' : 'overlay',
        }}
      >
        <defs>
          <filter id="vox-paper-fibers">
            <feTurbulence
              type="turbulence"
              baseFrequency="0.018 0.045"
              numOctaves={2}
              seed={7}
              result="noise"
            />
            <feDiffuseLighting
              in="noise"
              lightingColor="#ffffff"
              surfaceScale="1.6"
            >
              <feDistantLight azimuth={55} elevation={62} />
            </feDiffuseLighting>
          </filter>
        </defs>
        <rect width={width} height={height} filter="url(#vox-paper-fibers)" />
      </svg>

      {/* Occasional 10fps archival dust & gate hair */}
      {dustOpacity > 0 ? (
        <svg
          width="100%"
          height="100%"
          viewBox={`0 0 ${width} ${height}`}
          style={{
            position: 'absolute',
            inset: 0,
            opacity: dustOpacity,
          }}
        >
          {stepped % 3 === 0 && (
            <circle cx={speck1X} cy={speck1Y} r="2.2" fill="#2A241E" />
          )}
          {stepped % 5 === 0 && (
            <circle cx={speck2X} cy={speck2Y} r="1.6" fill="#F5F1E8" />
          )}
          {stepped % 7 === 0 && (
            <line
              x1={hairX}
              y1={0}
              x2={hairX + 3}
              y2={height}
              stroke="#2A241E"
              strokeWidth="1"
              strokeOpacity="0.22"
            />
          )}
        </svg>
      ) : null}

      {/* Soft physical radial vignette */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 48%, ${vignetteMid} 80%, ${vignetteEdge} 100%)`,
        }}
      />
    </AbsoluteFill>
  );
};
