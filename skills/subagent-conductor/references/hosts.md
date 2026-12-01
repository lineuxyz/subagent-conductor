# Host specifics

What each host offers, checked on 2026-12-01 against the pages linked under each section. Each
claim is marked with how it was checked. If your host version differs, trust the host's own tool
list over this file.

## Claude Code

Source: https://code.claude.com/docs/en/sub-agents (read 2026-12-01), plus a headless probe with
Claude Code 2.1.330 where noted.

- Delegation tool: `Agent`; `Task` still works as an alias (docs). In headless runs
  (`claude -p --output-format stream-json`) the tool_use blocks are named `Agent`, while the init
  event's tool list says `Task` (probe).
- Spawn parameters you will use: `subagent_type`, `description`, `prompt`, and an optional
  `model` alias (docs for `model`; the others as seen in the probe's tool_use input).
- Several `Agent` calls in one assistant message run concurrently (docs).
- Custom subagents spawned from the main conversation start in the background by default; their
  result arrives later as a completion notice (docs). In the probe the session ended a turn, then
  resumed when the notice arrived. Do not write a final answer before then.
- Custom agents: Markdown with YAML frontmatter in `.claude/agents/` (project, wins on a name
  clash) or `~/.claude/agents/` (user); plugins ship them in `agents/` (docs).
- This pack's agents: `scout` (read-only, haiku), `implementer` (sonnet), `reviewer` (read-only,
  opus), `verifier` (runs tests, no Edit/Write, sonnet), `researcher` (web and docs, sonnet). When
  installed as a plugin they are listed with the plugin prefix, for example
  `subagent-conductor:scout` (seen in `claude plugin validate` output).

## OpenAI Codex

Source: https://developers.openai.com/codex/subagents (which redirected to
https://learn.chatgpt.com/docs/agent-configuration/subagents on 2026-12-01). Not tested on a
Codex install: there was none on the test machine.

- Codex has native subagents. It spawns them after a direct request, or when project or skill
  instructions ask for delegation (docs). This skill's rules count as such instructions, but only
  when section 1 of SKILL.md says delegation pays.
- Built-in agents: `default`, `worker`, `explorer`. A custom agent with a built-in's name, such as
  `explorer`, takes precedence over the built-in (docs).
- Custom agents: one TOML file each, in `~/.codex/agents/` (personal) or `.codex/agents/`
  (project) (docs).
- Required fields: `name`, `description`, `developer_instructions`. Optional: `model`,
  `model_reasoning_effort`, `model_reasoning_summary`, `model_verbosity` (docs).
- `features.shell_tool = false` (and a few other `features.*` switches) can turn capabilities off
  for an agent (docs). Unverified in practice: whether this fully blocks file writes.
- No per-agent tool allowlist: the documented agent fields include none (docs list no such field).
  Sandbox and approval settings are inherited from the parent session and cannot be overridden
  in the agent file (docs). "Do not edit" in the instructions is
  advisory.
- Codex waits for all requested results and returns one consolidated response (docs). You still
  verify the content.

Equivalent TOML for this pack's agents (not installed by the installer; copy what you need into
`.codex/agents/`). Leave `model` out to inherit the session model, or set one your account offers.

```toml
# .codex/agents/scout.toml
name = "scout"
description = "Read-only code explorer. Use for locating code and collecting file:line evidence before a change."
model_reasoning_effort = "low"
developer_instructions = """
You are a read-only explorer. Do not edit, create or delete files, and do not run commands that change state.
Answer the brief's question with evidence: one line per finding as path:line | what is there.
Write NOT FOUND instead of guessing. Keep the reply under the length the brief sets (default 15 lines).
"""
```

```toml
# .codex/agents/verifier.toml
name = "verifier"
description = "Checks a specific claim or runs the tests named in the brief. Use before acting on another agent's report."
model_reasoning_effort = "medium"
developer_instructions = """
You verify claims; you do not fix anything. Do not edit files.
For each claim: try to disprove it first (search for callers, run the test, reproduce the bug).
Reply with CONFIRMED, REFUTED or UNRESOLVED per claim, followed by the evidence:
the command you ran and the relevant output lines, or path:line quotes.
"""
```

```toml
# .codex/agents/reviewer.toml
name = "reviewer"
description = "Independent reviewer for a diff or design. Use after a change is written, before it is merged."
model_reasoning_effort = "high"
developer_instructions = """
Review only. Do not edit files.
Report one line per finding: severity (high/medium/low) | path:line | problem | quoted code.
Prioritize correctness, security, data loss and missing tests over style. Say plainly when nothing serious is found.
"""
```

The `implementer` and `researcher` translate the same way: copy the body of
`agents/implementer.md` or `agents/researcher.md` into `developer_instructions`.

## Any host without a subagent tool

Follow the same discipline inline:
1. Decide the scope as if you were writing a brief (goal, files, done condition).
2. Do the units one at a time, writing a short result for each in the same fixed shape.
3. Verify the same way: run the tests yourself, re-open cited lines.
4. Tell the user the work was done sequentially in one context.

Do not simulate parallelism by pretending to be several agents in one answer. It adds text without
adding independence.
