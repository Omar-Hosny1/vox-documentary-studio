#!/usr/bin/env node
/**
 * Scaffolds a fresh documentary composition without removing GhostArmy or VoxDemo.
 *
 * Usage:
 *   npm run new-video -- --name SpaceRace --format 16:9
 *   npm run new-video -- --name ColdWarShort --format 9:16
 */
const fs = require('fs');
const path = require('path');

const args = process.argv.slice(2);
const getArg = (flag, fallback) => {
  const idx = args.indexOf(flag);
  return idx !== -1 && args[idx + 1] ? args[idx + 1] : fallback;
};

const rawName = getArg('--name', 'MyDocumentary');
const compId = rawName.replace(/[^a-zA-Z0-9]/g, '');
if (!compId) {
  console.error('Please provide a valid alphanumeric --name (e.g. --name SpaceRace)');
  process.exit(1);
}

const format = getArg('--format', '16:9');
const isVertical = format === '9:16' || format === 'vertical';
const width = isVertical ? 1080 : 1920;
const height = isVertical ? 1920 : 1080;

const compDir = path.join('src', 'compositions');
const compFile = path.join(compDir, `${compId}Video.tsx`);
fs.mkdirSync(compDir, { recursive: true });

if (fs.existsSync(compFile)) {
  console.error(`Composition already exists: ${compFile}`);
  process.exit(1);
}

const template = `import { linearTiming, TransitionSeries } from '@remotion/transitions';
import React from 'react';
import { AbsoluteFill } from 'remotion';
import {
  FilmPaperOverlay,
  NewspaperHighlightCard,
  paperTearWipePresentation,
  VoxDataChart,
} from '../components/vox';

export const ${compId}Video: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#1A1714' }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={100}>
          <NewspaperHighlightCard
            masthead="DOCUMENTARY ARCHIVE"
            issueMeta="CHAPTER 01"
            dateLabel="REPLACE WITH DATE"
            headline="Replace this headline with your opening documentary hook."
            highlightedPhrase="opening documentary hook."
            subhead="Sync exact startFrame/endFrame values from src/data/timeline.json."
            highlightStartFrame={30}
            highlightDurationFrames={22}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={paperTearWipePresentation({ direction: 'left' })}
          timing={linearTiming({ durationInFrames: 12 })}
        />

        <TransitionSeries.Sequence durationInFrames={102}>
          <AbsoluteFill
            style={{
              backgroundColor: '#ECE8DF',
              justifyContent: 'center',
              alignItems: 'center',
              padding: 80,
            }}
          >
            <VoxDataChart
              variant="comparison"
              kicker="EXHIBIT A // DATA VISUALIZATION"
              title="Replace with real documentary evidence"
              bars={[
                { label: 'METRIC A', value: 25, displayValue: '25%' },
                { label: 'METRIC B', value: 90, displayValue: '90%', highlight: true },
              ]}
              style={{ width: 820 }}
            />
          </AbsoluteFill>
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <FilmPaperOverlay grainOpacity={0.09} vignetteStrength={0.44} mode="paper" />
    </AbsoluteFill>
  );
};
`;

fs.writeFileSync(compFile, template, 'utf8');

const rootPath = path.join('src', 'Root.tsx');
let rootSrc = fs.readFileSync(rootPath, 'utf8');
const importLine = `import { ${compId}Video } from './compositions/${compId}Video';\n`;
if (!rootSrc.includes(importLine)) {
  rootSrc = importLine + rootSrc;
}
const compEntry = `      <Composition
        id="${compId}"
        component={${compId}Video}
        durationInFrames={190}
        fps={30}
        width={${width}}
        height={${height}}
      />\n`;
rootSrc = rootSrc.replace('    </>', `${compEntry}    </>`);
fs.writeFileSync(rootPath, rootSrc, 'utf8');

console.log(`Created ${compFile} and registered <Composition id="${compId}" /> (${width}x${height}) in src/Root.tsx`);
