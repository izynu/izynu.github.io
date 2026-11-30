---
name: ZyRompts
tagline: One definition of how an agent should work, rendered to five coding agents and gated by code.
headline: A modular multi-agent workflow framework that classifies a request into a workflow tier, decides policy in Python rather than prompt text, and generates byte-reproducible configuration for five agent platforms.
status: Early
license: MIT
version: 0.1.0
language: Python
year: "2026"
repo: https://github.com/izynu/ZyRompts
docs: https://izynu.github.io/ZyRompts/
order: 11
facts:
  - label: Agent platforms
    value: "5"
  - label: Workflow phases
    value: "13"
  - label: Eval suites
    value: "4"
  - label: Third-party dependencies
    value: "0"
stack:
  - Python 3.9+
  - JSON rule registry
  - HTML
  - Eval harness
limits:
  - The data files live in the repository rather than the installed package, so a non-editable install needs a path pointing at a checkout.
  - The classifier reduces the attack surface but does not eliminate the class. The injection floor is described as a seatbelt, not a guarantee.
  - A rule with a typo is skipped with a note rather than raising, so a mistyped rule matches nothing.
  - Hook-based enforcement is on Claude Code. The other four platforms receive the skill library without the hook engine.
sources:
  - README.md
  - LICENSE
  - core/pyproject.toml
  - docs/architecture.md
  - docs/security-model.md
  - CHANGELOG.md
features:
  - title: \"Request classification into a tier\"
    detail: "A request is assigned an intent, a complexity and one of four workflow tiers. The tier is a floor that evidence can raise and nothing lowers, so a terse but wide request cannot be treated as small."
  - title: \"Policy decided in code\"
    detail: "A hard-deny table catches destructive commands at the most permissive autonomy level, protected paths are checked after normalisation, and untrusted content is capped at a lower band."
  - title: \"Hook behaviour as data\"
    detail: "Each nudge is a JSON rule validated against a capability matrix, and handlers resolve from a fixed dictionary with no dynamic import, so a bad rule costs a turn nothing and adding one needs no Python."
  - title: \"A gated thirteen-phase lifecycle\"
    detail: "Each phase has a gate and a block records where to resume rather than jumping ahead, which is how the framework guarantees an agent never reviews its own output."
  - title: \"Five platforms from one source\"
    detail: "Pure-function adapters render the canonical skills into Claude Code, Gemini, Copilot, Codex and OpenCode, and CI fails on drift, so the trees cannot be maintained by hand."
  - title: \"Four eval suites\"
    detail: "Classification, injection, policy and prompt quality are measured as JSONL suites, so a change that improves one and regresses another is visible rather than arguable."
---
## A model can be argued out of an instruction

The premise of ZyRompts is narrow and testable: a language model can be talked out of an instruction, but it cannot be talked out of a Python conditional. So every rule that has to hold is written as code the engine evaluates, and prompt text is reserved for guidance.

That principle shapes the whole framework. It also solves a practical problem. A set of procedures for a coding agent has to exist for several platforms at once, and keeping five copies by hand guarantees that four of them drift.

## One source, five renderings

ZyRompts holds a canonical set of skill definitions, then renders them into the configuration each platform expects: Claude Code, Gemini, Copilot, Codex and OpenCode. The adapters are pure functions from skill metadata to a map of path to content, so a build is byte-reproducible and continuous integration fails when a tree drifts from the source. Nothing is maintained five times.

## Classification, then policy, then workflow

When a request arrives, the classifier assigns it an intent, a complexity and one of four workflow tiers, from a direct answer up to a full plan. The tier is a floor: evidence can raise it and nothing lowers it, so a terse request that turns out to be large cannot be treated as small.

Policy is evaluated before anything runs. A hard-deny table catches destructive commands even at the most permissive autonomy level, protected paths are checked after normalisation, and untrusted content is capped at a lower autonomy band. The decision is one of allow, ask or deny, returned from code.

The lifecycle itself is a thirteen-phase chain from intake to done, each phase with a gate. A block records where to resume rather than jumping ahead, which is how the framework guarantees that an agent never reviews its own work.

## Hooks as data, evals as specification

Each nudge is a JSON file describing an event, a pattern and an action. The dispatcher validates the rule, resolves its handler from a fixed dictionary with no dynamic import, and exits cleanly on every path including unreadable input, so a bad rule costs a turn nothing. Adding behaviour is a file, not a patch.

Four evaluation suites in JSONL measure classification, injection resistance, policy decisions and prompt quality. A change that improves one suite and regresses another is visible rather than arguable, which is the difference between a framework with a claim and a framework with a test.

## What it does not defend

The security document is candid. The classifier shrinks the attack surface but does not remove the class of attack, and the injection floor is a seatbelt. Only Claude Code gets the hook engine; the other platforms get the library. Those are real limits, written down in the repository rather than discovered by a user.
