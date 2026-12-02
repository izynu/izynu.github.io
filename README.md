# Zynu

Source for [izynu.github.io](https://izynu.github.io), the personal site of Zynu: an ethical hacker and cybersecurity enthusiast who builds open-source security, research and data tools, and studies management through a BBA in Entrepreneurship.

## What is here

A static site built with Astro. It documents 14 public repositories, the projects behind them, a print-ready resume, and the business course that runs alongside the work. There is no blog engine, no CMS and no server: every page is generated at build time.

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
  pages/            routes, including projects/[slug], writing/[slug] and resume
public/
  shots/            screenshots of each project, captured from the live sites
  og/               Open Graph images, one per page and per project
  favicon.svg       the mark, also exported to ico and apple-touch-icon
```

## The rules this site follows

- Facts come from the repository. Counts, versions, licences and limits on a project page were read from that repository's README, manifest or changelog. The resume repeats only those facts.
- Limits are stated. Where a project cannot do something, its page says so next to the part that works.
- No invented figures. There are no visitor counters, download counts, testimonials or customer numbers, because none could be verified from a public record. `new Date()` is used only for the footer year, so a build stays reproducible.
- No tracking. No analytics, no cookies, no third-party scripts, no external fonts. The only browser storage is the theme preference.
- Accessibility is a requirement. The site targets WCAG 2.2 AA, honours reduced motion, and every page and theme combination is checked for contrast before release.

## The projects page

The projects page is a single-view selector rather than one long scroll. A fieldset of radio buttons labelled "In this page" swaps which group is shown; only the chosen group is in the document flow. The URL hash (`/projects/#security`) selects a group directly, and the control works with the keyboard.

## The resume

`/resume/` is a normal page with a print stylesheet. "Download PDF" opens the browser print dialog, which produces a two-page A4 document with the site chrome removed and the palette forced to black on white. Its facts are the same ones the project pages cite.

## Design

Dark liquid glass is the default, with a light theme available from the navigation. The palette is warm black glass with ochre and teal light, four self-hosted variable typefaces (Fraunces, Newsreader, Inter, JetBrains Mono), and a fixed ambient light field behind the content that the translucent surfaces refract. Reading text sits on quieter surfaces than the chrome.

Two traps in this stack are worth knowing. A standard/prefixed property pair written prefixed-first can be minified down to the prefixed form alone, so `backdrop-filter` is written standard-first and verified in `dist/_astro/*.css`. And the client router swaps page regions without re-running page scripts, so every script re-initialises on `astro:page-load` and `astro:after-swap`, with the first event ignored.

## Licence

Written content is licensed CC BY 4.0. The source code in this repository is available for reference; project code lives in its own repository under its own licence.
