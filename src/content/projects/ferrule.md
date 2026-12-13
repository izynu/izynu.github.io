---
name: Ferrule
tagline: One agent skill that walks interface work through seven passes, with deterministic tools behind the claims.
headline: "Ferrule is the method between the request and the pixels: what the direction is, what the tokens compute to, which states exist, what motion is allowed, and what was actually verified. Colour maths, contrast and shortlists come from a standard-library Python CLI, not from prose."
status: Stable
license: MIT
version: 1.0.0
language: Python
year: "2026"
repo: https://github.com/izynu/Ferrule
docs: https://izynu.github.io/Ferrule/
order: 19
facts:
  - label: Passes
    value: "7"
  - label: Repo checks
    value: "34 passing"
  - label: Trigger recall
    value: "0.92"
  - label: Rule ids
    value: "53"
stack:
  - Agent Skills
  - Python 3.11+
  - OKLCH
  - WCAG 2.2
  - APCA
limits:
  - It is a skill, not a plugin. It ships one method, and the plugin manifest exists only to add two optional commands.
  - Python 3.11 is optional and only needed for the tools. Without it the skill still reads as guidance, but the checks do not run.
  - The audit exits non-zero only for floor and reflex violations, so a clean run means no floor breach, not that the page is good.
  - Some rules are mechanical and flagged by the audit. Others are review rules, and the skill says which is which.
  - It requires an agent that can read repository files.
sources:
  - README.md
  - LICENSE
  - CHANGELOG.md
  - scripts/audit.py
  - evals/trigger.json
features:
  - title: "Seven passes in a fixed order"
    detail: "Direction, composition, colour, type, surface, motion and proof. Depth scales with the task, but the order does not, because each pass closes a mistake the next one cannot repair."
  - title: "Colour maths is implemented"
    detail: "OKLab round-trips exactly, WCAG 2.2 relative luminance matches the published 21:1 for black on white, and APCA returns 111.3. Each is asserted in the audit rather than quoted."
  - title: "Hue-aware chroma"
    detail: "A flat chroma band is not displayable at every hue. The engine clamps against the sRGB boundary and reports where it capped, instead of emitting an unreachable colour."
  - title: "Contrast resolved per element"
    detail: "The contrast tool walks inline styles, class selectors, CSS variables and simple inheritance, composites translucent layers, and lists what it skipped rather than implying full coverage."
  - title: "Tiered findings"
    detail: "Eighteen floor, twenty-five reflex and ten finish rules. A floor violation never ships, a reflex ships only with a written waiver, and a finish is a note."
  - title: "A stated refusal list"
    detail: "No purple gradients standing in for a decision, no pill buttons as default geometry, no emoji as interface icons, no fake reviews or invented counters, no scroll hijacking."
---
## The gap between "make it look good" and a decision

Ask an agent for a good-looking page and you often get the same page back: Inter, a soft gradient, a 12px radius, a shadow somewhere between two Tailwind steps. It is technically correct and aesthetically generic, because three things are missing: a single direction, computed colour, and labelled claims.

Ferrule is a method for supplying those three things. It is one agent skill, a folder an agent reads, that loads on interface work without being called by name. A two-line spacing fix gets a two-minute pass; a system redesign gets the whole method.

## Deterministic where it matters

The parts that can be computed are computed. Ramps, contrast, token values, font shortlists and routing scores come from a standard-library Python CLI. Same input, same output, no model in the loop for arithmetic.

That matters most for colour. A muted grey on a dark card reads as premium until it measures 2.9:1. Ferrule computes the ratio, gates on it, and reports the number rather than an opinion about the number.

## Verification, not assertion

Every rule has an id and a severity. The audit separates rules an automated check can enforce from ones that need a person, and it says which is which. A clean audit therefore means "no floor violation was found", not "this design is good", and the skill is careful not to conflate the two.

## What it refuses

The refusal list is part of the product. Purple gradients standing in for a decision, pill-shaped buttons as the default geometry, emoji as interface icons, fake reviews and counters, scroll hijacking, entrance animations that delay reading, AI stock imagery presented as a product screenshot, and em dashes in interface copy.

The audit flags the mechanical ones. The rest are review rules, and the skill is honest that a passing run does not mean the page is finished.
