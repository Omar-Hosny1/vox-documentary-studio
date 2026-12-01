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
  HandDrawnAnnotation,
  VOX_COLORS,
  VOX_FONTS,
} from '../../components/vox';
import { AMIR_ASSETS } from '../../data/amir_assets';
import { ChapterKicker, EditorialStamp } from './shared';

/**
 * Scene 05 (28.85s - 38.00s | frames 866 - 1140, dur 274f)
 * "But Iran didn't simply surrender. It retaliated with missiles and drones,
 *  targeting American interests and allies across the Middle East."
 * Cues:
 * - local 0..78: "But Iran didn't simply surrender."
 * - local 78..159: "It retaliated with missiles and drones," (flying cutout drone!)
 * - local 159..274: "targeting American interests and allies across the Middle East."
 */
export const Scene05Retaliation: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const stepped = getSteppedFrame(frame, 3);

  // Smooth transitions between sub-beats inside Scene 05
  const skyMix = interpolate(frame, [74, 92], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const mapMix = interpolate(frame, [154, 174], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  // Drone flies diagonally from right-top toward left-center across local 86..170
  const droneProgress = interpolate(frame, [84, 175], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.quad),
  });
  const droneX = interpolate(droneProgress, [0, 1], [1360, 420]);
  const droneY = interpolate(droneProgress, [0, 1], [150, 390]);
  const droneScale = interpolate(droneProgress, [0, 1], [0.76, 1.05]);
  const droneJitterY = deterministicJitter(stepped, 19) * 3.2;
  const droneJitterRot = deterministicJitter(stepped, 27) * 0.9;

  // Regional targets on middle-east-satellite.jpg (calibrated via me_grid.jpg)
  const regionalTargets = [
    { x: 1405, y: 218, label: 'LAUNCH ORIGIN' },
    { x: 720, y: 355, label: 'ISRAEL', arcStart: 164 },
    { x: 1088, y: 297, label: 'IRAQ BASES', arcStart: 172 },
    { x: 1408, y: 558, label: 'GULF BASES', arcStart: 180 },
    { x: 800, y: 710, label: 'RED SEA CORRIDOR', arcStart: 188 },
  ];

  const openerSpring = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 14, stiffness: 170 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: VOX_COLORS.dark.background, overflow: 'hidden' }}>
      {/* Layer A (0..88): Missile Night Ignition */}
      <AbsoluteFill
        style={{
          opacity: 1 - skyMix,
          transform: `scale(${interpolate(frame, [0, 95], [1.04, 1.15], { extrapolateRight: 'clamp' })})`,
        }}
      >
        <Img
          src={AMIR_ASSETS.images.missileLaunchNight}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <AbsoluteFill
          style={{
            background:
              'linear-gradient(90deg, rgba(16,12,10,0.88) 0%, rgba(16,12,10,0.4) 55%, rgba(16,12,10,0.2) 100%)',
          }}
        />
      </AbsoluteFill>

      {/* Layer B (74..174): City Skyline Interceptor Streaks */}
      {skyMix > 0.01 && mapMix < 0.99 && (
        <AbsoluteFill
          style={{
            opacity: skyMix * (1 - mapMix),
            transform: `scale(${interpolate(frame, [74, 175], [1.03, 1.12], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })})`,
          }}
        >
          <Img
            src={AMIR_ASSETS.images.skylineMissileTrails}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <AbsoluteFill
            style={{
              background:
                'linear-gradient(180deg, rgba(14,12,12,0.52) 0%, rgba(14,12,12,0.24) 60%, rgba(14,12,12,0.78) 100%)',
            }}
          />
        </AbsoluteFill>
      )}

      {/* Layer C (154..274): Middle East Radar Retaliation Arcs */}
      {mapMix > 0.01 && (
        <AbsoluteFill
          style={{
            opacity: mapMix,
            transform: `scale(${interpolate(frame, [154, 274], [1.02, 1.12], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })})`,
            transformOrigin: '60% 45%',
          }}
        >
          <Img
            src={AMIR_ASSETS.images.middleEastSatellite}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'brightness(0.58) contrast(1.18) saturate(0.78)',
            }}
          />
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
            {/* Iran Origin Beacons */}
            <circle cx="1405" cy="218" r="10" fill="#F4D03F" stroke="#161412" strokeWidth="3" />
            <circle cx="1470" cy="320" r="10" fill="#F4D03F" stroke="#161412" strokeWidth="3" />
            <rect x="1424" y="196" width="84" height="30" fill="#161412" stroke="#E74C3C" strokeWidth="2" />
            <text x="1436" y="217" fill="#FAF6EE" fontFamily={VOX_FONTS.mono} fontWeight="700" fontSize="16">
              IRAN
            </text>

            {/* Outgoing missile arcs from Iran across the Middle East */}
            {regionalTargets.slice(1).map((t, idx) => {
              const p = interpolate(frame, [t.arcStart ?? 165, (t.arcStart ?? 165) + 42], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
                easing: Easing.out(Easing.cubic),
              });
              const startX = idx === 2 ? 1470 : 1405;
              const startY = idx === 2 ? 320 : 218;
              const ctrlX = (startX + t.x) / 2;
              const ctrlY = Math.min(startY, t.y) - 95;
              const len = 950;
              const pulseR = ((stepped + idx * 2) % 8) * 6;

              return (
                <g key={t.label}>
                  <path
                    d={`M ${startX} ${startY} Q ${ctrlX} ${ctrlY}, ${t.x} ${t.y}`}
                    fill="none"
                    stroke="#E74C3C"
                    strokeWidth="6"
                    strokeDasharray={len}
                    strokeDashoffset={len * (1 - p)}
                    strokeLinecap="round"
                  />
                  {p > 0.65 && (
                    <>
                      <circle
                        cx={t.x}
                        cy={t.y}
                        r={12 + pulseR}
                        fill="none"
                        stroke="#F4D03F"
                        strokeWidth="2.5"
                        opacity={Math.max(0, 1 - pulseR / 48)}
                      />
                      <circle cx={t.x} cy={t.y} r="9" fill="#E74C3C" stroke="#FAF6EE" strokeWidth="2.5" />
                      <rect x={t.x + 16} y={t.y - 20} width={t.label.length * 12 + 24} height="34" fill="#161412" stroke="#F4D03F" strokeWidth="2" />
                      <text
                        x={t.x + 28}
                        y={t.y + 3}
                        fill="#FAF6EE"
                        fontFamily={VOX_FONTS.mono}
                        fontWeight="700"
                        fontSize="17"
                      >
                        {t.label}
                      </text>
                    </>
                  )}
                </g>
              );
            })}
          </svg>
        </AbsoluteFill>
      )}

      {/* Top Left Chapter Bar */}
      <div style={{ position: 'absolute', top: 54, left: 74, zIndex: 20 }}>
        <ChapterKicker chapter="04" label="IRANIAN RETALIATION" mode="dark" />
      </div>

      {/* Sub-beat 1 Title Overlay (local 0..84) */}
      {frame < 95 && (
        <div
          style={{
            position: 'absolute',
            left: 74,
            bottom: 125,
            width: 820,
            opacity: interpolate(frame, [74, 92], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
            transform: `translateY(${interpolate(openerSpring, [0, 1], [34, 0])}px)`,
          }}
        >
          <div
            style={{
              fontFamily: VOX_FONTS.serif,
              fontWeight: 900,
              fontSize: 78,
              lineHeight: 1.02,
              color: '#FAF6EE',
              textShadow: '0 10px 30px rgba(0,0,0,0.65)',
            }}
          >
            Iran didn&apos;t simply{' '}
            <span style={{ color: VOX_COLORS.paper.highlightYellow }}>surrender.</span>
          </div>
          <HandDrawnAnnotation
            variant="underline"
            width={340}
            height={40}
            color="#E74C3C"
            startFrame={42}
            durationFrames={18}
            strokeWidth={8}
            style={{ marginTop: 4, marginLeft: 280 }}
          />
        </div>
      )}

      {/* Transparent Shahed Drone Cutout sweeping across local 80..180 */}
      {frame >= 76 && frame <= 188 && (
        <div
          style={{
            position: 'absolute',
            left: droneX,
            top: droneY + droneJitterY,
            width: 560,
            opacity: interpolate(frame, [76, 92, 162, 184], [0, 1, 1, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
            transform: `scale(${droneScale}) rotate(${-5 + droneJitterRot}deg)`,
            filter: 'drop-shadow(0 28px 34px rgba(0,0,0,0.65))',
            pointerEvents: 'none',
            zIndex: 15,
          }}
        >
          <Img src={AMIR_ASSETS.images.iranDroneCutout} style={{ width: '100%', height: 'auto' }} />
        </div>
      )}

      {/* Sub-beat 2 & 3 Lower Caption Box */}
      {frame >= 82 && (
        <div
          style={{
            position: 'absolute',
            left: 74,
            bottom: 68,
            backgroundColor: 'rgba(22, 19, 16, 0.9)',
            borderLeft: `6px solid ${VOX_COLORS.paper.archivalRed}`,
            padding: '20px 28px',
            maxWidth: 780,
            zIndex: 20,
            boxShadow: '0 18px 40px rgba(0,0,0,0.5)',
          }}
        >
          <div
            style={{
              fontFamily: VOX_FONTS.mono,
              fontWeight: 700,
              fontSize: 17,
              letterSpacing: '0.14em',
              color: VOX_COLORS.paper.highlightYellow,
              marginBottom: 6,
            }}
          >
            {frame < 160 ? 'BALLISTIC & ONE-WAY ATTACK DRONES' : 'REGIONAL ESCALATION // MIDDLE EAST'}
          </div>
          <div
            style={{
              fontFamily: VOX_FONTS.serif,
              fontWeight: 700,
              fontSize: 38,
              lineHeight: 1.14,
              color: '#FAF6EE',
            }}
          >
            {frame < 160
              ? 'Retaliating with waves of missiles and Shahed drones.'
              : 'Targeting U.S. interests and regional allies across the Middle East.'}
          </div>
        </div>
      )}

      {frame >= 115 && frame <= 185 && (
        <div style={{ position: 'absolute', right: 86, top: 68, zIndex: 20 }}>
          <EditorialStamp text="MISSILES & DRONES" startFrame={118} fontSize={30} rotation={-3} />
        </div>
      )}
    </AbsoluteFill>
  );
};
