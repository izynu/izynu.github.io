---
name: Weftline
tagline: A five-pass method for interface work, packaged as a skill an agent can install.
headline: An installable skill that walks a coding agent through understanding a task, planning it at the right depth, building it, finishing it and proving it, with a validator that checks the package has not broken.
status: Early
license: MIT
version: 0.1.0
language: TypeScript
year: "2026"
repo: https://github.com/izynu/Weftline
docs: https://izynu.github.io/Weftline/
order: 7
facts:
  - label: Method passes
    value: "5"
  - label: Depth tiers
    value: "4"
  - label: Prohibition rules
    value: "6"
  - label: Skill version
    value: "0.1.0"
stack:
  - Agent Skills format
  - TypeScript
  - Next.js 16
  - Tailwind CSS 4
  - Python validator
limits:
  - "The compatibility reference labels environment-specific installation as unverified: the maintainers have not run end-to-end installs inside VS Code, Copilot, Codex, Claude-based tools or Manus."
  - Cloning the repository installs nothing. A person or a tool must copy the skill directory where the agent scans, then reload the skill list.
  - The skill guides behaviour through instructions. It cannot force an agent without file or shell access to run the validator.
  - The bundled validator uses a minimal frontmatter parser and cannot check external URLs or anything outside the repository.
sources:
  - README.md
  - LICENSE
  - SKILL.md
  - examples/anti-patterns.md
  - scripts/validate_skill.py
  - CHANGELOG.md
features:
  - title: \"Five passes in a fixed order\"
    detail: "Unpick the real task, Warp the plan, Weave the implementation, Finish the states and edges, then Proof in a real browser. The order never changes and only the depth does."
  - title: \"Four depth tiers\"
    detail: "Patch runs little beyond verification, Page composes from established patterns, System sets patterns others follow, and Motion is for work where animation is the stated requirement."
  - title: \"A motion ladder\"
    detail: "Animation technology is chosen in a stated order, from CSS transitions to the Web Animations API to a library only when its capabilities justify the dependency, and every animation respects reduced motion."
  - title: \"Prohibition rules with worked refusals\"
    detail: "Fabricated testimonials, invented metrics, emoji as icons, decorative gradients and fake progress are forbidden, each paired with the request that triggers it and the shape of the refusal."
  - title: \"A validator that checks the package\"
    detail: "A standard-library script checks structure, frontmatter against the specification, internal links, cross-document consistency, secret patterns and editorial rules, and runs on every push."
  - title: \"A site that ships the skill\"
    detail: "A static Next.js application presents the method and serves the validated skill as a download, published to GitHub Pages on every push."
---
## A method, not an output

Coding agents can already produce interface code. What they often lack is a discipline: a way to decide what should exist, how much architecture a task honestly deserves, and how to tell work that was verified from work that was merely claimed. Weftline supplies that discipline as a portable skill, so it travels with the agent rather than being baked into one tool.

The skill is a directory with a `SKILL.md` entry point, references, worked examples and a validation script. An agent that scans its skills directory finds it the same way it finds any other.

## Five passes, one fixed order

Every task moves through the same sequence.

**Unpick** asks what is actually being asked, and what already exists in the codebase that answers it. **Warp** decides how much planning the task deserves. **Weave** is the implementation itself. **Finish** is the pass most agents skip: the states, the edges, the motion, the behaviour under real use. **Proof** is verification in a real browser, which the method treats as the only acceptable evidence that something works.

## Depth set by the task

The Warp pass assigns one of four tiers. A **Patch** is an isolated fix inside existing structure and runs little more than the verification pass. A **Page** is a full view composed from established patterns. A **System** is multi-component work that sets patterns other code will follow. **Motion** is work where animation is the stated requirement, and it follows an explicit ladder: CSS transitions for state, the Web Animations API when the state change needs sequencing, and a purpose-chosen library only when its capabilities justify the dependency. Every animation must respect reduced-motion preferences.

The tier is what keeps a one-line fix from turning into an architecture review, and keeps a real system from being shipped as a patch.

## Refusals written down

The skill lists things the agent must never do: fabricate testimonials, invent metrics, use emoji as interface icons, add decorative gradients, fake progress indicators, and dress up a claim as a measurement. A companion examples file pairs each prohibition with the request that triggers it and the shape of the refusal. A rule that is only a preference in a prompt is a rule a model can talk itself out of; a rule with a worked example and a validator is harder to drop.

## Proof that the package holds

`scripts/validate_skill.py` uses only the Python standard library and runs in CI on every push and pull request. It checks the package structure, the frontmatter against the published specification, internal links, cross-document consistency, obvious secret patterns and editorial rules including no em dashes and no emoji. If the skill is copied somewhere and goes stale, this is what notices.

The project site is a Next.js 16 application that presents the method and serves the validated skill as a download, built as a fully static export and published to GitHub Pages.
