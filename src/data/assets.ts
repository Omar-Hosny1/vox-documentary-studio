import { staticFile } from 'remotion';
import timelineData from './timeline.json';

export const GHOST_ARMY_ASSETS = {
  audio: staticFile('audio/WW2.wav'),
  sfx: {
    paperWhoosh: staticFile('audio/sfx/paper-whoosh.wav'),
    stampSlam: staticFile('audio/sfx/stamp-slam.wav'),
    morseBurst: staticFile('audio/sfx/morse-burst.wav'),
    shutterClick: staticFile('audio/sfx/shutter-click.wav'),
  },
  germanScouts: staticFile(
    'assets/9LaKtE40tmq4IBNdWwDqPXx2rNpbcHPmZOl7366_QKP2J409YIKmy5prVG1wkBxXiZ90Pa7TXRS6LIVrlRMWinpxJSwV62nqt4NajXu_rEN6J6-od3NIhsIPu9U8H7QORdYnxRRXXlTDu4vIE0k5XwIZF0vcPnH6Zojv7xrv_FR7vK3WJJR6teXXLwpsFcti.jpg',
  ),
  inflatableTank: staticFile(
    'assets/nhfH82ti5glbxSvUxfCpoBBVz2U3fldIYtHuDNG1jceUlRi6SnsnAoekYZqVZC_EDdbfjziLJc6giy9ua70hU_YN97Ied8VA5giuoMs9fvgToNZCE6TX1xdmCysV_OMGuN6f80WY5qsAxfJAdpxFpeWRo7uvdhV-YfxqssFTeSFo9kiVsoly2jVzP8DywUZv.jpg',
  ),
  signalRadio: staticFile(
    'assets/vBvliScZwknrMmhx8hxLKfseH3fSWnw9jnPKrEC36QBt-QPez20uC6yA30B16PTUT9rXg4PdW8zsbyaioz-6t8YxtwiThNQRqX601X7GS0Q5YI8R0rv-APrLMObI9BxjYuqO1lIbLKiITIaOLuSZa_vlioYmUKpHDDyP_duJIZCmb48xQ4nK0TYRmRO64G-A.jpg',
  ),
  ghostUnit: staticFile(
    'assets/x9kP7trU4vQI74xtDtp4gr_27XN-7U9kZXpC1WDj8odS270JK3RUrQKaWG4ivvSuEM-hFbrdoqJZ_aTz8pP_lsNyS01_noPBDuiQfcZNAn1GSuju3aiB3QydvPVGhJBfhF9pgMH48G_O9PAl6h6Qnt7Gz-GHe6gtjB7R5uDWmxZkh6XhbrQXdqxsJ_Yo6eeJ.jpg',
  ),
} as const;

export type TimelineWord = {
  word: string;
  startSec: number;
  endSec: number;
  startFrame: number;
  endFrame: number;
};

export type TimelineScene = {
  id: string;
  startSec: number;
  endSec: number;
  startFrame: number;
  endFrame: number;
  label: string;
  spokenLine: string;
};

export type TimelineManifest = {
  audioFile: string;
  fps: number;
  durationSeconds: number;
  totalFrames: number;
  scenes: TimelineScene[];
  words: TimelineWord[];
};

export const TIMELINE = timelineData as TimelineManifest;
