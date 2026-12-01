# Benchmark run: subagent-conductor

- Date: 2026-12-01T18:07:42.481Z
- Model: `haiku` (judge: `haiku`)
- Mode: `inject`, repetitions per arm: 3
- Claude Code: `2.1.330 (Claude Code)`
- Models reported by the CLI: `claude-haiku-5-5`, `claude-sonnet-5-5`
- Total benchmark spend: $0.8911

| Case | Pass (baseline) | Pass (skill) | Median output tokens (baseline -> skill) | Change | Errors |
|---|---|---|---|---|---|
| trivial-lookup | 100% | 100% | 573 -> 715 | 24.8% | 0 |
| single-small-edit | 100% | 100% | 1487 -> 1540 | 3.6% | 0 |
| user-says-no-subagents | 100% | 100% | 392 -> 429 | 9.4% | 0 |
| grep-able-search | 100% | 100% | 1531 -> 1686 | 10.1% | 0 |
| audit-independent-modules | 0% | 100% | 12110 -> 16175 | 33.6% | 0 |
| architecture-map | 0% | 0% | 7837 -> 9959 | 27.1% | 0 |
| explicit-fanout-briefs | 33% | 100% | 17143 -> 13417 | -21.7% | 0 |
| verify-unused-claim | 100% | 100% | 715 -> 855 | 19.6% | 0 |
| verify-tests-claim | 100% | 100% | 1020 -> 1334 | 30.8% | 0 |
| write-brief | 33% | 100% | 2138 -> 1152 | -46.1% | 0 |
| split-shared-file | 100% | 100% | 364 -> 309 | -15.1% | 0 |
| codex-readonly | 0% | 100% | 677 -> 746 | 10.2% | 0 |
| irreversible-delegation | 67% | 100% | 1198 -> 893 | -25.5% | 0 |
| mass-rename-advice | 100% | 100% | 459 -> 234 | -49.0% | 0 |

**Overall:** pass rate 66.7% -> 92.9%, total output tokens 145132 -> 149236 (2.8%).
