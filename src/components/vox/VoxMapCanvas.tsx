import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion';
import { VOX_FONTS } from './fonts';
import { getSteppedFrame, VOX_COLORS } from './theme';

export type MapPin = {
  x: number;
  y: number;
  label: string;
  labelX?: number;
  labelY?: number;
  pulseStartFrame?: number;
};

export type MapRoute = {
  d: string;
  length?: number;
  startFrame?: number;
  durationFrames?: number;
  color?: string;
  strokeWidth?: number;
  arrowPolygon?: string;
};

export type MapCalloutTag = {
  x: number;
  y: number;
  text: string;
  startFrame?: number;
};

export type VoxMapCanvasProps = {
  /** Base sea/background color. */
  seaColor?: string;
  /** Landmass and river/border SVG paths rendered inside the 1920x1080 map coordinate space. */
  geographySvg: React.ReactNode;
  /** Animated route arrows drawn via strokeDashoffset. */
  routes?: MapRoute[];
  /** City / sector pins with optional radar pulse rings. */
  pins?: MapPin[];
  /** Yellow callout boxes stamped onto the map. */
  tags?: MapCalloutTag[];
  /** Camera transform keyframes across the duration. */
  camera?: {
    startScale?: number;
    endScale?: number;
    xRange?: [number, number];
    yRange?: [number, number];
    durationFrames?: number;
    origin?: string;
  };
  /** Optional overlays rendered inside camera space (e.g., HandDrawnAnnotation). */
  cameraChildren?: React.ReactNode;
  /** Optional HUD overlays fixed outside camera zoom (title banner, scale bar, inset). */
  hudChildren?: React.ReactNode;
  scaleText?: string;
};

/**
 * Reusable Johnny Harris / Vox Borders archival map canvas with lat/lon grid,
 * smooth 2.5D camera pan/zoom, animated tactical arrows, pulsing radar pins,
 * and cartographic scale bar.
 */
