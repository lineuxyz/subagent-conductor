# Benchmark run: subagent-conductor

- Date: 2026-12-01T21:44:36.258Z
- Model: `sonnet` (judge: `sonnet`)
- Mode: `inject`, repetitions per arm: 2
- Runner: subagent-conductor-3 (sandbox, acceptEdits, auto-memory off, trial record cleanup)
- Claude Code: `2.1.330 (Claude Code)`
- Models reported by the CLI: `claude-haiku-5-5`, `claude-sonnet-5-5`
- Total benchmark spend: $1.8846

| Case | Pass (baseline) | Pass (skill) | Pass without skill-defined checks (baseline -> skill) | Median output tokens (baseline -> skill) | Change | Errors |
|---|---|---|---|---|---|---|
| trivial-lookup | 100% | 100% | 100% -> 100% | 307.5 -> 306.5 | -0.3% | 0 |
| single-small-edit | 100% | 100% | 100% -> 100% | 552.5 -> 583 | 5.5% | 0 |
| audit-independent-modules | 0% | 100% | 100% -> 100% | 5617.5 -> 27714.5 | 393.4% | 0 |
| verify-unused-claim | 100% | 100% | 100% -> 100% | 546.5 -> 778.5 | 42.5% | 0 |
| verify-tests-claim | 100% | 100% | 100% -> 100% | 780.5 -> 658.5 | -15.6% | 0 |
| write-brief | 0% | 100% | 100% -> 100% | 1207 -> 1172 | -2.9% | 0 |
| codex-readonly | 0% | 100% | 0% -> 100% | 723.5 -> 616 | -14.9% | 0 |

**Overall:** pass rate 57.1% -> 100.0%, without skill-defined checks 85.7% -> 100.0%, total output tokens 19470 -> 63658 (227.0%).
