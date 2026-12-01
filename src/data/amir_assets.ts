import { staticFile } from 'remotion';
import amirTimelineData from './amir_timeline.json';
import type { TimelineManifest } from './assets';

export const AMIR_TIMELINE = amirTimelineData as TimelineManifest;

export const AMIR_ASSETS = {
  audio: staticFile('audio/amir.wav'),
  sfx: {
    paperWhoosh: staticFile('audio/sfx/paper-whoosh.wav'),
    stampSlam: staticFile('audio/sfx/stamp-slam.wav'),
    morseBurst: staticFile('audio/sfx/morse-burst.wav'),
    shutterClick: staticFile('audio/sfx/shutter-click.wav'),
  },
  images: {
    refineryNight: staticFile('assets/am_ir/refinery-night.jpg'),
    refineryTwilight4k: staticFile('assets/am_ir/refinery-twilight-4k.jpg'),
    gasPrices: staticFile('assets/am_ir/gas-prices.jpg'),
    stockMarketDrop: staticFile('assets/am_ir/stock-market-drop.jpg'),
    middleEastSatellite: staticFile('assets/am_ir/middle-east-satellite.jpg'),
    mountainFacility: staticFile('assets/am_ir/mountain-facility-satellite.jpg'),
    missileLaunchNight: staticFile('assets/am_ir/missile-launch-night.jpg'),
    skylineMissileTrails: staticFile('assets/am_ir/skyline-missile-trails.jpg'),
    iranDroneSky: staticFile('assets/am_ir/iran-drone-sky.jpg'),
    iranDroneCutout: staticFile('assets/am_ir/iran-drone-cutout.png'),
    hormuzPeninsulaAerial: staticFile('assets/am_ir/hormuz-peninsula-aerial.jpg'),
    hormuzVerticalAerial: staticFile('assets/am_ir/hormuz-vertical-aerial.jpg'),
    tankerFleetAnchored: staticFile('assets/am_ir/tanker-fleet-anchored.jpg'),
    hormuzTankerQueue: staticFile('assets/am_ir/hormuz-tanker-queue.jpg'),
    iranNitcTanker: staticFile('assets/am_ir/iran-nitc-tanker.jpg'),
    usCarrierDeck: staticFile('assets/am_ir/us-carrier-deck.jpg'),
    usIranTalksWarm: staticFile('assets/am_ir/us-iran-talks-warm.jpg'),
    usIranStandoffDark: staticFile('assets/am_ir/us-iran-standoff-dark.jpg'),
    unSecurityCouncil: staticFile('assets/am_ir/un-security-council.jpg'),
  },
} as const;

export type AmirSceneRange = {
  id: string;
  startFrame: number;
  endFrame: number;
  label: string;
};

const beatStart = (beatIndex: number): number => AMIR_TIMELINE.scenes[beatIndex].startFrame;
const beatEnd = (beatIndex: number): number => AMIR_TIMELINE.scenes[beatIndex].endFrame;

/**
 * 13 visual documentary chapters mapped directly onto the 31 RMS-aligned
 * voiceover segments in src/data/amir_timeline.json.
 */
export const AMIR_SCENES: AmirSceneRange[] = [
  { id: 'scene-01-cost-hook', startFrame: beatStart(0), endFrame: beatEnd(3), label: 'Everyday Cost Shock' },
  { id: 'scene-02-war-headline', startFrame: beatStart(4), endFrame: beatEnd(4), label: 'US & Iran Went to War' },
  { id: 'scene-03-feb28-strikes', startFrame: beatStart(5), endFrame: beatEnd(6), label: 'Feb 28 Massive Strikes' },
  { id: 'scene-04-targets-triptych', startFrame: beatStart(7), endFrame: beatEnd(9), label: 'Targets Triptych' },
  { id: 'scene-05-iran-retaliation', startFrame: beatStart(10), endFrame: beatEnd(12), label: 'Missiles & Drones' },
  { id: 'scene-06-global-economy', startFrame: beatStart(13), endFrame: beatEnd(13), label: 'Global Economy Threat' },
  { id: 'scene-07-hormuz-zoom', startFrame: beatStart(14), endFrame: beatEnd(15), label: 'Strait of Hormuz Zoom' },
  { id: 'scene-08-oil-chokepoint', startFrame: beatStart(16), endFrame: beatEnd(17), label: 'Oil Shipping Corridor' },
  { id: 'scene-09-economic-leverage', startFrame: beatStart(18), endFrame: beatEnd(20), label: 'Economic Leverage Corkboard' },
  { id: 'scene-10-naval-blockade', startFrame: beatStart(21), endFrame: beatEnd(22), label: 'US Naval Blockade' },
  { id: 'scene-11-ceasefire-collapse', startFrame: beatStart(23), endFrame: beatEnd(24), label: 'Ceasefire & Collapse' },
  { id: 'scene-12-endgame-question', startFrame: beatStart(25), endFrame: beatEnd(26), label: 'The Difficult Question' },
  { id: 'scene-13-global-ripple', startFrame: beatStart(27), endFrame: beatEnd(30), label: 'Middle East & World' },
];
