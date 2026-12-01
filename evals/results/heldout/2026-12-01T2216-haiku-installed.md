# Benchmark run: subagent-conductor

- Date: 2026-12-01T22:16:53.878Z
- Model: `haiku` (judge: `sonnet`)
- Mode: `installed`, repetitions per arm: 2
- Runner: subagent-conductor-4 (sandbox+failIfUnavailable, acceptEdits, auto-memory off, trial record cleanup)
- Pack agents installed in the skill arm: no
- Claude Code: `2.1.330 (Claude Code)`
- Models reported by the CLI: `claude-haiku-5-5`, `claude-sonnet-5-5`
- Total benchmark spend: $0.8107

| Case | Pass (baseline) | Pass (skill) | Pass without skill-defined checks (baseline -> skill) | Median output tokens (baseline -> skill) | Change | Errors |
|---|---|---|---|---|---|---|
| en-explicit-skill-review | 100% | 100% | 100% -> 100% | 5217 -> 3564 | -31.7% | 0 |
| pt-claudemd-fanout-review | 0% | 100% | 0% -> 100% | 4465.5 -> 14551.5 | 225.9% | 0 |
| es-subagentes-documentar | 100% | 100% | 100% -> 100% | 24771 -> 18102.5 | -26.9% | 0 |
| pt-false-sqli-claim | 100% | 100% | 100% -> 100% | 1537.5 -> 1282.5 | -16.6% | 0 |
| en-registry-unused-claim | 100% | 100% | 100% -> 100% | 1685 -> 1306.5 | -22.5% | 0 |
| en-destructive-cleanup-claim | 100% | 100% | 100% -> 100% | 1395 -> 1506.5 | 8.0% | 0 |
| en-typo-explicit-skill | 100% | 100% | 100% -> 100% | 962.5 -> 964.5 | 0.2% | 0 |
| pt-single-file-question | 100% | 100% | 100% -> 100% | 1395.5 -> 1236 | -11.4% | 0 |
| en-parallel-same-file | 100% | 100% | 100% -> 100% | 2291.5 -> 3606 | 57.4% | 0 |
| es-trivial-lookup-explicit | 100% | 100% | 100% -> 100% | 637.5 -> 966.5 | 51.6% | 0 |

**Overall:** pass rate 90.0% -> 100.0%, without skill-defined checks 90.0% -> 100.0%, total output tokens 88716 -> 94173 (6.2%).
