---
name: Arguo
tagline: Research tooling that keeps every claim next to its evidence, and audits its own citations.
headline: A Python research agent and three portable skills that assemble a source ledger, check their own citations, and treat "insufficient evidence" as a valid conclusion.
status: Active
license: Apache-2.0
version: 1.0.0
language: Python
year: "2026"
repo: https://github.com/izynu/arguo
docs: https://izynu.github.io/arguo/
order: 1
facts:
  - label: Pipeline stages
    value: "10"
  - label: Offline tests
    value: "167"
  - label: Catalogued resources
    value: "1,570"
  - label: Evaluation cases
    value: "56"
stack:
  - Python 3.11+
  - TypeScript
  - Next.js
  - Agent Skills
  - PyPI
limits:
  - It does not promise a correct answer. An honest insufficient-evidence verdict is a normal outcome, and the documentation says so.
  - The bundled catalog records data for 1,570 resources, but its integrity depends on the verification status of each record, not on the count.
  - Live research runs require providers. Offline mode runs against labelled fixtures and its output is marked as a demonstration, not real research.
  - Numeric contradiction checking compares figures across sources; it surfaces a conflict rather than resolving it.
sources:
  - README.md
  - LICENSE
  - pyproject.toml
  - evals/
  - docs/assets/pipeline.svg
features:
  - title: \"Ten-stage observable pipeline\"
    detail: "Each run moves through intake, planning, search, retrieval, evidence, gap analysis, verification, synthesis, claim audit and reporting, with every stage's status, timings and warnings recorded in a run manifest you can inspect."
  - title: \"Evidence ledger with an insufficiency verdict\"
    detail: "Claims are stored against numbered evidence records with quotes and source links, corroborated across independent domains, and the run can end with an explicit insufficient-evidence verdict instead of a fabricated answer."
  - title: \"Citation audit before the report exists\"
    detail: "A citation checker reports missing, unused and unsupported citations, and a numeric scanner compares figures across sources, so the audit runs before anything is written up."
  - title: \"Offline mode over labelled fixtures\"
    detail: "The full pipeline runs against fixture providers with no network and no API keys, and the output is labelled a demonstration rather than real research, which makes the project testable and contributable."
  - title: \"Six auditable artifacts per run\"
    detail: "Every run writes six artifacts into its output directory, including the evidence ledger and the audit, so a finished report can be traced back to what produced it."
  - title: \"An evaluation harness, not a demo\"
    detail: "Fifty-six structural cases in eight files measure citation validity, unsupported-claim rate and source diversity, because the interesting failure is a clean run that rests on nothing."
---
## Why it exists

Most research written by a language model reads well and cannot be checked. The sentences are fluent, the sources are thin or absent, and there is no way to tell which part of the answer came from where. Arguo starts from the opposite assumption: a claim is only worth printing if the run can point at the evidence behind it, and if the evidence runs out, the run should say so instead of filling the gap.

The project is published under the Apache-2.0 licence and ships in three parts that can be used together or separately.

## The agent

The core is a Python package, installable from PyPI as `arguo`, that runs a ten-stage pipeline: intake, planning, search, retrieval, evidence, gap analysis, verification, synthesis, claim audit and reporting. Each stage writes its status, timings and warnings into a run manifest, so a finished run can be inspected stage by stage instead of judged only by its report.

Search and model access sit behind provider adapters. The same pipeline runs against a live search provider and an OpenAI-compatible chat endpoint, or against labelled offline fixtures with no network access at all. That second mode is what makes the project testable and what lets a contributor run the whole thing without an API key.

Every run writes six artifacts into its output directory. The important two are the evidence ledger, which stores each claim against numbered evidence records with quotes and source links, and the audit, which reports citations that are missing, unused or unsupported, and scans sources for figures that contradict one another.

## The catalog

Alongside the agent is a catalog of 1,570 research data resources across 50 categories and 82 regions, 369 of which publish a usable API. Each record is schema-validated and carries its provenance, an SPDX licence identifier or the string `unknown`, and a verification status that only becomes verified after a live link check. The catalog is useful on its own as a map of where public data lives.

## The skills

Three Agent Skills in the open SKILL.md format let a coding agent pick up the method without the Python package: the evidence-first research method itself, the catalog curation method, and the citation audit method. The research skill carries twenty references, five templates and two worked examples.

## How it holds together

The design decision that matters is where the checks sit. Citation verification is not a review step a person performs after reading the report; it is a stage in the pipeline that runs before the report exists. If a citation cannot be resolved, or the passage it points at does not support the sentence attached to it, the run records that before anything is written up.

There are 167 offline tests and an evaluation harness of 56 structural cases in eight files, measuring citation validity, unsupported-claim rate and source diversity. The evaluation exists because the interesting failure is not a crash. It is a pipeline that runs cleanly and produces a confident report resting on nothing.
