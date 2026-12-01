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
import { ArchivalPhotoCard, ChapterKicker } from './shared';

/**
 * Scene 07 (42.65s - 46.30s | frames 1280 - 1389, dur 109f)
 * "It turned its attention to the Strait of Hormuz."
 * Strait of Hormuz calibrated at (1615, 585) on 1920x1080 middle-east-satellite.jpg.
 */
export const Scene07HormuzZoom: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const stepped = getSteppedFrame(frame, 4);
  const pulse = (stepped % 6) / 6;

  const cardSpring = spring({
    frame: Math.max(0, frame - 18),
    fps,
    config: { damping: 14, stiffness: 165 },
  });

  return (
    <VoxMapCanvas
      seaColor="#18222B"
      scaleText="ZOOM // PERSIAN GULF TO STRAIT OF HORMUZ"
      camera={{
        startScale: 1.15,
        endScale: 2.35,
        xRange: [-20, -280],
        yRange: [10, -45],
        durationFrames: 109,
        origin: '1615px 585px',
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
            opacity="0.82"
          />
          <rect width="1920" height="1080" fill="#14110E" opacity="0.22" />
          <text
            x="1335"
            y="525"
            fill="#DFD5C3"
            fontFamily={VOX_FONTS.mono}
            fontWeight="700"
            fontSize="16"
            letterSpacing="0.18em"
          >
            PERSIAN GULF
          </text>
          <text
            x="1715"
            y="686"
            fill="#DFD5C3"
            fontFamily={VOX_FONTS.mono}
            fontWeight="700"
            fontSize="16"
            letterSpacing="0.16em"
          >
            GULF OF OMAN
          </text>
        </>
      }
      routes={[
        {
          d: 'M 1435 540 C 1515 588, 1575 586, 1622 570 C 1665 556, 1712 588, 1775 628',
          length: 440,
          startFrame: 22,
          durationFrames: 50,
          color: '#F4D03F',
          strokeWidth: 7,
          arrowPolygon: '1755,612 1785,632 1748,634',
        },
      ]}
      cameraChildren={
        <>
          <svg
            width="1920"
            height="1080"
            viewBox="0 0 1920 1080"
            style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
          >
            {/* Pulsing Radar Ring at Hormuz */}
            {frame >= 28 && (
              <circle
                cx="1615"
                cy="576"
                r={14 + pulse * 52}
                fill="none"
                stroke="#E74C3C"
                strokeWidth="2.5"
                strokeOpacity={1 - pulse}
              />
            )}
            <circle cx="1615" cy="576" r="7" fill="#E74C3C" stroke="#FAF6EE" strokeWidth="3" />

            {/* High-contrast dark pill label above Strait */}
            <rect
              x="1518"
              y="490"
              width="196"
              height="28"
              fill="rgba(22, 19, 16, 0.92)"
              stroke="#F4D03F"
              strokeWidth="1.8"
            />
            <text
              x="1616"
              y="509"
              textAnchor="middle"
              fill="#FAF6EE"
              fontFamily={VOX_FONTS.mono}
              fontWeight="700"
              fontSize="14"
              letterSpacing="0.1em"
            >
              STRAIT OF HORMUZ
            </text>

            {/* Properly sized yellow callout badge cleanly below circle */}
            {frame >= 52 && (
              <g>
                <rect
                  x="1485"
                  y="642"
                  width="225"
                  height="30"
                  fill={VOX_COLORS.paper.highlightYellow}
                  stroke={VOX_COLORS.paper.ink}
                  strokeWidth="2"
                />
                <text
                  x="1597"
                  y="662"
                  textAnchor="middle"
                  fill={VOX_COLORS.paper.ink}
                  fontFamily={VOX_FONTS.mono}
                  fontWeight="700"
                  fontSize="14"
                  letterSpacing="0.06em"
                >
                  GLOBAL OIL BOTTLENECK
                </text>
              </g>
            )}
          </svg>

          <div style={{ position: 'absolute', left: 1545, top: 525 }}>
            <HandDrawnAnnotation
              variant="circle"
              width={140}
              height={96}
              color="#E74C3C"
              startFrame={46}
              durationFrames={22}
              strokeWidth={5.5}
            />
          </div>
        </>
      }
      hudChildren={
        <div
          style={{
            position: 'absolute',
            top: 56,
            left: 72,
            width: 540,
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
          }}
        >
          <ChapterKicker chapter="06" label="THE GEOGRAPHIC CHOKEPOINT" mode="dark" />

          <div
            style={{
              backgroundColor: 'rgba(22, 19, 16, 0.92)',
              border: `3px solid ${VOX_COLORS.paper.highlightYellow}`,
              padding: '26px 30px',
              opacity: interpolate(cardSpring, [0, 0.3], [0, 1], { extrapolateRight: 'clamp' }),
              transform: `translateY(${interpolate(cardSpring, [0, 1], [34, 0])}px)`,
              boxShadow: '0 22px 46px rgba(0,0,0,0.5)',
            }}
          >
            <div
              style={{
                fontFamily: VOX_FONTS.mono,
                fontWeight: 700,
                fontSize: 18,
                color: VOX_COLORS.paper.highlightYellow,
                letterSpacing: '0.16em',
                marginBottom: 8,
              }}
            >
              IRAN&apos;S STRATEGIC LEVER
            </div>
            <div
              style={{
                fontFamily: VOX_FONTS.serif,
                fontWeight: 900,
                fontSize: 54,
                lineHeight: 1.05,
                color: '#FAF6EE',
              }}
            >
              The Strait of Hormuz
            </div>
          </div>

          <ArchivalPhotoCard
            src={AMIR_ASSETS.images.hormuzPeninsulaAerial}
            tag="AERIAL RECON"
            caption="MUSANDAM PENINSULA // NARROW PASSAGE"
            width={490}
            height={295}
            rotation={-1.2}
            enterFrame={34}
            mode="dark"
          />
        </div>
      }
    />
  );
};
