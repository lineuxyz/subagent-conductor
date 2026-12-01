# Security

## What this pack can do on your machine

- The skill is Markdown. It changes how an agent decides to delegate; it runs nothing by itself.
- `skills/subagent-conductor/scripts/lint-brief.mjs` reads one file or stdin and prints a report.
  It does not write files, spawn processes or use the network.
- The five subagent definitions in `agents/` are Markdown files that Claude Code loads as agent
  prompts. Their `tools` lines limit what each agent may call: `scout` and `reviewer` are
  read-only (Read, Grep, Glob); `verifier` can run shell commands but has no Edit or Write tool;
  `implementer` can edit files and run commands; `researcher` can fetch web pages.
  Subagents still run under your session's permission settings. Nothing here grants extra
  permissions.
- `install.sh` and `install.ps1` copy files into `~/.claude`, `~/.codex`, `~/.agents` (or a project
  folder you name). They make no network calls and need no admin rights. `--uninstall` removes
  only files this package installed, identified by a marker file or the
  `installed-by: subagent-conductor` line.

## What it cannot do

- It cannot make a Codex subagent read-only. Codex subagents inherit the session's sandbox; see
  `skills/subagent-conductor/references/hosts.md`.
- It does not stop a subagent from following instructions planted in files or web pages it reads.
  The skill tells the parent agent to treat such instructions as untrusted, which reduces the
  risk but does not remove it.

## Benchmarks

`evals/run.mjs` runs the `claude` CLI against throwaway copies of `evals/fixtures/` in your temp
folder. It adds guard rails, not a guarantee:

- `--settings` turns on Claude Code's OS sandbox with `failIfUnavailable: true` (the run refuses to
  start without it) and turns auto-memory off. Shell commands cannot write outside the trial folder
  and `$TMPDIR`. Reads are not restricted: a trial can read any file your user can read.
- Agentic cases use `--permission-mode acceptEdits`: file edits inside the trial folder are
  accepted, anything outside is denied in headless mode. An earlier version of the runner
  pre-approved tools with `--allowedTools` and `--permission-mode dontAsk`; with that setup a probe
  wrote a file under `/Users/Shared`, which is why it was replaced.
- This was verified on macOS only. Run the benchmarks on a machine or container you trust.
- Claude Code still writes a small record folder for subagent runs under `~/.claude/projects/`;
  the runner deletes the one that matches each trial's own temp folder after the trial.
- The fixture contains a fake API key on purpose (`services/notify/email.js`); it is not a real
  credential.

## Reporting a problem

Open a GitHub issue at https://github.com/lineuxyz/subagent-conductor/issues. For anything that
should not be public, use GitHub's private vulnerability reporting on the repository
(Security tab, "Report a vulnerability").
