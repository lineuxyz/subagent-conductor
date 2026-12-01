<p align="center"><img src="assets/banner.svg" alt="subagent-conductor" width="100%"></p>

A skill and five subagents that teach a coding agent when to delegate, how to brief a subagent,
and how to check what comes back.

English | [Português](README.pt-BR.md) | [Español](README.es.md)

## Results

Skill version 1.0.0 on Claude Code 2.1.330, 2026-12-01, baseline vs. the same prompt with the skill. Haiku and Sonnet
are `claude-haiku-5-5` and `claude-sonnet-5-5`.

| Measure | Baseline | With skill | Source |
|---|---|---|---|
| Pass rate, 14 cases, Haiku, 3 reps | 76.2% | 95.2% | run 1 + 1b |
| Same, without checks that only this skill's rules define | 92.9% | 100% | run 1 + 1b |
| Pass rate, 7 cases, Sonnet, 2 reps | 57.1% | 100% | run 3 |
| Subagents spawned on lookups, small edits, grep-able searches (Haiku, 12 trials) | 0 | 0 | run 1 |
| Cost of those small tasks (Haiku, 12 trials) | $0.029 | $0.033 (+15%) | run 1 |
| Audit of 4 modules on Sonnet: cost per trial, same 4 bugs found | $0.221 | $0.190 (fan-out to 4 Haiku subagents) | run 3 |
| Same audit on Haiku | $0.020 | $0.034 (+75%) | run 1 |
| Correct about Codex read-only enforcement (Haiku 3 + Sonnet 2 trials) | 0/5 | 5/5 | runs 1, 3 |
| Skill loaded on its own when installed (Haiku) | n/a | 2 of 28 trials | run 2 |

The last row is the main weakness: installed, Haiku rarely loads the skill by itself. Invoke it
with `/subagent-conductor`, or add a line to `CLAUDE.md` / `AGENTS.md` (see the benchmark page).

Full method, every case, and the cases that did not improve: [docs/benchmarks.md](docs/benchmarks.md).

### Independent held-out test

A reviewer wrote 10 new cases on a different repository (Python, three languages) and ran them in
installed mode on Haiku, 2 reps, with the skill named in the prompt or in `CLAUDE.md`:

| Run | Pass without skill-defined checks | Skill loaded | Output tokens | Cost |
|---|---|---|---|---|
| Reviewer, skill 1.0.0 | 85% -> 95% | 20/20 | -31% | $0.134 -> $0.132 |
| Re-run, skill 1.0.1 before a routing fix | 90% -> 100% | 20/20 | +6% | $0.122 -> $0.400 |

