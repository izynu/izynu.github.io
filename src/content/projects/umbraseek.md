---
name: Umbraseek
tagline: A local-first research tool that turns one topic into traceable queries, verified onion addresses and an explainable ranked list.
headline: Give Umbraseek a topic and it generates query variations, queries independent onion indexes, validates every v3 address, checks whether each link answers, scores relevance with a visible explanation, and stores the run in a local SQLite file you can export.
status: Active
license: MIT
version: 1.0.0
language: Python
year: "2026"
repo: https://github.com/izynu/Umbraseek
docs: https://izynu.github.io/Umbraseek/
order: 16
facts:
  - label: Top-level areas
    value: "13"
  - label: Providers
    value: "3"
  - label: Export formats
    value: "4"
  - label: Telemetry
    value: "None"
stack:
  - Python 3.10+
  - SQLite
  - Tor
  - Terminal UI
  - Local web dashboard
limits:
  - It does not scan ports, enumerate services, probe for vulnerabilities, bypass authentication, solve CAPTCHAs or harvest credentials.
  - Scan here means one plain HTTP request to check whether a URL answers, plus address validation done entirely offline.
  - A page that responds is reported as reachable. That says nothing about whether it is trustworthy, safe or legal.
  - Relevance is a lexical match with every component shown. It is not a trust score.
  - Onion providers need Tor. Without it they are reported unavailable rather than silently failing.
  - Tested on Kali, Debian and Ubuntu.
sources:
  - README.md
  - LICENSE
  - docs/
  - installation script
features:
  - title: "Topic intelligence"
    detail: "One topic becomes a grouped, explainable set of queries. Every variation records the rule that produced it, and the lexicon is original and works offline."
  - title: "Independent providers"
    detail: "Ahmia, Tor66 and OnionLand each have their own adapter and their own health. One provider failing never interrupts the others."
  - title: "Real verification"
    detail: "Tor v3 addresses are checked against their SHA3-256 checksum, and availability is classified as reachable, timeout, refused, HTTP error, redirect or temporarily unavailable."
  - title: "Explainable ranking"
    detail: "Relevance is a lexical match and every scoring component is displayed. The interface states plainly that it is not a trust score."
  - title: "Bounded crawling"
    detail: "Discovery has hard limits on depth, pages and response size, and respects robots.txt by default."
  - title: "Research sessions and four exports"
    detail: "Every run is stored with its queries, providers, results and verification history. Sessions can be resumed, compared and exported as JSON, CSV, Markdown or self-contained HTML."
---
## A research log, not a search box

Searching an onion index usually means a query, a list of links, and no record of what you did. Umbraseek is built around the run rather than the query: a session keeps its generated queries, which provider returned what, which addresses validated, and which links answered.

That makes a session something you can return to, compare against another, and hand to someone else as evidence of the work rather than a screenshot of a result page.

## Two interfaces, one backend

The terminal application has thirteen top-level areas, each with its own submenu and a real workflow: topic intelligence, providers, search and scan, results and analysis, sessions, export and reports, configuration, health, help, and so on.

The local web dashboard is the same backend with a live Server-Sent Events progress feed. It binds to localhost by default. Neither interface holds search logic of its own, so they cannot disagree about what a run did.

## Every claim has a mechanism behind it

An address is valid because its SHA3-256 checksum matches, not because it looked right. A link is reachable because a request returned a response, and unreachable for a stated reason. A result ranks where it does because of a lexical component the interface shows you.

The distinction between "this answered" and "this is trustworthy" is kept explicit throughout. Umbraseek reports the former and refuses to imply the latter.

## What it deliberately does not do

It does not scan ports, enumerate services, probe for vulnerabilities, bypass authentication, solve CAPTCHAs, harvest credentials or attempt to deanonymise anyone. "Scan" in this project means one plain HTTP request plus offline address validation.

Nothing leaves the machine. The database is a single SQLite file, and there is no telemetry.
