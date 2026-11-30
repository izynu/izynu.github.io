---
name: Zycord
tagline: A Windows launcher for one narrow, documented use case, in one small file.
headline: A single self-installing Windows executable that starts a small session process so a platform credits what it already detects, with no account, no telemetry and a clear statement of its risk.
status: Stable
license: MIT
version: 2.0.1
language: C#
year: "2026"
repo: https://github.com/izynu/zycord
docs: https://izynu.github.io/zycord/
order: 10
facts:
  - label: Download size
    value: "1.19 MB"
  - label: Games in the catalog
    value: "10,468"
  - label: Executable entries
    value: "11,181"
  - label: Background services
    value: "0"
stack:
  - C#
  - .NET Framework 4
  - WebView2
  - HTML
  - Python build
limits:
  - This is not a use the platform has documented or endorsed. Progress gained this way can be removed and accounts can be actioned.
  - The game catalog is generated at build time, so games added after a release will not appear until the next release.
  - A custom game only appears as activity if its file name is one the platform already lists.
  - The executable is not code-signed, so Windows shows a SmartScreen warning on first run.
  - Windows 10 or 11, 64-bit only. No administrator rights are required.
sources:
  - README.md
  - LICENSE
  - docs/ARCHITECTURE.md
  - docs/TERMS.md
  - build.py
features:
  - title: \"A build-time game catalog\"
    detail: "Ten thousand four hundred and sixty-eight games and eleven thousand one hundred and eighty-one executable entries, generated from the platform's public detectable list and shipped inside the executable."
  - title: \"Session lifecycle tracking\"
    detail: "Each session is tracked by process id, shows a live timer with an optional auto-stop, and is stopped only after confirming the process still points at the file Zycord created."
  - title: \"Validated paths on every input\"
    detail: "Absolute paths, drive letters and parent-directory traversal are rejected and a Windows executable extension is required, so a malformed target cannot escape the folder Zycord manages."
  - title: \"A single self-installing file\"
    detail: "The 1.19 MB download is the executable, with the interface and catalog embedded. It installs to local app data with a Start Menu entry, or runs without installing."
  - title: \"A self-test in the build\"
    detail: "The build boots the real interface in a hidden window, checks path validation against hostile input, round-trips settings and starts and stops a real session before it reports a pass."
  - title: \"Verified update checks\"
    detail: "An optional update check makes one request and prompts once per release, and any downloaded archive is checked against the published hash and refused on mismatch."
---
## A very small tool for a very specific problem

Some game platforms offer rewards for time spent playing a desktop title, and they decide whether a game is running by matching running processes against a public list of detectable executable names. For a reward worth a few cosmetic items, that can mean installing a title you do not own or leaving a large game open on a machine that cannot spare the resources.

Zycord does the part the platform checks and nothing else. It starts a small process that carries a game's executable name in a plausible folder. It does not run the game, and it does not pretend to.

## Built as one file, not a platform

The whole application is a .NET Framework launcher that hosts its interface in Microsoft Edge WebView2. Everything else, including the interface and the game catalog, is embedded. The download is the executable: 1.19 MB, which installs itself into your local application data folder when you ask it to, adds a Start Menu entry, and needs no background service. It can also run without installing.

Path handling is validated on every input, rejecting absolute paths, drive letters and parent-directory traversal, and requiring a Windows executable extension. A session is tracked by process id, and stopping a session confirms the process still points at the file Zycord created before terminating it, so a real game running under the same name is never touched.

## The catalog and the honest boundary

The shipped catalog holds 10,468 games and 11,181 executable entries, generated from the platform's public detectable list at build time. You can search it by name, alias or theme, and you can add a game it does not list. The catalog being a build-time snapshot is a limit rather than a feature, and the documentation says so.

Zycord is MIT-licensed, local only, and collects nothing. It is also, by its own README, in territory the platform does not endorse: quest progress gained this way can be removed and accounts can be actioned. That warning sits above the download rather than at the bottom of a page, because a tool that makes an unsupported practice easy owes the person using it a clear statement of what can go wrong.

## A self-test in the build

`build.py` does not only compile. It boots the real interface in a hidden window, checks path validation against hostile input, round-trips settings and the saved library, starts and stops a real session, and writes a report that ends in a pass or a fail with an exit code. A single-file desktop tool with no installer framework to lean on has to prove it works in the build, and this one does.
