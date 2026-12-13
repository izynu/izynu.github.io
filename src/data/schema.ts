import { site } from './site';

export const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${site.url}/#person`,
  name: site.name,
  alternateName: site.handle,
  url: site.url,
  email: `mailto:${site.email}`,
  jobTitle: 'Ethical Hacker',
  description: site.description,
  knowsAbout: [
    'Ethical hacking',
    'Cybersecurity',
    'Security reconnaissance',
    'Vulnerability assessment',
    'Software development',
    'Open-source software',
    'Artificial intelligence agents',
    'Web accessibility',
    'Design systems',
    'Entrepreneurship',
    'Management',
  ],
  sameAs: [
    'https://github.com/izynu',
    'https://www.linkedin.com/in/zynu/',
    'https://x.com/iZynu_',
    'https://www.reddit.com/user/izynu/',
    'https://www.youtube.com/@izynu',
    'https://www.facebook.com/iZynu',
  ],
};

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: site.name,
  alternateName: site.handle,
  url: `${site.url}/`,
};
