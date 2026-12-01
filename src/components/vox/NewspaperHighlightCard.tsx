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
import { VOX_FONTS } from './fonts';
import { deterministicJitter, getSteppedFrame, VOX_COLORS } from './theme';

export type NewspaperHighlightCardProps = {
  /** Publication name in the top masthead. */
  masthead: string;
  /** Volume / issue / location line next to or below masthead. */
  issueMeta?: string;
  /** Red archival date pill label. */
  dateLabel: string;
  /** Main serif headline text. */
  headline: string;
  /** Exact substring inside `headline` to sweep with yellow multiply highlighter. */
  highlightedPhrase?: string;
  /** Optional supporting deck/subhead below the headline. */
  subhead?: string;
  /** Frame when the highlighter sweep begins. */
  highlightStartFrame?: number;
  /** Duration of the highlighter sweep in frames. */
  highlightDurationFrames?: number;
  /** Duration in frames of the opening camera rack-focus blur (0 disables). */
  rackFocusFrames?: number;
  /** Optional cutout image path (passed to Remotion Img) rising from the bottom/side. */
  cutoutSrc?: string;
  /** Optional custom React element for the cutout (useful for vector/SVG or framed photo). */
  cutoutElement?: React.ReactNode;
  /** Frame when the cutout pops up. */
  cutoutStartFrame?: number;
  /** Whether to apply B&W high-contrast halftone-like treatment to cutoutSrc. */
  halftoneCutout?: boolean;
};

/**
 * Vox signature newspaper clipping scene — automatically adapts between
 * 16:9 horizontal broadsheet spread and 9:16 vertical stack.
 */
