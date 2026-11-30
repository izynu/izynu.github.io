export const site = {
  name: 'Zynu',
  handle: 'iZynu',
  role: 'Developer and BBA Entrepreneurship student',
  url: 'https://izynu.github.io',
  description:
    'Zynu builds open-source tools for research, design and the web, and studies business through a BBA in Entrepreneurship.',
  ogImage: '/og/default.png',
  themeColorDark: '#0b0c0e',
  themeColorLight: '#f4f1ec',
  buildDate: '2026-11-30',
} as const;

export type SocialLink = {
  name: string;
  handle: string;
  href: string;
  icon: 'github' | 'reddit' | 'linkedin' | 'youtube' | 'x' | 'facebook';
};

export const socials: SocialLink[] = [
  { name: 'GitHub', handle: 'izynu', href: 'https://github.com/izynu', icon: 'github' },
  { name: 'LinkedIn', handle: 'in/zynu', href: 'https://www.linkedin.com/in/zynu/', icon: 'linkedin' },
  { name: 'X', handle: '@iZynu_', href: 'https://x.com/iZynu_', icon: 'x' },
  { name: 'Reddit', handle: 'u/izynu', href: 'https://www.reddit.com/user/izynu/', icon: 'reddit' },
  { name: 'YouTube', handle: '@izynu', href: 'https://www.youtube.com/@izynu', icon: 'youtube' },
  { name: 'Facebook', handle: 'iZynu', href: 'https://www.facebook.com/iZynu', icon: 'facebook' },
];

export const primaryNav = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about/' },
  { label: 'Projects', href: '/projects/' },
  { label: 'Entrepreneurship', href: '/entrepreneurship/' },
  { label: 'Writing', href: '/writing/' },
] as const;
