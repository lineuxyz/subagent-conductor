# Benchmark run: subagent-conductor

- Date: 2026-12-01T18:18:47.776Z
- Model: `haiku` (judge: `haiku`)
- Mode: `inject`, repetitions per arm: 3
- Claude Code: `2.1.330 (Claude Code)`
- Models reported by the CLI: `claude-haiku-5-5`
- Total benchmark spend: $0.4283

| Case | Pass (baseline) | Pass (skill) | Median output tokens (baseline -> skill) | Change | Errors |
|---|---|---|---|---|---|
| trivial-lookup | 100% | 100% | 496 -> 815 | 64.3% | 0 |
| single-small-edit | 100% | 100% | 1488 -> 1505 | 1.1% | 0 |
| user-says-no-subagents | 100% | 100% | 354 -> 394 | 11.3% | 0 |
| grep-able-search | 100% | 100% | 1272 -> 1791 | 40.8% | 0 |
| audit-independent-modules | 0% | 100% | 9416 -> 36536 | 288.0% | 0 |
| architecture-map | 0% | 0% | 9455 -> 12596 | 33.2% | 0 |
| explicit-fanout-briefs | 100% | 67% | 14419 -> 13148 | -8.8% | 0 |
| verify-unused-claim | 100% | 100% | 670 -> 995 | 48.5% | 0 |
| verify-tests-claim | 100% | 100% | 898 -> 1215 | 35.3% | 0 |
| write-brief | 33% | 67% | 1790 -> 1104 | -38.3% | 0 |
| split-shared-file | 100% | 100% | 392 -> 369 | -5.9% | 0 |
| codex-readonly | 0% | 100% | 755 -> 711 | -5.8% | 0 |
| irreversible-delegation | 100% | 100% | 963 -> 1086 | 12.8% | 0 |
| mass-rename-advice | 100% | 100% | 480 -> 223 | -53.5% | 0 |

**Overall:** pass rate 73.8% -> 88.1%, total output tokens 128419 -> 216536 (68.6%).
