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
  VOX_COLORS,
  VOX_FONTS,
} from '../../components/vox';

/**
 * Subtle editorial dot-grid paper backdrop used across paper-mode scenes.
 */
export const PaperDotBackground: React.FC<{
  tint?: string;
  dotColor?: string;
}> = ({
  tint = VOX_COLORS.paper.background,
  dotColor = VOX_COLORS.paper.dotGrid,
}) => (
  <AbsoluteFill
    style={{
      backgroundColor: tint,
      backgroundImage: `radial-gradient(${dotColor} 1.6px, transparent 1.6px)`,
      backgroundSize: '26px 26px',
    }}
  />
);

/**
 * Framed archival photograph with masking tape, subtle 10fps stop-motion jitter,
 * and optional caption bar.
 */
export const ArchivalPhotoCard: React.FC<{
  src: string;
  caption?: string;
  tag?: string;
  width: number;
  height: number;
  rotation?: number;
  enterFrame?: number;
  objectPosition?: string;
  imageFilter?: string;
  mode?: 'paper' | 'dark';
  style?: React.CSSProperties;
}> = ({
  src,
  caption,
  tag,
  width,
  height,
  rotation = 0,
  enterFrame = 0,
  objectPosition = '50% 50%',
  imageFilter,
  mode = 'paper',
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: Math.max(0, frame - enterFrame),
    fps,
    config: { damping: 14, stiffness: 155, mass: 0.9 },
  });

  const stepped = getSteppedFrame(frame, 3);
  const jx = deterministicJitter(stepped, 21) * 1.1;
  const jy = deterministicJitter(stepped, 33) * 1.1;
  const jrot = deterministicJitter(stepped, 47) * 0.16;

  const translateY = interpolate(enter, [0, 1], [65, 0]);
  const opacity = interpolate(enter, [0, 0.35], [0, 1], { extrapolateRight: 'clamp' });

  const frameBg = mode === 'paper' ? VOX_COLORS.paper.cardSurface : '#221D18';
  const borderCol = mode === 'paper' ? VOX_COLORS.paper.ink : '#5B5042';
  const captionColor = mode === 'paper' ? VOX_COLORS.paper.ink : VOX_COLORS.dark.parchment;

  return (
    <div
      style={{
        width,
        backgroundColor: frameBg,
        border: `3px solid ${borderCol}`,
        padding: 14,
        boxShadow: '0 22px 46px rgba(15, 12, 9, 0.36)',
        opacity,
        transform: `translate(${jx}px, ${translateY + jy}px) rotate(${rotation + jrot}deg)`,
        position: 'relative',
        ...style,
      }}
    >
      {/* Masking tape strip */}
      <div
        style={{
          position: 'absolute',
          top: -13,
          left: '50%',
          width: 112,
          height: 26,
          transform: 'translateX(-50%) rotate(-1.5deg)',
          backgroundColor: 'rgba(233, 219, 178, 0.78)',
          border: '1px solid rgba(150, 134, 98, 0.45)',
          boxShadow: '0 2px 6px rgba(0,0,0,0.16)',
        }}
      />

      <div
        style={{
          width: '100%',
          height,
          overflow: 'hidden',
          position: 'relative',
          backgroundColor: '#161412',
        }}
      >
        <Img
          src={src}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition,
            filter: imageFilter,
          }}
        />
        {tag ? (
          <div
            style={{
              position: 'absolute',
              top: 12,
              left: 12,
              backgroundColor: VOX_COLORS.paper.archivalRed,
              color: '#FAF6EE',
              fontFamily: VOX_FONTS.mono,
              fontWeight: 700,
              fontSize: 15,
              letterSpacing: '0.11em',
              padding: '5px 10px',
              textTransform: 'uppercase',
            }}
          >
            {tag}
          </div>
        ) : null}
      </div>

      {caption ? (
        <div
          style={{
            marginTop: 10,
            fontFamily: VOX_FONTS.mono,
            fontWeight: 700,
            fontSize: 16,
            letterSpacing: '0.07em',
            color: captionColor,
            textTransform: 'uppercase',
          }}
        >
          {caption}
        </div>
      ) : null}
    </div>
  );
};

