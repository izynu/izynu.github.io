---
name: Zynu-Codex
tagline: A drop-in Codex CLI wrapper that points the same flags and subcommands at any of eleven model providers.
headline: Same flags, same subcommands, same interactive interface as codex, routed through a provider you choose. The route is passed as per-invocation overrides, so a plain codex in another terminal stays untouched and nothing has to be undone afterwards.
status: Early
license: GPL-3.0
version: 1.0.0
language: Shell
year: "2026"
repo: https://github.com/izynu/Zynu-Codex
order: 22
facts:
  - label: Providers
    value: "11"
  - label: Config files edited
    value: "0"
  - label: Long-running daemons
    value: "0"
  - label: Wire protocol
    value: Responses API
stack:
  - Shell
  - PowerShell
  - Python
  - LiteLLM (for proxy routes)
limits:
  - Codex speaks only the OpenAI Responses API, which is not the API Claude Code speaks, so the translation proxy from Zynu-Claude does not carry over.
  - Some providers need a local proxy on its own port; those routes start one for the session rather than being native.
  - Free-model tiers are subject to the provider's own limits and can change without notice.
  - The wrapper passes arguments through untouched, so it cannot fix a subcommand the underlying codex rejects.
  - Provider keys must already be present in your environment or configured per provider.
sources:
  - README.md
  - LICENSE
  - shims
features:
  - title: "Every flag passes through"
    detail: "Interactive sessions, codex exec, codex resume --last and codex mcp list all work unchanged. The wrapper adds a route and hands the call over."
  - title: "Eleven providers, one menu"
    detail: "OpenRouter, TokenHarbor, Coarena, Kenari, Crowllm, Logfare, Groq, NVIDIA, TryFlama, Apinex and WandB, plus an All Free entry that aggregates free models."
  - title: "Per-invocation routing"
    detail: "The route is passed as -c key=value overrides on the single invocation. No config file is edited and no shell profile is mutated, so a plain codex elsewhere is unaffected."
  - title: "A model picker from the real catalogue"
    detail: "Each provider's model list is read from its own catalogue, so the choice reflects what the provider actually serves rather than a hardcoded list."
  - title: "A shim per provider"
    detail: "Pin a provider by invoking its shim, such as zynu-openrouter or zynu-groq, when you do not want to pick from the menu each time."
  - title: "Nothing to undo"
    detail: "Because routing lives in the invocation rather than in configuration, ending the session ends the routing. There is no daemon left running and no file to restore."
---
## The wrinkle is the wire

Wrapping a CLI to point at another provider is usually easy: set a base URL, set a key, done. Codex makes it harder because of which API it speaks. Codex talks only to the OpenAI Responses API, and that is not the same wire as Anthropic Messages, so the translation approach used by Zynu-Claude does not carry across.

Zynu-Codex handles that with two kinds of route. Native routes are providers that already speak the Responses API. Proxy routes are providers that do not, and for those the wrapper starts a small local translation service on its own port for the duration of the session.

## Routing without config

The route is injected as `-c key=value` overrides on the one invocation. That single decision is what keeps the tool clean: it does not write to `~/.codex/config.toml`, it does not touch your shell profile, and it does not leave a daemon behind.

The consequence is that a plain `codex` in another terminal is untouched while `zynu-codex` is using a different provider. Nothing has to be undone when the session ends, because nothing was changed.

## Eleven routes and an honest table

The provider menu lists each route with its key variable, its shim, whether it is native or proxied, and a note. That table is the useful part: it tells you which providers need a local proxy before you pick one, and which ones offer free model ids.

An All Free entry aggregates free models across providers, for when the goal is simply to run without paying.
