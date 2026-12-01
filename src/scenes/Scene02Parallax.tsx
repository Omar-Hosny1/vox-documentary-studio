import React from 'react';
import { AbsoluteFill } from 'remotion';
import {
  HandDrawnAnnotation,
  ParallaxDepthScene,
  VOX_COLORS,
  VOX_FONTS,
} from '../components/vox';

const PlaceholderBlueprintBackground: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#1E1B17',
        backgroundImage: `
          linear-gradient(rgba(223, 213, 195, 0.08) 1px, transparent 1px),
          linear-gradient(90deg, rgba(223, 213, 195, 0.08) 1px, transparent 1px)
        `,
        backgroundSize: '64px 64px',
      }}
    >
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: 'absolute', inset: 0, opacity: 0.28 }}
      >
        <circle
          cx="540"
          cy="780"
          r="390"
          fill="none"
          stroke={VOX_COLORS.dark.parchment}
          strokeWidth="2"
          strokeDasharray="12 10"
        />
        <circle
          cx="540"
          cy="780"
          r="530"
          fill="none"
          stroke={VOX_COLORS.dark.amberGlow}
          strokeWidth="1.5"
        />
        <line
          x1="90"
          y1="780"
          x2="990"
          y2="780"
          stroke={VOX_COLORS.dark.parchment}
          strokeWidth="1.5"
        />
        <line
          x1="540"
          y1="200"
          x2="540"
          y2="1460"
          stroke={VOX_COLORS.dark.parchment}
          strokeWidth="1.5"
        />
      </svg>
    </AbsoluteFill>
  );
};

const PlaceholderForegroundSubject: React.FC = () => {
  return (
    <div style={{ position: 'relative', width: 840, height: 1140 }}>
      <svg
        width={840}
        height={1140}
        viewBox="0 0 760 980"
        preserveAspectRatio="xMidYMax meet"
        style={{
          filter: 'drop-shadow(0 -16px 36px rgba(0, 0, 0, 0.65))',
        }}
      >
        {/* Paper cutout rim */}
        <path
          d="M 110 980 L 145 590 C 165 510, 240 470, 305 452 L 325 385 C 288 352, 272 302, 272 246 C 272 162, 326 108, 392 108 C 458 108, 512 162, 512 246 C 512 302, 496 352, 459 385 L 479 452 C 544 470, 619 510, 639 590 L 674 980 Z"
          fill={VOX_COLORS.dark.parchment}
        />
        {/* Subject silhouette */}
        <path
          d="M 134 980 L 166 604 C 184 532, 250 494, 318 474 L 340 402 C 304 370, 290 322, 290 264 C 290 186, 336 134, 392 134 C 448 134, 494 186, 494 264 C 494 322, 480 370, 444 402 L 466 474 C 534 494, 600 532, 618 604 L 650 980 Z"
          fill="#171411"
        />
        {/* Broadcast condenser mic placeholder detail */}
        <rect x="368" y="610" width="48" height="370" rx="8" fill="#2A2520" />
        <rect
          x="350"
          y="536"
          width="84"
          height="112"
          rx="42"
          fill={VOX_COLORS.dark.crimson}
          stroke={VOX_COLORS.dark.parchment}
          strokeWidth="5"
        />
      </svg>
    </div>
  );
};

export const Scene02Parallax: React.FC = () => {
  return (
    <ParallaxDepthScene
      mode="dark"
      backgroundBlur={3}
      midgroundKicker="EXHIBIT 02 // HIDDEN LEDGER"
      midgroundText={
        <div style={{ textAlign: 'center', marginTop: 180 }}>
          <div
            style={{
              fontFamily: VOX_FONTS.condensed,
              fontWeight: 700,
              fontSize: 215,
              lineHeight: 0.88,
              color: VOX_COLORS.dark.parchment,
              textTransform: 'uppercase',
            }}
          >
            FOLLOW
            <br />
            <span style={{ color: VOX_COLORS.paper.highlightYellow }}>
              THE TRAIL
            </span>
          </div>
          <div style={{ marginTop: 18, display: 'flex', justifyContent: 'center' }}>
            <HandDrawnAnnotation
              variant="underline"
              width={560}
              height={76}
              color={VOX_COLORS.dark.crimson}
              strokeWidth={10}
              startFrame={14}
              durationFrames={18}
            />
          </div>
        </div>
      }
      backgroundLayer={<PlaceholderBlueprintBackground />}
      foregroundCutout={<PlaceholderForegroundSubject />}
    />
  );
};
