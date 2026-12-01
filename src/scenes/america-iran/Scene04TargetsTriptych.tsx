import React from 'react';
import { AbsoluteFill, Img, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  deterministicJitter,
  getSteppedFrame,
  HandDrawnAnnotation,
  VOX_COLORS,
  VOX_FONTS,
} from '../../components/vox';
import { AMIR_ASSETS } from '../../data/amir_assets';
import { ChapterKicker, EditorialStamp, PaperDotBackground } from './shared';

/**
 * Scene 04 (22.23s - 28.85s | frames 667 - 866, dur 199f)
 * "Their targets included military bases, missile systems, and nuclear-related infrastructure."
 * Cues:
 * - Military bases: local 0..81 (global 667..748)
 * - Missile systems: local 81..116 (global 748..783)
 * - Nuclear-related infrastructure: local 116..199 (global 783..866)
 */
export const Scene04TargetsTriptych: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const stepped = getSteppedFrame(frame, 3);

  const cards = [
    {
      num: 'TARGET 01',
      title: 'MILITARY BASES',
      subtitle: 'Command centers, airfields, and coastal garrisons',
      src: AMIR_ASSETS.images.usCarrierDeck,
      objPos: '50% 45%',
      enter: 8,
      stampFrame: 46,
      stampText: 'STRUCK',
      circleFrame: 52,
      tilt: -0.9,
      svgOverlay: (
        <svg width="100%" height="100%" viewBox="0 0 520 360" style={{ position: 'absolute', inset: 0 }}>
          <line x1="260" y1="30" x2="260" y2="330" stroke="#F4D03F" strokeWidth="1.5" strokeDasharray="6 6" opacity="0.6" />
          <line x1="40" y1="180" x2="480" y2="180" stroke="#F4D03F" strokeWidth="1.5" strokeDasharray="6 6" opacity="0.6" />
        </svg>
      ),
    },
    {
      num: 'TARGET 02',
      title: 'MISSILE SYSTEMS',
      subtitle: 'Mobile launchers, TEL batteries, and radar arrays',
      src: AMIR_ASSETS.images.missileLaunchNight,
      objPos: '50% 40%',
      enter: 76,
      stampFrame: 94,
      stampText: 'TARGETED',
      circleFrame: 96,
      tilt: 0.7,
      svgOverlay: null,
    },
    {
      num: 'TARGET 03',
      title: 'NUCLEAR INFRASTRUCTURE',
      subtitle: 'Deeply buried & fortified mountain complexes',
      src: AMIR_ASSETS.images.mountainFacility,
      objPos: '55% 45%',
      enter: 114,
      stampFrame: 138,
      stampText: 'FORTIFIED SITE',
      circleFrame: 142,
      tilt: -0.6,
      svgOverlay: null,
    },
  ];

  const driftX = interpolate(frame, [0, 199], [16, -16], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <PaperDotBackground />

      {/* Top Editorial Header */}
      <div
        style={{
          position: 'absolute',
          top: 56,
          left: 84,
          right: 84,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: `3px solid ${VOX_COLORS.paper.ink}`,
          paddingBottom: 16,
        }}
      >
        <ChapterKicker chapter="03" label="TARGET DOSSIER // WAVE 01" />
        <div
          style={{
            fontFamily: VOX_FONTS.serif,
            fontWeight: 900,
            fontSize: 38,
            color: VOX_COLORS.paper.ink,
          }}
        >
          Three Strategic Target Categories
        </div>
      </div>

      {/* 3-Column Tactical Triptych */}
      <div
        style={{
          position: 'absolute',
          top: 170,
          left: 84,
          right: 84,
          bottom: 72,
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1fr',
          gap: 34,
          transform: `translateX(${driftX}px)`,
        }}
      >
        {cards.map((c, idx) => {
          const sp = spring({
            frame: Math.max(0, frame - c.enter),
            fps,
            config: { damping: 14, stiffness: 175, mass: 0.85 },
          });
          const jx = deterministicJitter(stepped, idx * 17 + 5) * 1.1;
          const jy = deterministicJitter(stepped, idx * 29 + 9) * 1.1;
          const opacity = interpolate(sp, [0, 0.3], [0, 1], { extrapolateRight: 'clamp' });
          const ty = interpolate(sp, [0, 1], [90, 0]);
          const zoom = interpolate(Math.max(0, frame - c.enter), [0, 140], [1.0, 1.09], {
            extrapolateRight: 'clamp',
          });

          return (
            <div
              key={c.num}
              style={{
                backgroundColor: VOX_COLORS.paper.cardSurface,
                border: `3px solid ${VOX_COLORS.paper.ink}`,
                padding: 22,
                display: 'flex',
                flexDirection: 'column',
                position: 'relative',
                boxShadow: '0 22px 44px rgba(22,22,22,0.16)',
                opacity,
                transform: `translate(${jx}px, ${ty + jy}px) rotate(${c.tilt}deg)`,
              }}
            >
              <div
                style={{
                  fontFamily: VOX_FONTS.mono,
                  fontWeight: 700,
                  fontSize: 18,
                  letterSpacing: '0.14em',
                  color: VOX_COLORS.paper.archivalRed,
                  marginBottom: 8,
                }}
              >
                {c.num}
              </div>

              <div
                style={{
                  fontFamily: VOX_FONTS.condensed,
                  fontWeight: 700,
                  fontSize: 44,
                  lineHeight: 0.98,
                  color: VOX_COLORS.paper.ink,
                  marginBottom: 16,
                }}
              >
                {c.title}
              </div>

              <div
                style={{
                  flex: 1,
                  position: 'relative',
                  overflow: 'hidden',
                  border: `2px solid ${VOX_COLORS.paper.ink}`,
                  backgroundColor: '#161412',
                }}
              >
                <Img
                  src={c.src}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: c.objPos,
                    transform: `scale(${zoom})`,
                  }}
                />
                {c.svgOverlay}

                {/* Red marker circle inside card */}
                <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}>
                  <HandDrawnAnnotation
                    variant="circle"
                    width={310}
                    height={190}
                    startFrame={c.circleFrame}
                    durationFrames={18}
                    strokeWidth={7}
                    color={idx === 1 ? '#F4D03F' : VOX_COLORS.paper.archivalRed}
                  />
                </div>

                {/* Slamming badge */}
                <div style={{ position: 'absolute', bottom: 18, right: 16 }}>
                  <EditorialStamp
                    text={c.stampText}
                    startFrame={c.stampFrame}
                    fontSize={24}
                    rotation={-5}
                  />
                </div>
              </div>

              <div
                style={{
                  marginTop: 16,
                  fontFamily: VOX_FONTS.sans,
                  fontSize: 21,
                  lineHeight: 1.38,
                  color: VOX_COLORS.paper.mutedInk,
                }}
              >
                {c.subtitle}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