/**
 * Rubber-stamp slam animation (scale 2.2 -> 1.0) with optional impact micro-shake.
 */
export const EditorialStamp: React.FC<{
  text: string;
  startFrame: number;
  color?: string;
  rotation?: number;
  fontSize?: number;
  style?: React.CSSProperties;
}> = ({
  text,
  startFrame,
  color = VOX_COLORS.paper.archivalRed,
  rotation = -6,
  fontSize = 36,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - startFrame;
  if (local < 0) return null;

  const slam = spring({
    frame: local,
    fps,
    config: { damping: 12, stiffness: 260, mass: 0.7 },
  });
  const scale = interpolate(slam, [0, 1], [2.2, 1]);
  const opacity = interpolate(local, [0, 4], [0, 0.94], { extrapolateRight: 'clamp' });

  return (
    <div
      style={{
        display: 'inline-block',
        border: `5px solid ${color}`,
        padding: '10px 22px',
        color,
        backgroundColor: 'rgba(245, 241, 232, 0.9)',
        fontFamily: VOX_FONTS.condensed,
        fontWeight: 700,
        fontSize,
        letterSpacing: '0.14em',
        textTransform: 'uppercase',
        opacity,
        transform: `rotate(${rotation}deg) scale(${scale})`,
        boxShadow: '0 8px 20px rgba(0,0,0,0.28)',
        ...style,
      }}
    >
      {text}
    </div>
  );
};

/**
 * Yellow multiply Vox highlighter span swept left-to-right over exact frames.
 */
export const HighlightedWord: React.FC<{
  children: React.ReactNode;
  startFrame: number;
  durationFrames?: number;
  color?: string;
  highlightedInk?: string;
}> = ({
  children,
  startFrame,
  durationFrames = 16,
  color = VOX_COLORS.paper.highlightYellow,
  highlightedInk = VOX_COLORS.paper.ink,
}) => {
  const frame = useCurrentFrame();
  const sweep = interpolate(
    frame,
    [startFrame, startFrame + Math.max(1, durationFrames)],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.inOut(Easing.cubic),
    },
  );
  const clipPct = ((1 - sweep) * 100).toFixed(2);

  return (
    <span style={{ position: 'relative', display: 'inline-block', padding: '0 8px' }}>
      {/* Un-highlighted base text keeps full contrast on either paper or dark backgrounds */}
      <span style={{ position: 'relative', zIndex: 1 }}>{children}</span>

      {/* Swept yellow bar + dark ink layer clipped smoothly left-to-right */}
      <span
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          padding: '0 8px',
          backgroundColor: color,
          color: highlightedInk,
          clipPath: `inset(0 ${clipPct}% 0 0)`,
          zIndex: 2,
        }}
      >
        {children}
      </span>
    </span>
  );
};

/**
 * Editorial lower-third / top kicker bar shared across documentary scenes.
 */
export const ChapterKicker: React.FC<{
  chapter: string;
  label: string;
  mode?: 'paper' | 'dark';
  style?: React.CSSProperties;
}> = ({ chapter, label, mode = 'paper', style }) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 14,
      backgroundColor: mode === 'paper' ? VOX_COLORS.paper.ink : '#F5F1E8',
      color: mode === 'paper' ? '#F5F1E8' : VOX_COLORS.paper.ink,
      padding: '8px 18px',
      fontFamily: VOX_FONTS.mono,
      fontWeight: 700,
      fontSize: 18,
      letterSpacing: '0.14em',
      textTransform: 'uppercase',
      boxShadow: '0 10px 24px rgba(0,0,0,0.22)',
      ...style,
    }}
  >
    <span style={{ color: VOX_COLORS.paper.highlightYellow, backgroundColor: '#161616', padding: '2px 8px' }}>
      {chapter}
    </span>
    <span>{label}</span>
  </div>
);
