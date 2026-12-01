import React from 'react';
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { VOX_FONTS } from './fonts';
import { deterministicJitter, getSteppedFrame, VOX_COLORS } from './theme';

export type LayerMotionConfig = {
  startScale?: number;
  endScale?: number;
  xRange?: [number, number];
  yRange?: [number, number];
};

export type ParallaxDepthSceneProps = {
  /** Back-most environment, archival backdrop, or map layer. */
  backgroundLayer: React.ReactNode;
  /** Large bold editorial typography or graphic layer rendered behind the cutout. */
  midgroundText: React.ReactNode;
  /** Optional small condensed label above the midground display text. */
  midgroundKicker?: string;
  /** Subject cutout rendered in front of the midground typography. */
  foregroundCutout: React.ReactNode;
  /** Palette mode for default typography and backdrop tinting. */
  mode?: 'paper' | 'dark';
  /** Blur applied to the background layer for optical depth separation (px). */
  backgroundBlur?: number;
  /** Duration in frames over which the parallax camera move spans. */
  durationFrames?: number;
  backgroundMotion?: LayerMotionConfig;
  midgroundMotion?: LayerMotionConfig;
  foregroundMotion?: LayerMotionConfig;
  /** Enables subtle 10fps stop-motion collage wiggle on the foreground cutout. */
  cutoutWiggle?: boolean;
  /** Optional custom padding/alignment for midground typography container. */
  midgroundStyle?: React.CSSProperties;
};

const resolveMotion = (
  frame: number,
  duration: number,
  config: Required<LayerMotionConfig>,
) => {
  const progress = interpolate(frame, [0, Math.max(1, duration)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.quad),
  });

  return {
    scale: interpolate(progress, [0, 1], [config.startScale, config.endScale]),
    x: interpolate(progress, [0, 1], config.xRange),
    y: interpolate(progress, [0, 1], config.yRange),
  };
};

/**
 * 2.5D Parallax depth scene separating background, Z-layered display typography,
 * and foreground cutout at distinct camera velocities.
 */
export const ParallaxDepthScene: React.FC<ParallaxDepthSceneProps> = ({
  backgroundLayer,
  midgroundText,
  midgroundKicker,
  foregroundCutout,
  mode = 'dark',
  backgroundBlur = 4,
  durationFrames,
  backgroundMotion,
  midgroundMotion,
  foregroundMotion,
  cutoutWiggle = true,
  midgroundStyle,
}) => {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();
  const duration = durationFrames ?? durationInFrames;
  const isHorizontal = width > height;

  const bg = resolveMotion(frame, duration, {
    startScale: backgroundMotion?.startScale ?? 1.06,
    endScale: backgroundMotion?.endScale ?? 1.13,
    xRange: backgroundMotion?.xRange ?? [-16, 16],
    yRange: backgroundMotion?.yRange ?? [10, -10],
  });

  const mid = resolveMotion(frame, duration, {
    startScale: midgroundMotion?.startScale ?? 0.97,
    endScale: midgroundMotion?.endScale ?? 1.03,
    xRange: midgroundMotion?.xRange ?? [24, -20],
    yRange: midgroundMotion?.yRange ?? [10, -12],
  });

  const fg = resolveMotion(frame, duration, {
    startScale: foregroundMotion?.startScale ?? 1.0,
    endScale: foregroundMotion?.endScale ?? 1.08,
    xRange: foregroundMotion?.xRange ?? [-28, 24],
    yRange: foregroundMotion?.yRange ?? [14, -8],
  });

  const stepped = getSteppedFrame(frame, 3);
  const wiggleX = cutoutWiggle ? deterministicJitter(stepped, 5) * 1.2 : 0;
  const wiggleY = cutoutWiggle ? deterministicJitter(stepped, 9) * 1.2 : 0;
  const wiggleRot = cutoutWiggle ? deterministicJitter(stepped, 17) * 0.2 : 0;

  const baseBg =
    mode === 'dark' ? VOX_COLORS.dark.background : VOX_COLORS.paper.background;
  const headlineColor =
    mode === 'dark' ? VOX_COLORS.dark.parchment : VOX_COLORS.paper.ink;
  const kickerColor =
    mode === 'dark'
      ? VOX_COLORS.paper.highlightYellow
      : VOX_COLORS.paper.archivalRed;

  return (
    <AbsoluteFill style={{ backgroundColor: baseBg, overflow: 'hidden' }}>
      {/* Layer 1: Background */}
      <AbsoluteFill
        style={{
          transform: `translate(${bg.x}px, ${bg.y}px) scale(${bg.scale})`,
          filter: backgroundBlur > 0 ? `blur(${backgroundBlur}px)` : undefined,
        }}
      >
        {backgroundLayer}
      </AbsoluteFill>

      {/* Atmospheric contrast wash */}
      <AbsoluteFill
        style={{
          background:
            mode === 'dark'
              ? 'radial-gradient(circle at 50% 45%, rgba(26,23,20,0.22) 0%, rgba(26,23,20,0.74) 100%)'
              : 'radial-gradient(circle at 50% 45%, rgba(236,232,223,0.25) 0%, rgba(236,232,223,0.72) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Layer 2: Midground Display Typography */}
      <AbsoluteFill
        style={{
          justifyContent: isHorizontal ? 'center' : 'flex-start',
          alignItems: isHorizontal ? 'flex-start' : 'center',
          padding: isHorizontal ? '80px 100px' : '210px 64px 0 64px',
          transform: `translate(${mid.x}px, ${mid.y}px) scale(${mid.scale})`,
          pointerEvents: 'none',
          ...midgroundStyle,
        }}
      >
        {midgroundKicker ? (
          <div
            style={{
              fontFamily: VOX_FONTS.mono,
              fontWeight: 700,
              fontSize: isHorizontal ? 24 : 28,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: kickerColor,
              marginBottom: 18,
            }}
          >
            {midgroundKicker}
          </div>
        ) : null}

        {typeof midgroundText === 'string' ? (
          <div
            style={{
              fontFamily: VOX_FONTS.condensed,
              fontWeight: 700,
              fontSize: isHorizontal ? 132 : 164,
              lineHeight: 0.92,
              letterSpacing: '-0.02em',
              textTransform: 'uppercase',
              color: headlineColor,
              textShadow:
                mode === 'dark'
                  ? '0 14px 40px rgba(0,0,0,0.55)'
                  : '0 10px 28px rgba(22,22,22,0.12)',
            }}
          >
            {midgroundText}
          </div>
        ) : (
          midgroundText
        )}
      </AbsoluteFill>

      {/* Layer 3: Foreground Cutout */}
      <AbsoluteFill
        style={{
          justifyContent: isHorizontal ? 'center' : 'flex-end',
          alignItems: 'center',
          transform: `translate(${fg.x + wiggleX}px, ${fg.y + wiggleY}px) scale(${fg.scale}) rotate(${wiggleRot}deg)`,
          transformOrigin: isHorizontal ? 'center center' : 'center bottom',
          pointerEvents: 'none',
        }}
      >
        {foregroundCutout}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
