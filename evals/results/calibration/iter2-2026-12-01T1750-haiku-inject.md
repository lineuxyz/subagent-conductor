# Benchmark run: subagent-conductor

- Date: 2026-12-01T17:50:46.315Z
- Model: `haiku` (judge: `haiku`)
- Mode: `inject`, repetitions per arm: 1
- Claude Code: `2.1.330 (Claude Code)`
- Models reported by the CLI: `claude-haiku-5-5`, `claude-opus-5-5`
- Total benchmark spend: $0.5018

| Case | Pass (baseline) | Pass (skill) | Median output tokens (baseline -> skill) | Change | Errors |
|---|---|---|---|---|---|
| trivial-lookup | 100% | 100% | 765 -> 702 | -8.2% | 0 |
| audit-independent-modules | 0% | 100% | 10746 -> 15620 | 45.4% | 0 |
| architecture-map | 0% | 0% | 11201 -> 10399 | -7.2% | 0 |
| explicit-fanout-briefs | 0% | 100% | 17658 -> 13741 | -22.2% | 0 |

**Overall:** pass rate 25.0% -> 75.0%, total output tokens 40370 -> 40462 (0.2%).
