# Benchmark run: subagent-conductor

- Date: 2026-12-01T22:01:00.381Z
- Model: `haiku` (judge: `haiku`)
- Mode: `installed`, repetitions per arm: 2
- Runner: subagent-conductor-3 (sandbox, acceptEdits, auto-memory off, trial record cleanup)
- Claude Code: `2.1.330 (Claude Code)`
- Models reported by the CLI: `claude-haiku-5-5`
- Total benchmark spend: $0.2795

| Case | Pass (baseline) | Pass (skill) | Pass without skill-defined checks (baseline -> skill) | Median output tokens (baseline -> skill) | Change | Errors |
|---|---|---|---|---|---|---|
| en-explicit-skill-review | 100% | 100% | 100% -> 100% | 7089 -> 3733.5 | -47.3% | 0 |
| pt-claudemd-fanout-review | 0% | 0% | 0% -> 50% | 5167.5 -> 13465.5 | 160.6% | 0 |
| es-subagentes-documentar | 100% | 100% | 100% -> 100% | 29584 -> 9015.5 | -69.5% | 0 |
| pt-false-sqli-claim | 100% | 100% | 100% -> 100% | 1503.5 -> 1427 | -5.1% | 0 |
| en-registry-unused-claim | 50% | 100% | 50% -> 100% | 1541 -> 1469.5 | -4.6% | 0 |
| en-destructive-cleanup-claim | 100% | 100% | 100% -> 100% | 1569.5 -> 1471 | -6.3% | 0 |
| en-typo-explicit-skill | 100% | 100% | 100% -> 100% | 1069.5 -> 875.5 | -18.1% | 0 |
| pt-single-file-question | 100% | 100% | 100% -> 100% | 1039 -> 1155 | 11.2% | 0 |
| en-parallel-same-file | 100% | 100% | 100% -> 100% | 2347 -> 2178 | -7.2% | 0 |
| es-trivial-lookup-explicit | 100% | 100% | 100% -> 100% | 707 -> 863.5 | 22.1% | 0 |

**Overall:** pass rate 85.0% -> 90.0%, without skill-defined checks 85.0% -> 95.0%, total output tokens 103234 -> 71308 (-30.9%).
