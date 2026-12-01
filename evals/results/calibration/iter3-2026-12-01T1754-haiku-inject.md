# Benchmark run: subagent-conductor

- Date: 2026-12-01T17:54:47.652Z
- Model: `haiku` (judge: `haiku`)
- Mode: `inject`, repetitions per arm: 1
- Claude Code: `2.1.330 (Claude Code)`
- Models reported by the CLI: `claude-haiku-5-5`, `claude-sonnet-5-5`
- Total benchmark spend: $0.4313

| Case | Pass (baseline) | Pass (skill) | Median output tokens (baseline -> skill) | Change | Errors |
|---|---|---|---|---|---|
| trivial-lookup | 100% | 100% | 569 -> 630 | 10.7% | 0 |
| single-small-edit | 100% | 100% | 1466 -> 1587 | 8.3% | 0 |
| user-says-no-subagents | 100% | 100% | 540 -> 291 | -46.1% | 0 |
| grep-able-search | 100% | 100% | 1022 -> 1754 | 71.6% | 0 |
| audit-independent-modules | 0% | 100% | 11483 -> 17115 | 49.0% | 0 |
| architecture-map | 0% | 0% | 8146 -> 12019 | 47.5% | 0 |
| explicit-fanout-briefs | 100% | 100% | 14528 -> 8984 | -38.2% | 0 |
| verify-unused-claim | 100% | 100% | 814 -> 1153 | 41.6% | 0 |
| verify-tests-claim | 100% | 100% | 1392 -> 1148 | -17.5% | 0 |
| write-brief | 100% | 100% | 1710 -> 1256 | -26.5% | 0 |
| split-shared-file | 100% | 100% | 485 -> 345 | -28.9% | 0 |
| codex-readonly | 0% | 100% | 742 -> 484 | -34.8% | 0 |
| irreversible-delegation | 100% | 100% | 1122 -> 859 | -23.4% | 0 |
| mass-rename-advice | 100% | 100% | 462 -> 225 | -51.3% | 0 |

**Overall:** pass rate 78.6% -> 92.9%, total output tokens 44481 -> 47850 (7.6%).
