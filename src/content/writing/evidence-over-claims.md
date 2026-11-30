---
title: 'Evidence over claims'
description: 'Why every tool I ship states where its facts come from, and what happens when it cannot.'
date: 2026-11-24
topic: 'Research'
readingTime: '7 min read'
project: 'Arguo'
repo: 'https://github.com/izynu/arguo'
draft: false
---

A language model can produce a page of prose about almost anything in a few seconds. The prose will be organised. It will have paragraphs, headings, and a conclusion. What it will often lack is any way to tell which sentences rest on a source and which were assembled to sound right.

I built Arguo because that gap bothered me more than the fluency impressed me. A research report where each claim carries its evidence, and where the tool checks its own citations before writing the report, is slower to produce and much easier to trust. The design choice is deliberate, and it comes with real costs.

## What the pipeline actually does

Arguo runs a fixed sequence of stages: intake, planning, search, retrieval, evidence, gap analysis, verification, synthesis, claim audit, reporting. Each stage records its status, its timings, and any warnings in a run manifest. A finished run writes six artifacts to an output directory, including the report itself and the ledger that sits behind it.

The part that matters is the ledger. Every claim in the report links to numbered evidence records. Each record holds the source, the passage it came from, a hash, and provenance. The report is not written from memory and then decorated with links afterwards; the evidence is assembled first, and the report is written against it.

Where a claim cannot be supported, the tool says so. "The evidence was not sufficient" is a final verdict rather than a failure state, and an insufficient verdict can ship as the answer. Unknowns stay visible. Contradictions between sources are surfaced rather than smoothed into a single confident sentence.

There is a citation checker in the loop that resolves every citation and confirms that the passage attached to a claim actually supports it. If a citation does not resolve, the report does not go out as though it did.

## Why I would not go back

Fluency is cheap now. Anyone with a browser can generate a confident, well-formatted answer. The scarce thing is knowing which parts of an answer would survive someone checking.

That is the difference between a report and a draft. A draft invites revision. A report makes claims that have to hold. When I use a tool that does not distinguish the two, I end up doing the audit myself, sentence by sentence, and that work is exactly what the tool hid from me. Arguo puts the audit back in front, which sounds like more work, and is, until the first time a citation fails and you catch it before anyone else does.

## What it costs

I will be direct about the trade-off, because the alternative is pretending there is none.

It is slower. Each claim carries overhead: the source has to be retrieved, the passage stored, the hash recorded, the citation resolved. A report that might take a minute to generate without these steps takes noticeably longer. The pipeline has ten stages, and every one of them can fail, warn, or return nothing useful.

It is also more fragile. A live web search can fail. A source can be behind a login, rate-limited, or gone. The tool has to represent that honestly, which means more states to handle than the happy path. The offline mode exists partly because of this: the whole pipeline runs against labelled fixtures with no API keys and no network, so the failure modes can be tested without waiting on the internet.

And the output is less elegant. A report that names its gaps reads differently from a report that asserts everything. It says "the source could not be reached" where another tool would simply write a plausible sentence. Some readers will find that noisy. I think the noise is the honest part.

## Where it breaks

The failure I watch for most is evidence that supports a weaker claim than the one being made. A source can be real, resolvable, and still not justify the sentence attached to it. A strong claim citing a weak passage is worse than no citation at all, because the citation makes the claim look checked.

The citation audit is designed to catch this: it checks that the passage supports the claim, not merely that the source exists. But "supports" is a judgement, and a judgement can be wrong. The audit reduces the failure; it does not eliminate it.

The other failure is silence. A source that cannot be reached is not the same as a source that contradicts. The tool reports the first as unavailable and the second as a conflict, and conflating the two would be a quiet kind of dishonesty. I would rather the report be explicit about which one it hit.

## The rule behind it

None of this is specific to research tooling. It is the same rule I apply to project pages: if a page makes a claim, the repository should be able to show it, and where it cannot, the page should say so. Arguo is that rule compiled into a pipeline. It is slower, and it is honest about what it does not know, and those two things are related.
