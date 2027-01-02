import type { ImageMetadata } from 'astro';
// The Banyo salon itself
import shopFront from '../assets/gallery/salon-shop-front.jpg';
import lounge from '../assets/gallery/salon-lounge.jpg';
// Studio shots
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
import lilacCartoon from '../assets/gallery/lilac-shimmer-cartoon-almond.jpg';
import whiteStiletto from '../assets/gallery/white-french-stiletto.jpg';
import tealFestive from '../assets/gallery/teal-festive-coffin.jpg';

export type Photo = { src: ImageMetadata; alt: string };

// The salon: top of the homepage, and "Our story" on the homepage.
export const salon = {
  shopFront: { src: shopFront, alt: 'The Gold Class Nails Banyo shop front, with its lit sign, manicure tables, spa pedicure chairs and tan leather sofa' },
  lounge: { src: lounge, alt: 'Inside the Banyo salon: the lit gold arch with our logo, a tan leather sofa and orchids' },
} satisfies Record<string, Photo>;

// Named photos used in specific places on the site.
export const photos = {
  burgundyCoffin: { src: burgundyCoffin, alt: 'Long nude coffin nails with burgundy tips, over a Gold Class Nails towel' },
  butterfly: { src: butterfly, alt: 'Black almond nails with lilac butterfly-wing nail art' },
  orangeFrench: { src: orangeFrench, alt: 'Short almond nails with orange French tips and hand-painted orange slices' },
  christmas: { src: christmas, alt: 'Christmas nail art with Santa, a tree and wrapped presents on red and green nails' },
  leopard: { src: leopard, alt: 'Almond nails with chocolate leopard print and gold detail' },
  whiteFrench: { src: whiteFrench, alt: 'Long almond nails with a classic white French tip' },
  whiteStiletto: { src: whiteStiletto, alt: 'Glossy pink stiletto nails with sharp white French tips' },
  pinkFrench: { src: pinkFrench, alt: 'Natural almond nails with soft pink French tips' },
  festive: { src: festive, alt: 'Red, white and black almond nails with hand-drawn festive details' },
  lilacCartoon: { src: lilacCartoon, alt: 'Lilac shimmer almond nails with a cartoon mouse accent nail on each hand' },
  tealFestive: { src: tealFestive, alt: 'Teal chrome coffin nails with hand-painted festive art' },
  stilettoSatin: { src: stilettoSatin, alt: 'Red and cow print stiletto nail art on black satin' },
} satisfies Record<string, Photo>;

// Gallery page and "The Art of Hands" carousel, in display order.
// To add a photo: put it in src/assets/gallery, import it above, add it to `photos`, then here.
export const gallery: Photo[] = [
  photos.butterfly,
  photos.orangeFrench,
  photos.christmas,
  photos.whiteStiletto,
  photos.lilacCartoon,
  photos.leopard,
  photos.burgundyCoffin,
  photos.pinkFrench,
  photos.tealFestive,
  photos.festive,
  photos.whiteFrench,
  photos.stilettoSatin,
];
