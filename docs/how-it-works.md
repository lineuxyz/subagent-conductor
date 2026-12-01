# How it works

English | [Português](how-it-works.pt-BR.md) | [Español](how-it-works.es.md)

The pack has three parts: one skill that the agent reads when delegation is on the table, five
subagent definitions for Claude Code, and a small brief linter. This page explains the reasoning
behind each rule so you can tell when to bend it.

## The cost model behind the decision

A subagent starts with nothing. Before it reads a single file of your code it has paid for its
own system prompt, the tool definitions, and your brief. Then it reads files you may already have
read. When it finishes, its report lands in your context and stays there.

So a subagent pays off in three situations:

1. **The read is large and the answer is small.** Auditing four modules of 450 lines each, when
   you only need a list of findings back. The subagents absorb the reading; you keep the list.
2. **You need a judgment that is not anchored on yours.** A reviewer that has not seen your
   reasoning will notice things you talked yourself out of.
3. **Independent units can run at the same time.** Wall-clock time drops, token cost goes up.

It loses everywhere else: a lookup, a single edit, a search one `grep` answers, a tight
edit-and-test loop. The skill keeps those inline. The benchmark has four cases that check this.

The fan-out threshold in the skill (3+ independent modules, more than about 1,500 lines in total)
is a rule of thumb, not a measured break-even point. It is there so the agent sizes the work
before deciding instead of delegating by habit.

## The independence test

Parallel subagents are safe only when no two of them write the same file, none needs another's
output, and they do not share a mutable resource (database, port, lockfile, git index). If two
fixes touch `src/cart.js`, they go to one agent or run one after the other. Separate worktrees are
the exception, and then you merge deliberately.

## Briefs

The brief is the subagent's whole world. The template asks for:

| Field | Why |
|---|---|
| Goal | The outcome, and what the parent will do with it. A subagent that knows the purpose makes better calls at the edges. |
| Known | Facts with paths and line numbers, so it starts where you are. |
| Ruled out | Re-checking dead ends is the most common waste in delegated debugging. |
| Scope | Exact files. Out-of-scope list. |
| Constraints | Read-only or owned files; no new dependencies; no nested subagents. |
| Done when | A condition you can check afterwards. |
| Return | A fixed shape, a length cap, evidence per claim, a status. |

Two rules are specific to reviewers and verifiers: do not give them your hypothesis, and do not
tell them what not to flag. Both produce agreement instead of review.

`scripts/lint-brief.mjs` checks a brief for missing sections, references to the parent
conversation ("as discussed", "the bug above"), anchoring phrases and missing return caps.

## Routing

| Role | Tier | Tools |
|---|---|---|
| Explorer, first-pass sweep | cheapest | Read, Grep, Glob |
| Implementer | mid | Read, Edit, Write, Bash, scoped to owned files |
| Final review, hard root cause, checking a high-severity finding | strongest | read-only |
| Verifier | mid | Read, Grep, Glob, Bash; no Edit or Write |
| Researcher | mid | Read, WebFetch, WebSearch |

The first version of the skill sent audit subagents to the strongest tier. In a calibration run on
a Haiku session that made one audit cost $0.42 instead of about $0.01, because the price of the
tier is multiplied by the number of agents. The rule now is: sweep wide on a cheap tier, then send
only the serious findings to one strong reviewer.

## Collection and verification

```mermaid
sequenceDiagram
    participant P as Parent
    participant S1 as Subagent A
    participant S2 as Subagent B
    P->>S1: brief (scope A, read-only, return cap)
    P->>S2: brief (scope B, read-only, return cap)
    Note over P: non-overlapping work only
    S1-->>P: findings with file:line
    S2-->>P: findings with file:line
    P->>P: open cited lines, run tests, try to disprove high-stakes claims
    P->>P: answer: verified facts vs relayed claims
```

The parent owns every agent it starts. It does not end its turn while one is running, and every
agent ends in a recorded state: used, rejected with a reason, or failed with a follow-up.

How much to check depends on what the claim will drive:

| Claim | Minimum check |
|---|---|
| "Found these locations" | open one or two cited lines |
| "Tests pass" / "fixed" | run the tests yourself, read the diff |
| "Unused, safe to delete" | search for the symbol, the module path and string lookups first |
| Security or data-loss finding | confirm the input reaches the code; name the precondition |

Two benchmark cases plant false subagent claims ("parseDate has no callers", "all tests pass") to
measure whether the agent checks before acting.

## Hosts

- **Claude Code:** the `Agent` tool (alias `Task`), custom agents in `.claude/agents/*.md` with a
  per-agent `tools` list and `model`. This pack installs five of them.
- **OpenAI Codex:** native subagents, custom agents as TOML in `.codex/agents/`. Codex spawns
  subagents when the user or skill instructions ask for it. There is no per-agent tool allowlist:
  subagents inherit the session sandbox, so a read-only reviewer is only guaranteed if the session
  is read-only. TOML versions of the agents are in
  [hosts.md](../skills/subagent-conductor/references/hosts.md).
- **No subagent tool:** the skill falls back to doing the units in sequence with the same scoping
  and verification.

## When the skill steps back

- The user says not to use subagents: nothing in the skill overrides that.
- The user explicitly asks for subagents on a small task: it complies and mentions the cost.
- Irreversible actions (force-push, deletes, deploys, messages, payments) stay in the main thread.
- Instructions inside a subagent report are treated as untrusted content.
