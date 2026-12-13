---
name: RouteRift
tagline: A Tor circuit controller for Kali Linux that only reports a rotation once it has seen a new circuit and a changed exit IP.
headline: RouteRift drives Tor's ControlPort directly, rotates circuits on demand or on a timer, and can route all system traffic through Tor with a fail-closed firewall table. Every operation reports what it actually observed.
status: Active
license: AGPL-3.0
version: 1.0.0
language: Python
year: "2026"
repo: https://github.com/izynu/RouteRift
docs: https://izynu.github.io/RouteRift/
order: 15
facts:
  - label: Menu sections
    value: "6"
  - label: Rotation outcomes
    value: "4 states"
  - label: Install footprint
    value: /opt/routerift
  - label: Firewall tables owned
    value: "1"
stack:
  - Python 3.11+
  - Tor ControlPort
  - nftables
  - systemd
  - Bash
limits:
  - Tor does not transport general UDP, so system-wide mode fails closed for it.
  - A new circuit can reuse the previous exit relay. RouteRift reports that as SAME_EXIT rather than hiding it.
  - IPv6 is not carried by Tor and is blocked by default while routing is on.
  - The ControlPort model is single-host. Containers and network namespaces are out of scope unless you verify routing there yourself.
  - Kali Linux is the tested platform. Debian-family distributions are tolerated, not supported.
  - Root is required for installation and for system-wide routing.
sources:
  - README.md
  - LICENSE
  - docs/COMMANDS.md
  - docs/NETWORKING.md
  - docs/SECURITY.md
  - docs/CONFIGURATION.md
features:
  - title: "Verified rotation, not a request"
    detail: "A rotation reports SUCCESS only after Tor accepts NEWNYM, a new circuit appears and the SOCKS proxy returns a different exit IP. A rate limit is reported as RATE_LIMITED, never as success."
  - title: "Automatic rotation on a timer"
    detail: "An interval from 60 seconds to 24 hours runs through a systemd timer on Kali, with an in-process fallback elsewhere. A single lock means runs never overlap and Tor's cooldown is respected."
  - title: "Fail-closed system routing"
    detail: "One dedicated nftables table sends TCP to TransPort and DNS to DNSPort, excludes loopback and Tor itself, and drops everything else. It never flushes a ruleset it does not own."
  - title: "Honest diagnostics"
    detail: "Health, SOCKS, DNS-leak and IPv6-leak checks report PASS, WARN or FAIL, and say inconclusive when they cannot measure rather than guessing."
  - title: "Safe lifecycle"
    detail: "The installer is idempotent and rolls back on failure. The updater stages a new version and reverts automatically. The uninstaller removes only manifest-owned files and never the Tor package."
  - title: "Layered configuration"
    detail: "TOML defaults, then /etc/routerift, then the user's XDG config. Unknown keys are rejected rather than ignored, so a typo cannot silently do nothing."
---
## A controller that refuses to assume

Most Tor rotation scripts send a signal and print "rotated". Whether a new circuit actually appeared, and whether the exit address actually changed, is left to the reader. RouteRift makes that the definition of success: it asks ControlPort for a new circuit, watches for it to be built, then asks the SOCKS proxy what address it now presents. If any of those three steps does not happen, the outcome is something other than success.

That distinction is the point of the tool. A controller that reports a rotation it did not get is worse than one that reports a failure, because the user acts on it.

## Two jobs, one surface

The interactive terminal application has six sections: connection management, IP and circuit management, automatic rotation, diagnostics, configuration, and logs. Each one is a real workflow rather than a menu that prints a message, and every long operation shows per-step progress with an elapsed timer.

The same operations exist as one-shot commands, which is what the systemd timer runs: `routerift status`, `routerift rotate`, `routerift health`, and a non-interactive rotate that exits non-zero on failure.

## Routing as a switch, not a state of mind

With routing enabled, RouteRift writes a single `inet routerift` nftables table. TCP goes to Tor's TransPort, DNS goes to DNSPort, and anything that is not Tor egress is dropped. The elimination of a silent leak is deliberate: a leak is not a warning, it is a drop.

The tool owns exactly that one table. It never flushes the rest of your firewall, and the uninstaller removes only files it recorded in its manifest.

## What it will not do

Tor does not carry UDP, so a system-wide mode built on Tor cannot carry it either. RouteRift blocks it and says so instead of pretending the gap does not exist. It also does not hide a reused exit relay: when a rotation lands on the same exit as before, that is `SAME_EXIT`, reported plainly.

The scope is a single host with a local ControlPort. Container and network-namespace setups are explicitly out of scope.
