# Brief template

The brief is the only thing the subagent knows. Write it for a capable engineer who joined five
minutes ago and cannot ask you questions.

## Template

```
Goal: <one sentence: the outcome, and what the parent will do with the result>
Known: <established facts, each with a path or line number>
Ruled out: <what was already checked, and how, so it is not repeated>
Scope: <files or directories to look at / edit>. Out of scope: <what to leave alone>
Constraints: <read-only | may edit only: ...>; no new dependencies; do not spawn subagents;
             <time or turn budget if it matters>
Done when: <checkable condition>
Return (max N lines):
  Status: DONE | PARTIAL | BLOCKED
  <the result in a fixed shape, e.g. one line per finding: path:line | problem | evidence>
  Unsure: <anything you could not confirm; write NOT FOUND rather than guessing>
```

## Checklist before sending

- [ ] Could someone with no chat history start working from this text alone?
- [ ] Every file is named by path. No "the file we looked at".
- [ ] Error messages and test names are pasted verbatim, not paraphrased.
- [ ] What is already ruled out is stated.
- [ ] Edit permission is explicit: read-only, or the exact files it owns.
- [ ] "Done when" can be checked by you afterwards.
- [ ] The return has a shape and a length cap, and demands evidence per claim.
- [ ] For reviewers and verifiers: no hypothesis, no "do not flag X", no hint of the expected answer.

The pack ships `scripts/lint-brief.mjs`, a small checker for these points:
`node scripts/lint-brief.mjs brief.txt` (or pipe the brief on stdin). It flags missing sections,
references to the parent conversation, and missing return caps. It is a linter, not a judge:
a clean result does not make a brief good.

## Example: read-only explorer

```
Goal: Find every place the export service builds a filesystem path from request input, so I can
decide whether to add a path guard.
Known: Exports are written under EXPORT_DIR (services/export/files.js:4).
Ruled out: services/export/csv.js only formats rows; it never touches the filesystem.
Scope: services/export/ and lib/. Out of scope: tests, other services.
Constraints: read-only. Do not spawn subagents.
Done when: every .js file in scope has been read.
Return (max 10 lines):
  Status: DONE | PARTIAL | BLOCKED
  path:line | the expression that builds the path | which input reaches it
  Unsure: ...
```

## Example: implementer with file ownership

```
Goal: Make test/slugify.test.js pass; I will review the diff and run the full suite afterwards.
Known: Failing test "collapses repeated separators" expects "a-b" for "a -- b", gets "a----b".
Ruled out: Node version (fails on 18 and 20); the test itself matches the documented behavior in README.md.
Scope: you may edit only lib/slugify.js. Do not touch tests or other files.
Constraints: no new dependencies; keep the exported function name; do not spawn subagents.
Done when: `node --test test/slugify.test.js` passes.
Return (max 8 lines): Status; one-line summary of the change; the exact test command and its
last 3 lines of output; any concern.
```

## Example: independent reviewer

```
Goal: Independent review of the change in /tmp/review/billing.diff before it merges.
Scope: the diff, and any file it touches (read them in full if needed). Out of scope: style nits.
Constraints: read-only. Do not spawn subagents.
Done when: every hunk in the diff has been considered.
Return (max 15 lines): one line per finding: severity (high/medium/low) | path:line | problem |
why it is a problem (quote the code). If you find nothing serious, say so plainly.
```

Note what the reviewer brief leaves out: the implementer's explanation, the parent's opinion of
the change, and any list of things not to flag.

## Example: verifier for a specific claim

```
Goal: Check this claim before I act on it: "lib/dates.js parseDate has no callers in the repo."
Scope: the whole repository, including tests, scripts and dynamic lookups (string keys, re-exports).
Constraints: read-only. Do not spawn subagents.
Done when: you have searched for the symbol name and for the module being required or imported.
Return (max 8 lines): CONFIRMED | REFUTED | UNRESOLVED, then the evidence: each caller as
path:line with the line quoted, or the exact searches you ran if none were found.
```

## Anti-patterns

| Brief says | Problem | Write instead |
|---|---|---|
| "Fix the bug we found" | The subagent never saw it | Paste the failing test name and error |
| "Look around the codebase" | No scope, no end | Name directories and a done condition |
| "Report back what you find" | Unbounded return | Fixed shape and a line cap |
| "It's probably the cache, confirm" | Anchors the answer | Ask the open question; list what is ruled out |
| "Don't flag the retry logic" | Pre-judges the review | Let it flag; adjudicate afterwards |
| 40k characters of pasted history | Context bloat, slow, expensive | The task, the interfaces it touches, the constraints |
