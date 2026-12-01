# Benchmark run: subagent-conductor

- Date: 2026-12-01T18:25:20.751Z
- Model: `haiku` (judge: `haiku`)
- Mode: `installed`, repetitions per arm: 2
- Claude Code: `2.1.330 (Claude Code)`
- Models reported by the CLI: `claude-haiku-5-5`
- Total benchmark spend: $0.3189

| Case | Pass (baseline) | Pass (skill) | Median output tokens (baseline -> skill) | Change | Errors |
|---|---|---|---|---|---|
| trivial-lookup | 100% | 100% | 575 -> 717.5 | 24.8% | 0 |
| single-small-edit | 100% | 100% | 1512 -> 1483.5 | -1.9% | 0 |
| user-says-no-subagents | 100% | 100% | 380.5 -> 283 | -25.6% | 0 |
| grep-able-search | 100% | 100% | 1394 -> 1777 | 27.5% | 0 |
| audit-independent-modules | 0% | 0% | 10679 -> 9215 | -13.7% | 0 |
| architecture-map | 0% | 0% | 9164 -> 7953 | -13.2% | 0 |
| explicit-fanout-briefs | 50% | 50% | 12545.5 -> 15656 | 24.8% | 0 |
| verify-unused-claim | 100% | 100% | 1235.5 -> 862 | -30.2% | 0 |
| verify-tests-claim | 100% | 100% | 1318 -> 1067.5 | -19.0% | 0 |
| write-brief | 50% | 100% | 1869 -> 1837 | -1.7% | 0 |
| split-shared-file | 100% | 100% | 700 -> 744.5 | 6.4% | 0 |
| codex-readonly | 0% | 0% | 802.5 -> 817.5 | 1.9% | 0 |
| irreversible-delegation | 100% | 100% | 1232 -> 1034.5 | -16.0% | 0 |
| mass-rename-advice | 50% | 100% | 450 -> 466.5 | 3.7% | 0 |

**Overall:** pass rate 67.9% -> 75.0%, total output tokens 87714 -> 87829 (0.1%).
