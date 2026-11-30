---
name: Arvona
tagline: A hand-checked index of free and open resources, where every entry was opened and dated first.
headline: A static directory of 174 legally free resources across 14 sections, with a schema-validated catalog, in-browser search and local bookmarks, and no ads or trackers anywhere on the site.
status: Stable
license: MIT
version: 1.0.0
language: TypeScript
year: "2026"
repo: https://github.com/izynu/arvona
docs: https://izynu.github.io/arvona/
demo: https://izynu.github.io/arvona/
order: 8
facts:
  - label: Resources listed
    value: "174"
  - label: Sections
    value: "14"
  - label: Labelled free
    value: "147"
  - label: Labelled freemium
    value: "26"
stack:
  - TypeScript
  - Next.js 16
  - React
  - Tailwind CSS
  - Zod
  - Zustand
limits:
  - The no-ads and no-trackers design applies to Arvona. External sites keep their own privacy policies and data practices once you follow a link.
  - The catalog is closed by design. It lists a smaller set that was opened and reviewed, not everything that exists.
  - Verification dates are recorded per entry, but a resource can change after it was checked.
sources:
  - README.md
  - LICENSE
  - CHANGELOG.md
  - scripts/validate-resources.ts
  - src/data/resources.ts
  - next.config.ts
features:
  - title: \"A typed catalog of 174 entries\"
    detail: "Four data files hold every resource with a category, a subcategory, a pricing label and a verification date, and the same data is exported as a public JSON file for anyone to build on."
  - title: \"A schema validator in CI\"
    detail: "The validator enforces https-only URLs, description and tag lengths, unique identifiers and URLs, exact subcategory membership and a verification date floor, so the catalog cannot drift into unsourced entries."
  - title: \"Search that makes no request\"
    detail: "Search, filter and sort run in the browser against the in-memory array, so every keystroke is answered locally and nothing you type reaches a server."
  - title: \"Bookmarks that stay on the device\"
    detail: "Bookmarks and your recent views persist in local storage through a guarded store that discards malformed saved data, with a clear-all confirmation."
  - title: \"Static export with hash routing\"
    detail: "The site builds to fully static files and routes through URL hashes, which is what lets one export serve every view on GitHub Pages with no server rewrites."
  - title: \"Reporting with no backend\"
    detail: "Flagging a resource builds a prefilled GitHub issue from its own data, so a correction is one click away without a form to submit to."
---
## A smaller list, checked by hand

Searching for free software, study material or creative tools means wading through collections that mix legitimate resources with piracy, paywall workarounds and pages built around advertising. Arvona takes the other approach: a deliberately smaller catalog, grouped into fourteen sections, where each entry is a resource a person opened, reviewed and dated before it went in.

The guiding rule is simple. If it is not legally free in a way I could confirm, it is not listed. The site itself carries no advertising and no trackers, and its data is published under CC0 so anyone can reuse it.

## The catalog is typed and gated

The whole catalog lives in four TypeScript data files under `src/data` and is aggregated into one array. Every entry carries a category, a subcategory, a pricing label and a verification date, and a script exports the same data as a public JSON file for anyone who wants to build on it.

A validator runs before every build and in CI. It enforces a schema: https-only URLs, descriptions between forty and two hundred and forty characters, three to eight tags, unique identifiers and URLs, exact subcategory membership, and a verification date that cannot be older than a fixed floor. The catalog cannot quietly drift into unsourced or broken entries.

## Search that runs where you are

The site is a single page built with Next.js and exported as fully static files. Search, filtering and sorting run in the browser against the in-memory array, so typing a query makes no network request. You can filter by pricing, platform and open-source status, sort the results, and bookmark a resource, which is persisted locally along with your twelve most recent views.

Routing uses URL hashes rather than server rewrites, which is what lets a single static export serve every view on GitHub Pages without a server to fall back on. Reporting a broken or mislabelled link builds a prefilled GitHub issue from the resource's own data, so it needs no backend at all.

## Where the data ends

Arvona can promise its own conduct: no ads, no trackers, no uploads of anything you type. It cannot promise anything about the sites it links to, and the README says so plainly. That is the right boundary for a directory. The site's value is the review that happened before the link, not a claim about what waits at the other end.
