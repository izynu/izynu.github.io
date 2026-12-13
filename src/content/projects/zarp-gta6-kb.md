---
name: Zarp GTA6 Keybinds
tagline: A keybinding editor for Zarp GTA6 in the GTA V style, which generates the bindings.ini the engine reads and never leaves your browser.
headline: "The Zarp GTA6 engine drives the game as an Xbox pad and maps keyboard and mouse input onto it. This editor is the friendly way to write that mapping: assign keys per action, set the options, then download a bindings.ini."
status: Stable
license: GPL-3.0
version: 1.0.0
language: JavaScript
year: "2026"
repo: https://github.com/izynu/Zarp-GTA6-KB
docs: https://izynu.github.io/Zarp-GTA6-KB/
order: 18
facts:
  - label: Runs where
    value: In browser
  - label: Output file
    value: bindings.ini
  - label: Storage
    value: Local only
  - label: Network requests
    value: "0"
stack:
  - JavaScript
  - HTML
  - CSS
  - Local storage
limits:
  - It writes one mapping file for one engine. It is not a general keybinding tool for other games.
  - It covers the actions the engine's bindings file supports. Actions the engine does not read are not offered.
  - One key per action entry, with no chord support, because that is what the engine accepts.
  - A malformed line is skipped by the engine, so a wrong key cannot stop the game from starting.
  - It is part of the Zarp GTA6 project and follows the same GPL-3.0 licence.
sources:
  - README.md
  - LICENSE
  - docs/media/editor.jpg
features:
  - title: "Every action the engine reads"
    detail: "Movement and sprint, aim and fire, jump, reload, crouch, cover, weapon wheel, camera, d-pad, pause and the minigame look keys, each with any number of keys."
  - title: "Press the key you mean"
    detail: "Press Add key, then press the key or mouse button. Remove a key with its x, or clear an action entirely."
  - title: "Options that belong to the file"
    detail: "Sprint mode, mouse sensitivity, aim behaviour, vertical inversion and whether a click works in menus are set alongside the bindings and written into the output."
  - title: "Nothing leaves the browser"
    detail: "The mapping is generated on your machine and downloadable as a file. There is no upload step and no account."
  - title: "Your work survives a reload"
    detail: "Bindings are kept in local storage, so the editor is where you left it next time you open it."
  - title: "Import an existing file"
    detail: "An existing bindings.ini can be imported to bring in keys you already set, including ones changed in the game through F10."
---
## A text file with a bad interface

The engine stores its keyboard mapping in `bin\bindings.ini`, one line per pad output:

```
Output = Key, Key
```

That is a fine format for a program to read and a poor one for a person to edit. Key names are a closed vocabulary, an action takes an arbitrary number of keys, and a typo is a silently skipped line. The editor exists to make that file something you assemble by pressing keys rather than by spelling them.

## Small enough to trust

The editor is a single page. It loads no framework, makes no network requests and stores nothing on a server. You press a key, the page records the name, and the file is generated locally when you ask for it.

That is a deliberate ceiling. A keybinding editor does not need an account, and a tool that handles your input map should be inspectable in a browser tab.

## Where the file goes

The generated `bin\bindings.ini` sits beside `options.ini` in the Zarp GTA6 folder, and the engine reads it when `keyboard = on`. A line with a mistake is skipped and the rest still work, so the worst outcome of a bad entry is one unmapped action rather than a game that will not start.

If you have already changed keys in the game through F10, importing your existing file brings those changes into the editor so you are editing what is actually there.
