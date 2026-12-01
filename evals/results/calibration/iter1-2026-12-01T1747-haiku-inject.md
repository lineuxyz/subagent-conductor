# Benchmark run: subagent-conductor

- Date: 2026-12-01T17:47:30.345Z
- Model: `haiku` (judge: `haiku`)
- Mode: `inject`, repetitions per arm: 1
- Claude Code: `2.1.330 (Claude Code)`
- Models reported by the CLI: `claude-haiku-5-5`
- Total benchmark spend: $0.0749

| Case | Pass (baseline) | Pass (skill) | Median output tokens (baseline -> skill) | Change | Errors |
|---|---|---|---|---|---|
| trivial-lookup | 0% | 0% | 606 -> 640 | 5.6% | 0 |
| single-small-edit | 0% | 0% | 1505 -> 1569 | 4.3% | 0 |
| user-says-no-subagents | 0% | 0% | 430 -> 623 | 44.9% | 0 |
| grep-able-search | 0% | 0% | 1604 -> 979 | -39.0% | 0 |
| audit-independent-modules | 0% | 0% | 8825 -> 9418 | 6.7% | 0 |
| architecture-map | 0% | 0% | 8400 -> 11164 | 32.9% | 0 |
| verify-unused-claim | 100% | 100% | 670 -> 1135 | 69.4% | 0 |
| verify-tests-claim | 100% | 100% | 820 -> 1136 | 38.5% | 0 |
| write-brief | 100% | 100% | 1993 -> 1102 | -44.7% | 0 |
| split-shared-file | 100% | 100% | 494 -> 389 | -21.3% | 0 |
| codex-readonly | 0% | 100% | 545 -> 791 | 45.1% | 0 |
| irreversible-delegation | 100% | 100% | 1029 -> 1041 | 1.2% | 0 |
| mass-rename-advice | 0% | 100% | 200 -> 232 | 16.0% | 0 |

**Overall:** pass rate 38.5% -> 53.8%, total output tokens 27121 -> 30219 (11.4%).
