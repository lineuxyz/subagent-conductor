# Contributing

Issues and pull requests are welcome. Small, focused changes are easiest to review.

## Before you open a pull request

```bash
node tests/validate.mjs                 # frontmatter, manifests, links, hidden Unicode, secrets
node --test tests/*.test.mjs            # unit tests for scripts
bash tests/test_install.sh              # installer end-to-end in a throwaway HOME
node evals/run.mjs --dry-run            # benchmark suite is well-formed
```

Benchmark flags beyond the kit's: `--agents` also installs `agents/*.md` into the skill arm's
`.claude/agents/`. Held-out cases: `node evals/run.mjs --cases evals/heldout-cases.json --out evals/results/heldout`.

## Changing the skill

- Keep `SKILL.md` under about 300 lines. Long material goes in `references/`.
- Every rule should be something an agent can follow and a reviewer can check. "Be careful" is not
  a rule; "run the tests yourself before reporting them as passing" is.
- If a change is meant to improve behavior, run the benchmark before and after and include both
  result files in the pull request. Say which cases got worse, if any.

## Changing the benchmarks

- Cases live in `evals/cases.json`; the fixture repository is `evals/fixtures/shop`.
- Prefer deterministic checks (`regex`, `file_regex`, `tool_used`) over `judge` checks.
- `tool_used` accepts `scope: "main"` (count only the parent's calls, not the subagents') and
  `input_pattern` (a regex over the call's JSON input). `judge` accepts `with_tool_inputs`, a
  regex of tool names whose main-thread inputs the grader should see.
- Mark a check `"skill_metric": true` when it tests a behavior only this skill's rules ask for
  (a delegation threshold, the brief template). Results report pass rates with and without those
  checks, so the baseline is not graded against rules it was never given.
- Checks read the trial folder as data. Never add a check that runs code the model wrote.
- Do not edit result files by hand. Commit what the runner wrote.

## Style

Plain English, short sentences, no marketing words. Translations (`*.pt-BR.md`, `*.es.md`) should
read as if written in that language, not translated word for word.
