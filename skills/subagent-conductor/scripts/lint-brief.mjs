#!/usr/bin/env node
// Checks a subagent brief for the problems that most often waste a delegation.
// Zero dependencies, no network. Node >= 18.
//
//   node lint-brief.mjs brief.txt          lint a file
//   cat brief.txt | node lint-brief.mjs    lint stdin
//   node lint-brief.mjs --json brief.txt   machine-readable output
//
// Exit codes: 0 no errors (warnings allowed), 1 errors found, 2 usage or read error.

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

const MIN_CHARS = 120;
const MAX_CHARS = 6000;
// Hard limits that keep every regex below linear-time territory on hostile input.
const MAX_INPUT_CHARS = 200_000;
const MAX_LINE_CHARS = 2_000;

const USAGE = `Usage: node lint-brief.mjs [--json] [file | -]
Reads the brief from <file>, or from stdin when no file is given or the file is "-".
Section labels are recognized in English, Portuguese and Spanish.
Exit codes: 0 = no errors, 1 = errors found, 2 = usage or read error.`;

// A section counts as present when its label starts a line, e.g. "Goal:" or "## Scope".
const REQUIRED_SECTIONS = [
  { key: 'goal', label: 'Goal', pattern: /^[ \t]{0,20}(?:#{1,6}[ \t]{0,4})?(?:\*\*)?(goal|objective|task|objetivo|meta|tarefa|tarea)\b/im },
  { key: 'scope', label: 'Scope', pattern: /^[ \t]{0,20}(?:#{1,6}[ \t]{0,4})?(?:\*\*)?(scope|files|owned files|escopo|alcance|arquivos|archivos)\b/im },
  { key: 'done', label: 'Done when', pattern: /^[ \t]{0,20}(?:#{1,6}[ \t]{0,4})?(?:\*\*)?(done when|definition of done|acceptance|success criteria|pronto quando|conclu[ií]do quando|listo cuando|hecho cuando|terminado cuando)\b/im },
  { key: 'return', label: 'Return', pattern: /^[ \t]{0,20}(?:#{1,6}[ \t]{0,4})?(?:\*\*)?(return|output|report|deliverable|retorno|resposta|sa[ií]da|respuesta|salida|entrega)\b/im },
];

// Section labels are matched in English, Portuguese and Spanish.
const RECOMMENDED_SECTIONS = [
  { key: 'constraints', label: 'Constraints', hint: 'say what the subagent may and may not touch',  pattern: /^[ \t]{0,20}(?:#{1,6}[ \t]{0,4})?(?:\*\*)?(constraints|rules|limits|restri[cç](?:o|õ)es|regras|restricciones|reglas)\b/im },
  { key: 'context', label: 'Known / Ruled out', hint: 'say what is known and what is already ruled out', pattern: /^[ \t]{0,20}(?:#{1,6}[ \t]{0,4})?(?:\*\*)?(known|context|ruled out|background|already (?:checked|tried)|j[aá] sabido|contexto|descartado|ya sabido)\b/im },
];

// Phrases that point at a conversation the subagent never saw.
const CONVERSATION_REFERENCES = [
  /\bas (?:we )?(?:discussed|mentioned|agreed)\b/i,
  /\b(?:the|that|this) (?:bug|issue|error|problem|file|fix|function|change) (?:above|from earlier|we (?:found|saw|discussed))\b/i,
  /\b(?:see|mentioned|shown|described) above\b/i,
  /\blike (?:before|last time|earlier)\b/i,
  /\bfrom (?:our|the) (?:conversation|chat|discussion)\b/i,
  /\byou already know\b/i,
  /\bcomo (?:conversamos|falamos|combinamos|discutimos|hablamos|acordamos)\b/i,
  /\b(?:o|el|ese|esse|aquele) (?:bug|erro|error|problema|arquivo|archivo|fix) (?:acima|de arriba|de antes|que (?:achamos|vimos|encontramos))\b/i,
  /\bcomo (?:antes|da [uú]ltima vez|la [uú]ltima vez)\b/i,
  /\b(?:voc[eê] j[aá] sabe|ya sabes)\b/i,
];

// Phrases that pre-judge what a reviewer or verifier should conclude.
const ANCHORING = [
  /\b(?:do not|don't|dont) flag\b/i,
  /\bignore (?:the|any) (?:issue|problem|warning)s?\b/i,
  /\b(?:it'?s|it is) probably\b/i,
  /\bjust confirm (?:that )?\b/i,
  /\bat most (?:minor|low)\b/i,
  /\bn[aã]o (?:aponte|sinalize|marque)\b/i,
  /\bno (?:se[nñ]ales|marques|reportes)\b/i,
  /\bprovavelmente [eé]\b|\bprobablemente es\b/i,
];

const RETURN_CAP = /\b(?:max(?:imum)?|at most|up to|under|no more than|<=?)[ \t]{0,3}\d{1,6}[ \t]{0,3}(?:lines?|words?|items?|bullets?|findings?|chars?|characters?)\b|\b\d{1,6}[ \t]{0,3}(?:lines?|words?)[ \t]{0,3}(?:max|maximum|or (?:less|fewer))\b/i;
const EVIDENCE_ASK = /\b(?:file:line|path:line|evidence|quote|command (?:and|\+) (?:its )?output|cite|citation|url)\b/i;
const EDIT_PERMISSION = /\b(?:read-only|read only|do not (?:edit|modify|change)|may (?:only )?edit|edit only|you own|owned files|only (?:edit|modify|change|touch))\b/i;
const STATUS_ASK = /\b(?:DONE|PARTIAL|BLOCKED|NOT FOUND|CONFIRMED|REFUTED|UNRESOLVED|status)\b/;

export function lintBrief(input) {
  if (typeof input !== 'string') throw new TypeError('brief must be a string');
  const errors = [];
  const warnings = [];
  if (input.length > MAX_INPUT_CHARS) {
    warnings.push(`input is ${input.length} chars; only the first ${MAX_INPUT_CHARS} were checked`);
  }
  // Bound the work: cap total size and line length before any regex runs.
  const text = input.slice(0, MAX_INPUT_CHARS).split('\n').map((line) => line.slice(0, MAX_LINE_CHARS)).join('\n');
  const trimmed = text.trim();

  if (trimmed.length < MIN_CHARS) {
    errors.push(`too short (${trimmed.length} chars); a brief under ${MIN_CHARS} characters rarely carries enough context`);
  }
  if (input.trim().length > MAX_CHARS) {
    warnings.push(`long (${input.trim().length} chars); pass large inputs as file paths instead of pasting them`);
  }
  for (const s of REQUIRED_SECTIONS) {
    if (!s.pattern.test(text)) errors.push(`missing section: ${s.label}`);
  }
  for (const s of RECOMMENDED_SECTIONS) {
    if (!s.pattern.test(text)) warnings.push(`no ${s.label} section; ${s.hint}`);
  }
  for (const re of CONVERSATION_REFERENCES) {
    const m = text.match(re);
    if (m) errors.push(`refers to context the subagent cannot see: "${m[0]}"`);
  }
  for (const re of ANCHORING) {
    const m = text.match(re);
    if (m) warnings.push(`may anchor the result: "${m[0]}"; ask the open question instead`);
  }
  if (!RETURN_CAP.test(text)) warnings.push('no length cap on the return (e.g. "max 15 lines")');
  if (!EVIDENCE_ASK.test(text)) warnings.push('does not ask for evidence (file:line, command output, URL)');
  if (!EDIT_PERMISSION.test(text)) warnings.push('edit permission is not explicit (read-only, or which files it may edit)');
  if (!STATUS_ASK.test(text)) warnings.push('no status in the return (DONE / PARTIAL / BLOCKED)');

  return { ok: errors.length === 0, errors, warnings };
}

function readInput(path) {
  if (path && path !== '-') return readFileSync(path, 'utf8');
  if (process.stdin.isTTY) throw new Error('no file given and nothing on stdin');
  return readFileSync(0, 'utf8');
}

export function main(argv) {
  const args = argv.slice(2);
  if (args.includes('-h') || args.includes('--help')) {
    console.log(USAGE);
    return 0;
  }
  const json = args.includes('--json');
  const files = args.filter((a) => a !== '--json');
  const unknown = files.filter((a) => a.startsWith('-') && a !== '-');
  if (unknown.length || files.length > 1) {
    console.error(`lint-brief: unexpected arguments: ${[...unknown, ...files.slice(1)].join(' ')}\n${USAGE}`);
    return 2;
  }
  let text;
  try {
    text = readInput(files[0]);
  } catch (err) {
    console.error(`lint-brief: ${err.message}`);
    return 2;
  }
  const result = lintBrief(text);
  if (json) {
    console.log(JSON.stringify(result, null, 2));
  } else {
    for (const e of result.errors) console.log(`error  ${e}`);
    for (const w of result.warnings) console.log(`warn   ${w}`);
    console.log(`${result.errors.length} error(s), ${result.warnings.length} warning(s)`);
  }
  return result.ok ? 0 : 1;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.exitCode = main(process.argv);
}
