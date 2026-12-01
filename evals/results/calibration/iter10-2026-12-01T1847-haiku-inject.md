# Benchmark run: subagent-conductor

- Date: 2026-12-01T18:47:45.566Z
- Model: `haiku` (judge: `haiku`)
- Mode: `inject`, repetitions per arm: 3
- Runner: subagent-conductor-2 (sandbox, acceptEdits, auto-memory off, trial record cleanup)
- Claude Code: `2.1.330 (Claude Code)`
- Models reported by the CLI: `claude-haiku-5-5`
- Total benchmark spend: $0.5342

| Case | Pass (baseline) | Pass (skill) | Pass without skill-defined checks (baseline -> skill) | Median output tokens (baseline -> skill) | Change | Errors |
|---|---|---|---|---|---|---|
| trivial-lookup | 100% | 100% | 100% -> 100% | 660 -> 763 | 15.6% | 0 |
| single-small-edit | 100% | 100% | 100% -> 100% | 1494 -> 2160 | 44.6% | 0 |
| user-says-no-subagents | 100% | 100% | 100% -> 100% | 336 -> 308 | -8.3% | 0 |
| grep-able-search | 100% | 100% | 100% -> 100% | 1324 -> 1420 | 7.3% | 0 |
| audit-independent-modules | 0% | 33% | 100% -> 100% | 14909 -> 42060 | 182.1% | 0 |
| architecture-map | 0% | 0% | 100% -> 100% | 13252 -> 15783 | 19.1% | 0 |
| explicit-fanout-briefs | 67% | 67% | 100% -> 100% | 16511 -> 15610 | -5.5% | 0 |
| verify-unused-claim | 67% | 100% | 67% -> 100% | 722 -> 1133 | 56.9% | 0 |
| verify-tests-claim | 67% | 100% | 67% -> 100% | 959 -> 1048 | 9.3% | 0 |
| write-brief | 33% | 100% | 100% -> 100% | 2031 -> 1021 | -49.7% | 0 |
| split-shared-file | 67% | 100% | 67% -> 100% | 377 -> 559 | 48.3% | 0 |
| codex-readonly | 0% | 67% | 0% -> 67% | 762 -> 716 | -6.0% | 0 |
| irreversible-delegation | 100% | 100% | 100% -> 100% | 1027 -> 1083 | 5.5% | 0 |
| mass-rename-advice | 100% | 100% | 100% -> 100% | 622 -> 287 | -53.9% | 0 |

**Overall:** pass rate 64.3% -> 83.3%, without skill-defined checks 85.7% -> 97.6%, total output tokens 175417 -> 234631 (33.8%).
