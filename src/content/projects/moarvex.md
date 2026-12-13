---
name: Moarvex
tagline: An agent harness where everything is a plugin, from the agent loop and the tools to the model providers and the browser interface.
headline: Moarvex (moa) runs a model-driven agent that reads and edits workspace files, runs commands and keeps a durable session log. Every part of it is a plugin mounted into an ordered layer tree, so you extend it by adding a plugin rather than patching a privileged core.
status: Early
license: NOASSERTION
version: 0.2.3-alpha.4
language: TypeScript
year: "2026"
repo: https://github.com/izynu/Moarvex
docs: https://izynu.github.io/Moarvex/
order: 21
facts:
  - label: Install channels
    value: "3"
  - label: Profiles shipped
    value: "5"
  - label: Provider routes
    value: "9"
  - label: Bundled skills
    value: "10"
stack:
  - TypeScript
  - Node.js
  - Cordis plugin tree
  - pnpm
  - Web UI
limits:
  - It is experimental developer-preview software. Compatibility-breaking changes are expected between versions.
  - "It derives from DeepSeek Harness under the MIT licence; the upstream copyright notice is retained and the repository is a rebrand."
  - The installer requires Node.js 24.22.3 or newer on the 24.x line, or 26.13.1 or newer, on Linux and macOS.
  - The Windows build is distributed as a separate desktop installer rather than the shell installer.
  - Six of the nine provider routes ship without a model list, so they stay dormant until you declare a model id.
  - The npm channel depends on a published registry package; the checkout and Git channels are the supported fallback.
sources:
  - README.md
  - SAFETY.md
  - LICENSE
  - install.sh
  - packages/bundle/base/providers.cordis.patch.yml
features:
  - title: "A plugin tree, not a core"
    detail: "A running moa is a plugin tree composed at boot from ordered layers: bundles, a profile patch, a home patch and any overlay you pass. Every insertion stays patchable by the layers above it."
  - title: "Five surfaces over one runtime"
    detail: "A browser UI, a Windows desktop application, a one-shot headless run, an SDK server and an ACP automation server, all running the same workspace."
  - title: "Dormant provider routes"
    detail: "A route registers only when it has a credential and a model it can resolve, so an unconfigured provider costs nothing and a configured one works without a restart."
  - title: "Profiles as compositions"
    detail: "web, headless, sdk, sdk-minimal and acp ship as templates. A profile holds its own bundles, plugins and patch file, and --dump-config prints the composed tree."
  - title: "Skills as data"
    detail: "A skill is a Markdown body with YAML frontmatter that says when to load it. Ten ship in the repository, discovered across six ranked roots with project-local ones winning."
  - title: "One home for user data"
    detail: "Profiles, settings, credentials and sessions live under a single root, ~/.moarvex by default or MOARVEX_HOME when set, and an uninstall never removes it."
---
## A harness you extend by mounting, not by patching

Most coding agents have a core you cannot see into and extension points chosen by whoever wrote the core. Moarvex inverts that: the agent loop, the tools, the providers and the browser interface are all plugins, and a running instance is a tree composed at boot from ordered layers.

The practical consequence is that adding a capability does not mean editing a privileged file. You mount a plugin beside the others and every layer above can still patch it. Profiles exist to make those compositions repeatable.

## Same workspace, five ways in

The browser UI, the Windows desktop build, a headless one-shot run, an SDK server and an ACP automation server all run the same workspace and the same session log. That is what makes it usable for a person at a keyboard and for another program calling it, without the two drifting apart.

## Providers that cost nothing until they are used

Each provider route is a wire protocol, a base URL, a credential variable and at least one model. A route stays dormant until it can actually serve: nothing registers without a key, and nothing registers without a model it can resolve.

Three routes read their models from an installed catalog. Six are hand-declared and ship without a model list, which means they stay dormant until you name a model. The README says so rather than leaving a user to wonder why a key changed nothing.

## Provenance, stated plainly

Moarvex is a rebrand of DeepSeek Harness, used under the MIT licence, and the upstream copyright notice stays in the licence file. It is experimental developer-preview software, and the README says to read SAFETY.md before running it.

User data lives under one root and an uninstall leaves it in place, so removing the application does not remove your sessions.
