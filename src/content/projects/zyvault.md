---
name: ZyVault
tagline: Local-first data management for Windows, where every number can be traced to the rows that produced it.
headline: A Python and PySide6 desktop application that imports the files you already have, previews them before storing anything, and keeps each original byte for byte beside typed records in a SQLite vault on your own machine.
status: Active
license: Custom
version: 1.0.0
language: Python
year: "2026"
repo: https://github.com/izynu/ZyVault
docs: https://izynu.github.io/ZyVault/
order: 2
facts:
  - label: Export formats
    value: "12"
  - label: Application pages
    value: "11"
  - label: Date ranges
    value: "18"
stack:
  - Python 3.12
  - PySide6
  - SQLite
  - pandas
  - PyInstaller
  - Inno Setup 6
limits:
  - It runs on Windows only. The build must run on Windows because the PySide6 runtime it packages is platform-specific, and there is no macOS or Linux installer.
  - It is a single-machine vault. Records are stored locally and there is no account, sync or multi-user access; a portable bundle moves data between machines, but nothing merges two vaults.
  - It makes no AI calls and does no interpretation. Counts, sums, medians and growth are deterministic arithmetic, so a question outside that model is a filter, not a summary.
  - The licence is a custom one, not an SPDX identifier. Third-party libraries keep their own licences, listed in docs/THIRD-PARTY-NOTICES.md.
sources:
  - README.md
  - LICENSE
  - requirements.txt
  - docs/THIRD-PARTY-NOTICES.md
  - site/
features:
  - title: "An import that previews before it writes"
    detail: "Files arrive by drag and drop, in batches or one at a time. The format is detected from the bytes rather than the extension, and the preview shows columns, inferred types, missing values, duplicate groups, ambiguous dates and quality warnings before anything is committed."
  - title: "The original file survives the import"
    detail: "Each source file is kept byte for byte beside its checksum, and the parsed records go into SQLite with types and indexes. A report can be traced back to the exact file it came from."
  - title: "One date range governs every page"
    detail: "Eighteen ranges, from today and the last 90 days to a financial year or a custom window, apply to browsing, analytics and every export, and each report records the range it was built with."
  - title: "Deterministic analytics, no invention"
    detail: "Counts, sums, averages, medians, distinct counts, standard deviation, variance and period-over-period growth are computed with exact decimal arithmetic. No value is guessed and no model is involved."
  - title: "Twelve exports with real structure"
    detail: "XLSX, CSV, ODS, DOCX, PDF, HTML, TXT, PPTX, JSON, XML, Parquet and SQL. Word documents carry page numbers and repeating table headers, PDFs wrap long tables across numbered pages, and spreadsheets keep real dates, numbers and frozen headers."
  - title: "Backups and recovery that keep the data"
    detail: "Online SQLite backups, portable .zyvbundle archives, recovery from an existing folder and integrity checks, with an uninstaller that removes the program but never the vault."
---

## Why it exists

Data arrives as a folder of files, not as a schema. A spreadsheet from one system, a CSV export from another, a PDF report and a set of images end up in the same place, and the tools that open them each know only their own format. ZyVault was built around a single question: what would it take to bring that folder under control without sending anything to a server?

The application is a Windows desktop program written in Python with PySide6. Every record, original file, index and report stays on the machine it was imported on. There is no cloud database, no mandatory account and no telemetry. The only network request the application can make is an optional version check against the GitHub releases API, and that can be switched off in Settings.

## What it does

The import centre reads individual files, folders or mixed batches, and analyses each one before writing: format, delimiter, encoding, column types, date order, identifiers, duplicates and quality problems all appear in a preview. The original file is stored byte for byte alongside the parsed records, so nothing is lost when the interpretation moves on.

From there, datasets are categorised, columns are given logical types and roles, relationships between datasets are proposed, duplicate records are detected, and each import produces a quality score. The data explorer offers a paginated table, a column manager, global search, filters, sorting and grouping, and saved views keep a filter set for later.

## How the numbers stay checkable

Every page respects one active date range. Every export and every report records the range it was built with. Analytics are deterministic: exact decimal arithmetic, no model, no estimate, and no value that was not in the rows.

The same rule shapes the export. The twelve formats carry real structure rather than a wall of text: page numbers and repeating headers in Word, numbered pages and wrapped tables in PDF, native dates, numbers and frozen headers in spreadsheets. A report that leaves the application is still a document someone can check.

## The reference dataset

The project was tested against a genuine biometric terminal export: 45,060 attendance punches and 1,815 operator audit events from a device that records entry, exit, enrolment and administrator actions. That data exposed the cases generic tools get wrong, including identifiers printed with leading zeros, a UTF-16 byte-order mark in the header row, a log that begins at a factory reset, and shifts that cross midnight. Each case is handled explicitly rather than assumed away, and the reference analysis is kept in the repository.

## Safety, and what it does not do

Backups can be manual or scheduled and are checked for integrity. A portable `.zyvbundle` archive moves a vault, and recovery can rebuild one from an existing folder. The uninstaller removes the program but never the data, and the vault lives separately from the program directory by default.

The limits are stated as plainly as the features. It is a Windows-only, single-machine tool with no sync and no multi-user access. It does not interpret data or answer questions in natural language outside its report templates. And its licence is a custom one, so anyone redistributing it should read the licence and the third-party notices rather than assume an OSI template.
