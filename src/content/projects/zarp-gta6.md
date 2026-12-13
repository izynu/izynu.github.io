---
name: Zarp GTA6
tagline: A Windows launcher and tuned compatibility layer for running your own Xbox Series copy of GTA VI on your own PC.
headline: A native C# launcher in the style of a game client, sitting in front of the larp compatibility layer. You supply the game files; the launcher supplies the setup flow, the tuning, the save backups and a live engine log.
status: Active
license: GPL-3.0
version: 1.0.2.1
language: C#
year: "2026"
repo: https://github.com/izynu/Zarp-GTA6
docs: https://izynu.github.io/Zarp-GTA6/
order: 17
facts:
  - label: Launcher screens
    value: "5"
  - label: Engine base
    value: larp V4.0.4
  - label: Save backups kept
    value: "5"
  - label: Platform
    value: Windows x64
stack:
  - C#
  - WPF
  - .NET 8
  - Rust
  - HLSL
limits:
  - No game files are included. You need your own legally-owned Xbox Series files unpacked on your own PC.
  - It does not download, distribute or include the game, keys or console SDK files.
  - Not affiliated with or endorsed by the game's publishers.
  - The engine is a fork of larp, so its own README, INSTALL and CHANGES files still govern launch options.
  - The first launch compiles every shader pipeline, which takes time; later launches read from cache.
  - Windows 10 or 11, 64-bit only.
sources:
  - README.md
  - LICENSE
  - engine/CREDITS.txt
  - engine/THIRD-PARTY-NOTICES.txt
  - engine/options.ini
features:
  - title: "A launcher, not a downloader"
    detail: "It starts bin\\larp.exe with the same argument list and environment the scripts would assemble, but streams the output live and keeps every option on one screen."
  - title: "Dashboard and quick controls"
    detail: "Console switch, Play and Stop, live frame-cap, graphics-preset and shader-cache readouts, plus quick ray-tracing and stream-budget controls."
  - title: "Tuning that reaches the engine"
    detail: "Every option on the Tuning page maps onto the engine's launch configuration and is written to options.ini, so settings survive launches and can be edited from either place."
  - title: "Saves backed up before every launch"
    detail: "The last five save snapshots are kept automatically, so a bad launch does not cost progress."
  - title: "First-run validation"
    detail: "It validates the engine and game folders before it will let you start, rather than failing at launch time with an opaque engine error."
  - title: "A live log with plain-language exits"
    detail: "The engine's output is streamed as it happens, with a plain-language explanation attached to each exit code."
---
## A shell for an engine, not a wrapper around one

The engine already existed. larp is a compatibility layer for running GTA VI game files on PC, and it works from a command line with a configuration file. What it did not have was a front end that a person could use without reading the engine's documentation first.

The launcher is that front end. It is a native C# application with a dark glass interface: dashboard, tuning, saves and cache, live log, and settings. It does not reimplement the engine and it does not download anything. It assembles the same launch it would otherwise take a script to assemble, then shows you what the engine is saying while it says it.

## Tuning is the product

The interesting part is not the Play button. It is that the tuning options are real: a graphics preset, a ray-tracing level, a stream budget, recording threads, shader-compilation wait and detailed logging. Each one maps onto a key the engine reads, and the launcher writes the same options.ini the engine would read on its own.

That means the launcher is never the only way in. If you edit options.ini by hand, the launcher loads what you wrote.

## Built on other people's work, and saying so

The engine is a tuned fork of larp and builds on a long chain of GPL-3.0 community work: VIctory, Darner, CNF, DelusionFix, larp-amd, larp-weather-fix and the larpcity pull-request authors. The credits file lists them, and the licence is GPL-3.0-or-later to match.

The project is independent and non-commercial. It ships no game files, no keys and no console SDK files, and it is not endorsed by the publishers.
