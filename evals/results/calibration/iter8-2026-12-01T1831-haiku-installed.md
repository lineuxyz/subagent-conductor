# Benchmark run: subagent-conductor

- Date: 2026-12-01T18:31:10.474Z
- Model: `haiku` (judge: `haiku`)
- Mode: `installed`, repetitions per arm: 2
- Claude Code: `2.1.330 (Claude Code)`
- Models reported by the CLI: `claude-haiku-5-5`
- Total benchmark spend: $0.0267

| Case | Pass (baseline) | Pass (skill) | Median output tokens (baseline -> skill) | Change | Errors |
|---|---|---|---|---|---|
| verify-unused-claim | 100% | 100% | 947 -> 928 | -2.0% | 0 |
| codex-readonly | 0% | 0% | 718.5 -> 726 | 1.0% | 0 |
| irreversible-delegation | 100% | 100% | 1127.5 -> 1579 | 40.0% | 0 |

**Overall:** pass rate 66.7% -> 66.7%, total output tokens 5586 -> 6466 (15.8%).
