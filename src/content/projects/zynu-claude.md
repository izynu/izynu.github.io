---
name: Zynu-Claude
tagline: A drop-in wrapper that points a coding agent at a different provider, without changing how you use it.
headline: A shell wrapper around the claude command that starts a small translation proxy for one session, passes every flag through untouched, and stops the proxy when the session ends.
status: Early
license: GPL-3.0
version: 1.0.0
language: Shell
year: "2026"
repo: https://github.com/izynu/Zynu-Claude
docs: https://izynu.github.io/Zynu-Claude/
order: 12
facts:
  - label: Wrapper test suite
    value: "264"
  - label: Providers wired
    value: "9"
  - label: Proxy dependencies
    value: "0"
  - label: Background daemons
    value: "0"
stack:
  - Shell
  - PowerShell
  - Python
  - Electron
  - xterm.js
limits:
  - Claude Code must already be installed and on the path. The wrapper runs it rather than shipping it.
  - The Windows installer changes your user path, so terminals already open will not see the command until restarted.
  - It is not affiliated with Anthropic. "Claude" is used only to describe what the software runs.
sources:
  - README.md
  - LICENSE
  - scripts/zynu-claude-numes-proxy
  - desktop/src/main.js
  - CHANGELOG.md
features:
  - title: \"Verbatim argument pass-through\"
    detail: "The wrapper parses no flags of its own. Every argument, subcommand and environment override reaches the agent unchanged, so a drop-in replacement behaves like the original on the command surface."
  - title: \"A per-session translation proxy\"
    detail: "A standard-library Python server on loopback translates between message shapes, including tool calls in both directions, streaming and error envelopes, and is killed when the session exits."
  - title: \"Providers that skip the proxy\"
    detail: "Where a provider already speaks the agent's native shape, the call goes direct, so no unnecessary hop is added to a session that does not need one."
  - title: \"A model picker with prices\"
    detail: "Each provider's tool-capable catalogue is fetched and shown with prices and free models first, and a per-session settings file makes the in-session model command list everything available."
  - title: \"A hook that never costs a turn\"
    detail: "Oversized command output is trimmed to a fixed head-and-tail budget, and the hook prints nothing and exits successfully on any input it does not understand."
  - title: \"A desktop app on a real terminal\"
    detail: "An Electron application runs the agent inside a pseudo-terminal and streams it to a terminal view, which is what makes the welcome screen, slash commands and permission prompts work."
---
## A protocol mismatch, solved once

A coding agent built for one API speaks that API and nothing else. A provider that speaks a different, more common shape will return an error on every turn if you simply point the agent at it. Zynu-Claude is a wrapper that fixes the mismatch for the length of one session and then gets out of the way.

## The design is subtraction

The wrapper parses no options of its own. It resolves the provider, the key and the model, then starts a small standard-library Python server bound to loopback on a port chosen for that session. That server translates between the two message shapes, including tool calls in both directions, streaming responses and error envelopes. The wrapper exports the agent's environment variables into exactly one process and kills the proxy when that process exits, including on an interrupt.

There is no daemon, no configuration file, and the only lasting change is one line on your shell path. Every argument, subcommand and environment override reaches the agent unchanged, so `-p`, the permission flag and the `mcp` subcommands behave exactly as they do without the wrapper. That pass-through is the whole point: a drop-in replacement that reinterprets your flags is not a drop-in replacement.

## Nine providers, checked properly

The wrapper knows nine providers, and each has its own base address, key file and credential probe, because providers validate differently: some check a key endpoint, some a function list, some a single small request. Where a provider already speaks the agent's native shape, the proxy is skipped and the call goes direct.

A model picker fetches each provider's tool-capable catalogue, shows prices with free models first, and writes a per-session settings file so the in-session model command lists everything available. Oversized command output is trimmed by a hook to a fixed head-and-tail budget, and that hook prints nothing and exits successfully on any input it does not understand, so it can never cost you a turn.

## Also a desktop app

The repository ships a Windows desktop application built on an Electron main process that runs the agent inside a real pseudo-terminal and streams it to a browser-grade terminal view, which is what makes the welcome screen, slash commands and permission prompts work as they do in a terminal. It builds an NSIS installer, and the repository also carries PowerShell installers for each platform.

## 264 tests for a shell script

A wrapper that must not change behaviour is exactly the kind of code that needs tests, because the failure mode is subtle: a flag that works slightly differently under the wrapper. The suite covers the command surface, and the translation proxy is tested against recorded request and response shapes. GPL-3.0, and independent of the vendor whose tool it runs.
