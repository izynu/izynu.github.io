# Zynu

Source for [izynu.github.io](https://izynu.github.io), the personal site of Zynu: a developer and BBA Entrepreneurship student who builds open-source tools for research, design and the web.

## What is here

A static site built with Astro. It documents 13 public repositories, the projects behind them, and the business course that runs alongside the development work. There is no blog engine, no CMS and no server: every page is generated at build time.

## Running it

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # writes dist/
npm run preview  # serve dist/ locally
npm run check    # astro check + type checking
```

Node 22 or newer.

## How it is organised

```
src/
  content/
    projects/       one markdown file per project, with verified frontmatter
    writing/        essays, one markdown file each
  data/
    projects.ts     the project registry used by listings and cards
    site.ts         site metadata, social links, navigation
  components/       Header, Footer, ProjectCard, Icon, SEO, theme and nav scripts
  layouts/          Base (document shell) and Layout (page chrome)
  styles/           tokens, fonts, base, components, motion, in that order
  pages/            routes, including projects/[slug] and writing/[slug]
public/
  shots/            screenshots of each project, captured from the live sites
  og/               Open Graph images, one per page and per project
  favicon.svg       the mark, also exported to ico and apple-touch-icon
```

## The rules this site follows

- Facts come from the repository. Counts, versions, licences and limits on a project page were read from that repository's README, manifest or changelog.
- Limits are stated. Where a project cannot do something, its page says so next to the part that works.
- No invented figures. There are no visitor counters, download counts, testimonials or customer numbers, because none could be verified from a public record.
- No tracking. No analytics, no cookies, no third-party scripts, no external fonts. The only browser storage is the theme preference.
- Accessibility is a requirement. The site targets WCAG 2.2 AA, honours reduced motion, and every page and theme combination is checked for contrast before release.

## Design

Dark liquid glass is the default, with a light theme available from the navigation. The palette is warm black glass with ochre and teal light, four self-hosted variable typefaces (Fraunces, Newsreader, Inter, JetBrains Mono), and a fixed ambient light field behind the content that the translucent surfaces refract. Reading text sits on quieter surfaces than the chrome.

## Licence

Written content is licensed CC BY 4.0. The source code in this repository is available for reference; project code lives in its own repository under its own licence.
