---
name: Ochrelle
tagline: Twenty-eight agent skills for interface art direction, with one skill that decides which style a product needs.
headline: A master routing skill and twenty-seven style specialists, written as plain Markdown, that give a coding agent a design direction and the craft rules to execute it without breaking accessibility.
status: Stable
license: MIT
version: 2.0.0
language: Markdown
year: "2026"
repo: https://github.com/izynu/ochrelle
docs: https://izynu.github.io/ochrelle/
order: 2
facts:
  - label: Skills shipped
    value: "28"
  - label: Style specialists
    value: "27"
  - label: Unit tests passing
    value: "29"
  - label: Repository checks
    value: "9/9"
stack:
  - Agent Skills format
  - Markdown
  - Python validators
  - Next.js
  - CSS
limits:
  - The skills carry contrast, focus and motion guidance but do not replace running a real accessibility audit on the output.
  - It is a library of written guidance, not a component framework. There is no runtime library to import.
  - A skill improves the odds of a coherent interface; it does not guarantee one, and the master skill includes an anti-generic review step for exactly that reason.
sources:
  - README.md
  - LICENSE
  - CHANGELOG.md
  - skills/ochrelle-design-master/SKILL.md
  - scripts/validate_skills.py
features:
  - title: \"A master routing skill\"
    detail: "ochrelle-design-master interviews the product context, compares candidate visual directions, picks one, and delegates to exactly one specialist, so the choice of style is made deliberately rather than defaulted."
  - title: \"Twenty-seven style specialists\"
    detail: "Named styles from minimalism and brutalism to neumorphism, glassmorphism, bento grids and futuristic heads-up displays, each carrying the craft rules that make it work and the traps that make it fail."
  - title: \"Progressive disclosure by format\"
    detail: "Each skill is a SKILL.md with YAML frontmatter plus reference files. An agent reads the description to decide relevance and loads references only when needed, so a session pays for the guidance it uses."
  - title: \"Validators and a test suite in CI\"
    detail: "Two standard-library Python validators and a unittest suite check frontmatter rules, that every referenced file exists, that no placeholder text remains, and that every specialist ships its style guide."
  - title: \"A dependency-free installer\"
    detail: "A copy script installs everything, one named skill, or writes straight into a Claude Code skills directory, and only ever writes to the destination you give it."
  - title: \"A side-by-side showcase\"
    detail: "A page renders the same card component in ten specialist styles, which is the fastest way to see whether the guidance produces genuinely different work or the same page ten times."
---
## The problem with asking for a good-looking interface

Ask a coding agent to make something look good and you get the same page back: a centred card, a soft gradient, a twelve-pixel radius, Inter, and a standard shadow. The output is technically fine and aesthetically anonymous, because three things were never supplied. The agent was not asked to choose a direction and commit to it. It has no per-style craft knowledge, so it averages every style into one. And nothing told it where expressiveness turns into an accessibility failure.

Ochrelle packages those three things as Agent Skills. The agent keeps its own ability to write code; the skills supply the judgement it was missing.

## One router, twenty-seven specialists

The ecosystem has a deliberate shape. `ochrelle-design-master` interviews the product context, compares candidate directions, picks one, and then hands off to exactly one specialist. The specialists cover named styles: minimalism, brutalism, neumorphism, glassmorphism, skeuomorphism, bento grids, editorial layouts, futuristic heads-up displays, and the rest of the set.

Each skill follows the same format. A `SKILL.md` with YAML frontmatter gives the agent a name and a description, which is what the agent reads first to decide whether the skill is relevant. Reference files are loaded only when needed, so a session pays for the guidance it actually uses rather than the whole library.

The specialists share a reference structure: a style guide, implementation examples, and a quality checklist. The master skill adds references for design routing, design tokens and accessibility, so the handoff carries shared foundations as well as a chosen style.

## What keeps it honest

Twenty-eight Markdown skills are easy to let rot. Two standard-library Python validators and a unittest suite run in CI on every push and pull request. They check frontmatter rules, that every reference file a skill points at exists, that no placeholder text has been left in, and that every specialist ships its style guide. The validator output is available as JSON for tooling.

Installation is a copy script with no dependencies. It can install everything, install a single named skill, or write straight into a Claude Code skills directory. It only ever writes to the destination you give it.

## What ships besides the skills

A dependency-free showcase page renders the same card component in ten of the specialist styles side by side, which is the fastest way to see whether the guidance produces genuinely different work or the same page ten times. The project site is a static Next.js export with no server runtime, deployed to GitHub Pages on every push, and the repository carries the citation metadata a reference project should.

The version is 2.0.0, the licence is MIT, and the whole library is plain text you can read, copy and audit in an afternoon.