export const NewspaperHighlightCard: React.FC<NewspaperHighlightCardProps> = ({
  masthead,
  issueMeta = 'ARCHIVAL EDITION • PAGE A1',
  dateLabel,
  headline,
  highlightedPhrase,
  subhead,
  highlightStartFrame = 18,
  highlightDurationFrames = 16,
  rackFocusFrames = 12,
  cutoutSrc,
  cutoutElement,
  cutoutStartFrame = 12,
  halftoneCutout = true,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const isHorizontal = width > height;

  const cameraScale = interpolate(frame, [0, 120], [1.0, 1.04], {
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.quad),
  });

  const rackBlur =
    rackFocusFrames > 0
      ? interpolate(frame, [0, rackFocusFrames], [8, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.out(Easing.cubic),
        })
      : 0;

  const stepped = getSteppedFrame(frame, 3);
  const cardJitterX = deterministicJitter(stepped, 3) * 1.0;
  const cardJitterY = deterministicJitter(stepped, 7) * 1.0;
  const cardJitterRot = deterministicJitter(stepped, 13) * 0.12;

  const cardEntrance = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 130, mass: 0.9 },
  });
  const cardTranslateY = interpolate(cardEntrance, [0, 1], [64, 0]);

  const highlightProgress = interpolate(
    frame,
    [highlightStartFrame, highlightStartFrame + Math.max(1, highlightDurationFrames)],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.inOut(Easing.cubic),
    },
  );

  const cutoutSpring = spring({
    frame: Math.max(0, frame - cutoutStartFrame),
    fps,
    config: { damping: 13, stiffness: 155, mass: 0.85 },
  });
  const cutoutTranslateY = interpolate(cutoutSpring, [0, 1], [380, 0]);
  const cutoutScale = interpolate(cutoutSpring, [0, 1], [0.92, 1]);

  const words = headline.split(' ');

  const renderHeadlineWithHighlight = () => {
    if (!highlightedPhrase || !headline.includes(highlightedPhrase)) {
      return words.map((word, idx) => {
        const wordStart = idx * 1.4;
        const wordOpacity = interpolate(frame, [wordStart, wordStart + 5], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        const wordY = interpolate(frame, [wordStart, wordStart + 6], [14, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.out(Easing.cubic),
        });
        return (
          <span
            key={`${word}-${idx}`}
            style={{
              display: 'inline-block',
              marginRight: '0.26em',
              opacity: wordOpacity,
              transform: `translateY(${wordY}px)`,
            }}
          >
            {word}
          </span>
        );
      });
    }

    const matchIndex = headline.indexOf(highlightedPhrase);
    const before = headline.slice(0, matchIndex);
    const after = headline.slice(matchIndex + highlightedPhrase.length);

    let runningWordIndex = 0;
    const renderSegment = (text: string, isHighlighted: boolean) => {
      const segWords = text.split(' ').filter((w) => w.length > 0);
      const nodes = segWords.map((word, idx) => {
        const currentIdx = runningWordIndex++;
        const wordStart = currentIdx * 1.4;
        const wordOpacity = interpolate(frame, [wordStart, wordStart + 5], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        const wordY = interpolate(frame, [wordStart, wordStart + 6], [14, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.out(Easing.cubic),
        });
        return (
          <span
            key={`${word}-${currentIdx}-${idx}`}
            style={{
              display: 'inline-block',
              marginRight: '0.26em',
              opacity: wordOpacity,
              transform: `translateY(${wordY}px)`,
            }}
          >
            {word}
          </span>
        );
      });

      if (!isHighlighted) {
        return <>{nodes}</>;
      }

      return (
        <span
          style={{
            position: 'relative',
            display: 'inline-block',
            paddingLeft: 8,
            paddingRight: 8,
            marginLeft: -4,
            marginRight: 6,
          }}
        >
          <span
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: '12%',
              bottom: '6%',
              backgroundColor: VOX_COLORS.paper.highlightYellow,
              transformOrigin: 'left center',
              transform: `scaleX(${highlightProgress}) rotate(-0.5deg)`,
              mixBlendMode: 'multiply',
              borderRadius: 4,
              zIndex: 0,
            }}
          />
          <span style={{ position: 'relative', zIndex: 1 }}>{nodes}</span>
        </span>
      );
    };

    return (
      <>
        {renderSegment(before, false)}
        {renderSegment(highlightedPhrase, true)}
        {renderSegment(after, false)}
      </>
    );
  };

  const hasCutout = Boolean(cutoutSrc || cutoutElement);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: VOX_COLORS.paper.background,
        overflow: 'hidden',
        filter: rackBlur > 0.05 ? `blur(${rackBlur.toFixed(2)}px)` : undefined,
      }}
    >
      {/* Dot-grid background */}
      <AbsoluteFill
        style={{
          backgroundImage: `radial-gradient(${VOX_COLORS.paper.dotGrid} 2.2px, transparent 2.2px)`,
          backgroundSize: '30px 30px',
          transform: `scale(${cameraScale})`,
        }}
      />

      {/* Subtle crumpled paper shading */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(132deg, rgba(255,255,255,0.35) 0%, rgba(0,0,0,0.03) 34%, rgba(255,255,255,0.22) 56%, rgba(0,0,0,0.05) 82%, rgba(255,255,255,0.18) 100%)',
          mixBlendMode: 'multiply',
          pointerEvents: 'none',
        }}
      />

      {/* Widescreen 16:9 layout: Left broadsheet card + Right cutout spread */}
      {isHorizontal ? (
        <AbsoluteFill
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: hasCutout ? 'space-between' : 'center',
            padding: '74px 86px',
            gap: 56,
            transform: `scale(${cameraScale})`,
          }}
        >
          <div
            style={{
              width: hasCutout ? 960 : 1280,
              backgroundColor: VOX_COLORS.paper.cardSurface,
              border: `2px solid ${VOX_COLORS.paper.cardBorder}`,
              boxShadow:
                '0 26px 58px rgba(22, 22, 22, 0.18), 0 4px 12px rgba(22, 22, 22, 0.08)',
              padding: '44px 48px 50px 48px',
              position: 'relative',
              transform: `translate(${cardJitterX}px, ${cardTranslateY + cardJitterY}px) rotate(${-0.8 + cardJitterRot}deg)`,
            }}
          >
            <div
              style={{
                display: 'inline-block',
                backgroundColor: VOX_COLORS.paper.archivalRed,
                color: '#FAF7F0',
                fontFamily: VOX_FONTS.condensed,
                fontWeight: 700,
                fontSize: 28,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                padding: '7px 20px',
                marginBottom: 22,
                transform: 'rotate(-1.1deg)',
                boxShadow: '3px 4px 0px rgba(22,22,22,0.18)',
              }}
            >
              {dateLabel}
            </div>

            <div
              style={{
                borderTop: `4px solid ${VOX_COLORS.paper.ink}`,
                borderBottom: `2px solid ${VOX_COLORS.paper.ink}`,
                padding: '12px 0',
                marginBottom: 24,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'baseline',
                gap: 16,
              }}
            >
              <span
                style={{
                  fontFamily: VOX_FONTS.serif,
                  fontWeight: 900,
                  fontSize: 30,
                  letterSpacing: '0.03em',
                  textTransform: 'uppercase',
                  color: VOX_COLORS.paper.ink,
                }}
              >
                {masthead}
              </span>
              <span
                style={{
                  fontFamily: VOX_FONTS.mono,
                  fontWeight: 700,
                  fontSize: 18,
                  letterSpacing: '0.06em',
                  color: VOX_COLORS.paper.mutedInk,
                }}
              >
                {issueMeta}
              </span>
            </div>

            <h1
              style={{
                fontFamily: VOX_FONTS.serif,
                fontWeight: 900,
                fontSize: 68,
                lineHeight: 1.07,
                color: VOX_COLORS.paper.ink,
                margin: 0,
                letterSpacing: '-0.015em',
              }}
            >
              {renderHeadlineWithHighlight()}
            </h1>

            {subhead ? (
              <p
                style={{
                  fontFamily: VOX_FONTS.mono,
                  fontSize: 24,
                  lineHeight: 1.42,
                  color: VOX_COLORS.paper.mutedInk,
                  marginTop: 26,
                  marginBottom: 0,
                  borderLeft: `4px solid ${VOX_COLORS.paper.archivalRed}`,
                  paddingLeft: 18,
                }}
              >
                {subhead}
              </p>
            ) : null}

            <div
              style={{
                marginTop: 32,
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 24,
                opacity: 0.25,
              }}
            >
              {[0, 1].map((col) => (
                <div key={col} style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
                  <div style={{ height: 5, backgroundColor: VOX_COLORS.paper.ink, width: '92%' }} />
                  <div style={{ height: 5, backgroundColor: VOX_COLORS.paper.ink, width: '100%' }} />
                  <div style={{ height: 5, backgroundColor: VOX_COLORS.paper.ink, width: '78%' }} />
                </div>
              ))}
            </div>
          </div>

          {hasCutout && (
            <div
              style={{
                flex: 1,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                transform: `translateY(${cutoutTranslateY}px) scale(${cutoutScale})`,
              }}
            >
              {cutoutSrc ? (
                <Img
                  src={cutoutSrc}
                  style={{
                    maxWidth: '100%',
                    maxHeight: 780,
                    objectFit: 'contain',
                    filter: halftoneCutout
                      ? 'grayscale(100%) contrast(1.38) brightness(1.03) drop-shadow(0 18px 34px rgba(0,0,0,0.28))'
                      : 'drop-shadow(0 18px 34px rgba(0,0,0,0.28))',
                  }}
                />
              ) : (
                cutoutElement
              )}
            </div>
          )}
        </AbsoluteFill>
      ) : (
        /* Vertical 9:16 layout */
        <>
          <AbsoluteFill
            style={{
              padding: '150px 72px 0 72px',
              alignItems: 'center',
              transform: `scale(${cameraScale})`,
            }}
          >
            <div
              style={{
                width: '100%',
                backgroundColor: VOX_COLORS.paper.cardSurface,
                border: `2px solid ${VOX_COLORS.paper.cardBorder}`,
                boxShadow:
                  '0 26px 58px rgba(22, 22, 22, 0.16), 0 4px 12px rgba(22, 22, 22, 0.08)',
                padding: '44px 48px 56px 48px',
                position: 'relative',
                transform: `translate(${cardJitterX}px, ${cardTranslateY + cardJitterY}px) rotate(${-0.7 + cardJitterRot}deg)`,
              }}
            >
              <div
                style={{
                  display: 'inline-block',
                  backgroundColor: VOX_COLORS.paper.archivalRed,
                  color: '#FAF7F0',
                  fontFamily: VOX_FONTS.condensed,
                  fontWeight: 700,
                  fontSize: 30,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  padding: '8px 22px',
                  marginBottom: 24,
                  transform: 'rotate(-1.2deg)',
                  boxShadow: '3px 4px 0px rgba(22,22,22,0.18)',
                }}
              >
                {dateLabel}
              </div>

              <div
                style={{
                  borderTop: `4px solid ${VOX_COLORS.paper.ink}`,
                  borderBottom: `2px solid ${VOX_COLORS.paper.ink}`,
                  padding: '14px 0',
                  marginBottom: 28,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                  gap: 16,
                }}
              >
                <span
                  style={{
                    fontFamily: VOX_FONTS.serif,
                    fontWeight: 900,
                    fontSize: 34,
                    letterSpacing: '0.03em',
                    textTransform: 'uppercase',
                    color: VOX_COLORS.paper.ink,
                  }}
                >
                  {masthead}
                </span>
                <span
                  style={{
                    fontFamily: VOX_FONTS.mono,
                    fontWeight: 700,
                    fontSize: 19,
                    letterSpacing: '0.06em',
                    color: VOX_COLORS.paper.mutedInk,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {issueMeta}
                </span>
              </div>

              <h1
                style={{
                  fontFamily: VOX_FONTS.serif,
                  fontWeight: 900,
                  fontSize: 74,
                  lineHeight: 1.08,
                  color: VOX_COLORS.paper.ink,
                  margin: 0,
                  letterSpacing: '-0.015em',
                }}
              >
                {renderHeadlineWithHighlight()}
              </h1>

              {subhead ? (
                <p
                  style={{
                    fontFamily: VOX_FONTS.mono,
                    fontSize: 27,
                    lineHeight: 1.45,
                    color: VOX_COLORS.paper.mutedInk,
                    marginTop: 28,
                    marginBottom: 0,
                    borderLeft: `4px solid ${VOX_COLORS.paper.archivalRed}`,
                    paddingLeft: 18,
                  }}
                >
                  {subhead}
                </p>
              ) : null}
            </div>
          </AbsoluteFill>

          {hasCutout && (
            <div
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                bottom: -10,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'flex-end',
                pointerEvents: 'none',
                transform: `translateY(${cutoutTranslateY}px) scale(${cutoutScale})`,
                transformOrigin: 'bottom center',
              }}
            >
              {cutoutSrc ? (
                <Img
                  src={cutoutSrc}
                  style={{
                    maxWidth: '88%',
                    maxHeight: 820,
                    objectFit: 'contain',
                    filter: halftoneCutout
                      ? 'grayscale(100%) contrast(1.38) brightness(1.03) drop-shadow(0 -12px 24px rgba(0,0,0,0.28))'
                      : 'drop-shadow(0 -12px 24px rgba(0,0,0,0.28))',
                  }}
                />
              ) : (
                cutoutElement
              )}
            </div>
          )}
        </>
      )}
    </AbsoluteFill>
  );
};
