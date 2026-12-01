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
import { VOX_FONTS } from './fonts';
import { HandDrawnAnnotation } from './HandDrawnAnnotation';
import { deterministicJitter, getSteppedFrame, VOX_COLORS } from './theme';

export type EvidencePhoto = {
  id: string;
  src: string;
  caption?: string;
  x: number;
  y: number;
  width?: number;
  height?: number;
  rotation?: number;
  pinColor?: string;
};

export type EvidenceDocument = {
  id: string;
  title: string;
  dateStamp?: string;
  /** Paragraph lines or body copy on the document. */
  excerpt: string;
  /** Optional focal line rendered in bold with subtle highlight. */
  highlightedLine?: string;
  /** Position (center X/Y) inside the virtual corkboard world. */
  x: number;
  y: number;
  width?: number;
  rotation?: number;
  pinColor?: string;
};

export type CorkboardCameraKeyframe = {
  frame: number;
  /** World coordinate that should sit at screen center. */
  x: number;
  y: number;
  scale: number;
  rotate?: number;
};

export type EvidenceCorkboardProps = {
  documents: EvidenceDocument[];
  /** Optional archival photos pinned directly onto the corkboard world. */
  pinnedPhotos?: EvidencePhoto[];
  /** Virtual camera path across the corkboard surface. */
  cameraKeyframes?: CorkboardCameraKeyframe[];
  /** Rubber stamp text (e.g. "CONFIDENTIAL"). */
  stampText?: string;
  /** Frame at which the rubber stamp slams onto the board. */
  stampFrame?: number;
  /** Stamp placement in world coordinates. */
  stampPosition?: { x: number; y: number; rotation?: number };
  /** Red marker circle drawn over the focal paragraph in world coordinates. */
  circleAnnotation?: {
    x: number;
    y: number;
    width?: number;
    height?: number;
    startFrame?: number;
    durationFrames?: number;
    rotation?: number;
  };
  /** Optional red investigation string pairs connecting document/photo IDs. */
  connections?: Array<[string, string]>;
  worldWidth?: number;
  worldHeight?: number;
};

const sampleCamera = (
  frame: number,
  keyframes: CorkboardCameraKeyframe[],
): Required<Omit<CorkboardCameraKeyframe, 'frame'>> => {
  if (keyframes.length === 0) {
    return { x: 900, y: 1200, scale: 1, rotate: 0 };
  }
  if (keyframes.length === 1 || frame <= keyframes[0].frame) {
    const first = keyframes[0];
    return {
      x: first.x,
      y: first.y,
      scale: first.scale,
      rotate: first.rotate ?? 0,
    };
  }
  const last = keyframes[keyframes.length - 1];
  if (frame >= last.frame) {
    return {
      x: last.x,
      y: last.y,
      scale: last.scale,
      rotate: last.rotate ?? 0,
    };
  }

  for (let i = 0; i < keyframes.length - 1; i++) {
    const a = keyframes[i];
    const b = keyframes[i + 1];
    if (frame >= a.frame && frame <= b.frame) {
      const t = interpolate(frame, [a.frame, b.frame], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: Easing.inOut(Easing.cubic),
      });
      return {
        x: interpolate(t, [0, 1], [a.x, b.x]),
        y: interpolate(t, [0, 1], [a.y, b.y]),
        scale: interpolate(t, [0, 1], [a.scale, b.scale]),
        rotate: interpolate(t, [0, 1], [a.rotate ?? 0, b.rotate ?? 0]),
      };
    }
  }

  return {
    x: last.x,
    y: last.y,
    scale: last.scale,
    rotate: last.rotate ?? 0,
  };
};

/**
 * Virtual 2D/3D archival evidence corkboard/desk scene:
 * - Glides camera smoothly across pinned documents & red investigation threads
 * - Slams a rubber stamp (scale 2.2 -> 1.0) with impact micro-shake
 * - Animates a red hand-drawn marker circle over the focal paragraph
 */
