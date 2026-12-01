# Benchmark run: subagent-conductor

- Date: 2026-12-01T17:57:27.528Z
- Model: `haiku` (judge: `haiku`)
- Mode: `inject`, repetitions per arm: 1
- Claude Code: `2.1.330 (Claude Code)`
- Models reported by the CLI: `claude-haiku-5-5`
- Total benchmark spend: $0.1030

| Case | Pass (baseline) | Pass (skill) | Median output tokens (baseline -> skill) | Change | Errors |
|---|---|---|---|---|---|
| audit-independent-modules | 0% | 100% | 7504 -> 42316 | 463.9% | 0 |
| architecture-map | 0% | 0% | 8980 -> 8995 | 0.2% | 0 |
| explicit-fanout-briefs | 100% | 100% | 14273 -> 12618 | -11.6% | 0 |

**Overall:** pass rate 33.3% -> 66.7%, total output tokens 30757 -> 63929 (107.9%).
