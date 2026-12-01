import type {
  TransitionPresentation,
  TransitionPresentationComponentProps,
} from '@remotion/transitions';
import React from 'react';
import { AbsoluteFill, Easing, interpolate } from 'remotion';
import { VOX_COLORS } from './theme';

// ---------------------------------------------------------------------------
// 1. Shutter Wipe Presentation (fast film-gate bar cut)
// ---------------------------------------------------------------------------
export type ShutterWipeProps = {
  direction?: 'left' | 'right' | 'top' | 'bottom';
  barColor?: string;
};

const ShutterWipeComponent: React.FC<
  TransitionPresentationComponentProps<ShutterWipeProps>
> = ({ children, presentationDirection, presentationProgress, passedProps }) => {
  const dir = passedProps.direction ?? 'left';
  const barColor = passedProps.barColor ?? VOX_COLORS.dark.background;

  // Hard cut happens right at midpoint 0.5 while shutter bar sweeps across
  const isHorizontal = dir === 'left' || dir === 'right';
  const visible =
    presentationDirection === 'exiting'
      ? presentationProgress < 0.5
      : presentationProgress >= 0.5;

  const sweep = interpolate(presentationProgress, [0, 1], [-105, 105], {
    easing: Easing.inOut(Easing.cubic),
  });
  const sign = dir === 'right' || dir === 'bottom' ? -1 : 1;

  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ opacity: visible ? 1 : 0 }}>{children}</AbsoluteFill>
      {presentationDirection === 'entering' && (
        <AbsoluteFill
          style={{
            backgroundColor: barColor,
            transform: isHorizontal
              ? `translateX(${sweep * sign}%)`
              : `translateY(${sweep * sign}%)`,
            boxShadow: '0 0 60px rgba(0,0,0,0.65)',
          }}
        />
      )}
    </AbsoluteFill>
  );
};

export const shutterWipePresentation = (
  props: ShutterWipeProps = {},
): TransitionPresentation<ShutterWipeProps> => ({
  component: ShutterWipeComponent,
  props,
});

// ---------------------------------------------------------------------------
// 2. Paper Tear Wipe Presentation (deckle editorial collage edge sweep)
// ---------------------------------------------------------------------------
export type PaperTearWipeProps = {
  direction?: 'left' | 'right';
  edgeColor?: string;
};

const PaperTearComponent: React.FC<
  TransitionPresentationComponentProps<PaperTearWipeProps>
> = ({ children, presentationDirection, presentationProgress, passedProps }) => {
  const dir = passedProps.direction ?? 'left';
  const edgeColor = passedProps.edgeColor ?? '#F5F1E8';
  const eased = Easing.inOut(Easing.cubic)(presentationProgress);

  if (presentationDirection === 'exiting') {
    const exitShift = interpolate(eased, [0, 1], [0, dir === 'left' ? -120 : 120]);
    return (
      <AbsoluteFill
        style={{
          transform: `translate3d(${exitShift}px, 0, 0)`,
        }}
      >
        {children}
      </AbsoluteFill>
    );
  }

  if (presentationProgress >= 0.999) {
    return <AbsoluteFill>{children}</AbsoluteFill>;
  }

  // Incoming scene sweeps over with a jagged torn paper edge
  const pct = interpolate(eased, [0, 1], [108, 0]);
  const clip =
    dir === 'left'
      ? `polygon(${pct}% 0%, 100% 0%, 100% 100%, ${pct}% 100%, ${Math.max(0, pct - 3)}% 85%, ${Math.max(0, pct + 1.5)}% 68%, ${Math.max(0, pct - 2.5)}% 49%, ${Math.max(0, pct + 1)}% 31%, ${Math.max(0, pct - 2)}% 14%)`
      : `polygon(0% 0%, ${100 - pct}% 0%, ${Math.min(100, 102 - pct)}% 18%, ${Math.min(100, 98 - pct)}% 38%, ${Math.min(100, 102 - pct)}% 58%, ${Math.min(100, 99 - pct)}% 80%, ${100 - pct}% 100%, 0% 100%)`;

  return (
    <AbsoluteFill
      style={{
        clipPath: clip,
        filter: `drop-shadow(${dir === 'left' ? '-12px' : '12px'} 0 18px rgba(0,0,0,0.45))`,
        borderLeft: dir === 'left' ? `6px solid ${edgeColor}` : undefined,
        borderRight: dir === 'right' ? `6px solid ${edgeColor}` : undefined,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

export const paperTearWipePresentation = (
  props: PaperTearWipeProps = {},
): TransitionPresentation<PaperTearWipeProps> => ({
  component: PaperTearComponent,
  props,
});

// ---------------------------------------------------------------------------
// 3. Rack-Focus Optical Blur Presentation (camera pulls out/in of focus)
// ---------------------------------------------------------------------------
export type RackFocusProps = {
  maxBlur?: number;
  scaleShift?: number;
};

const RackFocusComponent: React.FC<
  TransitionPresentationComponentProps<RackFocusProps>
> = ({ children, presentationDirection, presentationProgress, passedProps }) => {
  const maxBlur = passedProps.maxBlur ?? 16;
  const scaleShift = passedProps.scaleShift ?? 1.06;

  if (presentationDirection === 'exiting') {
    const blur = interpolate(presentationProgress, [0, 0.7], [0, maxBlur], {
      extrapolateRight: 'clamp',
    });
    const opacity = interpolate(presentationProgress, [0.35, 0.85], [1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const scale = interpolate(presentationProgress, [0, 1], [1, scaleShift]);
    return (
      <AbsoluteFill
        style={{
          opacity,
          transform: `scale(${scale})`,
          filter: blur > 0.2 ? `blur(${blur.toFixed(1)}px)` : undefined,
        }}
      >
        {children}
      </AbsoluteFill>
    );
  }

  const blur = interpolate(presentationProgress, [0.25, 1], [maxBlur, 0], {
    extrapolateLeft: 'clamp',
  });
  const opacity = interpolate(presentationProgress, [0.15, 0.65], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const scale = interpolate(presentationProgress, [0, 1], [scaleShift, 1]);

  return (
    <AbsoluteFill
      style={{
        opacity,
        transform: `scale(${scale})`,
        filter: blur > 0.2 ? `blur(${blur.toFixed(1)}px)` : undefined,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

export const rackFocusPresentation = (
  props: RackFocusProps = {},
): TransitionPresentation<RackFocusProps> => ({
  component: RackFocusComponent,
  props,
});

// ---------------------------------------------------------------------------
// 4. Iris / Lens Cut Presentation (circular reconnaissance aperture)
// ---------------------------------------------------------------------------
export type IrisCutProps = {
  centerX?: string;
  centerY?: string;
};

const IrisCutComponent: React.FC<
  TransitionPresentationComponentProps<IrisCutProps>
> = ({ children, presentationDirection, presentationProgress, passedProps }) => {
  if (presentationDirection === 'exiting' || presentationProgress >= 0.999) {
    return <AbsoluteFill>{children}</AbsoluteFill>;
  }
  const eased = Easing.out(Easing.cubic)(presentationProgress);
  const radius = interpolate(eased, [0, 1], [0, 125]);
  const cx = passedProps.centerX ?? '50%';
  const cy = passedProps.centerY ?? '50%';

  return (
    <AbsoluteFill
      style={{
        clipPath: `circle(${radius}% at ${cx} ${cy})`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

export const irisCutPresentation = (
  props: IrisCutProps = {},
): TransitionPresentation<IrisCutProps> => ({
  component: IrisCutComponent,
  props,
});
