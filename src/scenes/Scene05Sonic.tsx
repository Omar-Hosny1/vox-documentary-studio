import React from 'react';
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {
  getSteppedFrame,
  HandDrawnAnnotation,
  ParallaxDepthScene,
  VOX_COLORS,
  VOX_FONTS,
} from '../components/vox';
import { GHOST_ARMY_ASSETS } from '../data/assets';

/**
 * Scene 05 (24.20s - 29.50s | frames 726 - 885) — 1920x1080 Sonic Warfare
 * "Sometimes, they even used loudspeakers to simulate tanks and marching troops."
 */
export const Scene05Sonic: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const stepped = getSteppedFrame(frame, 3);

  // "simulate tanks and marching troops" hits at ~27.1s - 29.1s (local 88 - 148)
  const tanksBoost = interpolate(frame, [85, 110], [0.55, 1.0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const cardSpring = spring({
    frame: Math.max(0, frame - 18),
    fps,
    config: { damping: 15, stiffness: 135 },
  });

  // Generate dual SVG oscilloscope waveform paths
  const buildWavePath = (amp: number, freq: number, phaseOffset: number, yBase: number) => {
    const pts: string[] = [];
    for (let x = 0; x <= 740; x += 14) {
      const env = Math.sin((x / 740) * Math.PI);
      const y =
        yBase +
        Math.sin(x * freq + stepped * 0.8 + phaseOffset) *
          amp *
          env *
          (0.65 + 0.35 * Math.cos(x * 0.045 + stepped));
      pts.push(`${x === 0 ? 'M' : 'L'} ${x} ${y.toFixed(1)}`);
    }
    return pts.join(' ');
  };

  return (
    <ParallaxDepthScene
      mode="dark"
      backgroundBlur={2}
      durationFrames={159}
      backgroundMotion={{
        startScale: 1.04,
        endScale: 1.15,
        xRange: [-18, 22],
        yRange: [-10, 10],
      }}
      midgroundMotion={{
        startScale: 0.98,
        endScale: 1.02,
        xRange: [14, -14],
        yRange: [6, -6],
      }}
      foregroundMotion={{
        startScale: 0.99,
        endScale: 1.05,
        xRange: [-14, 18],
        yRange: [10, -8],
      }}
      midgroundStyle={{
        justifyContent: 'center',
        alignItems: 'flex-start',
        padding: '0 0 0 96px',
      }}
      backgroundLayer={
        <AbsoluteFill>
          <Img
            src={GHOST_ARMY_ASSETS.signalRadio}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: '42% 38%',
              filter: 'grayscale(100%) contrast(1.28) brightness(0.5) sepia(0.24)',
            }}
          />
          {/* Expanding Acoustic Shockwaves emanating from left half-track speaker */}
          <svg
            width="1920"
            height="1080"
            viewBox="0 0 1920 1080"
            style={{ position: 'absolute', inset: 0 }}
          >
            {[0, 1, 2, 3, 4].map((ring) => {
              const phase = (frame * 0.03 + ring * 0.2) % 1;
              const radius = 160 + phase * 1150;
              const opacity = interpolate(phase, [0, 0.18, 1], [0, 0.5, 0]);
              return (
                <circle
                  key={ring}
                  cx="520"
                  cy="540"
                  r={radius}
                  fill="none"
                  stroke={VOX_COLORS.dark.amberGlow}
                  strokeWidth="4"
                  strokeOpacity={opacity}
                />
              );
            })}
          </svg>
        </AbsoluteFill>
      }
      midgroundKicker="SONIC WARFARE • 500-LB HALF-TRACK SPEAKERS"
      midgroundText={
        <div style={{ width: 920 }}>
          <div
            style={{
              fontFamily: VOX_FONTS.condensed,
              fontWeight: 700,
              fontSize: 136,
              lineHeight: 0.9,
              color: VOX_COLORS.dark.parchment,
              textTransform: 'uppercase',
            }}
          >
            LOUDSPEAKERS
            <br />
            <span style={{ color: VOX_COLORS.paper.highlightYellow }}>
              SIMULATING TANKS
            </span>
          </div>
          <div style={{ marginTop: 6 }}>
            <HandDrawnAnnotation
              variant="underline"
              width={560}
              height={46}
              color={VOX_COLORS.dark.crimson}
              strokeWidth={9}
              startFrame={55}
              durationFrames={18}
            />
          </div>

          {/* Dual Live Oscilloscope Tracks */}
          <div
            style={{
              marginTop: 34,
              backgroundColor: 'rgba(18, 15, 12, 0.9)',
              border: `2px solid ${VOX_COLORS.dark.parchment}`,
              padding: '22px 26px',
              width: 800,
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontFamily: VOX_FONTS.mono,
                fontWeight: 700,
                fontSize: 20,
                color: VOX_COLORS.paper.highlightYellow,
                marginBottom: 10,
              }}
            >
              <span>CH 01: M4 SHERMAN ARMOR RUMBLE</span>
              <span>95 dB</span>
            </div>
            <svg width="740" height="72" viewBox="0 0 740 72">
              <line x1="0" y1="36" x2="740" y2="36" stroke="#3A332B" strokeWidth="1.5" />
              <path
                d={buildWavePath(30 * tanksBoost, 0.055, 0, 36)}
                fill="none"
                stroke={VOX_COLORS.paper.highlightYellow}
                strokeWidth="3.5"
              />
            </svg>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontFamily: VOX_FONTS.mono,
                fontWeight: 700,
                fontSize: 20,
                color: VOX_COLORS.dark.parchment,
                marginTop: 14,
                marginBottom: 10,
              }}
            >
              <span>CH 02: MARCHING TROOP COLUMNS</span>
              <span style={{ color: VOX_COLORS.paper.archivalRed }}>15 MI RANGE</span>
            </div>
            <svg width="740" height="72" viewBox="0 0 740 72">
              <line x1="0" y1="36" x2="740" y2="36" stroke="#3A332B" strokeWidth="1.5" />
              <path
                d={buildWavePath(26 * tanksBoost, 0.085, 2.2, 36)}
                fill="none"
                stroke={VOX_COLORS.paper.archivalRed}
                strokeWidth="3.5"
              />
            </svg>
          </div>
        </div>
      }
      foregroundCutout={
        <div
          style={{
            position: 'absolute',
            right: 84,
            width: 720,
            backgroundColor: VOX_COLORS.paper.cardSurface,
            border: `3px solid ${VOX_COLORS.dark.parchment}`,
            padding: '18px 18px 26px 18px',
            boxShadow: '0 32px 68px rgba(0,0,0,0.72)',
            transform: `translateY(${interpolate(cardSpring, [0, 1], [360, 0])}px) rotate(1.6deg)`,
            opacity: cardSpring,
          }}
        >
          <div style={{ position: 'relative', height: 470, overflow: 'hidden' }}>
            <Img
              src={GHOST_ARMY_ASSETS.inflatableTank}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: '50% 45%',
                filter: 'grayscale(100%) contrast(1.26)',
              }}
            />
            <div
              style={{
                position: 'absolute',
                left: 18,
                top: 18,
                backgroundColor: VOX_COLORS.dark.crimson,
                color: '#FAF7F0',
                fontFamily: VOX_FONTS.condensed,
                fontWeight: 700,
                fontSize: 32,
                letterSpacing: '0.06em',
                padding: '7px 18px',
              }}
            >
              AUDIO: TANKS &amp; MARCHING TROOPS
            </div>
          </div>

          <div
            style={{
              marginTop: 18,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontFamily: VOX_FONTS.mono,
              fontWeight: 700,
              fontSize: 20,
              color: VOX_COLORS.paper.ink,
            }}
          >
            <span>SONIC DECEPTION UNIT // 3132 SIGNAL CO.</span>
            <span
              style={{
                backgroundColor: VOX_COLORS.paper.highlightYellow,
                padding: '4px 12px',
              }}
            >
              NIGHT OPS
            </span>
          </div>
        </div>
      }
    />
  );
};