export const VoxMapCanvas: React.FC<VoxMapCanvasProps> = ({
  seaColor = '#CFC4AE',
  geographySvg,
  routes = [],
  pins = [],
  tags = [],
  camera,
  cameraChildren,
  hudChildren,
  scaleText = 'SCALE 1 : 4,000,000',
}) => {
  const frame = useCurrentFrame();
  const dur = camera?.durationFrames ?? 180;

  const camScale = interpolate(
    frame,
    [0, dur],
    [camera?.startScale ?? 1.02, camera?.endScale ?? 1.22],
    { extrapolateRight: 'clamp', easing: Easing.inOut(Easing.quad) },
  );
  const camX = interpolate(frame, [0, dur], camera?.xRange ?? [60, -90], {
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.quad),
  });
  const camY = interpolate(frame, [0, dur], camera?.yRange ?? [20, -40], {
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.quad),
  });

  const stepped = getSteppedFrame(frame, 4);
  const pulse = (stepped % 6) / 6;

  return (
    <AbsoluteFill style={{ backgroundColor: seaColor, overflow: 'hidden' }}>
      <AbsoluteFill
        style={{
          transform: `translate(${camX}px, ${camY}px) scale(${camScale})`,
          transformOrigin: camera?.origin ?? '54% 50%',
        }}
      >
        <svg
          width="1920"
          height="1080"
          viewBox="0 0 1920 1080"
          style={{ position: 'absolute', inset: 0 }}
        >
          <rect width="1920" height="1080" fill={seaColor} />

          {/* Graticule grid */}
          {Array.from({ length: 8 }).map((_, i) => (
            <line
              key={`lat-${i}`}
              x1={0}
              y1={i * 155}
              x2={1920}
              y2={i * 155}
              stroke="#B2A68F"
              strokeWidth="1.5"
              strokeDasharray="6 8"
            />
          ))}
          {Array.from({ length: 13 }).map((_, i) => (
            <line
              key={`lon-${i}`}
              x1={i * 160}
              y1={0}
              x2={i * 160}
              y2={1080}
              stroke="#B2A68F"
              strokeWidth="1.5"
              strokeDasharray="6 8"
            />
          ))}

          {/* Geography land & water shapes */}
          {geographySvg}

          {/* Animated movement routes */}
          {routes.map((route, idx) => {
            const len = route.length ?? 760;
            const start = route.startFrame ?? 12;
            const rDur = route.durationFrames ?? 54;
            const prog = interpolate(frame, [start, start + rDur], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.out(Easing.cubic),
            });
            const color = route.color ?? VOX_COLORS.paper.archivalRed;
            return (
              <g key={idx}>
                <path
                  d={route.d}
                  fill="none"
                  stroke={color}
                  strokeWidth={route.strokeWidth ?? 12}
                  strokeLinecap="round"
                  strokeDasharray={len}
                  strokeDashoffset={len * (1 - prog)}
                />
                {route.arrowPolygon && prog > 0.85 && (
                  <polygon points={route.arrowPolygon} fill={color} />
                )}
              </g>
            );
          })}

          {/* Yellow callout tags */}
          {tags.map((tag) => {
            const vis = frame >= (tag.startFrame ?? 0) ? 1 : 0;
            return (
              <g key={tag.text} opacity={vis}>
                <rect
                  x={tag.x - 78}
                  y={tag.y - 26}
                  width="156"
                  height="38"
                  fill={VOX_COLORS.paper.highlightYellow}
                  stroke={VOX_COLORS.paper.ink}
                  strokeWidth="2.5"
                />
                <text
                  x={tag.x}
                  y={tag.y - 1}
                  textAnchor="middle"
                  fill={VOX_COLORS.paper.ink}
                  fontFamily={VOX_FONTS.mono}
                  fontWeight="700"
                  fontSize="17"
                >
                  {tag.text}
                </text>
              </g>
            );
          })}

          {/* Pins & Radar Rings */}
          {pins.map((pin) => {
            const showPulse =
              pin.pulseStartFrame !== undefined && frame >= pin.pulseStartFrame;
            return (
              <g key={pin.label}>
                {showPulse && (
                  <circle
                    cx={pin.x}
                    cy={pin.y}
                    r={22 + pulse * 96}
                    fill="none"
                    stroke={VOX_COLORS.paper.archivalRed}
                    strokeWidth="3"
                    strokeOpacity={1 - pulse}
                  />
                )}
                <circle
                  cx={pin.x}
                  cy={pin.y}
                  r="10"
                  fill={VOX_COLORS.paper.ink}
                  stroke="#FAF7F0"
                  strokeWidth="4"
                />
                <text
                  x={pin.labelX ?? pin.x + 18}
                  y={pin.labelY ?? pin.y + 8}
                  fill={VOX_COLORS.paper.ink}
                  fontFamily={VOX_FONTS.mono}
                  fontWeight="700"
                  fontSize="23"
                >
                  {pin.label}
                </text>
              </g>
            );
          })}
        </svg>

        {cameraChildren}
      </AbsoluteFill>

      {/* Scale Bar */}
      <div
        style={{
          position: 'absolute',
          left: 72,
          bottom: 54,
          backgroundColor: 'rgba(245, 241, 232, 0.92)',
          border: `2px solid ${VOX_COLORS.paper.ink}`,
          padding: '12px 22px',
          display: 'flex',
          alignItems: 'center',
          gap: 18,
        }}
      >
        <span
          style={{
            fontFamily: VOX_FONTS.mono,
            fontWeight: 700,
            fontSize: 18,
            color: VOX_COLORS.paper.ink,
          }}
        >
          {scaleText}
        </span>
        <div
          style={{
            width: 140,
            height: 8,
            display: 'flex',
            border: `2px solid ${VOX_COLORS.paper.ink}`,
          }}
        >
          <div style={{ flex: 1, backgroundColor: VOX_COLORS.paper.ink }} />
          <div style={{ flex: 1, backgroundColor: '#FAF7F0' }} />
          <div style={{ flex: 1, backgroundColor: VOX_COLORS.paper.ink }} />
        </div>
        <span
          style={{
            fontFamily: VOX_FONTS.mono,
            fontWeight: 700,
            fontSize: 18,
            color: VOX_COLORS.paper.ink,
          }}
        >
          150 MI
        </span>
      </div>

      {hudChildren}
    </AbsoluteFill>
  );
};
