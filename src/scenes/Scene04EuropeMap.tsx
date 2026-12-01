import React from 'react';
import {
  Img,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {
  HandDrawnAnnotation,
  VOX_COLORS,
  VOX_FONTS,
  VoxDataChart,
  VoxMapCanvas,
} from '../components/vox';
import { GHOST_ARMY_ASSETS } from '../data/assets';

/**
 * Scene 04 (17.30s - 24.20s | frames 519 - 726) — 1920x1080 Panoramic Map + Ratio Graph
 * "They moved fake equipment around Europe, making German spies believe entire divisions were nearby."
 */
export const Scene04EuropeMap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const insetSpring = spring({
    frame: Math.max(0, frame - 84),
    fps,
    config: { damping: 14, stiffness: 150 },
  });

  return (
    <VoxMapCanvas
      camera={{
        startScale: 1.02,
        endScale: 1.24,
        xRange: [70, -110],
        yRange: [25, -45],
        durationFrames: 207,
        origin: '54% 50%',
      }}
      geographySvg={
        <>
          {/* Great Britain */}
          <path
            d="M 120 40 L 420 20 L 530 140 L 590 250 L 470 315 L 210 340 L 120 280 Z"
            fill="#EDE6D8"
            stroke="#595043"
            strokeWidth="3"
          />
          {/* Western Europe Mainland */}
          <path
            d="M 1920 80 L 1380 110 L 1160 220 L 940 340 L 660 440 L 460 510 L 320 640 L 420 820 L 460 1080 L 1920 1080 Z"
            fill="#EFE9DC"
            stroke="#595043"
            strokeWidth="3.5"
          />
          {/* Rhine River / Frontline */}
          <path
            d="M 1185 200 C 1160 350, 1225 510, 1205 680 C 1185 830, 1225 960, 1200 1080"
            fill="none"
            stroke="#6C7C7D"
            strokeWidth="5"
            strokeDasharray="16 8"
          />
          <text
            x="640"
            y="840"
            fill="#ACA18D"
            fontFamily={VOX_FONTS.condensed}
            fontWeight="700"
            fontSize="74"
            letterSpacing="0.3em"
          >
            FRANCE
          </text>
          <text
            x="1300"
            y="430"
            fill="#ACA18D"
            fontFamily={VOX_FONTS.condensed}
            fontWeight="700"
            fontSize="68"
            letterSpacing="0.24em"
          >
            GERMANY
          </text>
        </>
      }
      routes={[
        {
          d: 'M 480 285 C 560 390, 720 455, 895 470 C 1020 480, 1100 475, 1155 465',
          length: 820,
          startFrame: 14,
          durationFrames: 54,
          strokeWidth: 13,
          arrowPolygon: '1138,442 1190,462 1142,492',
        },
        {
          d: 'M 550 565 C 720 625, 910 635, 1150 572',
          length: 680,
          startFrame: 38,
          durationFrames: 54,
          strokeWidth: 12,
          arrowPolygon: '1132,550 1184,565 1140,600',
        },
      ]}
      tags={[
        { x: 750, y: 425, text: 'DUMMY ARMOR', startFrame: 35 },
        { x: 890, y: 560, text: 'FAKE HQ', startFrame: 60 },
      ]}
      pins={[
        { x: 525, y: 505, labelX: 410, labelY: 545, label: 'NORMANDY' },
        { x: 755, y: 615, labelX: 655, labelY: 658, label: 'PARIS' },
        {
          x: 1095,
          y: 465,
          labelX: 1015,
          labelY: 368,
          label: 'ARDENNES',
          pulseStartFrame: 80,
        },
        {
          x: 1210,
          y: 568,
          labelX: 1234,
          labelY: 575,
          label: 'RHINE LINE',
          pulseStartFrame: 86,
        },
      ]}
      cameraChildren={
        <div style={{ position: 'absolute', left: 950, top: 382 }}>
          <HandDrawnAnnotation
            variant="circle"
            width={360}
            height={215}
            color={VOX_COLORS.paper.archivalRed}
            strokeWidth={8}
            startFrame={106}
            durationFrames={20}
          />
        </div>
      }
      hudChildren={
        <>
          {/* Top-Left Editorial Map Header */}
          <div
            style={{
              position: 'absolute',
              top: 56,
              left: 72,
              width: 680,
              backgroundColor: VOX_COLORS.paper.cardSurface,
              border: `3px solid ${VOX_COLORS.paper.ink}`,
              padding: '22px 30px',
              boxShadow: '0 22px 44px rgba(22,22,22,0.22)',
            }}
          >
            <div
              style={{
                display: 'inline-block',
                backgroundColor: VOX_COLORS.paper.archivalRed,
                color: '#FAF7F0',
                fontFamily: VOX_FONTS.mono,
                fontWeight: 700,
                fontSize: 21,
                letterSpacing: '0.12em',
                padding: '5px 14px',
                marginBottom: 10,
              }}
            >
              WESTERN FRONT • 1944–1945
            </div>
            <div
              style={{
                fontFamily: VOX_FONTS.serif,
                fontWeight: 900,
                fontSize: 48,
                lineHeight: 1.06,
                color: VOX_COLORS.paper.ink,
              }}
            >
              Phantom divisions across Europe.
            </div>
          </div>

          {/* Bottom-Right German Spy Photo + Animated Vox Force Comparison Graph */}
          <div
            style={{
              position: 'absolute',
              right: 72,
              bottom: 52,
              width: 590,
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
              transform: `translateY(${interpolate(insetSpring, [0, 1], [540, 0])}px) rotate(-1.2deg)`,
              opacity: insetSpring,
            }}
          >
            <div
              style={{
                backgroundColor: VOX_COLORS.paper.cardSurface,
                border: `3px solid ${VOX_COLORS.paper.ink}`,
                padding: 14,
                boxShadow: '0 24px 48px rgba(22,22,22,0.32)',
              }}
            >
              <div style={{ height: 185, overflow: 'hidden', position: 'relative' }}>
                <Img
                  src={GHOST_ARMY_ASSETS.germanScouts}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: '56% 32%',
                    filter: 'grayscale(100%) contrast(1.26)',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    left: 12,
                    top: 12,
                    backgroundColor: VOX_COLORS.paper.ink,
                    color: '#FAF7F0',
                    fontFamily: VOX_FONTS.mono,
                    fontWeight: 700,
                    fontSize: 17,
                    padding: '4px 12px',
                  }}
                >
                  GERMAN SPY ESTIMATE
                </div>
              </div>
            </div>

            <VoxDataChart
              variant="comparison"
              startFrame={92}
              durationFrames={34}
              bars={[
                {
                  label: 'PERCEIVED BY ENEMY SPIES',
                  value: 30000,
                  displayValue: '30,000+ TROOPS',
                  highlight: true,
                },
                {
                  label: 'ACTUAL GHOST ARMY UNIT',
                  value: 1100,
                  displayValue: '1,100 MEN',
                },
              ]}
            />
          </div>
        </>
      }
    />
  );
};
