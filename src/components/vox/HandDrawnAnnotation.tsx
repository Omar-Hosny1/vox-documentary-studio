import React from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import { deterministicJitter, getSteppedFrame, VOX_COLORS } from './theme';

export type HandDrawnVariant = 'arrow' | 'circle' | 'underline';

export type HandDrawnAnnotationProps = {
  variant: HandDrawnVariant;
  width?: number;
  height?: number;
  color?: string;
  strokeWidth?: number;
  /** Local frame when the stroke begins drawing. */
  startFrame?: number;
  /** Duration in frames to draw the stroke. */
  durationFrames?: number;
  /** Stepped stop-motion wiggle amplitude in px (0 disables wiggle). */
  wiggleAmplitude?: number;
  /** Rotation in degrees. */
  rotation?: number;
  style?: React.CSSProperties;
};

/**
 * Animated hand-drawn SVG annotation (red arrow, marker circle, or underline)
 * drawn via strokeDasharray / strokeDashoffset with stepped 10fps collage micro-wiggle.
 */
export const HandDrawnAnnotation: React.FC<HandDrawnAnnotationProps> = ({
  variant,
  width = 320,
  height = 140,
  color = VOX_COLORS.paper.archivalRed,
  strokeWidth = 7,
  startFrame = 0,
  durationFrames = 18,
  wiggleAmplitude = 1.6,
  rotation = 0,
  style,
}) => {
  const frame = useCurrentFrame();
  const stepped = getSteppedFrame(frame, 3);

  const progress = interpolate(
    frame,
    [startFrame, startFrame + Math.max(1, durationFrames)],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    },
  );

  const dx = wiggleAmplitude * deterministicJitter(stepped, 11);
  const dy = wiggleAmplitude * deterministicJitter(stepped, 23);
  const dRot = wiggleAmplitude * 0.45 * deterministicJitter(stepped, 37);

  const renderShape = () => {
    if (variant === 'underline') {
      const length = 520;
      const offset = length * (1 - progress);
      const secondProgress = interpolate(progress, [0.45, 1], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
      const secondLength = 420;
      return (
        <>
          <path
            d="M 14 58 Q 130 42, 260 54 T 486 48"
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={length}
            strokeDashoffset={offset}
          />
          <path
            d="M 38 74 Q 170 64, 310 70 T 462 66"
            fill="none"
            stroke={color}
            strokeWidth={Math.max(3, strokeWidth * 0.65)}
            strokeLinecap="round"
            strokeOpacity={0.78}
            strokeDasharray={secondLength}
            strokeDashoffset={secondLength * (1 - secondProgress)}
          />
        </>
      );
    }

    if (variant === 'circle') {
      const length = 1120;
      const offset = length * (1 - progress);
      return (
        <path
          d="M 248 24 C 378 14, 476 58, 478 118 C 480 184, 368 224, 242 222 C 102 220, 18 176, 22 114 C 26 52, 134 18, 276 28 C 340 33, 396 48, 424 68"
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={length}
          strokeDashoffset={offset}
        />
      );
    }

    // variant === 'arrow'
    const shaftLength = 460;
    const headLength = 160;
    const shaftProgress = interpolate(progress, [0, 0.78], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const headProgress = interpolate(progress, [0.7, 1], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

    return (
      <>
        <path
          d="M 26 168 C 92 78, 248 34, 418 76"
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={shaftLength}
          strokeDashoffset={shaftLength * (1 - shaftProgress)}
        />
        <path
          d="M 374 42 L 428 79 L 368 106"
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={headLength}
          strokeDashoffset={headLength * (1 - headProgress)}
        />
      </>
    );
  };

  const viewBox =
    variant === 'circle'
      ? '0 0 500 245'
      : variant === 'underline'
        ? '0 0 500 100'
        : '0 0 460 200';

  return (
    <svg
      width={width}
      height={height}
      viewBox={viewBox}
      preserveAspectRatio={variant === 'arrow' ? 'xMidYMid meet' : 'none'}
      style={{
        overflow: 'visible',
        transform: `translate(${dx}px, ${dy}px) rotate(${rotation + dRot}deg)`,
        ...style,
      }}
    >
      {renderShape()}
    </svg>
  );
};
