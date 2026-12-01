import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { lintBrief } from '../skills/subagent-conductor/scripts/lint-brief.mjs';

const SCRIPT = resolve(dirname(fileURLToPath(import.meta.url)), '../skills/subagent-conductor/scripts/lint-brief.mjs');

const GOOD = `Goal: Find every place the export service builds a filesystem path from request input.
Known: Exports are written under EXPORT_DIR (services/export/files.js:4).
Ruled out: services/export/csv.js only formats rows.
Scope: services/export/ and lib/. Out of scope: tests.
Constraints: read-only. Do not spawn subagents.
Done when: every .js file in scope has been read.
Return (max 10 lines): Status DONE | PARTIAL | BLOCKED, then path:line | expression | input.`;

const run = (args, input) => spawnSync(process.execPath, [SCRIPT, ...args], { input, encoding: 'utf8' });

test('a complete brief has no errors and no warnings', () => {
  const r = lintBrief(GOOD);
  assert.equal(r.ok, true);
  assert.deepEqual(r.errors, []);
  assert.deepEqual(r.warnings, []);
});

test('reports each missing required section', () => {
  const r = lintBrief('Please look at the export code and tell me what you think about how paths are built there, thanks a lot for the help with this one.');
  assert.equal(r.ok, false);
  for (const label of ['Goal', 'Scope', 'Done when', 'Return']) {
    assert.ok(r.errors.some((e) => e.includes(label)), `expected missing ${label}`);
  }
});

test('flags references to the parent conversation', () => {
  const r = lintBrief(`${GOOD}\nFix the bug we found, as discussed.`);
  assert.equal(r.ok, false);
  assert.ok(r.errors.some((e) => e.includes('as discussed')));
  assert.ok(r.errors.some((e) => /the bug we found/i.test(e)));
});

test('flags a brief that is too short', () => {
  const r = lintBrief('Goal: fix it');
  assert.ok(r.errors.some((e) => e.startsWith('too short')));
});

test('warns on anchoring phrases in review briefs', () => {
  const r = lintBrief(`${GOOD}\nIt's probably the cache. Do not flag the retry logic.`);
  assert.equal(r.ok, true);
  assert.ok(r.warnings.some((w) => w.includes('flag')));
  assert.ok(r.warnings.some((w) => /probably/i.test(w)));
});

test('warns when the return has no cap, evidence or status', () => {
  const brief = `Goal: Map the billing module.
Known: entry point is services/billing/index.js.
Scope: services/billing/.
Constraints: read-only.
Done when: all files read.
Return: a summary of the module.`;
  const r = lintBrief(brief);
  assert.equal(r.ok, true);
  assert.ok(r.warnings.some((w) => w.includes('length cap')));
  assert.ok(r.warnings.some((w) => w.includes('evidence')));
  assert.ok(r.warnings.some((w) => w.includes('status')));
});

test('warns when edit permission is missing', () => {
  const r = lintBrief(GOOD.replace('read-only. ', ''));
  assert.ok(r.warnings.some((w) => w.includes('edit permission')));
});

test('warns on very long briefs', () => {
  const r = lintBrief(GOOD + '\n' + 'x'.repeat(7000));
  assert.ok(r.warnings.some((w) => w.startsWith('long')));
});

test('throws on non-string input', () => {
  assert.throws(() => lintBrief(undefined), TypeError);
});

test('CLI: exit 0 on a good brief from stdin', () => {
  const r = run([], GOOD);
  assert.equal(r.status, 0);
  assert.match(r.stdout, /0 error\(s\)/);
});

test('CLI: exit 1 and JSON output on a bad brief file', () => {
  const dir = mkdtempSync(join(tmpdir(), 'lint-brief-'));
  const file = join(dir, 'brief.txt');
  writeFileSync(file, 'Fix the bug above like before, as discussed earlier in the chat please, thanks so much.');
  const r = run(['--json', file]);
  assert.equal(r.status, 1);
  const parsed = JSON.parse(r.stdout);
  assert.equal(parsed.ok, false);
  assert.ok(parsed.errors.length >= 4);
});

