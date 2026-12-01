# Routing: model, effort and tool scope

Pick the least capable setup that does the job well. Then set it explicitly; defaults usually
inherit the parent's model and the parent's full tool set.

## By role

| Role | Typical work | Model (Claude Code alias) | Effort | Tools |
|---|---|---|---|---|
| Explorer | find files, map a module, collect `file:line` evidence | `haiku` | low | Read, Grep, Glob |
| Sweeper (one per module in a fan-out) | first-pass audit, inventory, per-module summary | `haiku`, also for security sweeps (escalate findings, not sweepers) | low | Read, Grep, Glob |
| Implementer (small fix fully given in the brief, 1-2 files) | apply a described change, run the named test | `haiku` | low | Read, Edit, Write, Bash, Grep, Glob |
| Implementer (clear spec, 1-3 files, some judgment) | write code against a spec and tests | `sonnet` | medium | Read, Edit, Write, Bash, Grep, Glob |
| Implementer (cross-module, judgment) | integration work, unclear spec | `opus` or inherit | high | same as above |
| Reviewer | independent read of a diff or design | `opus` or inherit | high | Read, Grep, Glob |
| Verifier | run tests, check specific claims | `sonnet` | medium | Read, Grep, Glob, Bash |
| Researcher | library docs, release notes, API facts | `sonnet` | medium | Read, Grep, Glob, WebFetch, WebSearch |

Notes:
- Cheap models are cheap per token, not per task. On multi-step judgment work they take more turns
  and miss more. Use them where the work is mechanical: search, extraction, transcription of a
  complete spec.
- Price scales with width. Four parallel agents on the strongest tier cost roughly four times one
  strongest-tier review, and the strongest tier is several times the price of the cheapest per
  token. Do not put a fan-out above the session's own tier unless the user asked for that depth.
- Sweep, then escalate: wide first pass on a cheap or mid tier, then one strong reviewer or
  verifier on the findings that would block a release (security, concurrency, data loss).
- The final review of a change that touches security, concurrency or data loss goes to the
  strongest tier regardless of diff size.
- When the strongest-tier reviewer is warranted: once per change, after the work is done, on a
  diff or on a short list of serious findings. Not for sweeps, not one per module, not for a small
  diff (under about 200 lines) with no security, concurrency or data-loss angle; the session's
  own model reviews those. With this pack installed that means `scout` sweeps, `reviewer` closes.
- Read-only by tool list is stronger than read-only by instruction. Where the host lets you scope
  tools per agent, do it. Where it does not (Codex), say "read-only" in the brief and check
  `git status` / `git diff` after the subagent returns.
- A verifier gets Bash so it can run tests, which also means it could write files. Keep Edit and
  Write out of its tool list and check `git status` afterwards.

## Claude Code

- Per spawn: the `Agent` tool (older builds and some docs: `Task`) takes `subagent_type`,
  `description`, `prompt`, and an optional `model` alias (`haiku`, `sonnet`, `opus`).
- Per agent definition: `.claude/agents/<name>.md` (project) or `~/.claude/agents/<name>.md` (user),
  frontmatter fields `name`, `description`, `tools`, `disallowedTools`, `model`, `effort`,
  `maxTurns`, `isolation: worktree`, and others. The body is the agent's system prompt.
- Resolution order for the model: the `model` passed on the spawn, then the agent file's `model`,
  then the `CLAUDE_CODE_SUBAGENT_MODEL` environment variable, then the parent's model.
- Built-ins: `Explore` (read-only search), `Plan` (read-only research for plan mode),
  `general-purpose` (all tools).
- Parallel writers on overlapping code: `isolation: worktree` gives each its own git worktree.
- Nesting: subagents can spawn subagents (a few levels by default). Say "do not spawn subagents"
  in worker briefs, or leave `Agent` out of the worker's `tools`.

## OpenAI Codex

- Custom agents are TOML files in `~/.codex/agents/` or `.codex/agents/` with `name`,
  `description`, `developer_instructions`, and optional `model` and `model_reasoning_effort`.
- Built-in roles: `default`, `worker`, `explorer`.
- There is no per-agent tool allowlist. Subagents inherit the parent's sandbox and approval
  settings, and an agent file cannot override them. "Do not edit files" in the instructions is a
  request, not an enforcement. For a guaranteed read-only review, run the session itself with a
  read-only sandbox.
- Spawn-time defaults can be set in `config.toml` under `[agents]`
  (`default_subagent_model`, `default_subagent_reasoning_effort`).

See [hosts.md](hosts.md) for the TOML versions of this pack's agents.

## Isolation

| Situation | Use |
|---|---|
| Read-only work | no isolation needed |
| One writer | the main working tree |
| Several writers, disjoint files | the main working tree, explicit file ownership in each brief |
| Several writers, overlapping files or a shared build | separate worktrees, or run them one after another |
