---
name: Zynu Websearch
tagline: A keyless web-search and page-fetch MCP server that gives any AI agent search across 27 engines without an account.
headline: One MCP server exposing nine tools, backed by 27 keyless search engines and fused with reciprocal rank fusion. It ships an SSRF guard, circuit breakers, host rate limits and redirect checks, and speaks stdio, HTTP and SSE.
status: Stable
license: MIT
version: 1.0.0
language: Python
year: "2026"
repo: https://github.com/izynu/Zynu-Websearch
docs: https://izynu.github.io/Zynu-Websearch/
order: 20
facts:
  - label: Search engines
    value: "27"
  - label: API keys
    value: "0"
  - label: MCP tools
    value: "9"
  - label: Transports
    value: "3"
stack:
  - Python 3.10+
  - MCP
  - Reciprocal rank fusion
  - HTTP / SSE / stdio
limits:
  - Availability depends on your network. Some engines rate limit or challenge datacenter IPs.
  - OpenAlex shares one anonymous daily budget per IP address.
  - Results are only as good as the engines that answered. When every engine returns off-topic content the call reports an error rather than returning junk.
  - PDF text extraction requires the optional pdf extra.
  - It reads public pages. It does not log in, bypass paywalls or render JavaScript-heavy pages that need a browser.
sources:
  - README.md
  - LICENSE
  - engine adapters
  - selftest
features:
  - title: "Nine tools, one server"
    detail: "web_search, search_engine, fetch_url, multi_fetch, list_engines, check_engines, suggest, expand_query and server_info, exposed over the Model Context Protocol."
  - title: "27 keyless engines"
    detail: "Web, API, news, code, academic, social and media engines, each implemented against its live endpoint and covered by a selftest."
  - title: "Reciprocal rank fusion"
    detail: "Results fuse with score = sum of 1/(k + rank) at k = 60, and agreement is tracked per index family so three engines sharing one backend count as one signal."
  - title: "Off-topic filtering"
    detail: "Results sharing no significant terms with the query are dropped after fusion. If every engine returns off-topic content, the call reports an error."
  - title: "SSRF guard"
    detail: "HTTP and HTTPS only, on defined ports. Hostnames are resolved and every address must be public, so multicast, link-local, reserved and IPv6 unique-local addresses are rejected."
  - title: "Resilience at the edges"
    detail: "Circuit breakers, host rate limits, redirect checks and a five-minute cache keep one slow or hostile source from taking a fan-out search down with it."
---
## Search a coding agent can actually use

Most search APIs want a key, a billing account and a rate tier. An agent that needs to look something up mid-task does not have a good story for that: it either has a key baked into its configuration or it has no search at all.

Zynu Websearch is keyless on purpose. It queries engines that answer unauthenticated requests, normalises what they return, and fuses the results so an agent gets one ranked list instead of a dozen inconsistent ones. It speaks the Model Context Protocol, so it works with Claude, Cursor, Continue, Zed, Copilot and anything else that implements the protocol.

## One list, not twenty-seven

Fanning out to twenty-seven engines and concatenating the results would be worse than searching one. The fusion step is what makes the breadth useful: with `score = sum of 1/(k + rank)` at `k = 60`, a result several engines agree on outranks a result one engine ranked highly.

Agreement is counted per index family rather than per engine, so Bing, Yahoo and DuckDuckGo contribute one independent signal instead of three.

## The parts that usually go wrong

An agent-facing fetch tool is a URL the model chose. That makes it an SSRF target by construction. Zynu Websearch resolves every hostname and requires every address to be public, rejecting link-local, reserved, multicast and IPv6 unique-local ranges, and it allows only HTTP and HTTPS on defined ports.

On the search side, one engine being slow or blocking a datacenter IP should not sink the request. Circuit breakers, per-host limits and a short cache keep a fan-out call responsive when one source misbehaves.

## Honest about what it cannot see

Results are only as good as the engines that answered. When every engine returns content unrelated to the query, the call returns an error rather than a plausible-looking list of nothing. Pages that require a real browser to render are out of scope, and paywalls and logins are not bypassed.
