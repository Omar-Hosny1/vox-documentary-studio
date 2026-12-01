import React from 'react';
import { AbsoluteFill } from 'remotion';
import {
  HandDrawnAnnotation,
  NewspaperHighlightCard,
  VOX_COLORS,
} from '../components/vox';

/**
 * Placeholder archival halftone-style silhouette cutout for the 6-second demo.
 * Replace with a transparent PNG cutout via `cutoutSrc={staticFile('assets/...')}`.
 */
const PlaceholderArchivalCutout: React.FC = () => {
  return (
    <svg
      width={680}
      height={620}
      viewBox="0 0 680 620"
      style={{
        filter: 'drop-shadow(0 -14px 28px rgba(22, 22, 22, 0.28))',
      }}
    >
      <defs>
        <pattern
          id="halftone-dots"
          width="10"
          height="10"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="5" cy="5" r="2.1" fill="#2F2C27" opacity="0.35" />
        </pattern>
      </defs>
      {/* Torn paper backing edge */}
      <path
        d="M 118 620 L 146 392 L 210 342 L 238 258 C 236 168, 282 108, 344 108 C 408 108, 452 168, 450 258 L 478 342 L 542 394 L 568 620 Z"
        fill="#ECE8DF"
        stroke="#161616"
        strokeWidth="6"
      />
      {/* Stylized archival bust silhouette */}
      <path
        d="M 142 620 L 166 408 C 176 368, 224 348, 266 334 L 288 288 C 266 266, 254 232, 254 196 C 254 142, 294 102, 344 102 C 394 102, 434 142, 434 196 C 434 232, 422 266, 400 288 L 422 334 C 464 348, 512 368, 522 408 L 546 620 Z"
        fill="#1D1B18"
      />
      {/* Halftone shading overlay */}
      <path
        d="M 344 102 C 394 102, 434 142, 434 196 C 434 232, 422 266, 400 288 L 422 334 C 464 348, 512 368, 522 408 L 546 620 L 344 620 Z"
        fill="url(#halftone-dots)"
      />
      {/* Editorial tie & collar notch */}
      <polygon points="306,336 344,394 382,336 344,352" fill="#ECE8DF" />
      <polygon points="334,376 354,376 362,530 344,558 326,530" fill={VOX_COLORS.paper.archivalRed} />
    </svg>
  );
};

export const Scene01Newspaper: React.FC = () => {
  return (
    <AbsoluteFill>
      <NewspaperHighlightCard
        masthead="THE ARCHIVAL CHRONICLE"
        issueMeta="VOL. XCIV • NO. 14"
        dateLabel="OCTOBER 18, 1974"
        headline="The quiet memo that rewired an entire industry."
        highlightedPhrase="rewired an entire industry."
        subhead="Declassified briefing notes reveal a deliberate shift in strategy."
        highlightStartFrame={16}
        highlightDurationFrames={18}
        rackFocusFrames={12}
        cutoutStartFrame={10}
        cutoutElement={<PlaceholderArchivalCutout />}
      />

      {/* Hand-drawn red arrow pointing from the highlighted headline toward the cutout */}
      <div
        style={{
          position: 'absolute',
          right: 115,
          top: 1005,
          pointerEvents: 'none',
        }}
      >
        <HandDrawnAnnotation
          variant="arrow"
          width={250}
          height={125}
          startFrame={26}
          durationFrames={16}
          rotation={126}
        />
      </div>
    </AbsoluteFill>
  );
};
