import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  getSteppedFrame,
  HandDrawnAnnotation,
  VOX_COLORS,
  VOX_FONTS,
  VoxMapCanvas,
} from '../../components/vox';
import { AMIR_ASSETS } from '../../data/amir_assets';
import { ArchivalPhotoCard, ChapterKicker, EditorialStamp } from './shared';

/**
 * Scene 03 (13.55s - 22.23s | frames 406 - 667, dur 261f)
 * "It started on February 28, 2026, when American and Israeli forces launched massive strikes against Iran."
 * Coordinates calibrated on 1920x1080 middle-east-satellite.jpg:
 * - Eastern Med / US Carrier Group: (540, 315)
 * - Israel: (720, 355)
 * - Tehran: (1405, 218)
 * - Central Iran: (1470, 320)
 * - Gulf Coast: (1540, 505)
 */
export const Scene03Feb28Strikes: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const stepped = getSteppedFrame(frame, 4);
  const pulse = (stepped % 6) / 6;

  const headerSpring = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 15, stiffness: 155 },
  });

  // Impact micro-shake when "FEB 28, 2026" slams at frame 48
  const stampLocal = frame - 48;
  const shakeX =
    stampLocal >= 0 && stampLocal < 14
      ? Math.sin(stampLocal * 2.7) * Math.max(0, 1 - stampLocal / 14) * 9
      : 0;
  const shakeY =
    stampLocal >= 0 && stampLocal < 14
      ? Math.cos(stampLocal * 3.4) * Math.max(0, 1 - stampLocal / 14) * 7
      : 0;

  const mapPins = [
    { x: 540, y: 315, label: 'U.S. CARRIER GROUP', lx: 558, ly: 315, pulseStart: 110, pillW: 215 },
    { x: 720, y: 355, label: 'ISRAEL', lx: 678, ly: 392, pulseStart: 124, pillW: 100 },
    { x: 1405, y: 218, label: 'TEHRAN', lx: 1280, ly: 218, pulseStart: 170, pillW: 108 },
    { x: 1470, y: 320, label: 'CENTRAL SITES', lx: 1492, ly: 322, pulseStart: 184, pillW: 168 },
  ];

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        transform: `translate(${shakeX}px, ${shakeY}px)`,
      }}
    >
      <VoxMapCanvas
        seaColor="#1A2630"
        scaleText="THEATER // EASTERN MEDITERRANEAN TO IRAN"
        camera={{
          startScale: 1.0,
          endScale: 1.14,
          xRange: [155, 65],
          yRange: [12, -18],
          durationFrames: 261,
          origin: '64% 38%',
        }}
        geographySvg={
          <>
            <image
              href={AMIR_ASSETS.images.middleEastSatellite}
              x="0"
              y="0"
              width="1920"
              height="1080"
              preserveAspectRatio="xMidYMid slice"
              opacity="0.74"
            />
            <rect width="1920" height="1080" fill="#1C1712" opacity="0.28" />

            {/* Highlighted Iran strategic territory silhouette */}
            <path
              d="M 1180 120 L 1380 140 L 1460 195 L 1660 185 L 1790 280 L 1820 490 L 1640 570 L 1480 480 L 1310 385 L 1220 265 Z"
              fill="rgba(192, 57, 43, 0.24)"
              stroke="#E74C3C"
              strokeWidth="3"
              strokeDasharray="12 7"
            />
            <text
              x="1310"
              y="286"
              fill="#FAF6EE"
              fontFamily={VOX_FONTS.condensed}
              fontWeight="700"
              fontSize="58"
              letterSpacing="0.24em"
              opacity="0.92"
            >
              IRAN
            </text>
          </>
        }
        routes={[
          {
            d: 'M 540 315 C 820 140, 1140 125, 1385 212',
            length: 920,
            startFrame: 120,
            durationFrames: 55,
            color: '#F4D03F',
            strokeWidth: 7,
            arrowPolygon: '1368,195 1405,216 1364,227',
          },
          {
            d: 'M 720 355 C 960 260, 1210 250, 1450 316',
            length: 780,
            startFrame: 136,
            durationFrames: 52,
            color: '#E74C3C',
            strokeWidth: 8,
            arrowPolygon: '1432,300 1468,320 1428,332',
          },
          {
            d: 'M 720 365 C 980 420, 1270 465, 1522 500',
            length: 840,
            startFrame: 152,
            durationFrames: 52,
            color: '#E74C3C',
            strokeWidth: 7,
            arrowPolygon: '1504,484 1540,504 1500,516',
          },
        ]}
        cameraChildren={
          <svg
            width="1920"
            height="1080"
            viewBox="0 0 1920 1080"
            style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
          >
            {/* Properly sized yellow callout badge */}
            {frame >= 158 && (
              <g>
                <rect
                  x="865"
                  y="148"
                  width="270"
                  height="40"
                  fill={VOX_COLORS.paper.highlightYellow}
                  stroke={VOX_COLORS.paper.ink}
                  strokeWidth="2.5"
                />
                <text
                  x="1000"
                  y="174"
                  textAnchor="middle"
                  fill={VOX_COLORS.paper.ink}
                  fontFamily={VOX_FONTS.mono}
                  fontWeight="700"
                  fontSize="17"
                >
                  US-ISRAELI AIR STRIKES
                </text>
              </g>
            )}

            {/* High-contrast dark-pill map pins */}
            {mapPins.map((p) => {
              const showPulse = frame >= p.pulseStart;
              return (
                <g key={p.label}>
                  {showPulse && (
                    <circle
                      cx={p.x}
                      cy={p.y}
                      r={18 + pulse * 68}
                      fill="none"
                      stroke="#F4D03F"
                      strokeWidth="3"
                      strokeOpacity={1 - pulse}
                    />
                  )}
                  <circle cx={p.x} cy={p.y} r="9" fill="#E74C3C" stroke="#FAF6EE" strokeWidth="3.5" />
                  <rect
                    x={p.lx}
                    y={p.ly - 14}
                    width={p.pillW}
                    height="30"
                    fill="rgba(22, 19, 16, 0.9)"
                    stroke="#F4D03F"
                    strokeWidth="2"
                  />
                  <text
                    x={p.lx + 11}
                    y={p.ly + 6}
                    fill="#FAF6EE"
                    fontFamily={VOX_FONTS.mono}
                    fontWeight="700"
                    fontSize="16"
                  >
                    {p.label}
                  </text>
                </g>
              );
            })}
          </svg>
        }
        hudChildren={
          <>
            {/* Left Editorial Briefing Column (kept compact at width 455 so E. Med stays visible) */}
            <div
              style={{
                position: 'absolute',
                top: 52,
                left: 60,
                width: 455,
                display: 'flex',
                flexDirection: 'column',
                gap: 18,
              }}
            >
              <ChapterKicker chapter="02" label="OPENING OFFENSIVE" mode="dark" />

              <div
                style={{
                  backgroundColor: 'rgba(22, 19, 16, 0.92)',
                  border: `3px solid ${VOX_COLORS.dark.parchment}`,
                  padding: '20px 24px',
                  opacity: interpolate(headerSpring, [0, 1], [0, 1]),
                  transform: `translateY(${interpolate(headerSpring, [0, 1], [28, 0])}px)`,
                  boxShadow: '0 22px 46px rgba(0,0,0,0.45)',
                }}
              >
                <div
                  style={{
                    fontFamily: VOX_FONTS.serif,
                    fontWeight: 900,
                    fontSize: 38,
                    lineHeight: 1.08,
                    color: '#FAF6EE',
                  }}
                >
                  American &amp; Israeli forces launch massive strikes.
                </div>
                <div
                  style={{
                    marginTop: 10,
                    fontFamily: VOX_FONTS.sans,
                    fontSize: 19,
                    lineHeight: 1.38,
                    color: '#CFC5B3',
                  }}
                >
                  Coordinated air and missile waves targeted strategic sites across Iran.
                </div>
              </div>

              <ArchivalPhotoCard
                src={AMIR_ASSETS.images.usCarrierDeck}
                tag="U.S. CARRIER OPS"
                caption="F-35C & F/A-18 AIR WING LAUNCH"
                width={430}
                height={255}
                rotation={-1.5}
                enterFrame={105}
                mode="dark"
              />
            </div>

            {/* Slamming Date Stamp synced to "February 28, 2026" */}
            <div style={{ position: 'absolute', top: 56, right: 74 }}>
              <EditorialStamp
                text="FEB 28, 2026"
                startFrame={48}
                rotation={3.5}
                fontSize={44}
              />
            </div>

            {/* Hand-drawn highlight circle inside HUD coordinate aligned over central Iran */}
            <div style={{ position: 'absolute', right: 202, top: 222, pointerEvents: 'none' }}>
              <HandDrawnAnnotation
                variant="circle"
                width={260}
                height={215}
                color="#F4D03F"
                startFrame={182}
                durationFrames={26}
                strokeWidth={7}
              />
            </div>
          </>
        }
      />
    </div>
  );
};
