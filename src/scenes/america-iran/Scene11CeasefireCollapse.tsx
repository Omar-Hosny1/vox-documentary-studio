import React from 'react';
import { AbsoluteFill, Easing, Img, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  NewspaperHighlightCard,
  VOX_COLORS,
  VOX_FONTS,
} from '../../components/vox';
import { AMIR_ASSETS } from '../../data/amir_assets';
import { ArchivalPhotoCard, EditorialStamp } from './shared';

/**
 * Scene 11 (68.42s - 73.90s | frames 2053 - 2217, dur 164f)
 * "The ceasefire was reached, but negotiations collapsed, and fighting returned."
 * Cues:
 * - local 0..55: "The ceasefire was reached,"
 * - local 55..112: "but negotiations collapsed," ("collapsed" at local f91 = global f2144)
 * - local 112..164: "and fighting returned."
 */
export const Scene11CeasefireCollapse: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Tear / crack line across the newspaper at local f80
  const slashProgress = interpolate(frame, [74, 96], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // Cut back to night combat skyline at local f112 ("and fighting returned")
  const warReturnMix = interpolate(frame, [108, 122], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // Impact shake when "COLLAPSED" stamp hits at local f82
  const stampLocal = frame - 82;
  const shakeX =
    stampLocal >= 0 && stampLocal < 12
      ? Math.sin(stampLocal * 3.2) * Math.max(0, 1 - stampLocal / 12) * 10
      : 0;

  const returnSpring = spring({
    frame: Math.max(0, frame - 112),
    fps,
    config: { damping: 13, stiffness: 190 },
  });

  return (
    <AbsoluteFill style={{ overflow: 'hidden', transform: `translateX(${shakeX}px)` }}>
      {/* PHASE 1 (0..118): Ceasefire Broadsheet that fractures */}
      {warReturnMix < 0.99 && (
        <AbsoluteFill style={{ opacity: 1 - warReturnMix }}>
          <NewspaperHighlightCard
            masthead="DIPLOMATIC WIRE // SPECIAL EDITION"
            issueMeta="CEASEFIRE TALKS • GENEVA / MUSCAT"
            dateLabel="FRAGILE PAUSE"
            headline="A temporary ceasefire was reached."
            highlightedPhrase="ceasefire was reached."
            subhead="Envoys briefly paused open strikes to open indirect negotiations — before core disputes over enrichment and sanctions derailed the talks."
            highlightStartFrame={12}
            highlightDurationFrames={26}
            rackFocusFrames={8}
            cutoutStartFrame={10}
            cutoutElement={
              <ArchivalPhotoCard
                src={AMIR_ASSETS.images.usIranTalksWarm}
                tag="NEGOTIATING TABLE"
                caption="BRIEF DIPLOMATIC OPENING"
                width={600}
                height={390}
                rotation={1.5}
                enterFrame={8}
                mode="paper"
              />
            }
          />

          {/* Red slash line & dark fracture overlay across headline */}
          {frame >= 74 && (
            <svg
              width="1920"
              height="1080"
              viewBox="0 0 1920 1080"
              style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 20 }}
            >
              <line
                x1="120"
                y1="520"
                x2="1120"
                y2="290"
                stroke="#C0392B"
                strokeWidth="14"
                strokeLinecap="round"
                strokeDasharray={1050}
                strokeDashoffset={1050 * (1 - slashProgress)}
              />
            </svg>
          )}

          {/* Red "NEGOTIATIONS COLLAPSED" stamp slam across headline */}
          <div style={{ position: 'absolute', left: 260, top: 390, zIndex: 30 }}>
            <EditorialStamp
              text="NEGOTIATIONS COLLAPSED"
              startFrame={82}
              fontSize={48}
              rotation={-7}
            />
          </div>
        </AbsoluteFill>
      )}

      {/* PHASE 2 (108..164): Fighting Returned Flash */}
      {warReturnMix > 0.01 && (
        <AbsoluteFill
          style={{
            opacity: warReturnMix,
            backgroundColor: VOX_COLORS.dark.background,
          }}
        >
          <Img
            src={AMIR_ASSETS.images.skylineMissileTrails}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${interpolate(frame, [108, 164], [1.05, 1.15], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })})`,
              filter: 'contrast(1.22) saturate(1.15)',
            }}
          />
          <AbsoluteFill
            style={{
              background:
                'radial-gradient(circle at 50% 50%, rgba(192,57,43,0.18) 0%, rgba(14,11,9,0.82) 100%)',
            }}
          />

          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              textAlign: 'center',
              padding: '0 140px',
            }}
          >
            <div
              style={{
                backgroundColor: VOX_COLORS.paper.archivalRed,
                color: '#FAF6EE',
                fontFamily: VOX_FONTS.mono,
                fontWeight: 700,
                fontSize: 22,
                letterSpacing: '0.2em',
                padding: '8px 22px',
                marginBottom: 22,
              }}
            >
              TALKS SHATTERED
            </div>
            <div
              style={{
                fontFamily: VOX_FONTS.condensed,
                fontWeight: 700,
                fontSize: 124,
                lineHeight: 0.95,
                letterSpacing: '0.02em',
                textTransform: 'uppercase',
                color: '#FAF6EE',
                transform: `scale(${interpolate(returnSpring, [0, 1], [0.84, 1])})`,
                textShadow: '0 18px 46px rgba(0,0,0,0.75)',
              }}
            >
              AND FIGHTING RETURNED.
            </div>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
