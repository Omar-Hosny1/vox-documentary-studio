import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { VOX_FONTS } from './fonts';
import { getSteppedFrame, VOX_COLORS } from './theme';

export type ChartBarItem = {
  label: string;
  value: number;
  displayValue: string;
  highlight?: boolean;
  note?: string;
};

export type ChartTimelinePoint = {
  label: string;
  value: number;
  tag?: string;
};

export type VoxDataChartProps = {
  variant: 'comparison' | 'timeline' | 'counter';
  title?: string;
  kicker?: string;
  mode?: 'paper' | 'dark';
  startFrame?: number;
  durationFrames?: number;
  /** Used for `comparison` bars. */
  bars?: ChartBarItem[];
  /** Used for `timeline` line/area graph. */
  points?: ChartTimelinePoint[];
  /** Used for `counter` hero stat. */
  counterTarget?: number;
  counterPrefix?: string;
  counterSuffix?: string;
  counterLabel?: string;
  style?: React.CSSProperties;
};

/**
 * Broadcast-grade Vox animated data chart primitive supporting horizontal ratio
 * comparison bars, SVG trajectory line charts, and kinetic numeric counters.
 */
export const VoxDataChart: React.FC<VoxDataChartProps> = ({
  variant,
  title,
  kicker,
  mode = 'paper',
  startFrame = 0,
  durationFrames = 32,
  bars = [],
  points = [],
  counterTarget = 0,
  counterPrefix = '',
  counterSuffix = '',
  counterLabel = '',
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = Math.max(0, frame - startFrame);
  const progress = interpolate(localFrame, [0, Math.max(1, durationFrames)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const isPaper = mode === 'paper';
  const surface = isPaper ? VOX_COLORS.paper.cardSurface : 'rgba(22, 19, 16, 0.92)';
  const ink = isPaper ? VOX_COLORS.paper.ink : VOX_COLORS.dark.parchment;
  const muted = isPaper ? VOX_COLORS.paper.mutedInk : '#A99F8E';
  const accent = isPaper ? VOX_COLORS.paper.archivalRed : VOX_COLORS.dark.crimson;
  const trackBg = isPaper ? '#DFD8C8' : '#2D2721';

  return (
    <div
      style={{
        backgroundColor: surface,
        border: `3px solid ${ink}`,
        padding: '22px 26px',
        boxShadow: isPaper
          ? '0 18px 40px rgba(22,22,22,0.16)'
          : '0 22px 46px rgba(0,0,0,0.55)',
        ...style,
      }}
    >
      {kicker ? (
        <div
          style={{
            fontFamily: VOX_FONTS.mono,
            fontWeight: 700,
            fontSize: 17,
            letterSpacing: '0.12em',
            color: accent,
            textTransform: 'uppercase',
            marginBottom: 6,
          }}
        >
          {kicker}
        </div>
      ) : null}

      {title ? (
        <div
          style={{
            fontFamily: VOX_FONTS.serif,
            fontWeight: 900,
            fontSize: 32,
            lineHeight: 1.1,
            color: ink,
            marginBottom: 18,
            borderBottom: `2px solid ${ink}`,
            paddingBottom: 10,
          }}
        >
          {title}
        </div>
      ) : null}

      {variant === 'comparison' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {(() => {
            const maxVal = Math.max(1, ...bars.map((b) => b.value));
            return bars.map((bar, idx) => {
              const itemSpring = spring({
                frame: Math.max(0, localFrame - idx * 6),
                fps,
                config: { damping: 16, stiffness: 120 },
              });
              const pct = Math.min(100, Math.max(4, (bar.value / maxVal) * 100 * itemSpring));
              const fillColor = bar.highlight ? accent : ink;
              return (
                <div key={bar.label}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'baseline',
                      marginBottom: 6,
                      gap: 12,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: VOX_FONTS.mono,
                        fontWeight: 700,
                        fontSize: 19,
                        color: ink,
                      }}
                    >
                      {bar.label}
                    </span>
                    <span
                      style={{
                        fontFamily: VOX_FONTS.condensed,
                        fontWeight: 700,
                        fontSize: 28,
                        color: bar.highlight ? accent : ink,
                        backgroundColor: bar.highlight
                          ? VOX_COLORS.paper.highlightYellow
                          : 'transparent',
                        padding: bar.highlight ? '1px 10px' : 0,
                      }}
                    >
                      {bar.displayValue}
                    </span>
                  </div>
                  <div
                    style={{
                      height: 24,
                      backgroundColor: trackBg,
                      border: `2px solid ${ink}`,
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        width: `${pct}%`,
                        height: '100%',
                        backgroundColor: fillColor,
                      }}
                    />
                  </div>
                  {bar.note ? (
                    <div
                      style={{
                        fontFamily: VOX_FONTS.mono,
                        fontSize: 15,
                        color: muted,
                        marginTop: 4,
                      }}
                    >
                      {bar.note}
                    </div>
                  ) : null}
                </div>
              );
            });
          })()}
        </div>
      )}

      {variant === 'timeline' && points.length > 1 && (
        <div>
          {(() => {
            const chartW = 540;
            const chartH = 190;
            const padX = 28;
            const padY = 26;
            const maxVal = Math.max(1, ...points.map((p) => p.value));
            const coords = points.map((p, i) => ({
              ...p,
              cx: padX + (i / (points.length - 1)) * (chartW - padX * 2),
              cy: chartH - padY - (p.value / maxVal) * (chartH - padY * 2),
            }));
            const pathD = coords
              .map((c, i) => `${i === 0 ? 'M' : 'L'} ${c.cx.toFixed(1)} ${c.cy.toFixed(1)}`)
              .join(' ');
            const totalLen = 900;
            const stepped = getSteppedFrame(frame, 3);
            const blink = stepped % 2 === 0 ? 1 : 0.65;

            return (
              <svg width="100%" viewBox={`0 0 ${chartW} ${chartH + 34}`} style={{ overflow: 'visible' }}>
                {/* Gridlines */}
                {[0.25, 0.5, 0.75, 1].map((g) => {
                  const y = chartH - padY - g * (chartH - padY * 2);
                  return (
                    <line
                      key={g}
                      x1={padX}
                      y1={y}
                      x2={chartW - padX}
                      y2={y}
                      stroke={muted}
                      strokeOpacity={0.28}
                      strokeDasharray="5 6"
                    />
                  );
                })}
                <line x1={padX} y1={chartH - padY} x2={chartW - padX} y2={chartH - padY} stroke={ink} strokeWidth="2.5" />

                {/* Animated Line Trajectory */}
                <path
                  d={pathD}
                  fill="none"
                  stroke={accent}
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray={totalLen}
                  strokeDashoffset={totalLen * (1 - progress)}
                />

                {/* Nodes & Labels */}
                {coords.map((c, idx) => {
                  const thresh = idx / (coords.length - 1);
                  const visible = progress >= thresh * 0.85;
                  return (
                    <g key={c.label} opacity={visible ? 1 : 0}>
                      <circle
                        cx={c.cx}
                        cy={c.cy}
                        r={idx === coords.length - 1 ? 8 : 6}
                        fill={idx === coords.length - 1 ? VOX_COLORS.paper.highlightYellow : surface}
                        stroke={accent}
                        strokeWidth="4"
                        opacity={idx === coords.length - 1 ? blink : 1}
                      />
                      {c.tag ? (
                        <text
                          x={c.cx}
                          y={c.cy - 14}
                          textAnchor="middle"
                          fill={ink}
                          fontFamily={VOX_FONTS.mono}
                          fontWeight="700"
                          fontSize="14"
                        >
                          {c.tag}
                        </text>
                      ) : null}
                      <text
                        x={c.cx}
                        y={chartH + 4}
                        textAnchor="middle"
                        fill={muted}
                        fontFamily={VOX_FONTS.mono}
                        fontWeight="700"
                        fontSize="15"
                      >
                        {c.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            );
          })()}
        </div>
      )}

      {variant === 'counter' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div
            style={{
              fontFamily: VOX_FONTS.condensed,
              fontWeight: 700,
              fontSize: 92,
              lineHeight: 0.95,
              color: accent,
            }}
          >
            {counterPrefix}
            {Math.round(counterTarget * progress).toLocaleString()}
            {counterSuffix}
          </div>
          {counterLabel ? (
            <div
              style={{
                fontFamily: VOX_FONTS.mono,
                fontWeight: 700,
                fontSize: 20,
                color: ink,
                textTransform: 'uppercase',
              }}
            >
              {counterLabel}
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
};
