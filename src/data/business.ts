// One place for the salon's details. Change a value here and every page updates.
// Anything still marked TBC is caught by `npm run test:launch`, which must pass
// before a release into `main`.

export const business = {
  name: 'Gold Class Nails Banyo',
  shortName: 'Gold Class Banyo',
  tagline: 'A boutique nail salon bringing Gold Class craft and care to Banyo, Brisbane.',
  url: 'https://goldclassnailsbanyo.com.au',

  address: {
    street: 'Shop T3, Banyo Retail Centre, 221 Tufnell Road',
    suburb: 'Banyo',
    state: 'QLD',
    postcode: '4014',
  },
  // Shown on the page as written; `phoneE164` is used for tap-to-call links.
  phoneDisplay: '0494 784 341',
  phoneE164: '+61494784341',
  // Not listed on Google or the head office page: confirm before launch.
  email: 'banyo@goldclassnails.com.au',

  // Regular hours, as on Google and goldclassnails.com.au/banyo.
  hours: [
    { days: 'Mon – Wed', short: 'Mon – Wed', time: '9:30am – 6:00pm', shortTime: '9:30am – 6:00pm', schema: 'Mo-We 09:30-18:00' },
    { days: 'Thursday', short: 'Thu', time: '9:30am – 7:30pm', shortTime: '9:30am – 7:30pm', schema: 'Th 09:30-19:30' },
    { days: 'Friday', short: 'Fri', time: '9:30am – 6:00pm', shortTime: '9:30am – 6:00pm', schema: 'Fr 09:30-18:00' },
    { days: 'Saturday', short: 'Sat', time: '9:00am – 5:00pm', shortTime: '9:00am – 5:00pm', schema: 'Sa 09:00-17:00' },
    { days: 'Sunday', short: 'Sun', time: '10:00am – 4:00pm', shortTime: '10:00am – 4:00pm', schema: 'Su 10:00-16:00' },
  ],

  // Google Maps embed (no API key needed). Replace with Share > Embed a map if you prefer.
  mapEmbedUrl:
    'https://www.google.com/maps?q=Gold+Class+Nails+Banyo,+221+Tufnell+Rd,+Banyo+QLD+4014&z=16&output=embed',

  // Square Appointments: Dashboard > Appointments > Online Booking > Channels >
  // Add your booking flow to an existing site > Get embed code.
  // Paste only the URL inside src="..." of the <script> tag Square gives you.
  squareBookingScriptUrl: 'https://square.site/appointments/buyer/widget/2soufnz61kwqp9/LE95CP977WX2A.js',
  // Your Square online booking site link, used as a fallback under the widget.
  squareBookingSiteUrl: 'https://app.squareup.com/appointments/book/2soufnz61kwqp9/LE95CP977WX2A/start',

  // Google Business Profile. The rating and review count are deliberately not shown on the
  // site, so there is nothing to update by hand: the Google map shows the live figures.
  google: {
    placeId: 'ChIJ71Ny3NHjk2sRJnIU4yOjceA',
  },

  // Square eGift Card order page: Square Dashboard > Gift Cards > eGift Cards > copy the
  // order page link. Leave empty to hide every "Gift vouchers" button.
  giftCardUrl: 'https://app.squareup.com/gift/MLJGWVKSECBAE/order',

  social: {
    instagram: 'https://www.instagram.com/goldclassnailsbanyo',
    facebook: 'https://www.facebook.com/goldclassnailsbanyo',
    tiktok: '',
  },
} as const;

// Opens directions to the salon in Google Maps (the app on phones).
export const directionsUrl =
  'https://www.google.com/maps/dir/?api=1&destination=' +
  encodeURIComponent('Gold Class Nails Banyo, 221 Tufnell Road, Banyo QLD 4014') +
  `&destination_place_id=${business.google.placeId}`;

export const bookHref = '/book/';

// Phone text with non-breaking spaces, so the number never wraps across lines.
export const phoneText = business.phoneDisplay.replace(/ /g, '\u00a0');
