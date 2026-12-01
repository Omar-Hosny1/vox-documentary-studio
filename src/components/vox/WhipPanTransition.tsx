import type { TransitionPresentation, TransitionPresentationComponentProps } from '@remotion/transitions';
import React from 'react';
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

export type WhipDirection = 'left' | 'right' | 'up' | 'down';

export type WhipPanProps = {
  direction?: WhipDirection;
  /** Peak directional blur in px at the midpoint of the whip. */
  blurAmount?: number;
  /** Subtle camera pull-back during the whip (1 = no scale dip). */
  scaleDip?: number;
};

const getOffsetVector = (direction: WhipDirection, width: number, height: number) => {
  switch (direction) {
    case 'left':
      return { x: -width, y: 0 };
    case 'right':
      return { x: width, y: 0 };
    case 'up':
      return { x: 0, y: -height };
    case 'down':
      return { x: 0, y: height };
  }
};

const WhipPanComponent: React.FC<TransitionPresentationComponentProps<WhipPanProps>> = ({
  children,
  presentationDirection,
  presentationProgress,
  passedProps,
}) => {
  const { width, height } = useVideoConfig();
  const direction = passedProps.direction ?? 'left';
  const blurAmount = passedProps.blurAmount ?? 22;
  const scaleDip = passedProps.scaleDip ?? 0.94;

  const eased = Easing.inOut(Easing.cubic)(presentationProgress);
  const vector = getOffsetVector(direction, width, height);

  const translateX =
    presentationDirection === 'exiting'
      ? interpolate(eased, [0, 1], [0, vector.x])
      : interpolate(eased, [0, 1], [-vector.x, 0]);

  const translateY =
    presentationDirection === 'exiting'
      ? interpolate(eased, [0, 1], [0, vector.y])
      : interpolate(eased, [0, 1], [-vector.y, 0]);

  // Velocity bell curve peaks at midpoint (progress = 0.5)
  const velocityBell = Math.sin(Math.PI * presentationProgress);
  const blur = velocityBell * blurAmount;
  const scale = interpolate(velocityBell, [0, 1], [1, scaleDip]);

  return (
    <AbsoluteFill
      style={{
        transform: `translate3d(${translateX}px, ${translateY}px, 0) scale(${scale})`,
        filter: blur > 0.2 ? `blur(${blur.toFixed(1)}px)` : undefined,
        willChange: 'transform, filter',
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

/**
 * Remotion `@remotion/transitions` presentation implementing a broadcast-grade
 * directional whip-pan with peak midpoint motion blur and subtle scale dip.
 */
export const whipPanPresentation = (
  props: WhipPanProps = {},
): TransitionPresentation<WhipPanProps> => {
  return {
    component: WhipPanComponent,
    props,
  };
};

export type WhipPanTransitionProps = {
  children: React.ReactNode;
  direction?: WhipDirection;
  enterDurationFrames?: number;
  exitDurationFrames?: number;
  totalFrames?: number;
  blurAmount?: number;
};

/**
 * Standalone directional whip-pan wrapper for Sequence-based scenes when not
 * using `<TransitionSeries>`.
 */
export const WhipPanTransition: React.FC<WhipPanTransitionProps> = ({
  children,
  direction = 'left',
  enterDurationFrames = 10,
  exitDurationFrames = 0,
  totalFrames,
  blurAmount = 20,
}) => {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();
  const total = totalFrames ?? durationInFrames;
  const vector = getOffsetVector(direction, width, height);

  let translateX = 0;
  let translateY = 0;
  let blur = 0;

  if (enterDurationFrames > 0 && frame < enterDurationFrames) {
    const p = interpolate(frame, [0, enterDurationFrames], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    });
    translateX = interpolate(p, [0, 1], [-vector.x, 0]);
    translateY = interpolate(p, [0, 1], [-vector.y, 0]);
    blur = Math.cos(Math.PI * p * 0.5) * blurAmount;
  } else if (exitDurationFrames > 0 && frame > total - exitDurationFrames) {
    const p = interpolate(frame, [total - exitDurationFrames, total], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.in(Easing.cubic),
    });
    translateX = interpolate(p, [0, 1], [0, vector.x]);
    translateY = interpolate(p, [0, 1], [0, vector.y]);
    blur = Math.sin(Math.PI * p * 0.5) * blurAmount;
  }

  return (
    <AbsoluteFill
      style={{
        transform: `translate3d(${translateX}px, ${translateY}px, 0)`,
        filter: blur > 0.2 ? `blur(${blur.toFixed(1)}px)` : undefined,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
