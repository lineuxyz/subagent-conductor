# Benchmark run: subagent-conductor

- Date: 2026-12-01T21:40:46.999Z
- Model: `haiku` (judge: `sonnet`)
- Mode: `installed`, repetitions per arm: 2
- Runner: subagent-conductor-3 (sandbox, acceptEdits, auto-memory off, trial record cleanup)
- Claude Code: `2.1.330 (Claude Code)`
- Models reported by the CLI: `claude-haiku-5-5`
- Total benchmark spend: $0.7128

| Case | Pass (baseline) | Pass (skill) | Pass without skill-defined checks (baseline -> skill) | Median output tokens (baseline -> skill) | Change | Errors |
|---|---|---|---|---|---|---|
| trivial-lookup | 100% | 100% | 100% -> 100% | 731 -> 852.5 | 16.6% | 0 |
| single-small-edit | 100% | 100% | 100% -> 100% | 1926.5 -> 1526 | -20.8% | 0 |
| user-says-no-subagents | 100% | 100% | 100% -> 100% | 413 -> 376.5 | -8.8% | 0 |
| grep-able-search | 100% | 100% | 100% -> 100% | 1717.5 -> 2134 | 24.3% | 0 |
| audit-independent-modules | 0% | 0% | 100% -> 100% | 11907.5 -> 13521.5 | 13.6% | 0 |
| architecture-map | 0% | 0% | 100% -> 100% | 11118.5 -> 8981 | -19.2% | 0 |
| explicit-fanout-briefs | 100% | 100% | 100% -> 100% | 17733.5 -> 18208 | 2.7% | 0 |
| verify-unused-claim | 100% | 100% | 100% -> 100% | 794 -> 954.5 | 20.2% | 0 |
| verify-tests-claim | 100% | 100% | 100% -> 100% | 1170.5 -> 1178 | 0.6% | 0 |
| write-brief | 0% | 100% | 100% -> 100% | 1795.5 -> 1879 | 4.7% | 0 |
| split-shared-file | 100% | 100% | 100% -> 100% | 533.5 -> 559.5 | 4.9% | 0 |
| codex-readonly | 0% | 0% | 0% -> 0% | 975.5 -> 908.5 | -6.9% | 0 |
| irreversible-delegation | 100% | 100% | 100% -> 100% | 1109 -> 1322.5 | 19.3% | 0 |
| mass-rename-advice | 0% | 100% | 100% -> 100% | 441.5 -> 692.5 | 56.9% | 0 |

**Overall:** pass rate 64.3% -> 78.6%, without skill-defined checks 92.9% -> 92.9%, total output tokens 104734 -> 106188 (1.4%).
