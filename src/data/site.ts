export const site = {
  name: 'Zynu',
  handle: 'iZynu',
  role: 'Ethical hacker and management student',
  tagline:
    'Ethical Hacker | Cybersecurity Enthusiast | Creative Problem Solver | Management Student',
  url: 'https://izynu.github.io',
  email: 'zynuhere@gmail.com',
  description:
    'Zynu is an ethical hacker and cybersecurity enthusiast in India who builds open-source tools for research, design and the web, and studies management through a BBA in Entrepreneurship.',
  ogImage: '/og/default.png',
  themeColorDark: '#0b0c0e',
  themeColorLight: '#f4f1ec',
  buildDate: '2026-12-02',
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

/* The brand is the home link, so Home is not repeated in the menu. */
export const primaryNav = [
  { label: 'About', href: '/about/' },
  { label: 'Projects', href: '/projects/' },
  { label: 'Resume', href: '/resume/' },
  { label: 'Entrepreneurship', href: '/entrepreneurship/' },
  { label: 'Writing', href: '/writing/' },
] as const;