export const EvidenceCorkboard: React.FC<EvidenceCorkboardProps> = ({
  documents,
  pinnedPhotos = [],
  cameraKeyframes = [
    { frame: 0, x: 900, y: 1120, scale: 0.88, rotate: -1.4 },
    { frame: 48, x: 920, y: 1180, scale: 1.18, rotate: 0.4 },
  ],
  stampText = 'CONFIDENTIAL',
  stampFrame = 22,
  stampPosition = { x: 930, y: 1030, rotation: -11 },
  circleAnnotation,
  connections = [],
  worldWidth = 2600,
  worldHeight = 2400,
}) => {
  const frame = useCurrentFrame();
  const { fps, width: viewportW, height: viewportH } = useVideoConfig();

  const cam = sampleCamera(frame, cameraKeyframes);

  // Stamp slam physics (scale 2.2 -> 1.0) + camera impact micro-shake
  const stampElapsed = frame - stampFrame;
  const stampVisible = stampElapsed >= 0;
  const stampProgress = spring({
    frame: Math.max(0, stampElapsed),
    fps,
    config: { damping: 12, stiffness: 260, mass: 0.6 },
  });
  const stampScale = interpolate(stampProgress, [0, 1], [2.2, 1.0]);
  const stampOpacity = interpolate(stampElapsed, [0, 3], [0, 0.92], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Impact micro-shake decays over 8 frames after stampFrame
  const shakeDecay =
    stampElapsed >= 0 && stampElapsed < 10
      ? Math.exp(-stampElapsed * 0.38)
      : 0;
  const shakeX = Math.sin(stampElapsed * 2.9) * 14 * shakeDecay;
  const shakeY = Math.cos(stampElapsed * 3.7) * 10 * shakeDecay;

  const stepped = getSteppedFrame(frame, 3);

  const pinById = new Map<string, { x: number; y: number }>();
  documents.forEach((doc) => pinById.set(doc.id, { x: doc.x, y: doc.y - 210 }));
  pinnedPhotos.forEach((photo) =>
    pinById.set(photo.id, { x: photo.x, y: photo.y - (photo.height ?? 320) / 2 - 14 }),
  );

  // Transform world coordinates so (cam.x, cam.y) lands at viewport center
  const worldTransform = [
    `translate(${viewportW / 2 + shakeX}px, ${viewportH / 2 + shakeY}px)`,
    `scale(${cam.scale})`,
    `rotate(${cam.rotate}deg)`,
    `translate(${-cam.x}px, ${-cam.y}px)`,
  ].join(' ');

  return (
    <AbsoluteFill
      style={{
        backgroundColor: VOX_COLORS.dark.background,
        overflow: 'hidden',
      }}
    >
      {/* Corkboard / Desk World */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: worldWidth,
          height: worldHeight,
          transformOrigin: '0 0',
          transform: worldTransform,
          backgroundColor: VOX_COLORS.dark.corkboard,
          backgroundImage: `
            radial-gradient(rgba(217, 147, 59, 0.14) 0%, rgba(26, 23, 20, 0.65) 78%),
            radial-gradient(${VOX_COLORS.dark.corkSpec} 1.5px, transparent 1.5px),
            radial-gradient(rgba(223, 213, 195, 0.08) 1px, transparent 1px)
          `,
          backgroundSize: '100% 100%, 22px 22px, 14px 14px',
          backgroundPosition: '0 0, 0 0, 7px 7px',
        }}
      >
        {/* Desk grid / reference hairlines */}
        <svg
          width={worldWidth}
          height={worldHeight}
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
        >
          {/* Red investigation yarn connecting pinned documents and photos */}
          {connections.map(([fromId, toId]) => {
            const a = pinById.get(fromId);
            const b = pinById.get(toId);
            if (!a || !b) return null;
            const ax = a.x;
            const ay = a.y;
            const bx = b.x;
            const by = b.y;
            const midX = (ax + bx) / 2;
            const midY = (ay + by) / 2 + 45;
            return (
              <path
                key={`${fromId}-${toId}`}
                d={`M ${ax} ${ay} Q ${midX} ${midY}, ${bx} ${by}`}
                fill="none"
                stroke={VOX_COLORS.dark.crimson}
                strokeWidth={4}
                strokeOpacity={0.88}
                strokeLinecap="round"
              />
            );
          })}
        </svg>

        {/* Pinned Archival Photos */}
        {pinnedPhotos.map((photo, idx) => {
          const pw = photo.width ?? 420;
          const ph = photo.height ?? 310;
          const jitterRot = deterministicJitter(stepped, idx + 71) * 0.12;
          return (
            <div
              key={photo.id}
              style={{
                position: 'absolute',
                left: photo.x - pw / 2,
                top: photo.y - ph / 2,
                width: pw,
                backgroundColor: VOX_COLORS.paper.cardSurface,
                border: `2px solid ${VOX_COLORS.paper.cardBorder}`,
                padding: '14px 14px 32px 14px',
                boxShadow:
                  '0 26px 52px rgba(10, 8, 6, 0.56), 0 6px 14px rgba(10, 8, 6, 0.35)',
                transform: `rotate(${(photo.rotation ?? 0) + jitterRot}deg)`,
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: -14,
                  left: '50%',
                  width: 26,
                  height: 26,
                  marginLeft: -13,
                  borderRadius: '50%',
                  backgroundColor: photo.pinColor ?? VOX_COLORS.dark.crimson,
                  border: '3px solid #F5F1E8',
                  boxShadow: '0 6px 10px rgba(0,0,0,0.45)',
                }}
              />
              <div style={{ width: '100%', height: ph - 46, overflow: 'hidden' }}>
                <Img
                  src={photo.src}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    filter: 'grayscale(100%) contrast(1.26)',
                  }}
                />
              </div>
              {photo.caption ? (
                <div
                  style={{
                    marginTop: 10,
                    fontFamily: VOX_FONTS.mono,
                    fontWeight: 700,
                    fontSize: 18,
                    color: VOX_COLORS.paper.ink,
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                  }}
                >
                  {photo.caption}
                </div>
              ) : null}
            </div>
          );
        })}

        {/* Pinned Archival Documents */}
        {documents.map((doc, idx) => {
          const docW = doc.width ?? 620;
          const jitterRot = deterministicJitter(stepped, idx + 31) * 0.12;
          return (
            <div
              key={doc.id}
              style={{
                position: 'absolute',
                left: doc.x - docW / 2,
                top: doc.y - 230,
                width: docW,
                backgroundColor: VOX_COLORS.paper.cardSurface,
                border: `2px solid ${VOX_COLORS.paper.cardBorder}`,
                padding: '38px 40px 44px 40px',
                boxShadow:
                  '0 28px 54px rgba(10, 8, 6, 0.55), 0 6px 14px rgba(10, 8, 6, 0.35)',
                transform: `rotate(${(doc.rotation ?? 0) + jitterRot}deg)`,
              }}
            >
              {/* Pushpin at top center */}
              <div
                style={{
                  position: 'absolute',
                  top: -14,
                  left: '50%',
                  width: 28,
                  height: 28,
                  marginLeft: -14,
                  borderRadius: '50%',
                  backgroundColor: doc.pinColor ?? VOX_COLORS.dark.crimson,
                  border: '3px solid #F5F1E8',
                  boxShadow: '0 6px 10px rgba(0,0,0,0.45)',
                }}
              />

              {/* Masking tape corner */}
              <div
                style={{
                  position: 'absolute',
                  top: -12,
                  right: 26,
                  width: 78,
                  height: 26,
                  backgroundColor: 'rgba(223, 213, 195, 0.72)',
                  transform: 'rotate(8deg)',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.18)',
                }}
              />

              {doc.dateStamp ? (
                <div
                  style={{
                    fontFamily: VOX_FONTS.mono,
                    fontWeight: 700,
                    fontSize: 20,
                    letterSpacing: '0.1em',
                    color: VOX_COLORS.paper.archivalRed,
                    marginBottom: 10,
                    textTransform: 'uppercase',
                  }}
                >
                  {doc.dateStamp}
                </div>
              ) : null}

              <div
                style={{
                  fontFamily: VOX_FONTS.serif,
                  fontWeight: 900,
                  fontSize: 38,
                  lineHeight: 1.12,
                  color: VOX_COLORS.paper.ink,
                  marginBottom: 18,
                  borderBottom: `2px solid ${VOX_COLORS.paper.ink}`,
                  paddingBottom: 12,
                }}
              >
                {doc.title}
              </div>

              <div
                style={{
                  fontFamily: VOX_FONTS.mono,
                  fontSize: 24,
                  lineHeight: 1.5,
                  color: VOX_COLORS.paper.ink,
                }}
              >
                {doc.excerpt}
              </div>

              {doc.highlightedLine ? (
                <div
                  style={{
                    marginTop: 18,
                    padding: '10px 14px',
                    backgroundColor: 'rgba(244, 208, 63, 0.55)',
                    fontFamily: VOX_FONTS.mono,
                    fontWeight: 700,
                    fontSize: 24,
                    lineHeight: 1.4,
                    color: VOX_COLORS.paper.ink,
                  }}
                >
                  {doc.highlightedLine}
                </div>
              ) : null}
            </div>
          );
        })}

        {/* Hand-drawn Red Marker Circle over focal paragraph */}
        {circleAnnotation ? (
          <div
            style={{
              position: 'absolute',
              left: circleAnnotation.x,
              top: circleAnnotation.y,
              pointerEvents: 'none',
            }}
          >
            <HandDrawnAnnotation
              variant="circle"
              width={circleAnnotation.width ?? 520}
              height={circleAnnotation.height ?? 190}
              color={VOX_COLORS.dark.crimson}
              strokeWidth={8}
              startFrame={circleAnnotation.startFrame ?? 10}
              durationFrames={circleAnnotation.durationFrames ?? 18}
              rotation={circleAnnotation.rotation ?? -2}
            />
          </div>
        ) : null}

        {/* Rubber Stamp Slam */}
        {stampVisible ? (
          <div
            style={{
              position: 'absolute',
              left: stampPosition.x,
              top: stampPosition.y,
              transform: `translate(-50%, -50%) rotate(${stampPosition.rotation ?? -11}deg) scale(${stampScale})`,
              opacity: stampOpacity,
              border: `7px solid ${VOX_COLORS.dark.crimson}`,
              padding: '12px 30px',
              color: VOX_COLORS.dark.crimson,
              fontFamily: VOX_FONTS.condensed,
              fontWeight: 700,
              fontSize: 64,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              backgroundColor: 'rgba(184, 41, 47, 0.08)',
              boxShadow: 'inset 0 0 0 3px rgba(184, 41, 47, 0.35)',
              mixBlendMode: 'multiply',
              pointerEvents: 'none',
              whiteSpace: 'nowrap',
            }}
          >
            {stampText}
          </div>
        ) : null}
      </div>

      {/* Warm Amber Spotlight Glow */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(217,147,59,0.12) 0%, rgba(26,23,20,0) 45%, rgba(12,10,8,0.68) 100%)',
          pointerEvents: 'none',
        }}
      />
    </AbsoluteFill>
  );
};
