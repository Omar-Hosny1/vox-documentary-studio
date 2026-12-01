# CLAUDE.md

This repository is an AI-powered **Vox & Johnny Harris Documentary Studio** built on Remotion (React + TypeScript + SVG + CSS).

## Skill Instructions
Before creating or editing documentary videos, read and follow:
1. `.claude/skills/vox-documentary/SKILL.md`
2. `.claude/skills/vox-documentary/references/primitives-and-patterns.md`
3. `AGENTS.md`

## Core Commands
- `npm run inspect` — Inspect `public/assets/` dimensions/alpha and `public/audio/` durations.
- `npm run analyze-audio -- --audio public/audio/<file> --script-file <script.txt>` — Measure VO duration and write word-level timestamps to `src/data/timeline.json`.
- `npm run new-video -- --name <TopicName> --format 16:9` — Scaffold a new composition in `src/compositions/` without removing showcase examples.
- `npm run typecheck` — Run `tsc --noEmit`.
- `npx remotion still src/index.ts <CompositionId> out/qa/<name>.png --frame=<N>` — Render QA keyframe PNGs to visually inspect before rendering MP4.
- `npm run dev` — Launch Remotion Studio (`http://localhost:3000`) for user preview.
- `npm run build` — Render `GhostArmy` to `out/final.mp4` (only run after final user approval).

## Existing Reference Showcases (Do Not Delete)
- `GhostArmy` (`1920x1080`, 30fps, 43.31s): Full 8-scene horizontal Vox documentary synced to `public/audio/WW2.wav`.
- `VoxDemo` (`1080x1920`, 30fps, 6.00s): Compact vertical starter reference.
