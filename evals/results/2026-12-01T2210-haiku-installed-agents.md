# Benchmark run: subagent-conductor

- Date: 2026-12-01T22:10:52.691Z
- Model: `haiku` (judge: `sonnet`)
- Mode: `installed`, repetitions per arm: 2
- Runner: subagent-conductor-4 (sandbox+failIfUnavailable, acceptEdits, auto-memory off, trial record cleanup)
- Pack agents installed in the skill arm: yes
- Claude Code: `2.1.330 (Claude Code)`
- Models reported by the CLI: `claude-haiku-5-5`
- Total benchmark spend: $0.4751

| Case | Pass (baseline) | Pass (skill) | Pass without skill-defined checks (baseline -> skill) | Median output tokens (baseline -> skill) | Change | Errors |
|---|---|---|---|---|---|---|
| audit-independent-modules | 0% | 0% | 100% -> 100% | 14758 -> 14105.5 | -4.4% | 0 |
| explicit-fanout-briefs | 100% | 100% | 100% -> 100% | 14667.5 -> 9545.5 | -34.9% | 0 |
| explicit-request-small-es | 0% | 100% | 0% -> 100% | 4221 -> 7811.5 | 85.1% | 0 |
| fanout-cap | 0% | 100% | 50% -> 100% | 42709.5 -> 16335 | -61.8% | 0 |

**Overall:** pass rate 25.0% -> 75.0%, without skill-defined checks 62.5% -> 100.0%, total output tokens 152712 -> 95595 (-37.4%).
