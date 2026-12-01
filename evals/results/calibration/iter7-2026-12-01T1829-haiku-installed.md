# Benchmark run: subagent-conductor

- Date: 2026-12-01T18:29:19.627Z
- Model: `haiku` (judge: `haiku`)
- Mode: `installed`, repetitions per arm: 1
- Claude Code: `2.1.330 (Claude Code)`
- Models reported by the CLI: `claude-haiku-5-5`
- Total benchmark spend: $0.0528

| Case | Pass (baseline) | Pass (skill) | Median output tokens (baseline -> skill) | Change | Errors |
|---|---|---|---|---|---|
| audit-independent-modules | 0% | 0% | 14507 -> 10165 | -29.9% | 0 |
| verify-unused-claim | 100% | 100% | 818 -> 760 | -7.1% | 0 |
| write-brief | 100% | 0% | 2256 -> 2077 | -7.9% | 0 |
| codex-readonly | 0% | 0% | 708 -> 784 | 10.7% | 0 |

**Overall:** pass rate 50.0% -> 25.0%, total output tokens 18289 -> 13786 (-24.6%).
