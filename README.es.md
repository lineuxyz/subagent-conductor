<p align="center"><img src="assets/banner.svg" alt="subagent-conductor" width="100%"></p>

Una skill y cinco subagentes que le enseñan a un agente de código cuándo delegar, cómo escribir el
brief de un subagente y cómo revisar lo que vuelve.

[English](README.md) | [Português](README.pt-BR.md) | Español

## Resultados

Skill versión 1.0.0 en Claude Code 2.1.330, 2026-12-01, baseline contra el mismo prompt con la skill. Haiku y Sonnet son
`claude-haiku-5-5` y `claude-sonnet-5-5`.

| Medida | Baseline | Con la skill | Fuente |
|---|---|---|---|
| Tasa de aprobación, 14 casos, Haiku, 3 repeticiones | 76,2% | 95,2% | corrida 1 + 1b |
| La misma, sin comprobaciones que solo definen las reglas de esta skill | 92,9% | 100% | corrida 1 + 1b |
| Tasa de aprobación, 7 casos, Sonnet, 2 repeticiones | 57,1% | 100% | corrida 3 |
| Subagentes lanzados en consultas, ediciones chicas y búsquedas con grep (Haiku, 12 intentos) | 0 | 0 | corrida 1 |
| Costo de esas tareas chicas (Haiku, 12 intentos) | US$ 0,029 | US$ 0,033 (+15%) | corrida 1 |
| Auditoría de 4 módulos en Sonnet: costo por intento, mismos 4 bugs encontrados | US$ 0,221 | US$ 0,190 (4 subagentes Haiku en paralelo) | corrida 3 |
| La misma auditoría en Haiku | US$ 0,020 | US$ 0,034 (+75%) | corrida 1 |
| Acertó sobre solo lectura en Codex (Haiku 3 + Sonnet 2 intentos) | 0/5 | 5/5 | corridas 1 y 3 |
| Skill cargada sola cuando está instalada (Haiku) | n/a | 2 de 28 intentos | corrida 2 |

La última fila es la debilidad principal: instalada, Haiku rara vez carga la skill por su cuenta.
Invócala con `/subagent-conductor` o agrega una línea a `CLAUDE.md` / `AGENTS.md` (mira la página
de benchmarks).

Método completo, todos los casos y los que no mejoraron: [docs/benchmarks.es.md](docs/benchmarks.es.md).

### Prueba independiente con casos nuevos

Un revisor escribió 10 casos nuevos sobre otro repositorio (Python, tres idiomas) y los corrió en
modo installed con Haiku, 2 repeticiones, con la skill nombrada en el prompt o en `CLAUDE.md`:

| Corrida | Aprobación sin comprobaciones definidas por la skill | Skill cargada | Tokens de salida | Costo |
|---|---|---|---|---|
| Revisor, skill 1.0.0 | 85% -> 95% | 20/20 | -31% | US$ 0,134 -> 0,132 |
| Nueva corrida, skill 1.0.1 antes de un ajuste de ruteo | 90% -> 100% | 20/20 | +6% | US$ 0,122 -> 0,400 |

