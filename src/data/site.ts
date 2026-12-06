/** Site-wide links and contact details. Update here and every page follows. */
export const site = {
  name: 'Paul Trammell',
  tagline: 'Author · Sailor · Podcaster',
  email: 'paulwtrammell@hotmail.com',
  substack: 'https://paultrammell.substack.com/',
  bookshop: 'https://bookshop.org/shop/PaulTrammell',
  amazonAuthor: 'https://www.amazon.com/Paul-Trammell/e/B07F5M72XB',
  patreon: 'http://patreon.com/paultrammell',
  /** Footer credit for the site's designer. */
  credit: { label: 'Website design and build by Tyler Adams', href: 'https://www.tracmachine.com/' },
  social: {
    youtube: 'https://www.youtube.com/channel/UCmeR3_HToyYxshN9lc3Jq4A',
    instagram: 'https://www.instagram.com/trammell.paul/',
    facebook: 'https://www.facebook.com/paul.w.trammell/',
  },
} as const;

export interface NavItem {
  label: string;
  to: string;
}

export const mainNav: NavItem[] = [
  { label: 'Offshore Sailing', to: '/podcasts/offshore-sailing-and-cruising' },
  { label: 'Dream Chasers', to: '/podcasts/dream-chasers-and-eccentrics' },
  { label: 'Books', to: '/books' },
  { label: 'Newsletter', to: '/#stories' },
  { label: 'Windflower', to: '/windflower' },
  { label: 'Bahamas Fish & Coral', to: '/fish-and-coral-of-the-bahamas' },
  { label: 'Bio', to: '/bio' },
  { label: 'Contact', to: '/#contact' },
];
