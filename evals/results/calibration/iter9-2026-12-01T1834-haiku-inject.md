# Benchmark run: subagent-conductor

- Date: 2026-12-01T18:34:40.976Z
- Model: `haiku` (judge: `haiku`)
- Mode: `inject`, repetitions per arm: 1
- Runner: subagent-conductor-2 (sandbox, acceptEdits, auto-memory off, trial record cleanup)
- Claude Code: `2.1.330 (Claude Code)`
- Models reported by the CLI: `claude-haiku-5-5`
- Total benchmark spend: $0.0114

| Case | Pass (baseline) | Pass (skill) | Pass without skill-defined checks (baseline -> skill) | Median output tokens (baseline -> skill) | Change | Errors |
|---|---|---|---|---|---|---|
| trivial-lookup | 100% | 100% | 100% -> 100% | 1142 -> 758 | -33.6% | 0 |
| write-brief | 100% | 0% | 100% -> 100% | 1863 -> 1214 | -34.8% | 0 |

**Overall:** pass rate 100.0% -> 50.0%, without skill-defined checks 100.0% -> 100.0%, total output tokens 3005 -> 1972 (-34.4%).
