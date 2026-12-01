# Vox Primitives & Scene Invention Reference

All reusable components live in `src/components/vox/` and are exported from `src/components/vox/index.ts`.

## 1. Primitive API Quick Reference

### `<FilmPaperOverlay />`
Mandatory top-level tactile overlay sizing itself dynamically via `useVideoConfig()`.
- `grainOpacity` (`0.06–0.12`, default `0.09`): SVG `feTurbulence` noise opacity.
- `vignetteStrength` (`0–1`, default `0.42`): Soft physical radial vignette.
- `mode`: `'paper' | 'dark'`.
- `grainHoldFrames`: Stop-motion grain update interval (default `3` = `10fps` at `30fps`).
- `dustOpacity`: Subtle 10fps archival dust & gate-hair specks (`0.14`).

### `<NewspaperHighlightCard />`
Automatically renders as a **16:9 horizontal broadsheet spread** (`width > height`) or a **9:16 vertical stack**.
- `masthead`, `issueMeta`, `dateLabel`
- `headline`, `highlightedPhrase` (yellow `multiply` sweep), `subhead`
- `highlightStartFrame`, `highlightDurationFrames`, `rackFocusFrames`
- `cutoutSrc` or `cutoutElement`, `cutoutStartFrame`, `halftoneCutout`

### `<HandDrawnAnnotation />`
Animated hand-drawn red ink SVG strokes with stepped 10fps collage micro-wiggle.
- `variant`: `'arrow' | 'circle' | 'underline'`
- `width`, `height`, `color`, `strokeWidth`, `startFrame`, `durationFrames`, `rotation`
- Circles & underlines automatically stretch cleanly (`preserveAspectRatio="none"`) to match the exact `width x height` bounding box around target words or map sectors.

### `<ParallaxDepthScene />`
Separates `backgroundLayer`, `midgroundText`, and `foregroundCutout` moving at distinct camera velocities.
- `mode`: `'paper' | 'dark'`
- `backgroundBlur`, `durationFrames`, `cutoutWiggle`
- `backgroundMotion`, `midgroundMotion`, `foregroundMotion`: `{ startScale, endScale, xRange, yRange }`

### `<EvidenceCorkboard />`
2D/3D virtual camera gliding across pinned documents, pinned archival photos (`pinnedPhotos`), and red investigation yarn (`connections`).
- `documents`: `EvidenceDocument[]` (`id`, `title`, `dateStamp`, `excerpt`, `highlightedLine`, `x`, `y`, `width`, `rotation`, `pinColor`)
- `pinnedPhotos`: `EvidencePhoto[]` (`id`, `src`, `caption`, `x`, `y`, `width`, `height`, `rotation`)
- `cameraKeyframes`: `{ frame, x, y, scale, rotate? }[]`
- `stampText`, `stampFrame`, `stampPosition`: Rubber stamp slam (`scale 2.2 -> 1.0`) with decaying camera impact micro-shake.
- `circleAnnotation`: `{ x, y, width, height, startFrame, durationFrames, rotation }`

### `<VoxDataChart />`
Broadcast Vox animated chart component:
- `variant="comparison"`: Animated ratio bars (`bars: { label, value, displayValue, highlight?, note? }[]`).
- `variant="timeline"`: Animated SVG line trajectory (`points: { label, value, tag? }[]`) with stepped beacon node.
- `variant="counter"`: Spring-eased numeric counter (`counterTarget`, `counterPrefix`, `counterSuffix`, `counterLabel`).

### `<VoxMapCanvas />`
Johnny Harris / Vox Borders archival map builder:
- `geographySvg`: Custom `<path>` landmasses, coastlines, rivers, and watermark region labels inside `1920x1080` map space.
- `routes`: Animated `strokeDashoffset` movement arrows (`d`, `length`, `startFrame`, `durationFrames`, `arrowPolygon`).
- `pins`: City/sector pins with optional pulsing radar rings (`pulseStartFrame`).
- `tags`: Tactical yellow callout badges (`x`, `y`, `text`, `startFrame`).
- `camera`: Smooth 30fps zoom/pan (`startScale`, `endScale`, `xRange`, `yRange`).
- `cameraChildren` vs `hudChildren`: Place annotations inside map space or fixed HUD cards above the map.

### Transitions (`DocumentaryTransitions.tsx` & `WhipPanTransition.tsx`)
Use inside `<TransitionSeries.Transition presentation={...} timing={linearTiming({ durationInFrames: 10 })} />`:
- `whipPanPresentation({ direction, blurAmount, scaleDip })`
- `shutterWipePresentation({ direction, barColor })`
- `paperTearWipePresentation({ direction, edgeColor })`
- `rackFocusPresentation({ maxBlur, scaleShift })`
- `irisCutPresentation({ centerX, centerY })`

## 2. Scene Invention Playbook (Beyond Static Templates)

When inventing new scenes for a fresh script, combine primitives with custom inline SVG & CSS choreography:
- **Opening Hook Ideas:** Binocular/camera-iris matte opening, split before/after reveal, fast-zooming red-circled archival headline, or kinetic single-word stamp sequence.
- **Data Storytelling Ideas:** Combine `VoxDataChart` comparison bars alongside an archival photo inset to contrast *perception vs. reality* (see `Scene04EuropeMap.tsx`), or pair a `timeline` trajectory chart with a broadsheet outcome card (see `Scene07Impact.tsx`).
- **Audio/Signal Beats:** Build animated SVG oscilloscopes, spinning transcription discs, Morse code LED pulses, or stepped 10fps bar spectrums driven by `getSteppedFrame(frame, 3)`.
- **Historical Maps:** Never hardcode Europe if your story is in the Pacific, Egypt, Wall Street, or Silicon Valley—author fresh SVG coastlines, rivers, borders, and trade routes inside `<VoxMapCanvas geographySvg={...} />`.
