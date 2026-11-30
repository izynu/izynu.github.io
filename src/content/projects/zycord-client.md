---
name: Zycord Client
tagline: A plugin layer for the desktop chat app you already have.
headline: A Windows installer that patches the installed client to load a plugin set, custom themes and QuickCSS, with a settings panel, interface zoom and local message logging.
status: Early
license: GPL-3.0
version: 1.0.0
language: TypeScript
year: "2026"
repo: https://github.com/izynu/Zycord-Client
docs: https://izynu.github.io/Zycord-Client/
order: 9
facts:
  - label: Plugins included
    value: "173"
  - label: Enabled by default
    value: "87"
  - label: Installer size
    value: "520 KB"
  - label: Zoom range
    value: "50 to 200 percent"
stack:
  - TypeScript
  - JavaScript
  - CSS
  - NSIS
  - Electron
limits:
  - It requires Discord installed. It is not a replacement client, and the patched app and the patcher run side by side.
  - It is not affiliated with Discord. No endorsement, support or partnership exists.
  - Using a modified client may violate Discord's Terms of Service, and the README says the risk is the user's.
  - The build is unsigned, so Windows shows a SmartScreen warning until the binary builds reputation.
  - Discord must be fully closed before installing, because it holds its program files open.
sources:
  - README.md
  - LICENSE
  - docs/ARCHITECTURE.md
  - installer/zycord.nsi
  - src/plugins/_core/noTrack.ts
features:
  - title: \"A plugin set with its own settings\"
    detail: "One hundred and seventy-three plugins in separate directories, eighty-seven enabled by default, each with a settings page inside the client's own settings panel."
  - title: \"A theme engine and QuickCSS\"
    detail: "Themes can be loaded and QuickCSS edited for live changes, so the visual layer can be adjusted without restarting the client."
  - title: \"Interface zoom\"
    detail: "The whole window scales from fifty to two hundred percent and applies instantly, which is the kind of small feature that makes a client usable on a large display."
  - title: \"Session message logging\"
    detail: "Deleted and edited messages stay visible for the duration of the session, listed in the feature table rather than buried in plugin code."
  - title: \"An installer that survives updates\"
    detail: "Install, repair, update and uninstall are separate actions, every release channel is detected, and the patch is re-applied after the client updates itself."
  - title: \"Analytics blocked by default\"
    detail: "A core plugin blocks the platform's tracking analytics and crash reporting before the first request, on by default, without a documented toggle in the feature table."
---
## Adding a layer to an app you already run

The official desktop client for a chat platform does not ship a plugin system or a theme engine. People who want deleted-message retention, role inspection or CSS theming either patch the application by hand or run a separate client altogether. Zycord Client takes the first route but makes it an installer: the app you have stays the app, with a layer added at startup.

## One swap at startup

The installer stages a patcher for each release channel and swaps it into the application's resources folder, keeping the original beside it. When the client launches, the patcher loads the real bundle and injects a compiled renderer that exposes the plugin host. Plugins then hook the platform's module loader in memory, applying replacements to module source as it loads, so nothing on disk is rewritten after installation.

The installer handles four actions, install, repair, update and uninstall, detects every major channel, and removes the patch cleanly. Because the client replaces its own files when it updates, the installer is built to re-apply the patch after an update rather than leave the layer silently broken.

## What the layer provides

The plugin set is the bulk of it: 173 plugins in separate directories, 87 of them on by default, each with its own settings page. Around that sit the features people actually come for. A CSS theme engine with a QuickCSS editor for live changes. Interface zoom from fifty to two hundred percent, applied instantly. Session logging that keeps deleted and edited messages visible while the client is open. And a core plugin, on by default, that blocks the platform's tracking analytics and crash reporting before the first request goes out.

## A second, simpler shell

The repository also contains a standalone Electron shell that loads the web client directly in a sandboxed window, which is useful when someone wants the desktop experience without touching the installed app. It is built separately and is clearly a second option rather than the main product.

## Risk stated in the same breath

Modifying a client can breach its terms of service, and the project says so in the README, not in a footnote. The GPL-3.0 licence governs the code; the platform's terms govern your account. That distinction is the one a tool like this has to keep visible, because the person installing it is the one who carries the risk.
