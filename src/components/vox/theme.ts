export const VOX_CANVAS = {
  width: 1920,
  height: 1080,
  fps: 30,
} as const;

export const VOX_COLORS = {
  paper: {
    background: '#ECE8DF',
    ink: '#161616',
    mutedInk: '#4A463F',
    highlightYellow: '#F4D03F',
    archivalRed: '#C0392B',
    dotGrid: '#CFC9BC',
    cardSurface: '#F5F1E8',
    cardBorder: '#D8D1C2',
  },
  dark: {
    background: '#1A1714',
    parchment: '#DFD5C3',
    crimson: '#B8292F',
    amberGlow: '#D9933B',
    corkboard: '#3E2E21',
    corkSpec: '#2B1F16',
  },
} as const;

/**
 * Quantizes frame count for 8-12fps stop-motion collage wiggle
 * while keeping camera pans/zooms smooth at 30fps.
 */
export const getSteppedFrame = (frame: number, holdFrames = 3): number => {
  return Math.floor(frame / Math.max(1, holdFrames));
};

/**
 * Deterministic pseudo-random value in [-1, 1] for reproducible collage jitter.
 */
export const deterministicJitter = (step: number, seed = 1): number => {
  const x = Math.sin((step + 1) * 12.9898 + seed * 78.233) * 43758.5453;
  const frac = x - Math.floor(x);
  return frac * 2 - 1;
};
