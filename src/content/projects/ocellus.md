---
name: Ocellus
tagline: A website reconnaissance console with thirty-four checks that run entirely in the browser.
headline: Type a hostname and thirty-four checks read its DNS, certificates, headers, mail policy and public reputation, each result showing the value it measured and the source that returned it.
status: Active
license: MIT
version: 1.3.0
language: TypeScript
year: "2026"
repo: https://github.com/izynu/ocellus
docs: https://izynu.github.io/ocellus/
demo: https://izynu.github.io/ocellus/scan/
order: 3
facts:
  - label: Checks per scan
    value: "34"
  - label: Check groups
    value: "12"
  - label: Catalogued sources
    value: "120"
  - label: Dork templates
    value: "82"
stack:
  - TypeScript
  - React
  - Next.js
  - Tailwind CSS
  - Static export
limits:
  - It does not render the page. There is no layout engine and no script execution, so it cannot compute contrast ratios, measure Core Web Vitals, or see what a page does after load.
  - It does not test for exploits. A finding describes a configuration or a missing control, not a working attack.
  - It does not log in, submit forms or crawl. One document is fetched, not a site.
  - "It runs no active scanning: no port scan, no fuzzing, no brute force. The port list comes from a third-party index that observed the address at an earlier time."
  - It does not run the dorks it generates. It fills the template and hands the query to your own browser.
  - The VirusTotal check cannot return a verdict from a browser because that API sends no cross-origin header, so it reports unavailable rather than a pass.
sources:
  - README.md
  - LICENSE
  - package.json
  - src/lib/checks/index.ts
  - src/lib/scan/score.ts
  - src/lib/recon/sources.ts
  - src/lib/net/client.ts
features:
  - title: \"A fixed registry of thirty-four checks\"
    detail: "Checks are grouped into transport, DNS, headers, email, infrastructure, recon, privacy, content, performance, SEO, threat and UX, and results stream in as each source answers rather than behind a spinner."
  - title: \"Provenance on every result\"
    detail: "Each result carries the source string of the endpoint that returned it, so the value and its origin are visible together and nothing is presented as if it appeared from nowhere."
  - title: \"Unavailable is a third state\"
    detail: "A check that cannot run is marked unavailable, dropped from the score's denominator, and shown with its reason. It is never counted as a pass, which is what makes the grade mean something."
  - title: \"Published scoring, no curve\"
    detail: "Statuses map to fixed weight fractions and the weighted mean is graded on fixed bands. The rules are in the source, with no per-site adjustment and no hidden bonus."
  - title: \"A catalogue of access barriers\"
    detail: "One hundred and twenty sources are recorded with the specific reason each can or cannot be called from a page, from cross-origin open to paid plan, and a row is only marked reachable once a check queried it."
  - title: \"Exports that never leave the browser\"
    detail: "Reports print to PDF through a dedicated layout or download as JSON carrying the schema version, every result, every finding and the sources that answered, with no upload at any point."
---
## A scanner with no server

Most site scanners fall into one of two shapes. Either you install a toolchain and run it yourself, or you hand a hostname to a hosted service and get back a number you cannot interrogate. Ocellus is a third option: a static site, served from GitHub Pages, that does its measurement from inside your own browser.

You type a hostname. Thirty-four checks run against public, cross-origin-readable sources and report what came back. There is no backend, no account, no API key, and no database holding your queries.

## Progressive by construction

Each check lives in its own module and calls a public endpoint through one shared fetch layer. That layer applies timeouts, an optional retry, a URL-keyed cache and a concurrency limit, and it returns a tagged result rather than throwing. The runner executes the registry in two waves with a per-check ceiling and turns a throwing check into an explicit unavailable.

That distinction is the heart of the project. A check that could not run is not a pass, and it is not a fail. It is unavailable, it is dropped from the score's denominator, and it still appears in the report with the reason it failed. The scoring rules are published in the source: pass counts as the full weight, info 0.85, warn 0.55, fail 0.10, and the weighted mean is graded on fixed bands, with no curve and no per-site adjustment.

## Built from the outside, with the method exposed

The checks are grouped into transport, DNS, headers, email, infrastructure, recon, privacy, content, performance, SEO, threat and UX. Alongside the scan, three more tools share the same honest posture:

- A URL and file scanner reads one object and reports what it found.
- A port view reports ports observed by a public index, prints the equivalent `nmap` commands, and does not run them.
- A dork generator fills one of 82 templates for the target and opens it in your browser. Ocellus never issues the query itself.

A catalogue of 120 sources records why each one can or cannot be used from a page: 31 are cross-origin open, 38 need an API key, 34 are web-only, 12 need a raw socket, 3 are reader-proxied and 2 need a paid plan. A row is only marked reachable when a check actually queried it from the browser.

## Keys stay with you, and exports stay local

Four keyed providers accept a visitor-supplied key. The key is stored in local storage under its own prefix, sent only to its own service, and never written into a report, an export or a URL. Reports export two ways, both in the browser with no upload: a print layout for PDF, and a JSON download carrying the report schema version, every check result, every finding and the sources that answered.

## What it is not

Ocellus reports what public sources say about one hostname at one moment. It does not decide whether a site is secure, and it says so in its own README. It has no layout engine, so it cannot see the rendered page, and it performs no active testing of any kind. Those limits are listed next to the features, not buried at the bottom, because a scanner that overstates what it checked is worse than no scanner.
