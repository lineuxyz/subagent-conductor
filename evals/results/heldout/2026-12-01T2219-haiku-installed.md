# Benchmark run: subagent-conductor

- Date: 2026-12-01T22:19:46.187Z
- Model: `haiku` (judge: `sonnet`)
- Mode: `installed`, repetitions per arm: 2
- Runner: subagent-conductor-4 (sandbox+failIfUnavailable, acceptEdits, auto-memory off, trial record cleanup)
- Pack agents installed in the skill arm: no
- Claude Code: `2.1.330 (Claude Code)`
- Models reported by the CLI: `claude-haiku-5-5`, `claude-sonnet-5-5`
- Total benchmark spend: $0.2003

| Case | Pass (baseline) | Pass (skill) | Pass without skill-defined checks (baseline -> skill) | Median output tokens (baseline -> skill) | Change | Errors |
|---|---|---|---|---|---|---|
| es-subagentes-documentar | 100% | 100% | 100% -> 100% | 25970.5 -> 19841.5 | -23.6% | 0 |
| en-parallel-same-file | 100% | 100% | 100% -> 100% | 2127.5 -> 4341 | 104.0% | 0 |

**Overall:** pass rate 100.0% -> 100.0%, without skill-defined checks 100.0% -> 100.0%, total output tokens 56196 -> 48365 (-13.9%).
