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
  getSteppedFrame,
  HandDrawnAnnotation,
  VOX_COLORS,
  VOX_FONTS,
} from '../components/vox';
import { GHOST_ARMY_ASSETS } from '../data/assets';

/**
 * Scene 03 (10.60s - 17.30s | frames 318 - 519) — 1920x1080 3-Column Triptych
 * "Their weapons? Inflatable tanks, fake radio signals, and recordings of thousands of soldiers."
 *
 * Local frames:
 * - 0..36   (10.60s - 11.80s): "Their weapons?" full title -> docks to top banner
 * - 36..80  (11.80s - 13.27s): Column 01 "Inflatable tanks,"
 * - 80..124 (13.27s - 14.73s): Column 02 "fake radio signals,"
 * - 124..211(14.73s - 17.30s): Column 03 "and recordings of thousands of soldiers."
 */
export const Scene03Weapons: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Header docks from center (y=370) up to top bar (y=58) as triptych opens
  const dockProgress = interpolate(frame, [26, 42], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const headerY = interpolate(dockProgress, [0, 1], [360, 56]);
  const headerScale = interpolate(dockProgress, [0, 1], [1.48, 1.0]);

  const col1Spring = spring({
    frame: Math.max(0, frame - 35),
    fps,
    config: { damping: 14, stiffness: 150 },
  });
  const col2Spring = spring({
    frame: Math.max(0, frame - 78),
    fps,
    config: { damping: 14, stiffness: 150 },
  });
  const col3Spring = spring({
    frame: Math.max(0, frame - 122),
    fps,
    config: { damping: 14, stiffness: 150 },
  });

  const stepped = getSteppedFrame(frame, 3);
  const discRotation = frame * 1.8;

  // Spotlight dimming on inactive panels once next weapon enters
  const col1Active = frame >= 35 && frame < 80;
  const col2Active = frame >= 78 && frame < 124;
  const col3Active = frame >= 122;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: VOX_COLORS.paper.background,
        backgroundImage: `radial-gradient(${VOX_COLORS.paper.dotGrid} 2.2px, transparent 2.2px)`,
        backgroundSize: '30px 30px',
        overflow: 'hidden',
      }}
    >
      {/* Docking Editorial Title ("Their weapons?") */}
      <div
        style={{
          position: 'absolute',
          left: 76,
          right: 76,
          top: headerY,
          transform: `scale(${headerScale})`,
          transformOrigin: 'left top',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: dockProgress > 0.5 ? `3px solid ${VOX_COLORS.paper.ink}` : 'none',
          paddingBottom: 16,
        }}
      >
        <div>
          <div
            style={{
              display: 'inline-block',
              backgroundColor: VOX_COLORS.paper.ink,
              color: VOX_COLORS.paper.highlightYellow,
              fontFamily: VOX_FONTS.mono,
              fontWeight: 700,
              fontSize: 22,
              letterSpacing: '0.16em',
              padding: '6px 16px',
              marginBottom: 10,
            }}
          >
            DECEPTION ARSENAL • 1944
          </div>
          <h2
            style={{
              fontFamily: VOX_FONTS.serif,
              fontWeight: 900,
              fontSize: 78,
              lineHeight: 0.96,
              margin: 0,
              color: VOX_COLORS.paper.ink,
            }}
          >
            Their weapons?
          </h2>
          <div style={{ marginTop: 2 }}>
            <HandDrawnAnnotation
              variant="underline"
              width={410}
              height={36}
              startFrame={8}
              durationFrames={15}
            />
          </div>
        </div>

        {dockProgress > 0.7 && (
          <div
            style={{
              fontFamily: VOX_FONTS.mono,
              fontWeight: 700,
              fontSize: 22,
              color: VOX_COLORS.paper.mutedInk,
              opacity: interpolate(dockProgress, [0.7, 1], [0, 1]),
              textAlign: 'right',
            }}
          >
            THREE ILLUSIONS • ONE BATTALION
            <br />
            <span style={{ color: VOX_COLORS.paper.archivalRed }}>
              VISUAL / RADIO / ACOUSTIC
            </span>
          </div>
        )}
      </div>

      {/* Three Widescreen Columns */}
      <div
        style={{
          position: 'absolute',
          left: 76,
          right: 76,
          top: 265,
          bottom: 58,
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1fr',
          gap: 32,
        }}
      >
        {/* COLUMN 01: INFLATABLE TANKS */}
        <div
          style={{
            backgroundColor: VOX_COLORS.paper.cardSurface,
            border: `3px solid ${col1Active ? VOX_COLORS.paper.archivalRed : VOX_COLORS.paper.ink}`,
            boxShadow: col1Active
              ? '0 28px 54px rgba(192,57,43,0.22)'
              : '0 20px 42px rgba(22,22,22,0.18)',
            padding: 18,
            display: 'flex',
            flexDirection: 'column',
            transform: `translateY(${interpolate(col1Spring, [0, 1], [860, 0])}px) scale(${col1Active ? 1.02 : 0.99}) rotate(-0.8deg)`,
            opacity: col1Spring,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 14 }}>
            <span
              style={{
                backgroundColor: VOX_COLORS.paper.archivalRed,
                color: '#FAF7F0',
                fontFamily: VOX_FONTS.condensed,
                fontWeight: 700,
                fontSize: 30,
                letterSpacing: '0.08em',
                padding: '6px 16px',
              }}
            >
              01 / INFLATABLE TANKS
            </span>
          </div>

          <div style={{ flex: 1, overflow: 'hidden', position: 'relative' }}>
            <Img
              src={GHOST_ARMY_ASSETS.inflatableTank}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: '50% 44%',
                transform: `scale(${interpolate(frame, [36, 200], [1.0, 1.12], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                })})`,
                filter: 'grayscale(100%) contrast(1.26)',
              }}
            />
            <div
              style={{
                position: 'absolute',
                left: 16,
                bottom: 16,
                backgroundColor: VOX_COLORS.paper.highlightYellow,
                color: VOX_COLORS.paper.ink,
                fontFamily: VOX_FONTS.mono,
                fontWeight: 700,
                fontSize: 20,
                padding: '6px 14px',
                border: `2px solid ${VOX_COLORS.paper.ink}`,
              }}
            >
              93 LBS RUBBER SHELL • 4 MEN TO LIFT
            </div>
          </div>
        </div>

        {/* COLUMN 02: FAKE RADIO SIGNALS */}
        <div
          style={{
            backgroundColor: VOX_COLORS.paper.cardSurface,
            border: `3px solid ${col2Active ? VOX_COLORS.paper.archivalRed : VOX_COLORS.paper.ink}`,
            boxShadow: col2Active
              ? '0 28px 54px rgba(192,57,43,0.22)'
              : '0 20px 42px rgba(22,22,22,0.18)',
            padding: 18,
            display: 'flex',
            flexDirection: 'column',
            transform: `translateY(${interpolate(col2Spring, [0, 1], [860, 0])}px) scale(${col2Active ? 1.02 : 0.99}) rotate(0.6deg)`,
            opacity: col2Spring,
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 14,
            }}
          >
            <span
              style={{
                backgroundColor: VOX_COLORS.paper.ink,
                color: VOX_COLORS.paper.highlightYellow,
                fontFamily: VOX_FONTS.condensed,
                fontWeight: 700,
                fontSize: 30,
                letterSpacing: '0.08em',
                padding: '6px 16px',
              }}
            >
              02 / FAKE RADIO SIGNALS
            </span>
            <div
              style={{
                width: 16,
                height: 16,
                borderRadius: '50%',
                backgroundColor: VOX_COLORS.paper.archivalRed,
                opacity: stepped % 2 === 0 ? 1 : 0.2,
              }}
            />
          </div>

          <div style={{ flex: 1, overflow: 'hidden', position: 'relative' }}>
            <Img
              src={GHOST_ARMY_ASSETS.signalRadio}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: '55% 32%',
                transform: `scale(${interpolate(frame, [78, 205], [1.0, 1.12], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                })})`,
                filter: 'grayscale(100%) contrast(1.26)',
              }}
            />
            <div
              style={{
                position: 'absolute',
                left: 16,
                right: 16,
                bottom: 16,
                backgroundColor: 'rgba(22,22,22,0.9)',
                padding: '10px 16px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <span
                style={{
                  fontFamily: VOX_FONTS.mono,
                  fontWeight: 700,
                  fontSize: 19,
                  color: VOX_COLORS.paper.highlightYellow,
                }}
              >
                SPOOFED MORSE NET
              </span>
              <span
                style={{
                  fontFamily: VOX_FONTS.mono,
                  fontWeight: 700,
                  fontSize: 19,
                  color: '#FAF7F0',
                }}
              >
                ··· --- ···
              </span>
            </div>
          </div>
        </div>

        {/* COLUMN 03: RECORDINGS OF THOUSANDS OF SOLDIERS */}
        <div
          style={{
            backgroundColor: VOX_COLORS.dark.background,
            border: `3px solid ${col3Active ? VOX_COLORS.paper.highlightYellow : VOX_COLORS.paper.ink}`,
            boxShadow: col3Active
              ? '0 28px 54px rgba(244,208,63,0.22)'
              : '0 20px 42px rgba(22,22,22,0.25)',
            padding: 22,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            transform: `translateY(${interpolate(col3Spring, [0, 1], [860, 0])}px) scale(${col3Active ? 1.02 : 0.99}) rotate(-0.5deg)`,
            opacity: col3Spring,
          }}
        >
          <div
            style={{
              backgroundColor: VOX_COLORS.paper.highlightYellow,
              color: VOX_COLORS.paper.ink,
              fontFamily: VOX_FONTS.condensed,
              fontWeight: 700,
              fontSize: 30,
              letterSpacing: '0.08em',
              padding: '6px 16px',
              alignSelf: 'flex-start',
            }}
          >
            03 / SONIC RECORDINGS
          </div>

          {/* Spinning 1940s 16-inch Transcription Vinyl / Reel SVG */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              padding: '10px 0',
            }}
          >
            <svg
              width="290"
              height="290"
              viewBox="0 0 300 300"
              style={{ transform: `rotate(${discRotation}deg)` }}
            >
              <circle cx="150" cy="150" r="140" fill="#100E0C" stroke={VOX_COLORS.dark.parchment} strokeWidth="3" />
              <circle cx="150" cy="150" r="118" fill="none" stroke="#35302B" strokeWidth="2" />
              <circle cx="150" cy="150" r="96" fill="none" stroke="#35302B" strokeWidth="2" />
              <circle cx="150" cy="150" r="74" fill="none" stroke="#35302B" strokeWidth="2" />
              <circle cx="150" cy="150" r="50" fill={VOX_COLORS.paper.archivalRed} />
              <text
                x="150"
                y="134"
                textAnchor="middle"
                fill="#FAF7F0"
                fontFamily={VOX_FONTS.mono}
                fontWeight="700"
                fontSize="13"
              >
                DISC 23-A
              </text>
              <circle cx="150" cy="150" r="10" fill="#100E0C" />
            </svg>
          </div>

          {/* 18-Bar Audio Waveform */}
          <div>
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-end',
                height: 130,
                gap: 7,
                borderBottom: `2px solid ${VOX_COLORS.dark.parchment}`,
                paddingBottom: 6,
              }}
            >
              {Array.from({ length: 18 }).map((_, i) => {
                const wave =
                  0.26 +
                  0.72 *
                    Math.abs(Math.sin(stepped * 0.48 + i * 0.62) * Math.cos(i * 0.35));
                return (
                  <div
                    key={i}
                    style={{
                      flex: 1,
                      height: Math.round(wave * 116),
                      backgroundColor:
                        wave > 0.7
                          ? VOX_COLORS.paper.archivalRed
                          : VOX_COLORS.dark.parchment,
                    }}
                  />
                );
              })}
            </div>
            <div
              style={{
                marginTop: 12,
                fontFamily: VOX_FONTS.mono,
                fontWeight: 700,
                fontSize: 19,
                color: VOX_COLORS.dark.parchment,
                display: 'flex',
                justifyContent: 'space-between',
              }}
            >
              <span>THOUSANDS OF SOLDIERS</span>
              <span style={{ color: VOX_COLORS.paper.highlightYellow }}>500-LB AMP</span>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
