const envSiteUrl = import.meta.env.PUBLIC_SITE_URL || 'https://pann.my.id';
const envWeb3FormsKey = import.meta.env.PUBLIC_WEB3FORMS_ACCESS_KEY || '';
const envShowPlaceholders = import.meta.env.PUBLIC_SHOW_PLACEHOLDER_REVIEWS;

export const SITE_CONFIG = {
  name: 'Cuking Studio',
  shortName: 'CUKING',
  tagline: 'Design with intention. Built for experience.',
  established: '2026',
  siteUrl: envSiteUrl.replace(/\/$/, ''),
  description:
    'Cuking Studio is an independent UI/UX design practice specializing in application design, website design, interactive prototyping, and design-system handoff.',
  scopeNote:
    'Independent UI/UX design practice — delivering interface architecture, interactive prototypes, and production-ready design systems.',
  email: 'contact@pann.my.id',
  web3FormsAccessKey: envWeb3FormsKey,
  showPlaceholderReviews:
    envShowPlaceholders === undefined ? true : envShowPlaceholders !== 'false',
  navigation: [
    { label: 'Home', href: '#top', pageHref: '/#top' },
    { label: 'Services', href: '#services', pageHref: '/#services' },
    { label: 'Work', href: '#work', pageHref: '/#work' },
    { label: 'Reviews', href: '#reviews', pageHref: '/#reviews' },
    { label: 'Contact', href: '#contact', pageHref: '/#contact' },
  ],
  socials: [
    {
      id: 'dribbble',
      label: 'Dribbble',
      href: null,
    },
    {
      id: 'instagram',
      label: 'Instagram',
      href: null,
    },
  ],
};
