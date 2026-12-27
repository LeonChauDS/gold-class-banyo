import type { ImageMetadata } from 'astro';
// Studio shots
import hero from '../assets/gallery/hero-red-cow-print-almond.jpg';
import goldChromeFrench from '../assets/gallery/gold-chrome-french-stiletto.jpg';
import classicRed from '../assets/gallery/classic-red-stiletto.jpg';
import mixedCoffin from '../assets/gallery/mixed-art-long-coffin.jpg';
import goldFoilFrench from '../assets/gallery/gold-foil-french-almond.jpg';
import stilettoSatin from '../assets/gallery/stiletto-art-black-satin.jpg';
// Real sets from the Banyo salon
import burgundyCoffin from '../assets/gallery/burgundy-tip-coffin-gold-class.jpg';
import butterfly from '../assets/gallery/butterfly-black-almond.jpg';
import orangeFrench from '../assets/gallery/orange-french-citrus.jpg';
import christmas from '../assets/gallery/christmas-nail-art.jpg';
import leopard from '../assets/gallery/leopard-almond.jpg';
import whiteFrench from '../assets/gallery/white-french-almond.jpg';
import pinkFrench from '../assets/gallery/pink-french-almond.jpg';
import festive from '../assets/gallery/festive-red-white-almond.jpg';
import tealFestive from '../assets/gallery/teal-festive-coffin.jpg';

export type Photo = { src: ImageMetadata; alt: string };

export const heroPhoto: Photo = {
  src: hero,
  alt: 'Long almond nails with deep red textured accents and black-and-white cow print',
};

// Named photos used in specific places on the site.
export const photos = {
  burgundyCoffin: { src: burgundyCoffin, alt: 'Long nude coffin nails with burgundy tips, over a Gold Class Nails towel' },
  butterfly: { src: butterfly, alt: 'Black almond nails with lilac butterfly-wing nail art' },
  orangeFrench: { src: orangeFrench, alt: 'Short almond nails with orange French tips and hand-painted orange slices' },
  christmas: { src: christmas, alt: 'Christmas nail art with Santa, a tree and wrapped presents on red and green nails' },
  leopard: { src: leopard, alt: 'Almond nails with chocolate leopard print and gold detail' },
  whiteFrench: { src: whiteFrench, alt: 'Long almond nails with a classic white French tip' },
  pinkFrench: { src: pinkFrench, alt: 'Natural almond nails with soft pink French tips' },
  festive: { src: festive, alt: 'Red, white and black almond nails with hand-drawn festive details' },
  tealFestive: { src: tealFestive, alt: 'Teal chrome coffin nails with hand-painted festive art' },
  goldChromeFrench: { src: goldChromeFrench, alt: 'Stiletto French tips with gold chrome swirl detail' },
  classicRed: { src: classicRed, alt: 'Glossy classic red stiletto nails' },
  mixedCoffin: { src: mixedCoffin, alt: 'Long coffin nails with stars, animal print and burgundy accents' },
  goldFoilFrench: { src: goldFoilFrench, alt: 'Natural almond nails with white French tips and gold foil' },
  stilettoSatin: { src: stilettoSatin, alt: 'Red and cow print stiletto nail art on black satin' },
} satisfies Record<string, Photo>;

// Gallery page and "The Art of Hands" carousel, in display order.
// To add a photo: put it in src/assets/gallery, import it above, add it to `photos`, then here.
export const gallery: Photo[] = [
  photos.butterfly,
  photos.goldChromeFrench,
  photos.orangeFrench,
  photos.christmas,
  photos.classicRed,
  photos.leopard,
  photos.burgundyCoffin,
  photos.mixedCoffin,
  photos.pinkFrench,
  photos.tealFestive,
  photos.goldFoilFrench,
  photos.festive,
  photos.whiteFrench,
  photos.stilettoSatin,
];
