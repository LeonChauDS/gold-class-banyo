// Real Google reviews to show on the homepage ("Loved by Banyo locals").
//
// Rules, so the section stays honest (Australian Consumer Law / ACCC):
//  - Copy each review word for word from Google. Don't edit or combine reviews.
//  - Use the name as shown on Google (we shorten surnames to an initial for privacy).
//  - `title` is our own short label for the card, e.g. "The little extras".
//  - Leave the list empty to hide the whole section.

export type Review = {
  name: string;
  rating: 1 | 2 | 3 | 4 | 5;
  title: string;
  text: string;
  date?: string; // e.g. 'December 2026'
};

// Copied from Google on 27 December 2026. All 5 stars.
export const reviews: Review[] = [
  {
    name: 'Aunty Beavs',
    rating: 5,
    title: 'Best pedicure ever',
    text: "The team are lovely. The place is super clean and fresh. I had a pedicure and it's the best one I've ever had. The leg and foot scrub massage was so relaxing. The paint job is so well done with care. The complimentary Pinacolada was yummy. Perfect for today's weather. I will be back on a regular basis. Hands will be the next appointment. Thank you all.",
    date: 'December 2026',
  },
  {
    name: 'Chloe L.',
    rating: 5,
    title: 'Attention to detail',
    text: 'Absolutely loved my experience here! The girls were so lovely and welcoming, and the attention to detail was amazing. They were incredibly careful and took their time to make sure my nails were perfect. Such a beautiful salon with great vibes, and even offered a complimentary drink which was such a nice touch! Highly recommend to anyone looking for a quality nail salon 💅🏼✨',
    date: 'November 2026',
  },
  {
    name: 'Annabelle C.',
    rating: 5,
    title: 'The perfect colour',
    text: 'The service here was great! They took the time to help me figure out what colour I was happy with, even trying multiple until I was sure. Very relaxing, spa pedicure with massage chairs, choice of beverage on arrival, and very quick service in general. Would recommend!',
    date: 'November 2026',
  },
  {
    name: 'Tash xo',
    rating: 5,
    title: 'Our regular spot',
    text: 'Mum & I have been here a couple times now for a spa pedicure, service is excellent, the massage chair is great and drink selection is 10/10. Mum also got her acrylics infilled after our pedicures at our most recent visit - Chloe did such an incredible job with her Halloween set 😻',
    date: 'October 2026',
  },
  {
    name: 'Andrea T.',
    rating: 5,
    title: 'A gold class experience',
    text: 'What I asked for and what I received absolutely happy with my experience I highly recommend Chloe such a gold class experience x',
    date: 'December 2026',
  },
  {
    name: 'Sheri',
    rating: 5,
    title: 'Happy to try new ideas',
    text: 'Great experience with this team and new biz in the neighbourhood. Beautiful designs and always happy to give ideas a go!',
    date: 'December 2026',
  },
];
