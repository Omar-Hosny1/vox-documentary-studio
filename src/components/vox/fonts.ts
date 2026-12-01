import { loadFont as loadCourierPrime } from '@remotion/google-fonts/CourierPrime';
import { loadFont as loadInter } from '@remotion/google-fonts/Inter';
import { loadFont as loadOswald } from '@remotion/google-fonts/Oswald';
import { loadFont as loadPlayfairDisplay } from '@remotion/google-fonts/PlayfairDisplay';

const playfairNormal = loadPlayfairDisplay('normal', {
  weights: ['600', '700', '900'],
  subsets: ['latin'],
});

const playfairItalic = loadPlayfairDisplay('italic', {
  weights: ['600', '700'],
  subsets: ['latin'],
});

const oswald = loadOswald('normal', {
  weights: ['500', '700'],
  subsets: ['latin'],
});

const courierPrime = loadCourierPrime('normal', {
  weights: ['400', '700'],
  subsets: ['latin'],
});

const inter = loadInter('normal', {
  weights: ['400', '600', '700', '800'],
  subsets: ['latin'],
});

export const VOX_FONTS = {
  serif: playfairNormal.fontFamily,
  serifItalic: playfairItalic.fontFamily,
  condensed: oswald.fontFamily,
  mono: courierPrime.fontFamily,
  sans: inter.fontFamily,
} as const;