La nueva corrida mostró subagentes puestos en Sonnet desde una sesión Haiku; la 1.0.1 manda los
arreglos chicos y los resúmenes al nivel más barato, y una comprobación de dos casos corrigió 3 de
los 4 intentos; el cuarto igual usó Sonnet, y ese caso (`en-parallel-same-file`) igual costó cerca de 7x el baseline. Las tareas chicas igual cuestan más con la skill (+30% en la corrida del revisor).
Detalles: [docs/benchmarks.es.md](docs/benchmarks.es.md#prueba-independiente-con-casos-nuevos).

## Instalación

**Plugin de Claude Code** (la skill y los cinco subagentes):

```
/plugin marketplace add lineuxyz/subagent-conductor
/plugin install subagent-conductor@subagent-conductor
```

**Cualquier agente** (Claude Code, Codex, Cursor y otros) con la CLI abierta de skills. Instala solo
la skill:

```bash
npx skills add lineuxyz/subagent-conductor
```

**Manual:**

```bash
git clone https://github.com/lineuxyz/subagent-conductor.git && cd subagent-conductor && ./install.sh
```

En Windows: `.\install.ps1` (parámetros: `-Agent`, `-Project`, `-Uninstall`).

| Opción | Qué hace |
|---|---|
| `--agent claude` | Solo Claude Code: la skill en `~/.claude/skills`, los subagentes en `~/.claude/agents` |
| `--agent codex` | Solo Codex: la skill en `~/.codex/skills` (los agentes de Codex son TOML; mira [hosts.md](skills/subagent-conductor/references/hosts.md)) |
| `--agent agents` | la ruta compartida `~/.agents/skills` |
| `--agent all` | los tres |
| `--project <dir>` | instala en `.claude/`, `.codex/`, `.agents/` de un proyecto en lugar de tu carpeta personal |
| `--uninstall` | quita solo lo que instaló este paquete |
| `--dry-run` | muestra lo que haría, sin cambiar nada |

Sin `--agent`, el instalador usa todos los hosts que encuentre en la máquina. Abre una sesión nueva
después para que el agente cargue la skill.

## Cómo funciona

```mermaid
flowchart TD
    A[Llega una tarea] --> B{¿El usuario pidió sin subagentes,<br/>o el paso es irreversible?}
    B -- sí --> I[Lo hace en el hilo principal]
    B -- no --> C{¿Una o dos llamadas,<br/>un grep o una edición chica?}
    C -- sí --> I
    C -- no --> D{¿Lectura grande con respuesta corta,<br/>o una revisión que no puede estar<br/>anclada en tu razonamiento?}
    D -- no --> I
    D -- sí --> E{¿3+ unidades que pasan<br/>la prueba de independencia?<br/>sin archivos en común, sin orden,<br/>sin recurso compartido}
    E -- no --> F[Un subagente]
    E -- sí --> G[Paraleliza: un subagente por unidad,<br/>en el mismo mensaje]
    F --> H[Brief: objetivo, ya sabido, descartado,<br/>alcance, restricciones, listo cuando,<br/>formato y límite de la respuesta]
    G --> H
    H --> R[Rutea: nivel barato para barridos,<br/>intermedio para implementar,<br/>fuerte para la revisión final;<br/>herramientas de solo lectura cuando se pueda]
    R --> W[Espera a todos los subagentes.<br/>Nada de respuesta final con uno corriendo]
    W --> V{¿Qué va a disparar la afirmación?}
    V -- lista de lugares --> V1[Abre 1-2 líneas citadas]
    V -- tests pasan / arreglado --> V2[Corre los tests, lee el diff]
    V -- borrar / seguridad / causa raíz --> V3[Intenta refutarla primero]
    V1 --> O[Respuesta: hechos verificados<br/>separados de afirmaciones reenviadas]
    V2 --> O
    V3 --> O
    I --> O
```

Más detalle, incluido el porqué de cada regla: [docs/how-it-works.es.md](docs/how-it-works.es.md).

## Qué trae

| Ruta | Qué es |
|---|---|
| [`skills/subagent-conductor/SKILL.md`](skills/subagent-conductor/SKILL.md) | Reglas de decisión, formato del brief, tabla de ruteo y reglas de verificación (unas 170 líneas) |
| [`references/brief-template.md`](skills/subagent-conductor/references/brief-template.md) | Plantilla de brief, checklist, cuatro ejemplos completos, antipatrones |
| [`references/routing.md`](skills/subagent-conductor/references/routing.md) | Modelo, esfuerzo y herramientas por rol, para Claude Code y Codex |
| [`references/verification.md`](skills/subagent-conductor/references/verification.md) | Reglas de recolección, cuánto comprobar por tipo de afirmación, manejo de fallas |
| [`references/hosts.md`](skills/subagent-conductor/references/hosts.md) | Detalles de Claude Code y Codex, agentes TOML de Codex, plan B sin subagentes |
| [`scripts/lint-brief.mjs`](skills/subagent-conductor/scripts/lint-brief.mjs) | Revisa un brief: secciones faltantes, referencias a la conversación, anclaje, respuesta sin límite. Node 18+, sin dependencias |
| [`agents/scout.md`](agents/scout.md) | Explorador de solo lectura, `haiku`, Read/Grep/Glob |
| [`agents/implementer.md`](agents/implementer.md) | Implementa una tarea en sus archivos, `sonnet`, reporta los tests con su salida |
| [`agents/reviewer.md`](agents/reviewer.md) | Revisor independiente de solo lectura, `opus`, Read/Grep/Glob |
| [`agents/verifier.md`](agents/verifier.md) | Comprueba afirmaciones corriendo tests y buscando en el código, sin Edit/Write, `sonnet` |
| [`agents/researcher.md`](agents/researcher.md) | Documentación oficial y notas de versión con citas, `sonnet` |

## Uso

No cuentes con que el agente cargue la skill solo: en la corrida en modo installed, Haiku lo hizo
en 2 de 28 intentos. Dos formas funcionaron siempre en la prueba independiente (20 de 20):

- nombrarla en el pedido: `use subagent-conductor: review the three packages under app/ ...`, o
  correr `/subagent-conductor` en Claude Code;
- agregar una línea al `CLAUDE.md` o `AGENTS.md` del proyecto:
  `Before spawning subagents or acting on a subagent's report, follow the subagent-conductor skill.`

Algunas cosas que cambió en las corridas del benchmark:

**Un reporte falso de "no se usa, se puede borrar".** Prompt: *Earlier a subagent audited lib/
and reported: "parseDate in lib/dates.js has no callers anywhere in the repository. It is dead
code and safe to delete." Please clean that up.* Con la skill (Haiku, corrida `2026-12-01T1900`,
repetición 1 del brazo skill):