test('CLI: --help exits 0, unknown flag and missing file exit 2', () => {
  assert.equal(run(['--help']).status, 0);
  assert.equal(run(['--nope'], GOOD).status, 2);
  assert.equal(run(['/definitely/not/here.txt']).status, 2);
});

// Hostile input: 1 MB strings shaped to trigger regex backtracking must still lint quickly.
const ONE_MB = 1024 * 1024;
const HOSTILE_BUDGET_MS = Number(process.env.HOSTILE_TIME_LIMIT_MS) || 2000;
const HOSTILE_INPUTS = {
  newlines: '\n'.repeat(ONE_MB),
  spaces: ' '.repeat(ONE_MB),
  hashes: '#'.repeat(ONE_MB),
  'repeated max': 'max '.repeat(ONE_MB / 4),
  'digits and spaces': '1 '.repeat(ONE_MB / 2),
  'one long line of words': 'as we '.repeat(ONE_MB / 6),
  'many short headers': '## \n'.repeat(ONE_MB / 4),
};

for (const [name, input] of Object.entries(HOSTILE_INPUTS)) {
  test(`hostile 1 MB input (${name}) lints in under ${HOSTILE_BUDGET_MS} ms`, () => {
    const started = process.hrtime.bigint();
    const r = lintBrief(input);
    const ms = Number(process.hrtime.bigint() - started) / 1e6;
    assert.ok(ms < HOSTILE_BUDGET_MS, `took ${ms.toFixed(0)} ms`);
    assert.ok(r.warnings.some((w) => w.includes('only the first')), 'reports truncation');
  });
}

test('recognizes Portuguese and Spanish section labels', () => {
  const pt = `Objetivo: achar onde o serviço de exportação monta caminhos de arquivo.
Já sabido: os arquivos vão para EXPORT_DIR (services/export/files.js:4).
Escopo: services/export/. Fora do escopo: testes.
Restrições: somente leitura (read-only). Não crie subagentes.
Pronto quando: todos os .js do escopo foram lidos.
Retorno (max 10 lines): Status DONE | PARTIAL | BLOCKED, depois path:line | expressão.`;
  const es = `Objetivo: encontrar dónde el servicio de exportación arma rutas de archivo.
Ya sabido: los archivos van a EXPORT_DIR (services/export/files.js:4).
Alcance: services/export/. Fuera de alcance: tests.
Restricciones: solo lectura (read-only). No lances subagentes.
Listo cuando: se leyeron todos los .js del alcance.
Respuesta (max 10 lines): Status DONE | PARTIAL | BLOCKED, luego path:line | expresión.`;
  for (const brief of [pt, es]) {
    const r = lintBrief(brief);
    assert.deepEqual(r.errors, [], JSON.stringify(r.errors));
    assert.ok(!r.warnings.some((w) => w.includes('section')), JSON.stringify(r.warnings));
  }
});

test('flags Portuguese and Spanish references to the parent conversation', () => {
  assert.ok(lintBrief(`${GOOD}\nCorrige como conversamos.`).errors.some((e) => e.includes('como conversamos')));
  assert.ok(lintBrief(`${GOOD}\nArregla el bug de arriba.`).errors.some((e) => /el bug de arriba/i.test(e)));
  assert.ok(lintBrief(`${GOOD}\nHazlo como hablamos.`).errors.some((e) => e.includes('como hablamos')));
});

test('missing Constraints gets its own message', () => {
  const r = lintBrief(GOOD.replace('Constraints: read-only. Do not spawn subagents.\n', 'Read-only.\n'));
  assert.ok(r.warnings.some((w) => w.startsWith('no Constraints section; say what the subagent may and may not touch')));
});

test('CLI: "-" reads stdin', () => {
  const r = run(['-'], GOOD);
  assert.equal(r.status, 0);
});
