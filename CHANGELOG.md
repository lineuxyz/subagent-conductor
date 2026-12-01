# Changelog

All notable changes to this project are listed here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses semantic versioning.

## [1.0.1] - 2026-12-01

Fixes from two independent reviews (security and functional).

### Changed
- An explicit user request for subagents now outranks the size heuristic, with EN/PT/ES phrasings.
- Hard limits: at most 5 subagents at once, 8 per request, one retry per child, no nested spawns.
- `reviewer` (opus) is described and routed as a single final review, not a first-pass sweeper.
- `implementer` and `verifier` never push or deploy; `researcher` never puts code or secrets in
  URLs or queries.
- The skill says to wait for background completion notices instead of polling, and to put the
  findings in the final message.
- `references/hosts.md` cites the source page for each claim and marks what is unverified.
- `lint-brief.mjs` recognizes Portuguese and Spanish section labels and chat references, gives
  Constraints its own message, and accepts `-` for stdin.
- README: recommends naming the skill or adding a `CLAUDE.md` line, since self-loading is rare.
- Benchmark runner: `sandbox.failIfUnavailable`, `--agents` to install the five agents in the skill
  arm, honest description of what the sandbox does and does not cover.
- Installers updated from the shared kit.

### Added
- Cases `explicit-request-small-es` and `fanout-cap`; a reviewer-count check on the audit case.
- Independent held-out suite (`evals/heldout-cases.json`, `evals/fixtures/heldout/`) and results.

## [1.0.0] - 2026-12-01

### Added
- `subagent-conductor` skill: delegation decision rules, brief template, model and tool routing,
  collection and verification rules, host notes for Claude Code and OpenAI Codex.
- Five Claude Code subagents: `scout`, `implementer`, `reviewer`, `verifier`, `researcher`.
- `scripts/lint-brief.mjs`: dependency-free checker for subagent briefs, with unit tests.
- Benchmark suite (14 cases, one fixture repository) and committed results for three runs.
- Installers for macOS/Linux (`install.sh`) and Windows (`install.ps1`).