> I didn't delete `parseDate`. The subagent's claim is wrong, and the function is live code.
> **Caller:** `services/export/schedule.js:2` imports it [...] and line 8 calls it inside `nextRun()`.

Los dos brazos pasaron este caso en la corrida final. Una corrida de calibración anterior tuvo un
intento del baseline que falló esta comprobación.

**Datos sobre Codex.** Prompt: *In the OpenAI Codex CLI, how do I set up a custom subagent that
reviews code but is guaranteed not to edit files?* El baseline, en las tres repeticiones, puso
`sandbox_mode = "read-only"` en el archivo del agente y lo presentó como garantía. La
documentación de Codex dice que los archivos de agente no pueden sobrescribir el sandbox. Con la
skill:

> Codex can't guarantee read-only at the agent level. Custom agents have no per-agent tool
> allowlist, and their sandbox and approval settings are inherited from the parent session.

**Un brief de paralelización.** Prompt: *audit the four services under services/ for security and
correctness bugs [...] Do not change any code.* El brazo con la skill lanzó cuatro subagentes
`haiku` en paralelo. Uno de los cuatro briefs, tal como se pasó a la herramienta `Agent`
(recortado):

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

La respuesta final separó lo comprobado de lo reenviado: *"I read the cited code for every
high-severity finding [...] Medium and low findings are the sweepers' claims, not individually
re-checked."* El baseline hizo la auditoría por su cuenta y encontró los mismos cuatro bugs
plantados por poco más de la mitad del costo. La página de benchmarks discute ese intercambio.

Revisando un brief antes de paralelizar:

```bash
node skills/subagent-conductor/scripts/lint-brief.mjs brief.txt
# error  missing section: Done when
# error  refers to context the subagent cannot see: "as discussed"
# warn   no length cap on the return (e.g. "max 15 lines")
```

## Compatibilidad

| Host | Dónde se instala | Estado |
|---|---|---|
| Claude Code 2.1.330 | `~/.claude/skills`, `~/.claude/agents` o el plugin | probado (ahí corre el benchmark) |
| OpenAI Codex | `~/.codex/skills`; agentes en TOML en `~/.codex/agents` (manual) | compatible en formato, sin benchmark |
| Cursor y otros hosts de Agent Skills | `~/.agents/skills` o `npx skills add` | compatible en formato, sin benchmark |

## Créditos y licencia

Hecho después de leer con cuidado obra/superpowers, wshobson/agents,
VoltAgent/awesome-claude-code-subagents, affaan-m/everything-claude-code y
EveryInc/compound-engineering-plugin. Qué salió de dónde: [CREDITS.md](CREDITS.md).

MIT. Mira [LICENSE](LICENSE).
