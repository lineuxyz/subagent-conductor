# Credits

This pack was written after reading five open-source projects closely. All five are MIT
licensed (checked in each repository's `LICENSE` file on 2026-12-01). No file was copied
verbatim; the skill, references and agents are new text. Where an idea came from a specific
project, it is listed below.

Star counts and dates are from the GitHub API on 2026-12-01.

## obra/superpowers

- URL: https://github.com/obra/superpowers
- License: MIT (Copyright (c) 2025 Jesse Vincent)
- Stars: 331,516. Last push: 2026-11-28.
- Read: `skills/subagent-driven-development/` (SKILL.md, implementer and reviewer prompt templates,
  `references/handling-reports.md`, `references/cannot-verify.md`) and
  `skills/dispatching-parallel-agents/SKILL.md`.
- Taken as ideas: one fresh subagent per task with a brief built only from what it needs; the
  "workers never spawn their own reviewers" rule; reviewer briefs must not pre-judge findings
  ("do not flag" is a smell); handing large artifacts over as files instead of pasted text;
  "turn count beats token price" when picking cheap models; status vocabulary
  (DONE / DONE_WITH_CONCERNS / BLOCKED / NEEDS_CONTEXT); never retry a stuck subagent without
  changing something.
- Weak spots we worked around: the workflow is long and bash-script driven (ledger files, review
  packages), which is a lot of ceremony for small tasks, and it gives no rule for when not to
  delegate at all. Open issues at the time included waiting/parallel-dispatch gaps and reports
  that come back inline when a report file cannot be written.

## wshobson/agents

- URL: https://github.com/wshobson/agents
- License: MIT (Copyright (c) 2024 Seth Hobson)
- Stars: 43,110. Last push: 2026-11-30.
- Read: `plugins/agent-teams/` (task coordination, file ownership, multi-reviewer patterns),
  `plugins/agent-orchestration/`, `docs/harnesses.md`.
- Taken as ideas: explicit file ownership per parallel worker and the conflict order
  (split the file, else one owner, else sequential, never two writers at once); task descriptions
  with owned files, interface contract, acceptance criteria and out-of-scope list; the cross-host
  capability notes (Codex has no per-agent tool allowlist).
- Weak spots: very large catalog with overlapping agents; much of the team workflow depends on
  experimental team tools that are not available in every host.

## VoltAgent/awesome-claude-code-subagents

- URL: https://github.com/VoltAgent/awesome-claude-code-subagents
- License: MIT (Copyright (c) 2025 VoltAgent)
- Stars: 26,874. Last push: 2026-11-02.
- Read: the frontmatter of every agent under `categories/` and several bodies in full.
- Taken as ideas: frontmatter shape (`name`, `description`, `tools`, `model`), description lines
  that say when to delegate.
- Weak spots we avoided: in our count, 106 of the definitions grant
  `Read, Write, Edit, Bash, Glob, Grep`, including the code reviewer, so "read-only reviewer" is
  not enforced by tools. Many bodies tell the agent to "query the context manager", an agent that
  does not exist in a default install. Checklists include fixed thresholds (for example coverage
  over 80%) with no project context. Our agents scope tools to the role and keep prompts short.

## affaan-m/everything-claude-code (ECC)

- URL: https://github.com/affaan-m/everything-claude-code (the API now reports it as `affaan-m/ECC`)
- License: MIT (Copyright (c) 2026 Affaan Mustafa)
- Stars: 314,333. Last push: 2026-11-30.
- Read: `rules/common/agents.md` and the orchestration skills listed in `skills/`.
- Taken as ideas: the delegation completion contract (a parent never ends its turn while children
  run, and owns collecting their results), split-role reviews.
- Weak spots we changed: its rules say "ALWAYS use parallel Task execution" and list agents to use
  "PROACTIVELY" with no cost check. Our benchmarks include cases where delegation is waste, and the
  skill keeps those inline.

## EveryInc/compound-engineering-plugin

- URL: https://github.com/EveryInc/compound-engineering-plugin
- License: MIT (Copyright (c) 2025 Every)
- Stars: 26,294. Last push: 2026-12-01.
- Read: `skills/ce-code-review/` (`references/dispatch-reviewers.md`,
  `references/validator-batch-template.md`), `skills/ce-work/`, `skills/ce-plan/`.
- Taken as ideas: reviewers must be independent (do not seed them with the parent's or another
  reviewer's findings; the parent's own read is not an independent review); a separate validation
  step that tries to reject findings before they are reported; mid-tier models for most reviewers
  with the strongest tier reserved for the highest-stakes lenses; set the model explicitly on every
  spawn; capacity errors are back-pressure, not failures; every launched agent ends in a recorded
  state.
- Weak spots: the review pipeline is long and specific to that plugin (run directories, JSON
  schemas, cross-model peers). We kept the principles and dropped the machinery.

## Host documentation

- Claude Code subagents: https://code.claude.com/docs/en/sub-agents (frontmatter fields, model
  resolution order, `Agent` tool name, built-in agents).
- OpenAI Codex subagents: https://developers.openai.com/codex/subagents (custom agent TOML fields,
  sandbox inheritance, when Codex spawns subagents).

## Notes on the sources

The star counts above are very high for repositories of this age (superpowers and ECC each report
more than 300,000). We report them as the API returned them and did not use them as evidence of
quality. None of the five ships benchmark numbers for its delegation guidance that we could
reproduce, which is why this pack includes its own.
