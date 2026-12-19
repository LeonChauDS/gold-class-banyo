import type { ImageMetadata } from 'astro';
import hero from '../assets/gallery/hero-red-cow-print-almond.jpg';
import redCowStiletto from '../assets/gallery/red-cow-print-stiletto.jpg';
import stilettoSatin from '../assets/gallery/stiletto-art-black-satin.jpg';
import mixedCoffin from '../assets/gallery/mixed-art-long-coffin.jpg';
import goldFoilFrench from '../assets/gallery/gold-foil-french-almond.jpg';
import goldChromeFrench from '../assets/gallery/gold-chrome-french-stiletto.jpg';
import classicRed from '../assets/gallery/classic-red-stiletto.jpg';
import cowLandscape from '../assets/gallery/cow-print-landscape.jpg';
import redBlackLandscape from '../assets/gallery/red-black-almond-landscape.jpg';

export type Photo = { src: ImageMetadata; alt: string };

export const heroPhoto: Photo = {
  src: hero,
  alt: 'Long almond nails with deep red textured accents and black-and-white cow print',
};

// To add a photo: drop it in src/assets/gallery, import it above, add it here.
export const gallery: Photo[] = [
  { src: goldChromeFrench, alt: 'Stiletto French tips with gold chrome swirl detail' },
  { src: classicRed, alt: 'Glossy classic red stiletto nails' },
  { src: mixedCoffin, alt: 'Long coffin nails with stars, animal print and burgundy accents' },
  { src: goldFoilFrench, alt: 'Natural almond nails with white French tips and gold foil' },
  { src: stilettoSatin, alt: 'Red and cow print stiletto nail art on black satin' },
  { src: redCowStiletto, alt: 'Red textured and cow print stiletto nails with silver rings' },
  { src: cowLandscape, alt: 'Cow print and red almond nails on a satin backdrop' },
  { src: redBlackLandscape, alt: 'Red and black almond nail art with a pink ring' },
];