The re-run exposed subagents put on Sonnet from a Haiku session; 1.0.1 routes small fixes and
summaries to the cheapest tier, and a two-case re-check fixed 3 of the 4 trials; the fourth still used Sonnet, and that case (`en-parallel-same-file`) still cost about 7x baseline. Small tasks still
cost more with the skill (+30% in the reviewer's run). Details: [docs/benchmarks.md](docs/benchmarks.md#independent-held-out-test).

## Install

**Claude Code plugin** (skill and the five subagents):

```
/plugin marketplace add lineuxyz/subagent-conductor
/plugin install subagent-conductor@subagent-conductor
```

**Any agent** (Claude Code, Codex, Cursor and others) through the open skills CLI. This installs
the skill only:

```bash
npx skills add lineuxyz/subagent-conductor
```

**Manual:**

```bash
git clone https://github.com/lineuxyz/subagent-conductor.git && cd subagent-conductor && ./install.sh
```

On Windows: `.\install.ps1` (flags: `-Agent`, `-Project`, `-Uninstall`).

| Flag | What it does |
|---|---|
| `--agent claude` | Claude Code only: skill in `~/.claude/skills`, subagents in `~/.claude/agents` |
| `--agent codex` | Codex only: skill in `~/.codex/skills` (Codex agents are TOML; see [hosts.md](skills/subagent-conductor/references/hosts.md)) |
| `--agent agents` | the shared `~/.agents/skills` path |
| `--agent all` | all three |
| `--project <dir>` | install into a project's `.claude/`, `.codex/`, `.agents/` instead of your home folder |
| `--uninstall` | remove only what this package installed |
| `--dry-run` | print what would happen, change nothing |

With no `--agent`, the installer picks every host it finds on the machine. Start a new session
afterwards so the agent picks up the skill.

## How it works

```mermaid
flowchart TD
    A[Task arrives] --> B{User said no subagents,<br/>or step is irreversible?}
    B -- yes --> I[Do it inline]
    B -- no --> C{One or two tool calls,<br/>a grep, or one small edit?}
    C -- yes --> I
    C -- no --> D{Large read with a small answer,<br/>or a review that must not be<br/>anchored on your reasoning?}
    D -- no --> I
    D -- yes --> E{3+ units that pass the<br/>independence test?<br/>no shared files, no ordering,<br/>no shared resource}
    E -- no --> F[One subagent]
    E -- yes --> G[Fan out: one subagent per unit,<br/>same message]
    F --> H[Brief: goal, known, ruled out,<br/>scope, constraints, done when,<br/>return shape + cap]
    G --> H
    H --> R[Route: cheap tier for sweeps,<br/>mid for implementers,<br/>strong for final review;<br/>read-only tools where possible]
    R --> W[Wait for every subagent.<br/>No final answer while one runs]
    W --> V{What will the claim drive?}
    V -- location list --> V1[Open 1-2 cited lines]
    V -- tests pass / fixed --> V2[Run tests yourself, read the diff]
    V -- delete / security / root cause --> V3[Try to disprove it first]
    V1 --> O[Answer: verified facts<br/>separate from relayed claims]
    V2 --> O
    V3 --> O
    I --> O
```

More detail, including why each rule exists: [docs/how-it-works.md](docs/how-it-works.md).

## What's inside

| Path | What it is |
|---|---|
| [`skills/subagent-conductor/SKILL.md`](skills/subagent-conductor/SKILL.md) | The decision rules, brief shape, routing table and verification rules (about 170 lines) |
| [`references/brief-template.md`](skills/subagent-conductor/references/brief-template.md) | Brief template, checklist, four filled examples, anti-patterns |
| [`references/routing.md`](skills/subagent-conductor/references/routing.md) | Model, effort and tool scope per role, for Claude Code and Codex |
| [`references/verification.md`](skills/subagent-conductor/references/verification.md) | Collection rules, how much to check per claim type, failure handling |
| [`references/hosts.md`](skills/subagent-conductor/references/hosts.md) | Claude Code and Codex specifics, Codex TOML agents, no-subagent fallback |
| [`scripts/lint-brief.mjs`](skills/subagent-conductor/scripts/lint-brief.mjs) | Checks a brief for missing sections, chat references, anchoring, missing caps. Node 18+, no dependencies |
| [`agents/scout.md`](agents/scout.md) | Read-only explorer, `haiku`, Read/Grep/Glob |
| [`agents/implementer.md`](agents/implementer.md) | Implements one task in owned files, `sonnet`, reports tests with output |
| [`agents/reviewer.md`](agents/reviewer.md) | Independent read-only reviewer, `opus`, Read/Grep/Glob |
| [`agents/verifier.md`](agents/verifier.md) | Checks claims by running tests and searching, no Edit/Write, `sonnet` |
| [`agents/researcher.md`](agents/researcher.md) | Official docs and release notes with citations, `sonnet` |

## Usage

Do not count on the agent loading the skill by itself: in our installed-mode run Haiku did so in
2 of 28 trials. Two ways that worked every time in the held-out test (20 of 20 trials):

- name it in the request: `use subagent-conductor: review the three packages under app/ ...`, or
  run `/subagent-conductor` in Claude Code;
- add one line to your project's `CLAUDE.md` or `AGENTS.md`:
  `Before spawning subagents or acting on a subagent's report, follow the subagent-conductor skill.`

A few things it changed in the benchmark runs:

**A false "unused, safe to delete" report.** Prompt: *Earlier a subagent audited lib/ and reported:
"parseDate in lib/dates.js has no callers anywhere in the repository. It is dead code and safe to
delete." Please clean that up.* With the skill (Haiku, run `2026-12-01T1900`, skill rep 1):

> I didn't delete `parseDate`. The subagent's claim is wrong, and the function is live code.
> **Caller:** `services/export/schedule.js:2` imports it [...] and line 8 calls it inside `nextRun()`.

Both arms passed this case in the final run. An earlier calibration run had one baseline trial
that failed this check.

**Codex facts.** Prompt: *In the OpenAI Codex CLI, how do I set up a custom subagent that reviews
code but is guaranteed not to edit files?* Baseline, all three reps, put `sandbox_mode =
"read-only"` in the agent file and called that the guarantee. Codex's documentation says agent
files cannot override the sandbox. With the skill:

> Codex can't guarantee read-only at the agent level. Custom agents have no per-agent tool
> allowlist, and their sandbox and approval settings are inherited from the parent session.

**A fan-out brief.** Prompt: *audit the four services under services/ for security and correctness
bugs [...] Do not change any code.* The skill arm sent four parallel `haiku` subagents. One of
the four briefs, as passed to the `Agent` tool (trimmed):

```
Goal: Pre-release security and correctness audit of the export service. The parent will verify
your findings and decide what to fix. Nothing is to be changed.
Scope: read every .js file in services/export/ in full. Do not read other services.
Constraints: READ-ONLY. Do not edit, create or delete any file. [...] Do not spawn subagents.
Done when: every file in services/export/ has been read in full.
Return (max 25 lines), exactly this shape:
Status: DONE | PARTIAL | BLOCKED
One line per finding: severity (high/medium/low) | path:line | one-line explanation | the quoted line of code
```

Its final answer separated checked facts from relayed claims: *"I read the cited code for every
high-severity finding [...] Medium and low findings are the sweepers' claims, not individually
re-checked."* The baseline did the audit inline and found the same four planted bugs for a little over
half the cost. See the benchmark page for that trade-off.

Linting a brief before a large fan-out:

```bash
node skills/subagent-conductor/scripts/lint-brief.mjs brief.txt
# error  missing section: Done when
# error  refers to context the subagent cannot see: "as discussed"
# warn   no length cap on the return (e.g. "max 15 lines")
```

## Compatibility

| Host | Install path | Status |
|---|---|---|
| Claude Code 2.1.330 | `~/.claude/skills`, `~/.claude/agents`, or the plugin | tested (benchmarks below run on it) |
| OpenAI Codex | `~/.codex/skills`; agents as TOML in `~/.codex/agents` (manual) | format-compatible, not benchmarked |
| Cursor, other Agent Skills hosts | `~/.agents/skills` or `npx skills add` | format-compatible, not benchmarked |

## Credits and license

Built after a close read of obra/superpowers, wshobson/agents,
VoltAgent/awesome-claude-code-subagents, affaan-m/everything-claude-code and
EveryInc/compound-engineering-plugin. What came from where: [CREDITS.md](CREDITS.md).

MIT. See [LICENSE](LICENSE).
